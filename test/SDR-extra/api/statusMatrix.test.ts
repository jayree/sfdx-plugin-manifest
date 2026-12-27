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
/// <reference types="node" />
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs, { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import git from 'isomorphic-git';
import { describe, it } from 'mocha';
import { statusMatrix } from '../../../src/SDR-extra/api/statusMatrix.js';

describe('statusMatrix', () => {
  it('reports tracked, modified, and untracked files for selected paths', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'sfdx-plugin-manifest-status-matrix-'));
    await git.init({ fs, dir });
    await fs.mkdir(join(dir, 'force-app'), { recursive: true });
    await fs.writeFile(join(dir, 'force-app', 'tracked.txt'), 'initial');
    await git.add({ fs, dir, filepath: 'force-app/tracked.txt' });
    await git.commit({
      fs,
      dir,
      author: { name: 'Unit Test', email: 'unit@example.com' },
      message: 'initial commit',
    });
    await fs.writeFile(join(dir, 'force-app', 'tracked.txt'), 'changed content');
    await fs.writeFile(join(dir, 'force-app', 'untracked.txt'), 'new');
    await fs.writeFile(join(dir, 'outside.txt'), 'ignored by filepaths');

    const rows = await statusMatrix({
      dir,
      ref1: 'HEAD',
      filepaths: ['force-app'],
      cache: {},
      ignored: true,
    });

    assert.deepEqual(rows, [
      ['force-app/tracked.txt', 1, 2, 1],
      ['force-app/untracked.txt', 0, 2, 0],
    ]);
  });

  it('compares two commit refs without reading the working tree', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'sfdx-plugin-manifest-status-matrix-'));
    await git.init({ fs, dir });
    await fs.writeFile(join(dir, 'tracked.txt'), 'first version');
    await git.add({ fs, dir, filepath: 'tracked.txt' });
    const firstRef = await git.commit({
      fs,
      dir,
      author: { name: 'Unit Test', email: 'unit@example.com' },
      message: 'first commit',
    });
    await fs.writeFile(join(dir, 'tracked.txt'), 'second version');
    await git.add({ fs, dir, filepath: 'tracked.txt' });
    const secondRef = await git.commit({
      fs,
      dir,
      author: { name: 'Unit Test', email: 'unit@example.com' },
      message: 'second commit',
    });

    const rows = await statusMatrix({
      dir,
      ref1: firstRef,
      ref2: secondRef,
      cache: {},
    });

    assert.deepEqual(rows, [['tracked.txt', 1, 2, 2]]);
  });

  it('leaves out unchanged files and folders on request', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'sfdx-plugin-manifest-status-matrix-'));
    await git.init({ fs, dir });
    const write = async (filepath: string, content: string): Promise<void> => {
      await fs.mkdir(join(dir, filepath, '..'), { recursive: true });
      await fs.writeFile(join(dir, filepath), content);
      await git.add({ fs, dir, filepath });
    };
    const commit = (message: string): Promise<string> =>
      git.commit({ fs, dir, author: { name: 'Unit Test', email: 'unit@example.com' }, message });
    await write('app/same/nested/a.txt', 'a');
    await write('app/mixed/b.txt', 'b');
    await write('app/mixed/c.txt', 'c');
    await write('app/removed/d.txt', 'd');
    const ref1 = await commit('first');
    await write('app/mixed/c.txt', 'changed');
    await write('app/new/e.txt', 'e');
    await git.remove({ fs, dir, filepath: 'app/removed/d.txt' });
    await fs.rm(join(dir, 'app', 'removed'), { recursive: true });
    const ref2 = await commit('second');
    const changes = [
      ['app/mixed/c.txt', 1, 2, 2],
      ['app/new/e.txt', 0, 2, 2],
      ['app/removed/d.txt', 1, 0, 0],
    ];

    const all = await statusMatrix({ dir, ref1, ref2 });
    assert.deepEqual(all, [['app/mixed/b.txt', 1, 1, 1], ...changes, ['app/same/nested/a.txt', 1, 1, 1]]);

    // The folder that is the same in both commits is not even visited.
    const visited: string[] = [];
    const filter = (filepath: string): boolean => {
      visited.push(filepath);
      return true;
    };
    assert.deepEqual(await statusMatrix({ dir, ref1, ref2, filter, skipUnchanged: true }), changes);
    assert.equal(visited.includes('app/mixed'), true);
    assert.equal(visited.includes('app/same'), false);

    assert.deepEqual(await statusMatrix({ dir, ref1: ref2, ref2, skipUnchanged: true }), []);
    await fs.writeFile(join(dir, 'app', 'same', 'nested', 'a.txt'), 'changed in the working tree');
    assert.deepEqual(await statusMatrix({ dir, ref1: ref2, skipUnchanged: true }), [
      ['app/same/nested/a.txt', 1, 2, 1],
    ]);
  });

  it('reports normalized and intentionally staged CRLF files as unchanged', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'sfdx-plugin-manifest-status-matrix-'));
    const normalized = 'normalized.txt';
    const preserved = 'preserved.txt';
    const lfContent = 'normalized\n';
    const crlfContent = 'preserved\r\n';

    try {
      await git.init({ fs, dir });
      await fs.writeFile(join(dir, normalized), lfContent);
      await fs.writeFile(join(dir, preserved), crlfContent);
      await git.add({ fs, dir, filepath: '.' });
      await git.commit({
        fs,
        dir,
        author: { name: 'Unit Test', email: 'unit@example.com' },
        message: 'commit files with LF and CRLF',
      });
      await git.setConfig({ fs, dir, path: 'core.autocrlf', value: 'true' });
      await fs.writeFile(join(dir, normalized), 'normalized\r\n');
      await fs.utimes(join(dir, preserved), 946_684_800, 946_684_800);

      const readObjects: string[] = [];
      const recordingFs = {
        ...fs,
        readFile: (async (...args: Parameters<typeof fs.readFile>) => {
          const match = /objects[\\/](\w{2})[\\/](\w{38})$/.exec(args[0] as string);
          if (match) readObjects.push(match[1] + match[2]);
          return fs.readFile(...args);
        }) as typeof fs.readFile,
      };
      const rows = await statusMatrix({ fs: recordingFs, dir });
      assert.deepEqual(rows, [
        [normalized, 1, 1, 1],
        [preserved, 1, 1, 1],
      ]);
      // Reading the blob of every unchanged CRLF file made large projects slow on Windows.
      const oidOf = async (content: string): Promise<string> => (await git.hashBlob({ object: content })).oid;
      assert.equal(readObjects.includes(await oidOf(lfContent)), false);
      assert.equal(readObjects.includes(await oidOf(crlfContent)), true);
    } finally {
      await fs.rm(dir, { recursive: true, force: true });
    }
  });

  it('keeps the assume-unchanged flag when refreshing index stats', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'sfdx-plugin-manifest-status-matrix-'));
    const filepath = 'tracked.txt';
    const runGit = (...args: string[]): string => execFileSync('git', args, { cwd: dir, encoding: 'utf8' });

    try {
      await git.init({ fs, dir });
      await fs.writeFile(join(dir, filepath), 'content\n');
      await git.add({ fs, dir, filepath });
      await git.commit({
        fs,
        dir,
        author: { name: 'Unit Test', email: 'unit@example.com' },
        message: 'initial commit',
      });
      runGit('update-index', '--assume-unchanged', filepath);
      await fs.utimes(join(dir, filepath), 946_684_800, 946_684_800);

      assert.deepEqual(await statusMatrix({ fs, dir }), [[filepath, 1, 1, 1]]);
      // The refreshed mtime proves that the index entry was rewritten.
      assert.match(runGit('ls-files', '--debug', filepath), /mtime: 946684800:0/);
      assert.equal(runGit('ls-files', '-v', filepath), `h ${filepath}\n`);
    } finally {
      await fs.rm(dir, { recursive: true, force: true });
    }
  });

  it('omits ignored untracked files unless requested and applies the late filter', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'sfdx-plugin-manifest-status-matrix-'));
    await git.init({ fs, dir });
    await fs.writeFile(join(dir, '.gitignore'), 'ignored.txt\ntracked-ignored.txt\n');
    await fs.writeFile(join(dir, 'tracked-ignored.txt'), 'tracked');
    await git.add({ fs, dir, filepath: '.gitignore' });
    await git.add({ fs, dir, filepath: 'tracked-ignored.txt', force: true });
    await git.commit({
      fs,
      dir,
      author: { name: 'Unit Test', email: 'unit@example.com' },
      message: 'add ignore rule',
    });
    await fs.writeFile(join(dir, 'ignored.txt'), 'ignored');
    await fs.writeFile(join(dir, 'included.txt'), 'included');

    const filepaths = ['.gitignore', 'ignored.txt', 'included.txt', 'tracked-ignored.txt'];
    const defaultRows = await statusMatrix({ dir, cache: {}, filepaths });
    assert.deepEqual(defaultRows, [
      ['.gitignore', 1, 1, 1],
      ['included.txt', 0, 2, 0],
      ['tracked-ignored.txt', 1, 1, 1],
    ]);

    const includedRows = await statusMatrix({
      dir,
      cache: {},
      filepaths,
      ignored: true,
      filter: (filepath) => filepath === 'included.txt',
    });
    assert.deepEqual(includedRows, [['included.txt', 0, 2, 0]]);

    const allRows = await statusMatrix({ dir, cache: {}, filepaths, ignored: true });
    assert.deepEqual(allRows, [
      ['.gitignore', 1, 1, 1],
      ['ignored.txt', 0, 2, 0],
      ['included.txt', 0, 2, 0],
      ['tracked-ignored.txt', 1, 1, 1],
    ]);
  });
});
