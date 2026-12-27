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
 * Packs the plugin, installs the tarball with the Salesforce CLI and runs the installed commands. The other NUTs run
 * the sources, so they cannot notice missing files or an unpatched dependency in the published package.
 *
 * Needs `sf` on the PATH, and a compiled `lib`. The CLI directories are temporary, an installed plugin is not touched.
 */
import { execFileSync, execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, realpath, rm, stat, utimes, writeFile } from 'node:fs/promises';
import { tmpdir, userInfo } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect } from 'chai';
import { after, before, describe, it } from 'mocha';

type PackResult = { filename: string; size: number; files: Array<{ path: string }> };

const root = fileURLToPath(new URL('../../..', import.meta.url));
const pluginName = '@jayree/sfdx-plugin-manifest';

describe('installed package', () => {
  let tmp: string;
  let project: string;
  let pluginDir: string;
  let pack: PackResult;
  let env: NodeJS.ProcessEnv;

  // `npm` and `sf` are .cmd files on Windows, which need a shell.
  const run = (command: string, cwd: string): string =>
    execSync(command, { cwd, env, encoding: 'utf8', maxBuffer: 1024 * 1024 * 64, stdio: ['ignore', 'pipe', 'pipe'] });
  const git = (...args: string[]): string => execFileSync('git', args, { cwd: project, encoding: 'utf8' });
  const classFile = (name: string): string => `force-app/main/default/classes/${name}.cls`;
  const writeClass = async (name: string, body = ''): Promise<void> => {
    await writeFile(join(project, classFile(name)), `public class ${name} {${body}}\n`);
    await writeFile(
      join(project, `${classFile(name)}-meta.xml`),
      '<?xml version="1.0" encoding="UTF-8"?>\n<ApexClass xmlns="http://soap.sforce.com/2006/04/metadata">\n  <apiVersion>62.0</apiVersion>\n</ApexClass>\n',
    );
  };
  const diff = async (outputDir: string, ...refs: string[]): Promise<{ manifest: string; destructive: string }> => {
    const output = run(`sf jayree manifest git diff ${refs.join(' ')} --output-dir ${outputDir} --json`, project);
    expect((JSON.parse(output) as { status: number }).status).to.equal(0);
    return {
      manifest: await readFile(join(project, outputDir, 'package.xml'), 'utf8'),
      destructive: await readFile(join(project, outputDir, 'destructiveChanges.xml'), 'utf8').catch(() => ''),
    };
  };

  before(async () => {
    expect(existsSync(join(root, 'lib', 'index.js')), 'run `yarn compile` first').to.equal(true);
    tmp = await realpath(await mkdtemp(join(tmpdir(), 'manifest-package-')));
    // `TestSession` of other tests in the same worker process changes HOME, where `sf` looks for its current version.
    const { homedir } = userInfo();
    env = {
      ...process.env,
      HOME: homedir,
      USERPROFILE: homedir,
      SF_DATA_DIR: join(tmp, 'data'),
      SF_CACHE_DIR: join(tmp, 'cache'),
      SF_CONFIG_DIR: join(tmp, 'config'),
      SF_DISABLE_TELEMETRY: 'true',
      SF_AUTOUPDATE_DISABLE: 'true',
      SF_SKIP_NEW_VERSION_CHECK: 'true',
    };
    // Settings of the test runner must not reach the installed plugin.
    for (const name of ['NODE_OPTIONS', 'NODE_ENV', 'TS_NODE_PROJECT', 'NODE_V8_COVERAGE']) delete env[name];
    await Promise.all(['data', 'cache', 'config'].map((name) => mkdir(join(tmp, name))));

    // Without the scripts, because `postpack` deletes `lib` while other tests may use it.
    const packed = JSON.parse(run(`npm pack --ignore-scripts --json --pack-destination "${tmp}"`, root)) as
      PackResult[] | Record<string, PackResult>;
    [pack] = Object.values(packed);
    const tarball = join(tmp, pack.filename.replace('@', '').replace('/', '-'));
    const url = `file:${tarball.replaceAll('\\', '/')}`;
    // The tarball is not signed, and the CLI would ask for confirmation.
    await writeFile(join(tmp, 'config', 'unsignedPluginAllowList.json'), JSON.stringify([url]));
    // Not started in `tmp`, because a remaining background process of the CLI would lock it on Windows.
    run(`sf plugins install "${url}"`, root);
    pluginDir = join(tmp, 'data', 'node_modules', ...pluginName.split('/'));

    project = join(tmp, 'project');
    await mkdir(join(project, 'force-app/main/default/classes'), { recursive: true });
    git('init', '-q');
    git('config', 'user.name', 'Package Test');
    git('config', 'user.email', 'package@example.com');
    git('config', 'commit.gpgsign', 'false');
    git('config', 'core.autocrlf', 'false');
    await writeFile(
      join(project, 'sfdx-project.json'),
      JSON.stringify({ packageDirectories: [{ path: 'force-app', default: true }], sourceApiVersion: '62.0' }),
    );
    await Promise.all(['Unchanged', 'Changed', 'Deleted'].map((name) => writeClass(name)));
    git('add', '-A');
    git('commit', '-q', '-m', 'first');
    await writeClass('Changed', ' Integer value; ');
    git('rm', '-q', classFile('Deleted'), `${classFile('Deleted')}-meta.xml`);
    git('add', '-A');
    git('commit', '-q', '-m', 'second');
  });

  after(async () => {
    try {
      if (tmp) await rm(tmp, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    } catch (error) {
      // A directory left in the temp folder is no reason to fail.
      if ((error as NodeJS.ErrnoException).code !== 'EBUSY') throw error;
    }
  });

  it('packs only the needed files of the bundled dependencies', () => {
    const files = pack.files.map(({ path }) => path);
    expect(files).to.include.members(['lib/index.js', 'messages/gitdiff.md', 'node_modules/isomorphic-git/index.cjs']);
    // Exactly what `index.cjs` of isomorphic-git loads. The patch removes the dependencies it does not need.
    const bundled = new Set(files.flatMap((file) => /^node_modules\/((?:@[^/]+\/)?[^/]+)/.exec(file)?.[1] ?? []));
    expect([...bundled].toSorted()).to.deep.equal([
      'async-lock',
      'clean-git-ref',
      'crc-32',
      'diff3',
      'ignore',
      'isomorphic-git',
      'pify',
    ]);
    expect(files.filter((file) => /^node_modules\/isomorphic-git\/.*(\.map|\.umd\.min\.js)$/.test(file))).to.deep.equal(
      [],
    );
    expect(pack.size, 'tarball size').to.be.lessThan(1_000_000);
  });

  it('installs the patched isomorphic-git', async () => {
    const file = join('node_modules', 'isomorphic-git', 'index.cjs');
    const [installed, patched] = await Promise.all([
      readFile(join(pluginDir, file), 'utf8'),
      readFile(join(root, file), 'utf8'),
    ]);
    expect(installed === patched, 'installed isomorphic-git differs from the patched one').to.equal(true);
  });

  it('creates the manifests for two commits', async () => {
    const { manifest, destructive } = await diff('commits', 'HEAD~1', 'HEAD');
    expect(manifest).to.include('<members>Changed</members>').and.not.include('Unchanged');
    expect(destructive).to.include('<members>Deleted</members>');
  });

  it('creates the manifest for the working tree', async () => {
    await writeClass('Added');
    await writeClass('Changed', ' String value; ');
    const { manifest, destructive } = await diff('worktree', 'HEAD');
    expect(manifest).to.include('<members>Added</members>').and.include('<members>Changed</members>');
    expect(manifest).to.not.include('Unchanged');
    expect(destructive).to.equal('');
  });

  it('runs with the patched index refresh', async () => {
    const file = classFile('Unchanged');
    git('update-index', '--assume-unchanged', file);
    await utimes(join(project, file), 946_684_800, 946_684_800);
    await diff('refresh', 'HEAD');
    expect((await stat(join(project, file))).mtimeMs).to.equal(946_684_800_000);
    // The new timestamp proves that the entry was rewritten, unpatched versions drop the flag then.
    expect(git('ls-files', '--debug', file)).to.match(/mtime: 946684800:0/);
    expect(git('ls-files', '-v', file)).to.equal(`h ${file}\n`);
  });
});
