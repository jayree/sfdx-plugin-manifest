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
// https://github.com/forcedotcom/source-deploy-retrieve/blob/main/src/resolve/treeContainers.ts
import { sep } from 'node:path';
import { VirtualTreeContainer, VirtualDirectory, VirtualFile } from '@salesforce/source-deploy-retrieve';
import { isString } from '@salesforce/ts-types';
import { GitRepo } from '../shared/local/localGitRepo.js';

export class VirtualTreeContainerExtra extends VirtualTreeContainer {
  /**
   * Designed for recreating virtual files from file paths and their buffer content
   * This was created to support use of MetadataResolver with git diff results where the modified files and their content can be provided but the files don't actually exist on the filesystem
   *
   * @param paths full paths to files
   * @param fileBufferByPath map of file paths to their buffer content
   * @returns VirtualTreeContainer
   */
  public static fromFilePathsWithBlobs(paths: string[], fileBufferByPath: Map<string, Buffer>): VirtualTreeContainer {
    const childrenByDir = new Map<string, Set<string>>();
    const addToParent = (fullPath: string): void => {
      const index = fullPath.lastIndexOf(sep);
      if (index === -1) return;
      // The parent of '/home' is ''
      const dirPath = fullPath.slice(0, index);
      let children = childrenByDir.get(dirPath);
      if (!children) {
        children = new Set<string>();
        childrenByDir.set(dirPath, children);
        // Only for a new directory, because most files are in one that is already known
        addToParent(dirPath);
      }
      children.add(fullPath.slice(index + 1));
    };
    paths.filter(isString).forEach(addToParent);

    const virtualFs: VirtualDirectory[] = Array.from(childrenByDir, ([dirPath, children]) => ({
      dirPath,
      children: Array.from(children, (name): VirtualFile | string => {
        const data = fileBufferByPath.get(`${dirPath}${sep}${name}`);
        return data ? { name, data } : name;
      }),
    }));

    return new VirtualTreeContainer(virtualFs);
  }

  /**
   * Designed for recreating virtual files from a git ref
   * This was created to support use of MetadataResolver with git diff results where the modified files and their content can be provided but the files don't actually exist on the filesystem
   *
   * @param ref git ref
   * @param dir git dir
   * @param includeBufferForFiles full paths to modified files
   * @returns VirtualTreeContainer
   */
  public static async fromGitRef(
    ref: string,
    dir: string,
    includeBufferForFiles: string[],
  ): Promise<VirtualTreeContainer> {
    const localRepo = GitRepo.getInstance({ dir });
    const paths = await localRepo.listFiles(ref);
    const oid = await localRepo.resolveRef(ref);

    const fileBufferByPath = new Map(
      await Promise.all(
        includeBufferForFiles.map(async (filePath) => [filePath, await localRepo.readBlob(filePath, oid)] as const),
      ),
    );

    return VirtualTreeContainerExtra.fromFilePathsWithBlobs(paths, fileBufferByPath);
  }
}
