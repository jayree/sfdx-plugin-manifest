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
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs, { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import git, { StatusRow } from 'isomorphic-git';
import { afterEach, describe, it } from 'mocha';
import { GitRepo } from '../../../../src/SDR-extra/shared/local/localGitRepo.js';

const rows: StatusRow[] = [
  ['force-app/main/default/classes/Added.cls', 0, 2, 0],
  ['force-app/main/default/classes/Modified.cls', 1, 2, 1],
  ['force-app/main/default/classes/Deleted.cls', 1, 0, 1],
  ['force-app/main/default/classes/Unchanged.cls', 1, 1, 1],
];

const writeApexClass = async (filepath: string, body: string): Promise<void> => {
  await mkdir(join(filepath, '..'), { recursive: true });
  await writeFile(filepath, body);
};

const initGitRepo = async (): Promise<string> => {
  const dir = await mkdtemp(join(tmpdir(), 'sfdx-plugin-manifest-local-repo-'));
  await git.init({ fs, dir });
  return dir;
};

const symlinkDirectory = (target: string, linkPath: string): Promise<void> =>
  symlink(target, linkPath, process.platform === 'win32' ? 'junction' : 'dir');

const commitFile = async (dir: string, filepath: string, body: string, message: string): Promise<string> => {
  await writeApexClass(join(dir, filepath), body);
  await git.add({ fs, dir, filepath });
  return git.commit({
    fs,
    dir,
    author: { name: 'Unit Test', email: 'unit@example.com' },
    message,
  });
};

describe('GitRepo', () => {
  it('reuses one instance per directory', () => {
    const dir = join(tmpdir(), 'sfdx-plugin-manifest-local-repo-instance');

    assert.equal(GitRepo.getInstance({ dir }), GitRepo.getInstance({ dir }));
  });

  it('returns an empty ref for undefined single refs', async () => {
    const repo = GitRepo.getInstance({ dir: join(tmpdir(), 'sfdx-plugin-manifest-local-repo-empty-ref') });

    assert.equal(await repo.resolveSingleRefString(undefined), '');
  });

  it('hashes blob content', async () => {
    const repo = GitRepo.getInstance({ dir: join(tmpdir(), 'sfdx-plugin-manifest-local-repo-hash') });

    assert.equal(await repo.hashBlob(Buffer.from('hello')), 'b6fc4c620b67d95f953a5c1c1230aaab5db5a1b0');
  });

  it('classifies added, modified, and deleted status rows', () => {
    const repo = GitRepo.getInstance({ dir: join(tmpdir(), 'sfdx-plugin-manifest-local-repo-status') });
    Object.assign(repo, { status: rows });

    assert.deepEqual(repo.getAdds(), [rows[0]]);
    assert.deepEqual(repo.getAddFilenames(), ['force-app/main/default/classes/Added.cls']);
    assert.deepEqual(repo.getModifies(), [rows[1]]);
    assert.deepEqual(repo.getModifyFilenames(), ['force-app/main/default/classes/Modified.cls']);
    assert.deepEqual(repo.getDeletes(), [rows[2]]);
    assert.deepEqual(repo.getDeleteFilenames(), ['force-app/main/default/classes/Deleted.cls']);
  });

  it('lists and reads working tree files when no git ref is provided', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'sfdx-plugin-manifest-local-repo-'));
    const filepath = join(dir, 'metadata.txt');
    await writeFile(filepath, 'metadata');
    const repo = GitRepo.getInstance({ dir });

    assert.deepEqual(await repo.listFiles(''), [filepath]);
    assert.deepEqual(await repo.readBlob(filepath), await readFile(filepath));
  });

  it('throws on ambiguous multi-ref strings', async () => {
    const repo = GitRepo.getInstance({ dir: join(tmpdir(), 'sfdx-plugin-manifest-local-repo-ambiguous') });

    await assert.rejects(
      async () => repo.resolveMultiRefString('main..HEAD..extra'),
      /Ambiguous arguments: main\.\.HEAD\.\.extra/,
    );
    await assert.rejects(
      async () => repo.resolveMultiRefString('main....HEAD'),
      /Ambiguous arguments: main\.\.\.\.HEAD/,
    );
  });

  it('lists only the package directories of the working tree', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'sfdx-plugin-manifest-local-repo-'));
    const filepath = join(dir, 'force-app', 'classes', 'MyClass.cls');
    await writeApexClass(filepath, 'public class MyClass {}');
    await writeApexClass(join(dir, 'node_modules', 'some-package', 'index.js'), '');
    const repo = GitRepo.getInstance({
      dir,
      packageDirs: ['force-app', 'missing'].map((name) => ({ name, path: name, fullPath: join(dir, name) })),
    });

    assert.deepEqual((await repo.listFiles('')).toSorted(), [join(dir, 'force-app', 'classes'), filepath]);
  });

  it('resolves both refs of a range', async () => {
    const dir = await initGitRepo();
    const base = await commitFile(dir, 'file.txt', 'base', 'base');
    await git.tag({ fs, dir, ref: '1.0.0' });
    await git.branch({ fs, dir, ref: 'release/1.1' });
    const main = await commitFile(dir, 'file.txt', 'main', 'main');
    const mainBranch = (await git.currentBranch({ fs, dir }))!;
    await git.checkout({ fs, dir, ref: 'release/1.1' });
    const release = await commitFile(dir, 'file.txt', 'release', 'release');
    const repo = GitRepo.getInstance({ dir });

    for (const [range, ref1, ref2] of [
      ['1.0.0', base, ''],
      ['1.0.0..release/1.1', base, release],
      [`${mainBranch}..release/1.1`, main, release],
      // Three dots start at the merge base
      [`${mainBranch}...release/1.1`, base, release],
      ['1.0.0...HEAD', base, release],
      ['HEAD~1...HEAD', base, release],
      // An omitted ref is HEAD
      ['1.0.0..', base, release],
      [`..${mainBranch}`, release, main],
    ]) {
      // eslint-disable-next-line no-await-in-loop
      assert.deepEqual(await repo.resolveMultiRefString(range), { ref1, ref2 }, range);
    }
  });

  it('rejects a three dot range of unrelated histories', async () => {
    const dir = await initGitRepo();
    const first = await commitFile(dir, 'file.txt', 'first', 'first');
    const unrelated = await git.commit({
      fs,
      dir,
      author: { name: 'Unit Test', email: 'unit@example.com' },
      message: 'unrelated',
      parent: [],
      ref: 'refs/heads/unrelated',
    });
    const repo = GitRepo.getInstance({ dir });

    await assert.rejects(async () => repo.resolveMultiRefString(`${first}...${unrelated}`), /no merge base/);
  });

  it('emits warnings for status rows that need user attention', async () => {
    const repo = GitRepo.getInstance({ dir: join(tmpdir(), 'sfdx-plugin-manifest-local-repo-warnings') });
    const stagedPath = join('force-app', 'main', 'default', 'classes', 'Staged.cls');
    const untrackedPath = join('force-app', 'main', 'default', 'classes', 'Untracked.cls');
    const warnings: string[] = [];
    Object.assign(repo, {
      status: [
        ['force-app/main/default/classes/Staged.cls', 0, 2, 3],
        ['force-app/main/default/classes/Untracked.cls', 0, 2, 0],
      ] satisfies StatusRow[],
      lifecycle: {
        emitWarning: async (message: string): Promise<void> => {
          warnings.push(message);
        },
      },
    });

    await repo.emitStatusWarnings();

    assert.deepEqual(warnings, [
      `The staged file with unstaged changes ${stagedPath} was processed.`,
      `The untracked file ${untrackedPath} was processed.`,
    ]);
  });

  it('returns without warnings when no status rows need user attention', async () => {
    const repo = GitRepo.getInstance({ dir: join(tmpdir(), 'sfdx-plugin-manifest-local-repo-no-warnings') });
    const warnings: string[] = [];
    Object.assign(repo, {
      status: [['force-app/main/default/classes/Unchanged.cls', 1, 1, 1]] satisfies StatusRow[],
      lifecycle: {
        emitWarning: async (message: string): Promise<void> => {
          warnings.push(message);
        },
      },
    });

    await repo.emitStatusWarnings();

    assert.deepEqual(warnings, []);
  });

  it('emits ignored and unstaged status warnings', async () => {
    const repo = GitRepo.getInstance({ dir: join(tmpdir(), 'sfdx-plugin-manifest-local-repo-more-warnings') });
    const stagedIgnoredPath = join('force-app', 'main', 'default', 'classes', 'StagedIgnored.cls');
    const unstagedPath = join('force-app', 'main', 'default', 'classes', 'Unstaged.cls');
    const warnings: string[] = [];
    Object.assign(repo, {
      status: [
        ['force-app/main/default/classes/StagedIgnored.cls', 1, 1, 3],
        ['force-app/main/default/classes/Unstaged.cls', 1, 0, 1],
      ] satisfies StatusRow[],
      lifecycle: {
        emitWarning: async (message: string): Promise<void> => {
          warnings.push(message);
        },
      },
    });

    await repo.emitStatusWarnings();

    assert.deepEqual(warnings, [
      `The staged file with unstaged changes ${stagedIgnoredPath} was ignored.`,
      `The unstaged file ${unstagedPath} was processed.`,
    ]);
  });

  it('resolves refs with parent operators from commit history', async () => {
    const dir = await initGitRepo();
    const firstCommit = await commitFile(
      dir,
      'force-app/main/default/classes/First.cls',
      'public class First {}',
      'first commit',
    );
    const secondCommit = await commitFile(
      dir,
      'force-app/main/default/classes/Second.cls',
      'public class Second {}',
      'second commit',
    );
    const repo = GitRepo.getInstance({ dir });

    assert.equal(await repo.resolveSingleRefString('HEAD'), secondCommit);
    assert.equal(await repo.resolveSingleRefString('HEAD~1'), firstCommit);
    assert.equal(await repo.resolveSingleRefString('HEAD^'), firstCommit);
  });

  it('resolves refs with explicit parent and ancestor counts', async () => {
    const dir = await initGitRepo();
    const firstCommit = await commitFile(
      dir,
      'force-app/main/default/classes/First.cls',
      'public class First {}',
      'first commit',
    );
    await commitFile(dir, 'force-app/main/default/classes/Second.cls', 'public class Second {}', 'second commit');
    await commitFile(dir, 'force-app/main/default/classes/Third.cls', 'public class Third {}', 'third commit');
    const repo = GitRepo.getInstance({ dir });

    assert.equal(await repo.resolveSingleRefString('HEAD~2'), firstCommit);
    await assert.rejects(
      async () => repo.resolveSingleRefString('HEAD^2'),
      /ambiguous argument 'HEAD\^2': unknown revision or path not in the working tree\./,
    );
  });

  it('resolves ancestor counts like Git', async () => {
    const dir = await initGitRepo();
    const commits: string[] = [];
    for (let i = 0; i < 13; i++) {
      // eslint-disable-next-line no-await-in-loop
      commits.unshift(await commitFile(dir, 'force-app/file.txt', `revision ${i}`, `commit ${i}`));
    }
    const repo = GitRepo.getInstance({ dir });

    assert.equal(await repo.resolveSingleRefString('HEAD~10'), commits[10]);
    assert.equal(await repo.resolveSingleRefString('HEAD~12'), commits[12]);
    assert.equal(await repo.resolveSingleRefString('HEAD~10^'), commits[11]);
    assert.equal(await repo.resolveSingleRefString('HEAD~0'), commits[0]);
    assert.equal(await repo.resolveSingleRefString('HEAD^0~2'), commits[2]);
    assert.deepEqual(await repo.resolveMultiRefString('HEAD~11..HEAD~1'), { ref1: commits[11], ref2: commits[1] });
    // Older than the first commit
    for (const ref of ['HEAD~13', 'HEAD~14', 'HEAD~20', 'HEAD~12^^']) {
      // eslint-disable-next-line no-await-in-loop
      await assert.rejects(async () => repo.resolveSingleRefString(ref), /ambiguous argument/, ref);
    }
  });

  it('throws a helpful error when a ref cannot be resolved', async () => {
    const dir = await initGitRepo();
    const repo = GitRepo.getInstance({ dir });

    await assert.rejects(
      async () => repo.resolveSingleRefString('missing-ref'),
      /ambiguous argument 'missing-ref': unknown revision or path not in the working tree\./,
    );
  });

  it('filters getStatus results to package source files', async () => {
    const dir = await initGitRepo();
    await commitFile(dir, 'force-app/main/default/classes/Tracked.cls', 'public class Tracked {}', 'initial commit');
    await writeApexClass(
      join(dir, 'force-app', 'main', 'default', 'classes', 'Tracked.cls'),
      'public class Tracked2 {}',
    );
    await writeFile(join(dir, 'force-app', '.hidden'), 'hidden');
    await mkdir(join(dir, 'force-app', 'node_modules', 'pkg'), { recursive: true });
    await writeFile(join(dir, 'force-app', 'node_modules', 'pkg', 'ignored.js'), 'ignored');
    await mkdir(join(dir, 'force-app', 'main', 'default', 'lwc', 'cmp', '__tests__'), { recursive: true });
    await writeFile(join(dir, 'force-app', 'main', 'default', 'lwc', 'cmp', '__tests__', 'cmp.test.js'), 'ignored');
    await writeFile(join(dir, 'force-app', '.gitignore'), 'ignored');
    await writeFile(join(dir, 'outside.txt'), 'outside');
    const repo = GitRepo.getInstance({
      dir,
      packageDirs: [{ name: 'force-app', path: 'force-app', fullPath: join(dir, 'force-app') }],
    });

    const status = await repo.getStatus('HEAD');

    assert.deepEqual(status, [[join(dir, 'force-app', 'main', 'default', 'classes', 'Tracked.cls'), 1, 2, 1]]);
  });

  describe('symlinked packageDirectory', () => {
    let projectDir: string | undefined;

    afterEach(async () => {
      if (projectDir) await rm(projectDir, { recursive: true, force: true });
      projectDir = undefined;
    });

    it('detects files inside a symlinked packageDirectory root', async () => {
      projectDir = await initGitRepo();
      const realDir = join(projectDir, 'actual');
      await mkdir(join(realDir, 'main', 'default', 'classes'), { recursive: true });
      await writeFile(join(realDir, 'main', 'default', 'classes', 'Foo.cls'), 'public class Foo {}');
      await symlinkDirectory(realDir, join(projectDir, 'force-app'));
      const repo = GitRepo.getInstance({
        dir: projectDir,
        packageDirs: [{ name: 'force-app', path: 'force-app', fullPath: join(projectDir, 'force-app') }],
      });

      const status = await repo.getStatus('HEAD');

      assert.ok(status.some(([filepath]) => filepath.includes('Foo.cls')));
    });

    it('survives a symlink cycle inside a packageDirectory', async () => {
      projectDir = await initGitRepo();
      const classesDir = join(projectDir, 'force-app', 'main', 'default', 'classes');
      await mkdir(classesDir, { recursive: true });
      await writeFile(join(classesDir, 'Real.cls'), 'public class Real {}');
      await symlinkDirectory(join(projectDir, 'force-app'), join(projectDir, 'force-app', 'cycle'));
      const repo = GitRepo.getInstance({
        dir: projectDir,
        packageDirs: [{ name: 'force-app', path: 'force-app', fullPath: join(projectDir, 'force-app') }],
      });

      const status = await repo.getStatus('HEAD');

      assert.ok(status.some(([filepath]) => filepath.includes('Real.cls')));
    });

    it('survives a dangling symlink inside a packageDirectory', async () => {
      projectDir = await initGitRepo();
      const classesDir = join(projectDir, 'force-app', 'main', 'default', 'classes');
      await mkdir(classesDir, { recursive: true });
      await writeFile(join(classesDir, 'Real.cls'), 'public class Real {}');
      await symlink('non-existent-target', join(projectDir, 'force-app', 'dangling'), 'file');
      const repo = GitRepo.getInstance({
        dir: projectDir,
        packageDirs: [{ name: 'force-app', path: 'force-app', fullPath: join(projectDir, 'force-app') }],
      });

      const status = await repo.getStatus('HEAD');

      assert.ok(status.some(([filepath]) => filepath.includes('Real.cls')));
    });

    it('detects files with a symlink in the packageDirectory path', async () => {
      projectDir = await initGitRepo();
      const targetDir = join(projectDir, 'shared-lib', 'force-app', 'main', 'default', 'classes');
      await mkdir(targetDir, { recursive: true });
      await writeFile(join(targetDir, 'Linked.cls'), 'public class Linked {}');
      await mkdir(join(projectDir, 'links'));
      await symlinkDirectory(join('..', 'shared-lib'), join(projectDir, 'links', 'shared-lib'));
      const packagePath = join('links', 'shared-lib', 'force-app');
      const repo = GitRepo.getInstance({
        dir: projectDir,
        packageDirs: [{ name: packagePath, path: packagePath, fullPath: join(projectDir, packagePath) }],
      });

      const status = await repo.getStatus('HEAD');

      assert.ok(status.some(([filepath]) => filepath.includes('Linked.cls')));
    });
  });

  it('does not read files that are unchanged according to the index of Git', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'sfdx-plugin-manifest-local-repo-'));
    const filepath = join(dir, 'force-app', 'MyClass.cls');
    const runGit = (...args: string[]): string => execFileSync('git', args, { cwd: dir, encoding: 'utf8' });
    const originalReadFile = fs.readFile;
    const readFiles: unknown[] = [];

    try {
      await git.init({ fs, dir });
      await commitFile(dir, 'force-app/MyClass.cls', 'public class MyClass {}', 'initial commit');
      // On Windows, the time of the last change now differs from the creation time.
      await fs.utimes(filepath, 946_684_800, 946_684_800);
      runGit('add', '--refresh', '.');
      assert.match(runGit('ls-files', '--debug'), /mtime: 946684800:0/);

      // GitRepo copies the functions of this object when it is created.
      fs.readFile = (async (...args: Parameters<typeof fs.readFile>) => {
        readFiles.push(args[0]);
        return originalReadFile(...args);
      }) as typeof fs.readFile;
      const repo = GitRepo.getInstance({
        dir,
        packageDirs: [{ name: 'force-app', path: 'force-app', fullPath: join(dir, 'force-app') }],
      });
      Object.assign(repo, { lifecycle: { emitWarning: async (): Promise<void> => {} } });

      assert.deepEqual(await repo.getStatus('HEAD'), [[filepath, 1, 1, 1]]);
      assert.deepEqual(
        readFiles.filter((file) => typeof file === 'string' && file.endsWith('.cls')),
        [],
      );
    } finally {
      fs.readFile = originalReadFile;
      await rm(dir, { recursive: true, force: true });
    }
  });

  it('removes files detected as moved and emits the move warning', async () => {
    const dir = await initGitRepo();
    const oldPath = join(dir, 'force-app', 'main', 'default', 'classes', 'MyClass.cls');
    const newPath = join(dir, 'force-app', 'other', 'default', 'classes', 'MyClass.cls');
    const body = 'public class MyClass {}';
    await commitFile(dir, 'force-app/main/default/classes/MyClass.cls', body, 'initial commit');
    await git.setConfig({ fs, dir, path: 'core.autocrlf', value: 'input' });
    await rm(oldPath);
    await writeApexClass(newPath, body);
    const warnings: string[] = [];
    const repo = GitRepo.getInstance({
      dir,
      packageDirs: [{ name: 'force-app', path: 'force-app', fullPath: join(dir, 'force-app') }],
    });
    Object.assign(repo, {
      lifecycle: {
        emitWarning: async (message: string): Promise<void> => {
          warnings.push(message);
        },
      },
    });

    const status = await repo.getStatus('HEAD');

    assert.deepEqual(status, []);
    assert.deepEqual(warnings, [`The file ${oldPath} moved to ${newPath} was ignored.`]);
  });

  it('detects moves between two commits from the content of these commits', async () => {
    const dir = await initGitRepo();
    const classes = join('force-app', 'main', 'default', 'classes');
    const other = join('force-app', 'other', 'default', 'classes');
    const move = async (name: string, body: string): Promise<void> => {
      await rm(join(dir, classes, name));
      await git.remove({ fs, dir, filepath: `force-app/main/default/classes/${name}` });
      await writeApexClass(join(dir, other, name), body);
      await git.add({ fs, dir, filepath: `force-app/other/default/classes/${name}` });
    };
    await commitFile(dir, 'force-app/main/default/classes/Moved.cls', 'public class Moved {}', 'first class');
    const ref1 = await commitFile(
      dir,
      'force-app/main/default/classes/Changed.cls',
      'public class Changed {}',
      'second class',
    );
    await move('Moved.cls', 'public class Moved {}');
    await move('Changed.cls', 'public class Changed { void changed() {} }');
    const ref2 = await commitFile(dir, 'README.md', 'moved', 'move the classes');
    // Neither HEAD nor the working tree has the files of the compared commits any more.
    await rm(join(dir, other), { recursive: true });
    await git.remove({ fs, dir, filepath: 'force-app/other/default/classes/Moved.cls' });
    await git.remove({ fs, dir, filepath: 'force-app/other/default/classes/Changed.cls' });
    await commitFile(dir, 'README.md', 'removed', 'remove the classes');
    await git.setConfig({ fs, dir, path: 'core.autocrlf', value: 'input' });
    const warnings: string[] = [];
    const repo = GitRepo.getInstance({
      dir,
      packageDirs: [{ name: 'force-app', path: 'force-app', fullPath: join(dir, 'force-app') }],
    });
    Object.assign(repo, {
      lifecycle: {
        emitWarning: async (message: string): Promise<void> => {
          warnings.push(message);
        },
      },
    });

    const status = await repo.getStatus(ref1, ref2);

    assert.deepEqual(status, [[join(dir, other, 'Changed.cls'), 0, 2, 2]]);
    assert.deepEqual(warnings, [
      `The file ${join(dir, classes, 'Moved.cls')} moved to ${join(dir, other, 'Moved.cls')} was ignored.`,
      `The file ${join(dir, classes, 'Changed.cls')} moved to ${join(dir, other, 'Changed.cls')} and modified was processed.`,
    ]);
  });

  it('removes source behavior option beta metadata xml moves', async () => {
    const dir = await initGitRepo();
    const oldPath = join(dir, 'force-app', 'main', 'default', 'objects', 'Account.object-meta.xml');
    const newPath = join(dir, 'force-app', 'main', 'default', 'objects', 'Account', 'Account.object-meta.xml');
    const metadataXml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">',
      '    <label>Account</label>',
      '</CustomObject>',
    ].join('\n');
    await commitFile(dir, 'force-app/main/default/objects/Account.object-meta.xml', metadataXml, 'initial commit');
    await git.setConfig({ fs, dir, path: 'core.autocrlf', value: 'input' });
    await rm(oldPath);
    await writeApexClass(newPath, metadataXml);
    const warnings: string[] = [];
    const repo = GitRepo.getInstance({
      dir,
      packageDirs: [{ name: 'force-app', path: 'force-app', fullPath: join(dir, 'force-app') }],
    });
    Object.assign(repo, {
      lifecycle: {
        emitWarning: async (message: string): Promise<void> => {
          warnings.push(message);
        },
      },
    });

    const status = await repo.getStatus('HEAD');

    assert.deepEqual(status, []);
    assert.deepEqual(warnings, [`The file ${oldPath} moved to ${newPath} was ignored.`]);
  });

  it('warns when core.autocrlf is configured outside the local git config', async () => {
    const dir = await initGitRepo();
    const globalConfig = join(dir, 'global.gitconfig');
    const previousGlobalConfig = process.env.GIT_CONFIG_GLOBAL;
    const previousNoSystemConfig = process.env.GIT_CONFIG_NOSYSTEM;
    const warnings: string[] = [];
    await writeFile(globalConfig, '[core]\n\tautocrlf = true\n');
    process.env.GIT_CONFIG_GLOBAL = globalConfig;
    process.env.GIT_CONFIG_NOSYSTEM = 'true';
    const repo = GitRepo.getInstance({ dir });
    Object.assign(repo, {
      lifecycle: {
        emitWarning: async (message: string): Promise<void> => {
          warnings.push(message);
        },
      },
    });

    try {
      await (repo as unknown as { checkLocalGitAutocrlfConfig: () => Promise<void> }).checkLocalGitAutocrlfConfig();
    } finally {
      if (previousGlobalConfig === undefined) {
        delete process.env.GIT_CONFIG_GLOBAL;
      } else {
        process.env.GIT_CONFIG_GLOBAL = previousGlobalConfig;
      }
      if (previousNoSystemConfig === undefined) {
        delete process.env.GIT_CONFIG_NOSYSTEM;
      } else {
        process.env.GIT_CONFIG_NOSYSTEM = previousNoSystemConfig;
      }
    }

    assert.deepEqual(warnings, [
      `You have currently set core.autocrlf to true in ${globalConfig}. To optimize performance, please execute 'git config --local core.autocrlf true'.`,
    ]);
  });

  it('does not warn when core.autocrlf is configured locally', async () => {
    const dir = await initGitRepo();
    const warnings: string[] = [];
    await git.setConfig({ fs, dir, path: 'core.autocrlf', value: 'input' });
    const repo = GitRepo.getInstance({ dir });
    Object.assign(repo, {
      lifecycle: {
        emitWarning: async (message: string): Promise<void> => {
          warnings.push(message);
        },
      },
    });

    await (repo as unknown as { checkLocalGitAutocrlfConfig: () => Promise<void> }).checkLocalGitAutocrlfConfig();

    assert.deepEqual(warnings, []);
  });

  it('does not warn when core.autocrlf is not configured', async () => {
    const dir = await initGitRepo();
    const previousGlobalConfig = process.env.GIT_CONFIG_GLOBAL;
    const previousNoSystemConfig = process.env.GIT_CONFIG_NOSYSTEM;
    const warnings: string[] = [];
    const repo = GitRepo.getInstance({ dir });
    Object.assign(repo, {
      lifecycle: {
        emitWarning: async (message: string): Promise<void> => {
          warnings.push(message);
        },
      },
    });

    try {
      process.env.GIT_CONFIG_GLOBAL = join(dir, 'missing-global.gitconfig');
      process.env.GIT_CONFIG_NOSYSTEM = 'true';
      await (repo as unknown as { checkLocalGitAutocrlfConfig: () => Promise<void> }).checkLocalGitAutocrlfConfig();
    } finally {
      if (previousGlobalConfig === undefined) {
        delete process.env.GIT_CONFIG_GLOBAL;
      } else {
        process.env.GIT_CONFIG_GLOBAL = previousGlobalConfig;
      }
      if (previousNoSystemConfig === undefined) {
        delete process.env.GIT_CONFIG_NOSYSTEM;
      } else {
        process.env.GIT_CONFIG_NOSYSTEM = previousNoSystemConfig;
      }
    }

    assert.deepEqual(warnings, []);
  });
});
