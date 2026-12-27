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
/*
 * Compares commits of a large generated project with a long history in one pack, as `manifest git diff` does in a real
 * repository: many files changed, folders with thousands of entries, delta chains, and other content in the pack.
 * `worktree.nut.ts` has only two commits and never reads the content of a commit.
 *
 * Every result is compared with the one of Git, so that a faster way to read objects also has to be a correct one.
 * See `worktree.nut.ts` for the PERF_* variables.
 */
import { execFileSync, spawn } from 'node:child_process';
import { createCipheriv, createHash } from 'node:crypto';
import { mkdir, mkdtemp, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { expect } from 'chai';
import { after, before as beforeAll, describe, it } from 'mocha';
import { COMPONENTS, Comparison } from './comparison.js';
import type { HistoryMeasurement } from './historyWorker.js';

const COMMITS = COMPONENTS < 1000 ? 20 : 100;
// Each commit changes some of the first 60% of the components, so that a release changes all of them.
const CHANGEABLE = Math.floor(COMPONENTS * 0.6);
const CHANGED_PER_COMMIT = Math.ceil(COMPONENTS * 0.03);
const ADDED = Math.ceil(COMPONENTS * 0.02);
const DELETED = Math.ceil(COMPONENTS * 0.02);
const FIELDS = 10;
const OBJECTS = Math.ceil(COMPONENTS / FIELDS);
const ASSETS = Math.ceil(COMPONENTS / 50);
const ASSET_BYTES = 400 * 1024;
// All in one file. The time grew with the square of this number when each label parsed the whole file.
const LABELS = 500;
const CHANGED_LABELS = 10;

const SOURCE = 'force-app/main/default';
const LABELS_FILE = `${SOURCE}/labels/CustomLabels.labels-meta.xml`;
const classFile = (name: string): string => `${SOURCE}/classes/${name}.cls`;
const fieldFile = (object: number, field: number): string =>
  `${SOURCE}/objects/Object${object}__c/fields/Field${field}__c.field-meta.xml`;

const xml = (type: string, ...lines: string[]): string =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<${type} xmlns="http://soap.sforce.com/2006/04/metadata">`,
    ...lines,
    `</${type}>`,
    '',
  ].join('\n');
const classMeta = xml('ApexClass', '  <apiVersion>62.0</apiVersion>', '  <status>Active</status>');
// A revision changes one line, so that Git stores most revisions as a delta.
const classBody = (name: string, revision: number): string =>
  [
    `public class ${name} {`,
    ...Array.from({ length: 100 }, (_, line) => {
      const value = createHash('sha1')
        .update(`${name} ${line} ${revision % 100 === line ? revision : 0}`)
        .digest('hex');
      return `  String value${line} = '${value}'; // padding text`;
    }),
    `  Integer revision = ${revision};`,
    '}',
    '',
  ].join('\n');
const fieldBody = (field: number, revision: number): string =>
  xml(
    'CustomField',
    `  <fullName>Field${field}__c</fullName>`,
    `  <label>Field ${field} revision ${revision}</label>`,
    '  <length>255</length>',
    '  <type>Text</type>',
  );
const labelsBody = (revision: number): string =>
  xml(
    'CustomLabels',
    ...Array.from({ length: LABELS }, (_, label) =>
      [
        '  <labels>',
        `    <fullName>Label${label}</fullName>`,
        '    <language>en_US</language>',
        '    <protected>false</protected>',
        `    <shortDescription>Label ${label}</shortDescription>`,
        `    <value>${'Some text. '.repeat(15)}Revision ${label < CHANGED_LABELS ? revision : 0}</value>`,
        '  </labels>',
      ].join('\n'),
    ),
  );
// Always the same bytes, and Git cannot compress them.
const asset = (index: number): Buffer =>
  createCipheriv('aes-128-ctr', Buffer.alloc(16, index), Buffer.alloc(16)).update(Buffer.alloc(ASSET_BYTES));

/** The history in the format of `git fast-import`, which needs neither a working tree nor a process per commit. */
function* history(): Generator<Buffer> {
  const data = (content: string | Buffer): Buffer => {
    const bytes = Buffer.from(content);
    return Buffer.concat([Buffer.from(`data ${bytes.length}\n`), bytes, Buffer.from('\n')]);
  };
  const file = (path: string, content: string | Buffer): Buffer =>
    Buffer.concat([Buffer.from(`M 100644 inline ${path}\n`), data(content)]);
  const commit = (number: number, branch = 'main'): Buffer =>
    Buffer.concat([
      Buffer.from(
        `commit refs/heads/${branch}\ncommitter Perf Test <perf@example.com> ${1_700_000_000 + number} +0000\n`,
      ),
      data(`commit ${number}`),
    ]);
  const addClass = (name: string): Buffer =>
    Buffer.concat([file(classFile(name), classBody(name, 0)), file(`${classFile(name)}-meta.xml`, classMeta)]);

  yield commit(0);
  for (let i = 0; i < COMPONENTS; i++) yield addClass(`Generated${i}`);
  for (let object = 0; object < OBJECTS; object++) {
    yield file(
      `${SOURCE}/objects/Object${object}__c/Object${object}__c.object-meta.xml`,
      xml('CustomObject', `  <label>Object ${object}</label>`),
    );
    for (let field = 0; field < FIELDS; field++) yield file(fieldFile(object, field), fieldBody(field, 0));
  }
  for (let i = 0; i < ASSETS; i++) yield file(`assets/${i}.bin`, asset(i));

  for (let revision = 1; revision <= COMMITS; revision++) {
    yield commit(revision);
    for (let i = 0; i < CHANGED_PER_COMMIT; i++) {
      const index = ((revision - 1) * CHANGED_PER_COMMIT + i) % CHANGEABLE;
      yield file(classFile(`Generated${index}`), classBody(`Generated${index}`, revision));
      if (index % FIELDS === 0) yield file(fieldFile(index / FIELDS, 0), fieldBody(0, revision));
    }
  }
  for (let i = 0; i < ADDED; i++) yield addClass(`Added${i}`);
  for (let i = COMPONENTS - DELETED; i < COMPONENTS; i++) {
    const path = classFile(`Generated${i}`);
    yield Buffer.from(`D ${path}\nD ${path}-meta.xml\n`);
  }

  // On its own branch, to not be part of the other comparisons.
  yield commit(COMMITS + 1, 'labels');
  yield Buffer.from('from refs/heads/main\n');
  yield file(LABELS_FILE, labelsBody(0));
  yield commit(COMMITS + 2, 'labels');
  yield file(LABELS_FILE, labelsBody(1));
}

describe('commits of a large project with a long history', () => {
  let dir: string;
  const comparison = new Comparison<HistoryMeasurement>('historyWorker.ts', { 'Memory (MB)': ({ memory }) => memory });

  const git = (...args: string[]): string =>
    execFileSync('git', args, { cwd: dir, encoding: 'utf8', maxBuffer: 1024 * 1024 * 64 }).trim();

  /** What Git reports for the package directory. */
  const expected = (
    ref1: string,
    ref2: string,
  ): Required<Pick<HistoryMeasurement['result'], 'contents'>> & {
    added: string[];
    modified: string[];
    deleted: string[];
  } => {
    const changes = git('diff', '--name-status', '--no-renames', ref1, ref2, '--', 'force-app')
      .split('\n')
      .map((line) => line.split('\t'));
    const paths = (status: string): string[] => changes.filter(([s]) => s === status).map(([, path]) => path);
    const modified = paths('M');
    return {
      added: paths('A'),
      modified,
      deleted: paths('D'),
      contents: [ref1, ref2].map((ref) => {
        const oids = new Map(
          git('ls-tree', '-r', ref)
            .split('\n')
            .map((line) => line.split('\t'))
            .map(([entry, path]) => [path, entry.split(' ')[2]]),
        );
        return Object.fromEntries(modified.map((path) => [path, oids.get(path)!]));
      }),
    };
  };

  const compare = async (scenario: string, ref1: string, ref2: string): Promise<void> => {
    const commits = [ref1, ref2].map((ref) => git('rev-parse', ref)) as [string, string];
    const { contents, ...files } = expected(...commits);
    const classes = (paths: string[]): number => paths.filter((path) => path.endsWith('.cls')).length;
    // A manifest has no types without members.
    const members = (types: Record<string, number>): Record<string, number> =>
      Object.fromEntries(Object.entries(types).filter(([, count]) => count));
    const fields = files.modified.filter((path) => path.endsWith('.field-meta.xml')).length;

    await comparison.sample((variant) =>
      comparison.measure(`${scenario}: read objects`, variant, dir, 'read', ...commits),
    );
    for (const { result } of comparison.check(`${scenario}: read objects`)) {
      expect(result.added).to.have.members(files.added);
      expect(result.modified).to.have.members(files.modified);
      expect(result.deleted).to.have.members(files.deleted);
      expect(result.contents).to.deep.equal(contents);
    }

    await comparison.sample((variant) =>
      comparison.measure(`${scenario}: create manifest`, variant, dir, 'resolve', ...commits),
    );
    for (const { result } of comparison.check(`${scenario}: create manifest`)) {
      expect(result.manifest).to.deep.equal(
        members({
          ApexClass: classes(files.added) + classes(files.modified),
          CustomField: fields,
          CustomLabel: files.modified.includes(LABELS_FILE) ? CHANGED_LABELS : 0,
        }),
      );
      expect(result.destructive).to.deep.equal(members({ ApexClass: classes(files.deleted) }));
    }
  };

  beforeAll(async () => {
    // SfProject resolves links, and the temp directory is one on macOS.
    dir = join(await realpath(await mkdtemp(join(tmpdir(), 'manifest-perf-'))), 'project');
    await mkdir(join(dir, 'force-app'), { recursive: true });
    git('init', '-q');
    git('symbolic-ref', 'HEAD', 'refs/heads/main');
    // Independent of the global setting
    git('config', 'core.autocrlf', 'false');
    await writeFile(
      join(dir, 'sfdx-project.json'),
      JSON.stringify({ packageDirectories: [{ path: 'force-app', default: true }], sourceApiVersion: '62.0' }),
    );
    const importer = spawn('git', ['fast-import', '--quiet'], { cwd: dir, stdio: ['pipe', 'inherit', 'inherit'] });
    const imported = new Promise<number | null>((resolve, reject) => {
      importer.on('error', reject).on('close', resolve);
    });
    await pipeline(Readable.from(history()), importer.stdin);
    expect(await imported, 'exit code of git fast-import').to.equal(0);
    // fast-import looks for deltas only in the previous object.
    git('repack', '-a', '-d', '-f', '-q');
  });

  after(async () => {
    try {
      const size = git('count-objects', '-v', '-H').match(/size-pack: (.*)/)?.[1];
      await comparison.report(`Commits, ${COMPONENTS * 2 + OBJECTS * (FIELDS + 1)} files, pack of ${size}`);
    } finally {
      if (dir) await rm(join(dir, '..'), { recursive: true, force: true, maxRetries: 5 });
    }
  });

  it('compares a commit with its parent', async () => {
    await compare('one commit', 'HEAD~1', 'HEAD');
  });

  it('compares the first commit with the last one', async () => {
    await compare('release', `HEAD~${COMMITS}`, 'HEAD');
  });

  it('compares a changed file with many labels', async () => {
    await compare('labels', 'labels~1', 'labels');
  });
});
