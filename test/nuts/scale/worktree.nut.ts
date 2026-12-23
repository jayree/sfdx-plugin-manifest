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
 * PERF_RECORD      set to append the results to output.json
 */
import { execFile, execFileSync } from 'node:child_process';
import { appendFile, copyFile, mkdir, mkdtemp, readFile, realpath, rm, utimes, writeFile } from 'node:fs/promises';
import { EOL, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { expect } from 'chai';
import { after, before as beforeAll, describe, it } from 'mocha';
import { setAutocrlfOnWin32 } from '../../helper/git.js';
import type { StatusMeasurement } from './statusWorker.js';

const COMPONENTS = Number(process.env.PERF_COMPONENTS ?? 100);
const SAMPLES = Number(process.env.PERF_SAMPLES ?? 1);
const FILES = COMPONENTS * 2;
const CHANGED = Math.ceil(COMPONENTS / 5);
// A scenario fails if it is this much slower than the baseline.
const MAX_RATIO = 1.5;
const MIN_DIFFERENCE_MS = 250;

const root = fileURLToPath(new URL('../../..', import.meta.url));
const worker = fileURLToPath(new URL('./statusWorker.ts', import.meta.url));
const tsx = import.meta.resolve('tsx');
const variants = {
  current: root,
  ...(process.env.PERF_BASELINE ? { baseline: resolve(process.env.PERF_BASELINE) } : {}),
};
type Variant = 'current' | 'baseline';

const median = (values: number[]): number => values.toSorted((a, b) => a - b)[Math.floor(values.length / 2)];

const inBatches = async (count: number, run: (index: number) => Promise<unknown>): Promise<void> => {
  for (let start = 0; start < count; start += 100) {
    // eslint-disable-next-line no-await-in-loop
    await Promise.all(Array.from({ length: Math.min(100, count - start) }, (_, i) => run(start + i)));
  }
};

describe('working tree status of a large project', () => {
  let dir: string;
  let savedIndex: string;
  const samples = new Map<string, Record<Variant, StatusMeasurement[]>>();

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

  const measure = async (scenario: string, variant: Variant, ref1: string, ref2 = ''): Promise<void> => {
    const { stdout } = await promisify(execFile)(
      process.execPath,
      ['--import', tsx, worker, variants[variant] as string, dir, ref1, ref2],
      // An own home directory keeps the logs and the global Git config of the machine out of the measurement.
      { cwd: dir, env: { ...process.env, HOME: join(dir, '..'), USERPROFILE: join(dir, '..') } },
    );
    const result = samples.get(scenario) ?? { current: [], baseline: [] };
    result[variant].push(JSON.parse(stdout) as StatusMeasurement);
    samples.set(scenario, result);
  };

  // Alternating the variants spreads load changes of the machine over both.
  const sample = async (run: (variant: Variant) => Promise<void>): Promise<void> => {
    for (let i = 0; i < SAMPLES; i++) {
      const order = Object.keys(variants) as Variant[];
      for (const variant of i % 2 ? order.reverse() : order) {
        // Every sample starts with the index as Git wrote it.
        // eslint-disable-next-line no-await-in-loop
        await copyFile(savedIndex, join(dir, '.git', 'index'));
        // eslint-disable-next-line no-await-in-loop
        await run(variant);
      }
    }
  };

  const check = (scenario: string, changed: number): StatusMeasurement[] => {
    const { current, baseline } = samples.get(scenario)!;
    for (const result of current) expect(result.changed, `${scenario}: changed files`).to.equal(changed);
    if (baseline.length) {
      const now = median(current.map(({ ms }) => ms));
      const before = median(baseline.map(({ ms }) => ms));
      expect(
        now > before * MAX_RATIO && now - before > MIN_DIFFERENCE_MS,
        `${scenario}: ${Math.round(now)} ms, baseline ${Math.round(before)} ms`,
      ).to.equal(false);
    }
    return current;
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
      const rows = [...samples].map(([scenario, { current, baseline }]) => {
        const summarize = (list: StatusMeasurement[]) => ({
          ms: Math.round(median(list.map(({ ms }) => ms))),
          filesRead: median(list.map(({ filesRead }) => filesRead)),
          parallelReads: median(list.map(({ parallelReads }) => parallelReads)),
        });
        return { scenario, current: summarize(current), baseline: baseline.length ? summarize(baseline) : undefined };
      });
      const cells = (result?: { ms: number; filesRead: number; parallelReads: number }): string =>
        result ? `${result.ms} ms | ${result.filesRead} (${result.parallelReads})` : '- | -';
      const report = [
        `### Working tree status, ${FILES} files, median of ${SAMPLES} (${process.platform})`,
        '',
        '| Scenario | Baseline | Files read (parallel) | Current | Files read (parallel) | Speedup |',
        '| --- | --- | --- | --- | --- | --- |',
        ...rows.map(
          ({ scenario, current, baseline }) =>
            `| ${scenario} | ${cells(baseline)} | ${cells(current)} | ${
              baseline ? `${(baseline.ms / current.ms).toFixed(2)}x` : '-'
            } |`,
        ),
        '',
      ].join('\n');
      // eslint-disable-next-line no-console
      console.log(report);

      if (process.env.PERF_RECORD) {
        if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, report);
        const output = fileURLToPath(new URL('./output.json', import.meta.url));
        const existing = JSON.parse(await readFile(output, 'utf8').catch(() => '[]')) as unknown[];
        const results = rows.map(({ scenario, current }) => ({
          name: `worktree-${scenario}-${process.platform}`,
          value: current.ms,
          unit: 'ms',
        }));
        await writeFile(output, JSON.stringify([...existing, ...results], null, 2));
      }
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
    for (const { filesRead } of check('unchanged-first-run', 0)) {
      // On Windows, Git and Node.js can report different change times, so the first run may have to read the files.
      if (process.platform !== 'win32') expect(filesRead).to.equal(0);
    }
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
    for (const { filesRead } of check('new-content', CHANGED)) {
      if (process.platform !== 'win32') expect(filesRead).to.equal(CHANGED);
    }
  });
});
