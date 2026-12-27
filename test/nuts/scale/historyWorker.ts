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
/* Compares two commits with the checkout `root` and prints a HistoryMeasurement. */
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { pathToFileURL } from 'node:url';

export type HistoryMeasurement = {
  ms: number;
  /** peak memory of the process in MB */
  memory: number;
  /** what the comparison found, to compare it with Git */
  result: {
    added: string[];
    modified: string[];
    deleted: string[];
    /** oid by path of the content that was read for the modified files, in both commits */
    contents?: Array<Record<string, string>>;
    /** number of members by metadata type */
    manifest?: Record<string, number>;
    destructive?: Record<string, number>;
  };
};

type Repo = {
  getStatus(ref1: string, ref2: string): Promise<unknown>;
  getAddFilenames(): string[];
  getModifyFilenames(): string[];
  getDeleteFilenames(): string[];
  hashBlob(content: Buffer): Promise<string>;
};
type Project = { getPath(): string; getUniquePackageDirectories(): unknown[] };
type Manifest = { Package: { types: Array<{ name: string; members: string[] }> } };
type ComponentSet = {
  getObject(destructiveType?: string): Promise<Manifest>;
  getTypesOfDestructiveChanges(): string[];
};
type Resolve = {
  GitDiffResolver: new (project: Project) => { resolve(ref1: string, ref2: string): Promise<ComponentSet> };
  VirtualTreeContainerExtra: {
    fromGitRef(ref: string, dir: string, files: string[]): Promise<{ readFile(file: string): Promise<Buffer> }>;
  };
};

const [root, dir, mode, ref1, ref2] = process.argv.slice(2);
const load = (file: string): Promise<unknown> => import(pathToFileURL(path.join(root, file)).href);

// All modules come from `root`, so that another checkout can be measured with the same worker.
const { SfProject } = (await load('node_modules/@salesforce/core/lib/index.js')) as {
  SfProject: { resolve(dir: string): Promise<Project> };
};
const { RegistryAccess } = (await load('node_modules/@salesforce/source-deploy-retrieve/lib/src/index.js')) as {
  RegistryAccess: new () => unknown;
};
const { GitRepo } = (await load('src/SDR-extra/shared/local/localGitRepo.ts')) as {
  GitRepo: { getInstance(options: object): Repo };
};
const { GitDiffResolver, VirtualTreeContainerExtra } = (await load('src/SDR-extra/resolve/index.ts')) as Resolve;

const project = await SfProject.resolve(dir);
const repo = GitRepo.getInstance({
  dir,
  packageDirs: project.getUniquePackageDirectories(),
  registry: new RegistryAccess(),
});

const toPosix = (file: string): string => path.relative(dir, file).split(path.sep).join('/');
const countMembers = ({ Package: { types } }: Manifest): Record<string, number> =>
  Object.fromEntries(types.map(({ name, members }) => [name, members.length]));

let contents: Array<Record<string, string>> | undefined;
let componentSet: ComponentSet | undefined;
let trees: Array<{ readFile(file: string): Promise<Buffer> }> = [];

const start = performance.now();
if (mode === 'resolve') {
  // Everything `manifest git diff` does before it writes the files
  componentSet = await new GitDiffResolver(project).resolve(ref1, ref2);
} else {
  // Only the part that reads Git objects
  await repo.getStatus(ref1, ref2);
  trees = await Promise.all(
    [ref1, ref2].map((ref) => VirtualTreeContainerExtra.fromGitRef(ref, dir, repo.getModifyFilenames())),
  );
}
const ms = performance.now() - start;
const memory = process.resourceUsage().maxRSS / 1024;

if (trees.length) {
  contents = await Promise.all(
    trees.map(async (tree) =>
      Object.fromEntries(
        await Promise.all(
          repo
            .getModifyFilenames()
            .map(async (file) => [toPosix(file), await repo.hashBlob(await tree.readFile(file))] as const),
        ),
      ),
    ),
  );
}

const measurement: HistoryMeasurement = {
  ms,
  memory,
  result: {
    added: repo.getAddFilenames().map(toPosix),
    modified: repo.getModifyFilenames().map(toPosix),
    deleted: repo.getDeleteFilenames().map(toPosix),
    contents,
    manifest: componentSet && countMembers(await componentSet.getObject()),
    // Without destructive changes, `getObject('post')` returns the manifest.
    destructive:
      componentSet &&
      (componentSet.getTypesOfDestructiveChanges().includes('post')
        ? countMembers(await componentSet.getObject('post'))
        : {}),
  },
};
process.stdout.write(JSON.stringify(measurement));
