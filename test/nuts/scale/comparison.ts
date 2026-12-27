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
import { execFile } from 'node:child_process';
import { appendFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { expect } from 'chai';

// See worktree.nut.ts for the meaning of these variables.
export const COMPONENTS = Number(process.env.PERF_COMPONENTS ?? 100);
export const SAMPLES = Number(process.env.PERF_SAMPLES ?? 1);
// A scenario fails if it is this much slower than the baseline.
const MAX_RATIO = 1.5;
const MIN_DIFFERENCE_MS = 250;

const root = fileURLToPath(new URL('../../..', import.meta.url));
const tsx = import.meta.resolve('tsx');
const variants = {
  current: root,
  ...(process.env.PERF_BASELINE ? { baseline: resolve(process.env.PERF_BASELINE) } : {}),
};
export type Variant = 'current' | 'baseline';

const median = (values: number[]): number => values.toSorted((a, b) => a - b)[Math.floor(values.length / 2)];

/** Measures scenarios in new processes, for this checkout and alternately for the one in PERF_BASELINE. */
export class Comparison<T extends { ms: number }> {
  private readonly samples = new Map<string, Record<Variant, T[]>>();

  /**
   * @param worker file name of the script that measures one scenario and prints a T as JSON
   * @param columns further values of T for the report, by their title
   */
  public constructor(
    private readonly worker: string,
    private readonly columns: Record<string, (result: T) => number>,
  ) {}

  // Alternating the variants spreads load changes of the machine over both.
  // eslint-disable-next-line class-methods-use-this
  public async sample(run: (variant: Variant) => Promise<void>): Promise<void> {
    for (let i = 0; i < SAMPLES; i++) {
      const order = Object.keys(variants) as Variant[];
      for (const variant of i % 2 ? order.reverse() : order) {
        // eslint-disable-next-line no-await-in-loop
        await run(variant);
      }
    }
  }

  public async measure(scenario: string, variant: Variant, dir: string, ...args: string[]): Promise<void> {
    const worker = fileURLToPath(new URL(`./${this.worker}`, import.meta.url));
    const { stdout } = await promisify(execFile)(
      process.execPath,
      ['--import', tsx, worker, variants[variant] as string, dir, ...args],
      // An own home directory keeps the logs and the global Git config of the machine out of the measurement.
      {
        cwd: dir,
        env: { ...process.env, HOME: join(dir, '..'), USERPROFILE: join(dir, '..') },
        maxBuffer: 1024 * 1024 * 64,
      },
    );
    const result = this.samples.get(scenario) ?? { current: [], baseline: [] };
    result[variant].push(JSON.parse(stdout) as T);
    this.samples.set(scenario, result);
  }

  /** Fails if the scenario is much slower than the baseline, and returns the results of this checkout. */
  public check(scenario: string): T[] {
    const { current, baseline } = this.samples.get(scenario)!;
    if (baseline.length) {
      const now = median(current.map(({ ms }) => ms));
      const before = median(baseline.map(({ ms }) => ms));
      expect(
        now > before * MAX_RATIO && now - before > MIN_DIFFERENCE_MS,
        `${scenario}: ${Math.round(now)} ms, baseline ${Math.round(before)} ms`,
      ).to.equal(false);
    }
    return current;
  }

  public async report(title: string): Promise<void> {
    const titles = Object.keys(this.columns);
    const time = (list: T[]): number => Math.round(median(list.map(({ ms }) => ms)));
    const cells = (list: T[]): string[] =>
      list.length
        ? [`${time(list)} ms`, ...Object.values(this.columns).map((value) => `${Math.round(median(list.map(value)))}`)]
        : ['-', ...titles.map(() => '-')];
    const row = (values: string[]): string => `| ${values.join(' | ')} |`;
    const header = ['Scenario', 'Baseline', ...titles, 'Current', ...titles, 'Speedup'];
    const report = [
      `### ${title}, median of ${SAMPLES} (${process.platform})`,
      '',
      row(header),
      row(header.map(() => '---')),
      ...[...this.samples].map(([scenario, { current, baseline }]) =>
        row([
          scenario,
          ...cells(baseline),
          ...cells(current),
          baseline.length && current.length ? `${(time(baseline) / time(current)).toFixed(2)}x` : '-',
        ]),
      ),
      '',
    ].join('\n');
    // eslint-disable-next-line no-console
    console.log(report);

    // Not stored for github-action-benchmark. It compares with the previous run, whose runner may be twice as fast.
    if (process.env.PERF_BASELINE && process.env.GITHUB_STEP_SUMMARY) {
      await appendFile(process.env.GITHUB_STEP_SUMMARY, `${report}\n`);
    }
  }
}
