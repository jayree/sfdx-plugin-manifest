/*
 * Copyright 2026, jayree
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
/* Covers what patches/isomorphic-git+*.patch replaces to read objects faster and to do without pako. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { deflateSync } from 'node:zlib';
import { expect } from 'chai';
import { after, before, describe, it } from 'mocha';
import git from 'isomorphic-git';

const FILES = 60;

describe('patched isomorphic-git', () => {
  let dir: string;
  let head: string;

  const run = (...args: string[]): string => execFileSync('git', args, { cwd: dir, encoding: 'utf8' }).trim();
  const content = (index: number, revision: number): string =>
    `${'some shared text\n'.repeat(50)}file ${index} revision ${revision}\n`;
  const writeLooseObject = async (oid: string, data: Buffer): Promise<void> => {
    await fs.mkdir(join(dir, '.git', 'objects', oid.slice(0, 2)), { recursive: true });
    await fs.writeFile(join(dir, '.git', 'objects', oid.slice(0, 2), oid.slice(2)), data);
  };
  const rejection = async (promise: Promise<unknown>): Promise<Error> => {
    try {
      await promise;
    } catch (error) {
      return error as Error;
    }
    throw new Error('expected a rejection');
  };

  before(async function () {
    // Starting Git several times is slow on Windows.
    this.timeout(60_000);
    dir = await fs.mkdtemp(join(tmpdir(), 'isomorphic-git-patch-'));
    run('init', '-q');
    run('config', 'user.name', 'Test');
    run('config', 'user.email', 'test@example.com');
    run('config', 'commit.gpgsign', 'false');
    run('config', 'core.autocrlf', 'false');
    await fs.mkdir(join(dir, 'a', 'b'), { recursive: true });
    await fs.writeFile(join(dir, 'empty'), '');
    for (const revision of [1, 2]) {
      // eslint-disable-next-line no-await-in-loop
      await Promise.all(
        Array.from({ length: FILES }, (_, i) => fs.writeFile(join(dir, 'a', 'b', `${i}.txt`), content(i, revision))),
      );
      run('add', '-A');
      run('commit', '-q', '-m', `revision ${revision}`);
    }
    run('repack', '-a', '-d', '-q');
    head = run('rev-parse', 'HEAD');
  });

  after(async () => {
    await fs.rm(dir, { recursive: true, force: true, maxRetries: 5 });
  });

  it('finds every object of a pack', async () => {
    const cache = {};
    const objects = run('cat-file', '--batch-all-objects', '--batch-check').split('\n');
    expect(objects.length).to.be.greaterThan(FILES * 2);
    await Promise.all(
      objects.map(async (line) => {
        const [oid, type, size] = line.split(' ');
        const result = await git.readObject({ fs, dir, oid, cache, format: 'content' });
        expect(result.type).to.equal(type);
        expect((result.object as Uint8Array).length).to.equal(Number(size));
      }),
    );
  });

  it('expands a short oid and rejects one that is not in the pack', async () => {
    expect(await git.expandOid({ fs, dir, oid: head.slice(0, 12) })).to.equal(head);
    for (const oid of ['0'.repeat(40), 'f'.repeat(40)]) {
      // eslint-disable-next-line no-await-in-loop
      expect((await rejection(git.readObject({ fs, dir, oid }))).name).to.equal('NotFoundError');
    }
  });

  it('reads the files of different commits with one cache', async () => {
    const cache = {};
    const read = async (oid: string, filepath: string): Promise<string> =>
      Buffer.from((await git.readBlob({ fs, dir, oid, filepath, cache })).blob).toString();
    const parent = run('rev-parse', 'HEAD~1');
    expect(await read(head, 'a/b/7.txt')).to.equal(content(7, 2));
    expect(await read(parent, 'a/b/7.txt')).to.equal(content(7, 1));
    expect(await read(head, 'empty')).to.equal('');
    expect((await git.listFiles({ fs, dir, ref: head, cache })).toSorted()).to.deep.equal(
      run('ls-tree', '-r', '--name-only', head).split('\n').toSorted(),
    );
  });

  it('does not let a caller change the cached trees', async () => {
    const cache = {};
    const { tree } = await git.readTree({ fs, dir, oid: head, filepath: 'a', cache });
    expect(tree.map(({ path }) => path)).to.deep.equal(['b']);
    tree[0].path = 'changed';
    tree.pop();
    const again = await git.readTree({ fs, dir, oid: head, filepath: 'a', cache });
    expect(again.tree.map(({ path }) => path)).to.deep.equal(['b']);
  });

  it('indexes a pack like Git', async () => {
    const packDir = join(dir, '.git', 'objects', 'pack');
    const name = (await fs.readdir(packDir)).find((file) => file.endsWith('.pack'))!;
    await fs.copyFile(join(packDir, name), join(dir, 'copy.pack'));
    const { oids } = await git.indexPack({ fs, dir, filepath: 'copy.pack' });
    const objects = run('cat-file', '--batch-all-objects', '--batch-check=%(objectname)').split('\n');
    expect(oids.toSorted()).to.deep.equal(objects.toSorted());
    const [written, expected] = await Promise.all([
      fs.readFile(join(dir, 'copy.idx')),
      fs.readFile(join(packDir, name.replace(/\.pack$/, '.idx'))),
    ]);
    expect(written.equals(expected), 'index differs from the one of Git').to.equal(true);
  });

  it('rejects a pack with an object of another size than stated', async () => {
    const pack = (type: number, size: number, data: Buffer): Buffer =>
      Buffer.concat([Buffer.from('PACK\0\0\0\x02\0\0\0\x01', 'latin1'), Buffer.from([(type << 4) | size]), data]);
    const data = deflateSync(Buffer.from('hello'));
    for (const [size, body] of [
      [4, data],
      [6, data],
      [5, data.subarray(0, 6)],
      [5, Buffer.from('not compressed')],
    ] as const) {
      // eslint-disable-next-line no-await-in-loop
      await fs.writeFile(join(dir, 'broken.pack'), Buffer.concat([pack(3, size, body), Buffer.alloc(20)]));
      // eslint-disable-next-line no-await-in-loop
      expect((await rejection(git.indexPack({ fs, dir, filepath: 'broken.pack' }))).name).to.equal('InternalError');
    }
  });

  it('reports corrupt and truncated objects as DecompressionError', async () => {
    const corrupt = '1'.repeat(40);
    const truncated = '2'.repeat(40);
    await writeLooseObject(corrupt, Buffer.from('this is not compressed'));
    await writeLooseObject(truncated, deflateSync(Buffer.from('blob 5\0hello')).subarray(0, 8));
    for (const oid of [corrupt, truncated]) {
      // eslint-disable-next-line no-await-in-loop
      expect((await rejection(git.readObject({ fs, dir, oid }))).name).to.equal('DecompressionError');
    }
  });
});
