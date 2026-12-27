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
// https://github.com/forcedotcom/source-tracking/blob/main/src/shared/local/localShadowRepo.ts
import util from 'node:util';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs/promises';
import { execSync } from 'node:child_process';
import git, { readBlob as _readBlob, listFiles as _listFiles, } from 'isomorphic-git';
import { Lifecycle, SfError } from '@salesforce/core';
import { RegistryAccess } from '@salesforce/source-deploy-retrieve';
import { excludeLwcLocalOnlyTest, folderContainsPath } from '@salesforce/source-tracking/lib/shared/functions.js';
import { HEAD, WORKDIR, IS_WINDOWS, ensurePosix, toFilenames, } from '@salesforce/source-tracking/lib/shared/local/functions.js';
import { getMatches } from '@salesforce/source-tracking/lib/shared/local/moveDetection.js';
import { parseMetadataXml } from '@salesforce/source-deploy-retrieve/lib/src/utils/index.js';
import { statusMatrix } from '../../api/statusMatrix.js';
import { filenameMatchesToMap, getLogMessage } from './moveDetection.js';
const ensureWindows = (filepath) => path.win32.normalize(filepath);
const splitTimestamp = (timestamp) => {
    const nanosecondsPerSecond = 1000000000n;
    const remainder = timestamp % nanosecondsPerSecond;
    const nanoseconds = remainder < 0n ? remainder + nanosecondsPerSecond : remainder;
    return [Number((timestamp - nanoseconds) / nanosecondsPerSecond), Number(nanoseconds)];
};
const toGitStats = (stats) => {
    // Match the index's seconds and nanoseconds without rounding through float milliseconds.
    // Git for Windows stores the creation time as ctime, Node.js reports the time of the last change there. With the latter,
    // files changed after their creation never match the index that Git wrote, and are read again.
    const [ctimeSeconds, ctimeNanoseconds] = splitTimestamp(IS_WINDOWS ? stats.birthtimeNs : stats.ctimeNs);
    const [mtimeSeconds, mtimeNanoseconds] = splitTimestamp(stats.mtimeNs);
    return {
        ctimeSeconds,
        ctimeNanoseconds,
        mtimeSeconds,
        mtimeNanoseconds,
        dev: Number(BigInt.asUintN(32, stats.dev)),
        ino: Number(BigInt.asUintN(32, stats.ino)),
        mode: Number(stats.mode),
        uid: Number(stats.uid),
        gid: Number(stats.gid),
        size: Number(stats.size),
        isDirectory: () => stats.isDirectory(),
        isFile: () => stats.isFile(),
        isSymbolicLink: () => stats.isSymbolicLink(),
    };
};
const createSymlinkAwareFs = (projectPath, packageDirs) => {
    const resolvedProjectPath = path.resolve(projectPath);
    return {
        ...fs,
        lstat: async (filepath) => {
            const lstats = await fs.lstat(filepath, { bigint: true });
            if (!lstats.isSymbolicLink())
                return toGitStats(lstats);
            const relativePath = path.relative(resolvedProjectPath, path.resolve(filepath));
            const packageRelativePath = IS_WINDOWS ? ensurePosix(relativePath) : relativePath;
            if (!packageDirs.some((packageDir) => packageDir === packageRelativePath || packageDir.startsWith(`${packageRelativePath}/`))) {
                return toGitStats(lstats);
            }
            try {
                const stats = await fs.stat(filepath, { bigint: true });
                return toGitStats(stats.isDirectory() ? stats : lstats);
            }
            catch (error) {
                if (error instanceof Error && 'code' in error && (error.code === 'ENOENT' || error.code === 'ELOOP')) {
                    return toGitStats(lstats);
                }
                throw error;
            }
        },
    };
};
const parseGitConfigOriginFile = (origin) => {
    const file = origin.startsWith('file:') ? origin.slice('file:'.length) : origin.split(':').slice(1).join(':');
    return file.startsWith('"') && file.endsWith('"') ? file.slice(1, -1).replaceAll('\\\\', '\\') : file;
};
export const STAGE = 3;
const redirectToCliRepoError = (e) => {
    if (e instanceof git.Errors.InternalError) {
        const error = new SfError(`An internal error caused this command to fail. isomorphic-git error:${os.EOL}${e.data.message}`, e.name);
        throw error;
    }
    throw e;
};
export class GitRepo {
    static instanceMap = new Map();
    dir;
    packageDirs;
    gitFs;
    status;
    cache;
    lifecycle = Lifecycle.getInstance();
    registry;
    constructor(options) {
        this.dir = options.dir;
        this.packageDirs = options.packageDirs?.map(packageDirToRelativePosixPath(options.dir)) ?? [];
        this.gitFs = createSymlinkAwareFs(this.dir, this.packageDirs);
        this.registry = options.registry ?? new RegistryAccess();
        this.cache = {};
    }
    static getInstance(options) {
        if (!GitRepo.instanceMap.has(options.dir)) {
            const newInstance = new GitRepo(options);
            GitRepo.instanceMap.set(options.dir, newInstance);
        }
        else if (options.packageDirs) {
            GitRepo.instanceMap.get(options.dir)?.setPackageDirs(options.packageDirs);
        }
        return GitRepo.instanceMap.get(options.dir);
    }
    async resolveRef(ref) {
        return ref ? git.resolveRef({ fs, dir: this.dir, ref }) : undefined;
    }
    async getConfig(p) {
        return (await git.getConfig({ fs, dir: this.dir, path: p }));
    }
    // eslint-disable-next-line class-methods-use-this
    async hashBlob(object) {
        return (await git.hashBlob({ object })).oid;
    }
    async listFiles(ref) {
        const files = ref
            ? await _listFiles({ fs, dir: this.dir, ref, cache: this.cache })
            : await this.listWorkingTreeFiles();
        const normalize = IS_WINDOWS ? ensureWindows : (p) => p;
        return files.map((p) => normalize(path.join(this.dir, p)));
    }
    async readBlob(filepath, oid) {
        const relativePath = IS_WINDOWS
            ? ensurePosix(path.relative(this.dir, filepath))
            : path.relative(this.dir, filepath);
        return oid
            ? Buffer.from((await _readBlob({ fs, dir: this.dir, oid, filepath: relativePath, cache: this.cache })).blob)
            : fs.readFile(filepath);
    }
    async readOid(filepath, oid) {
        const relativePath = IS_WINDOWS
            ? ensurePosix(path.relative(this.dir, filepath))
            : path.relative(this.dir, filepath);
        const { oid: blobOid } = await _readBlob({
            fs,
            dir: this.dir,
            oid,
            filepath: relativePath,
            cache: this.cache,
        });
        return blobOid;
    }
    async resolveMultiRefString(ref) {
        // A name can contain single dots, but not two in a row.
        const [from, to, ...rest] = ref.split(/\.{2,}/);
        if (rest.length || ref.includes('....')) {
            throw new Error(`Ambiguous arguments: ${ref}
  See more help with --help`);
        }
        if (to === undefined) {
            return { ref1: await this.resolveSingleRefString(from), ref2: '' };
        }
        // Like Git, take HEAD for an omitted ref.
        let ref1 = await this.resolveSingleRefString(from || 'HEAD');
        const ref2 = await this.resolveSingleRefString(to || 'HEAD');
        if (ref.includes('...')) {
            const [mergeBase] = (await git.findMergeBase({
                fs,
                dir: this.dir,
                oids: [ref1, ref2],
                cache: this.cache,
            }));
            if (!mergeBase)
                throw new Error(`${ref}: no merge base`);
            ref1 = mergeBase;
        }
        return { ref1, ref2 };
    }
    async resolveSingleRefString(ref) {
        if (ref === undefined) {
            return '';
        }
        if (!['~', '^'].some((el) => ref.includes(el))) {
            return (await this.getCommitLog(ref)).oid;
        }
        const unknownRevision = new Error(`ambiguous argument '${ref}': unknown revision or path not in the working tree.`);
        const firstIndex = ref.search(/[~^]/);
        const operators = ref.substring(firstIndex);
        if (!/^([~^]\d*)+$/.test(operators))
            throw unknownRevision;
        let resolvedRef = ref.substring(0, firstIndex);
        for (const [, operator, digits] of operators.matchAll(/([~^])(\d*)/g)) {
            const count = digits ? Number(digits) : 1;
            if (count === 0) {
                // eslint-disable-next-line no-await-in-loop
                resolvedRef = (await this.getCommitLog(resolvedRef)).oid;
                continue;
            }
            // `~2` is the first parent of the first parent, `^2` the second parent
            const [steps, parent] = operator === '~' ? [count, 0] : [1, count - 1];
            for (let step = 0; step < steps; step++) {
                // eslint-disable-next-line no-await-in-loop
                const next = (await this.getCommitLog(resolvedRef)).parents[parent];
                // Without a ref, the next lookup would start at HEAD again.
                if (!next)
                    throw unknownRevision;
                resolvedRef = next;
            }
        }
        return resolvedRef;
    }
    getAdds() {
        return this.status.filter((file) => file[HEAD] === 0 && file[WORKDIR] === 2);
    }
    getAddFilenames() {
        return toFilenames(this.getAdds());
    }
    getModifies() {
        return this.status.filter((file) => file[HEAD] === 1 && file[WORKDIR] === 2);
    }
    getModifyFilenames() {
        return toFilenames(this.getModifies());
    }
    getDeletes() {
        return this.status.filter((file) => file[HEAD] === 1 && file[WORKDIR] === 0);
    }
    getDeleteFilenames() {
        return toFilenames(this.getDeletes());
    }
    async getStatus(ref1, ref2) {
        await this.checkLocalGitAutocrlfConfig();
        try {
            this.status = await statusMatrix({
                fs: this.gitFs,
                dir: this.dir,
                cache: this.cache,
                ref1,
                ref2,
                filepaths: this.packageDirs,
                ignored: true,
                filter: fileFilter(this.packageDirs),
                skipUnchanged: Boolean(ref2),
            });
            // isomorphic-git stores things in unix-style tree.  Convert to windows-style if necessary
            this.status = this.status.map((row) => [
                IS_WINDOWS ? path.normalize(path.join(this.dir, row[0])) : path.join(this.dir, row[0]),
                row[HEAD],
                row[WORKDIR],
                row[STAGE],
            ]);
            await this.detectMovedFiles(ref1, ref2);
            await this.emitStatusWarnings();
        }
        catch (e) {
            redirectToCliRepoError(e);
        }
        return this.status;
    }
    async emitStatusWarnings() {
        const warningPatterns = [
            [0, 2, 3], // added, staged, with unstaged changes
            [1, 0, 3], // modified, staged, with unstaged deletion
            [1, 2, 3], // modified, staged, with unstaged changes
            [1, 1, 0], // deleted, staged, with unstaged original file
            [1, 2, 0], // deleted, staged, with unstaged changes
            [0, 0, 3], // added, staged, with unstaged deletion
            [1, 1, 3], // modified, staged, with unstaged original file
            [1, 2, 1], // modified, unstaged
            [1, 0, 1], // deleted, unstaged
            [0, 2, 0], // new, untracked
        ];
        // prettier-ignore
        const warningMessages = [
            { filter: [[0, 2, 3], [1, 0, 3], [1, 2, 3], [1, 2, 0], [0, 0, 3]], message: 'The staged file with unstaged changes %s was processed.' },
            { filter: [[1, 1, 3], [1, 1, 0]], message: 'The staged file with unstaged changes %s was ignored.' },
            { filter: [[1, 2, 1], [1, 0, 1]], message: 'The unstaged file %s was processed.' },
            { filter: [[0, 2, 0]], message: 'The untracked file %s was processed.' },
        ];
        const matchesPattern = (row, patterns) => patterns.some((pattern) => pattern.every((val, i) => val === row[i + 1]));
        const filteredRows = this.status.filter((row) => matchesPattern(row, warningPatterns));
        if (filteredRows.length === 0)
            return;
        const getWarningPromises = (warnings) => warnings.flatMap((warning) => {
            const filesToWarn = filteredRows
                .filter((row) => matchesPattern(row, warning.filter))
                .map((row) => (IS_WINDOWS ? ensureWindows(row[0]) : row[0]));
            return filesToWarn.map((file) => this.lifecycle.emitWarning(util.format(warning.message, file)));
        });
        await Promise.all(getWarningPromises(warningMessages));
    }
    async detectMovedFiles(ref1, ref2) {
        const matchingFiles = getMatches(this.status);
        if (!matchingFiles.added.size || !matchingFiles.deleted.size)
            return;
        const sourceBehaviorOptionsBetaMatches = new Map();
        for (const deletedFilePath of matchingFiles.deleted) {
            const fullName = parseMetadataXml(deletedFilePath)?.fullName;
            if (fullName) {
                const addedFilePath = path.join(path.dirname(deletedFilePath), fullName, path.basename(deletedFilePath));
                if (matchingFiles.added.has(addedFilePath)) {
                    matchingFiles.deleted.delete(deletedFilePath);
                    matchingFiles.added.delete(addedFilePath);
                    sourceBehaviorOptionsBetaMatches.set(deletedFilePath, addedFilePath);
                }
            }
        }
        const matches = await filenameMatchesToMap(this.registry)(this.dir)(matchingFiles, { ref1, ref2 });
        sourceBehaviorOptionsBetaMatches.forEach((key, value) => {
            matches.fullMatches.set(key, value);
        });
        if (matches.deleteOnly.size === 0 && matches.fullMatches.size === 0)
            return;
        await Promise.all(getLogMessage(matches).map((message) => this.lifecycle.emitWarning(message)));
        const removeFiles = new Set([
            ...matches.fullMatches.values(),
            ...matches.fullMatches.keys(),
            ...matches.deleteOnly.values(),
        ]);
        this.status = this.status.filter((file) => !removeFiles.has(file[0]));
    }
    async getCommitLog(ref) {
        try {
            const [log] = await git.log({
                fs,
                dir: this.dir,
                ref,
                depth: 1,
                cache: this.cache,
            });
            return { oid: log.oid, parents: log.commit.parent };
        }
        catch {
            throw new Error(`ambiguous argument '${ref}': unknown revision or path not in the working tree.
  See more help with --help`);
        }
    }
    /** Without the other directories of the project, because `node_modules` can have many more files than the source. */
    async listWorkingTreeFiles() {
        const lists = await Promise.all((this.packageDirs.length ? this.packageDirs : ['']).map(async (packageDir) => {
            try {
                const files = await fs.readdir(path.join(this.dir, packageDir), { recursive: true });
                return files.map((file) => path.join(packageDir, file));
            }
            catch (error) {
                if (error instanceof Error && 'code' in error && error.code === 'ENOENT')
                    return [];
                throw error;
            }
        }));
        // One package directory can contain another one.
        return [...new Set(lists.flat())];
    }
    setPackageDirs(packageDirs) {
        this.packageDirs = packageDirs.map(packageDirToRelativePosixPath(this.dir));
        this.gitFs = createSymlinkAwareFs(this.dir, this.packageDirs);
    }
    async checkLocalGitAutocrlfConfig() {
        try {
            const stdout = execSync('git config --show-origin core.autocrlf', { cwd: this.dir }).toString().trim();
            if (stdout) {
                const [origin, value] = stdout.split('\t');
                const file = parseGitConfigOriginFile(origin);
                if (file !== '.git/config') {
                    await this.lifecycle.emitWarning(`You have currently set core.autocrlf to ${value} in ${file}. To optimize performance, please execute 'git config --local core.autocrlf ${value}'.`);
                }
            }
        }
        catch {
            // if the command fails, autocrlf is not set
        }
    }
}
const packageDirToRelativePosixPath = (projectPath) => (packageDir) => IS_WINDOWS
    ? ensurePosix(path.relative(projectPath, packageDir.fullPath))
    : path.relative(projectPath, packageDir.fullPath);
const fileFilter = (packageDirs) => (f) => {
    const normalizedPath = ensurePosix(f);
    const pathSegments = normalizedPath.split(path.posix.sep);
    return (
    // no hidden files
    !pathSegments.some((segment) => segment.startsWith('.')) &&
        // no node_modules (e.g. uiBundle packages inside force-app)
        !pathSegments.includes('node_modules') &&
        // no lwc tests
        excludeLwcLocalOnlyTest(f) &&
        // no gitignore files
        !f.endsWith('.gitignore') &&
        // isogit uses `startsWith` for filepaths so it's possible to get a false positive
        packageDirs.some(folderContainsPath(f)));
};
//# sourceMappingURL=localGitRepo.js.map