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
// Runs one `GitRepo.getStatus` in a fresh process, like a CLI call does, and prints the measurement as JSON.
import fs from 'node:fs/promises';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { pathToFileURL } from 'node:url';

export type StatusMeasurement = {
  ms: number;
  /** source files whose content was read */
  filesRead: number;
  /** most source files being read at the same time */
  parallelReads: number;
  changed: number;
};

type Row = [string, number, number, number];
type GitRepoModule = {
  GitRepo: {
    getInstance(options: object): { getStatus(ref1: string, ref2?: string): Promise<Row[]> };
  };
};

const [root, dir, ref1, ref2] = process.argv.slice(2);
const load = (file: string): Promise<unknown> => import(pathToFileURL(path.join(root, file)).href);

// All modules come from `root`, so that another checkout can be measured with the same worker.
const { SfProject } = (await load('node_modules/@salesforce/core/lib/index.js')) as {
  SfProject: { resolve(dir: string): Promise<{ getUniquePackageDirectories(): unknown[] }> };
};
const { RegistryAccess } = (await load('node_modules/@salesforce/source-deploy-retrieve/lib/src/index.js')) as {
  RegistryAccess: new () => unknown;
};
const { GitRepo } = (await load('src/SDR-extra/shared/local/localGitRepo.ts')) as GitRepoModule;

let filesRead = 0;
let activeReads = 0;
let parallelReads = 0;
const readFile = fs.readFile.bind(fs) as (...args: unknown[]) => Promise<unknown>;
// GitRepo copies the functions of this object when it is created.
Object.assign(fs, {
  readFile: async (file: unknown, ...args: unknown[]): Promise<unknown> => {
    if (typeof file !== 'string' || !file.includes('force-app')) return readFile(file, ...args);
    filesRead++;
    parallelReads = Math.max(parallelReads, ++activeReads);
    try {
      return await readFile(file, ...args);
    } finally {
      activeReads--;
    }
  },
});

const project = await SfProject.resolve(dir);
const repo = GitRepo.getInstance({
  dir,
  packageDirs: project.getUniquePackageDirectories(),
  registry: new RegistryAccess(),
});

const start = performance.now();
const rows = await repo.getStatus(ref1, ref2);
const measurement: StatusMeasurement = {
  ms: performance.now() - start,
  filesRead,
  parallelReads,
  changed: rows.filter(([, head, workdir]) => head !== workdir).length,
};
process.stdout.write(JSON.stringify(measurement));
