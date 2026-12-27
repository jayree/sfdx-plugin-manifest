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
 * Measures commit..working tree on a large generated project. `eda.nut.ts` only compares commits, which never
 * touches the index or the files on disk.
 *
 * PERF_COMPONENTS  number of Apex classes, two files each (default 100, a quick functional check)
 * PERF_SAMPLES     measurements per scenario, the median is reported (default 1)
 * PERF_BASELINE    path of another installed checkout to compare with, measured alternately on the same machine
 */
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, realpath, rm, utimes, writeFile } from 'node:fs/promises';
import { EOL, tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect } from 'chai';
import { after, before as beforeAll, describe, it } from 'mocha';
import { setAutocrlfOnWin32 } from '../../helper/git.js';
import { COMPONENTS, Comparison, type Variant } from './comparison.js';
import type { StatusMeasurement } from './statusWorker.js';

const FILES = COMPONENTS * 2;
const CHANGED = Math.ceil(COMPONENTS / 5);

const inBatches = async (count: number, run: (index: number) => Promise<unknown>): Promise<void> => {
  for (let start = 0; start < count; start += 100) {
    // eslint-disable-next-line no-await-in-loop
    await Promise.all(Array.from({ length: Math.min(100, count - start) }, (_, i) => run(start + i)));
  }
};

describe('working tree status of a large project', () => {
  let dir: string;
  let savedIndex: string;
  const comparison = new Comparison<StatusMeasurement>('statusWorker.ts', {
    'Files read': ({ filesRead }) => filesRead,
    'in parallel': ({ parallelReads }) => parallelReads,
  });

  const git = (...args: string[]): string =>
    execFileSync('git', args, { cwd: dir, encoding: 'utf8', maxBuffer: 1024 * 1024 * 64 });
  const classFile = (index: number): string =>
    join(dir, 'force-app', 'main', 'default', 'classes', `Generated${index}.cls`);
  const writeClass = (index: number, revision: number): Promise<void> =>
    writeFile(
      classFile(index),
      [
        `public class Generated${index} {`,
        ...Array.from(
          { length: 150 },
          (_, line) => `  Integer value${line} = ${index + line + revision}; // padding text`,
        ),
        '}',
        '',
      ].join(EOL),
    );
  const refreshAndSaveIndex = async (): Promise<void> => {
    git('update-index', '--refresh', '-q');
    await copyFile(join(dir, '.git', 'index'), savedIndex);
  };

  const measure = (scenario: string, variant: Variant, ref1: string, ref2 = ''): Promise<void> =>
    comparison.measure(scenario, variant, dir, ref1, ref2);

  const sample = (run: (variant: Variant) => Promise<void>): Promise<void> =>
    comparison.sample(async (variant) => {
      // Every sample starts with the index as Git wrote it.
      await copyFile(savedIndex, join(dir, '.git', 'index'));
      await run(variant);
    });

  const check = (scenario: string, changed: number): StatusMeasurement[] => {
    const results = comparison.check(scenario);
    for (const result of results) expect(result.changed, `${scenario}: changed files`).to.equal(changed);
    return results;
  };

  beforeAll(async () => {
    // SfProject resolves links, and the temp directory is one on macOS.
    const tmp = await realpath(await mkdtemp(join(tmpdir(), 'manifest-perf-')));
    dir = join(tmp, 'project');
    savedIndex = join(tmp, 'index');
    await mkdir(join(dir, 'force-app', 'main', 'default', 'classes'), { recursive: true });
    git('init', '-q');
    git('config', 'user.name', 'Perf Test');
    git('config', 'user.email', 'perf@example.com');
    git('config', 'commit.gpgsign', 'false');
    git('config', 'core.safecrlf', 'false');
    // Independent of the global setting, on Windows the usual value is set.
    git('config', 'core.autocrlf', 'false');
    await setAutocrlfOnWin32(dir);
    await writeFile(
      join(dir, 'sfdx-project.json'),
      JSON.stringify({ packageDirectories: [{ path: 'force-app', default: true }], sourceApiVersion: '62.0' }),
    );
    await inBatches(COMPONENTS, async (index) => {
      await writeClass(index, 0);
      await writeFile(
        `${classFile(index)}-meta.xml`,
        [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<ApexClass xmlns="http://soap.sforce.com/2006/04/metadata">',
          '  <apiVersion>62.0</apiVersion>',
          '  <status>Active</status>',
          '</ApexClass>',
          '',
        ].join(EOL),
      );
    });
    git('add', '-A');
    git('commit', '-q', '-m', 'first');
    await inBatches(CHANGED, (index) => writeClass(index, 1));
    git('add', '-A');
    git('commit', '-q', '-m', 'second');
    git('gc', '-q');
    await refreshAndSaveIndex();
  });

  after(async () => {
    try {
      await comparison.report(`Working tree status, ${FILES} files`);
    } finally {
      if (dir) await rm(join(dir, '..'), { recursive: true, force: true, maxRetries: 5 });
    }
  });

  it('compares two commits', async () => {
    const [second, first] = git('rev-parse', 'HEAD', 'HEAD~1').trim().split('\n');
    await sample((variant) => measure('commits', variant, first, second));
    check('commits', CHANGED);
  });

  it('compares unchanged files, first with the index from Git and then with the refreshed one', async () => {
    await sample(async (variant) => {
      await measure('unchanged-first-run', variant, 'HEAD');
      await measure('unchanged-second-run', variant, 'HEAD');
    });
    for (const { filesRead } of check('unchanged-first-run', 0)) expect(filesRead).to.equal(0);
    // Reading unchanged files again on every call is what makes large projects slow.
    for (const { filesRead } of check('unchanged-second-run', 0)) expect(filesRead).to.equal(0);
  });

  it('compares files with new timestamps and the same content', async () => {
    const time = new Date(Date.now() - 86_400_000);
    await inBatches(COMPONENTS, async (index) => {
      await utimes(classFile(index), time, time);
      await utimes(`${classFile(index)}-meta.xml`, time, time);
    });
    await sample((variant) => measure('new-timestamps', variant, 'HEAD'));
    for (const { filesRead, parallelReads } of check('new-timestamps', 0)) {
      expect(filesRead).to.equal(FILES);
      expect(parallelReads, 'files are read one after another').to.be.greaterThan(1);
    }
  });

  it('compares files with new content', async () => {
    // Start from the index of Git again. Git ignores nanoseconds, so it would keep the ones another version wrote.
    await copyFile(savedIndex, join(dir, '.git', 'index'));
    await refreshAndSaveIndex();
    await inBatches(CHANGED, (index) => writeClass(index, 2));
    await sample((variant) => measure('new-content', variant, 'HEAD'));
    for (const { filesRead } of check('new-content', CHANGED)) expect(filesRead).to.equal(CHANGED);
  });
});
