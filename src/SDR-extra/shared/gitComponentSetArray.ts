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
// https://github.com/forcedotcom/source-tracking/blob/main/src/shared/localComponentSetArray.ts
import {
  ComponentSet,
  RegistryAccess,
  MetadataResolver,
  SourceComponent,
  DestructiveChangesType,
} from '@salesforce/source-deploy-retrieve';
import { Logger, NamedPackageDir } from '@salesforce/core';
import equal from 'fast-deep-equal';
import { getString } from '@salesforce/ts-types';
import { supportsPartialDelete, pathIsInFolder } from '@salesforce/source-tracking/lib/shared/functions.js';
import { isDefined } from '@salesforce/source-tracking/lib/shared/guards.js';
import { parseMetadataXml } from '@salesforce/source-deploy-retrieve/lib/src/utils/index.js';
import { VirtualTreeContainerExtra } from '../resolve/treeContainersExtra.js';

type GroupedFileInput = {
  packageDirs: NamedPackageDir[];
  adds: string[];
  modifies: string[];
  deletes: string[];
};
type GroupedFile = {
  path: string;
  adds: string[];
  modifies: string[];
  deletes: string[];
};

export const getGroupedFiles = (input: GroupedFileInput, byPackageDir = false): GroupedFile[] =>
  (byPackageDir ? getSequential(input) : getNonSequential(input)).filter(
    (group) => group.deletes.length || group.adds.length || group.modifies.length,
  );

const getSequential = ({ packageDirs, adds, modifies, deletes }: GroupedFileInput): GroupedFile[] => {
  const addsByPkgDir = groupByPkgDir(adds, packageDirs);
  const modifiesByPkgDir = groupByPkgDir(modifies, packageDirs);
  const deletesByPkgDir = groupByPkgDir(deletes, packageDirs);
  return packageDirs.map((pkgDir) => {
    const { name } = pkgDir;
    return {
      path: name,
      adds: addsByPkgDir.get(name) ?? [],
      modifies: modifiesByPkgDir.get(name) ?? [],
      deletes: deletesByPkgDir.get(name) ?? [],
    };
  });
};

const groupByPkgDir = (filePaths: string[], pkgDirs: NamedPackageDir[]): Map<string, string[]> => {
  const groups = new Map<string, string[]>();
  pkgDirs.forEach((pkgDir) => {
    groups.set(pkgDir.name, []);
  });

  filePaths.forEach((filePath) => {
    pkgDirs.forEach((pkgDir) => {
      const { name } = pkgDir;
      if (pathIsInFolder(name)(filePath)) {
        groups.get(name)?.push(filePath);
        return;
      }
    });
  });

  return groups;
};

const getNonSequential = ({ packageDirs, adds, modifies, deletes }: GroupedFileInput): GroupedFile[] => {
  if (packageDirs.length === 0) return [];
  return [
    {
      adds,
      modifies,
      deletes,
      path: packageDirs.map((dir) => dir.name).join(';'),
    },
  ];
};

/**
 * Children of non-decomposed types (e.g. CustomLabels) share the xml file of their parent. `child.parseXmlSync()` reads,
 * caches and parses that whole file again for every child, so parse it once per parent and pick the children from it.
 */
const getChildXmlParser = (parent: SourceComponent): ((child: SourceComponent) => unknown) => {
  let parentXml: ReturnType<SourceComponent['parseXmlSync']> | undefined;
  return (child) => {
    if (!child.xml || child.xml !== parent.xml) {
      return child.parseXmlSync();
    }
    parentXml ??= parent.parseXmlSync();
    return child.parseFromParentXml(parentXml);
  };
};

export const getComponentSets = ({
  groupings,
  sourceApiVersion,
  registry,
  resolverForNonDeletes,
  resolverForDeletes,
  virtualTreeContainer,
}: {
  groupings: GroupedFile[];
  sourceApiVersion?: string;
  registry: RegistryAccess;
  resolverForNonDeletes: MetadataResolver;
  resolverForDeletes: MetadataResolver;
  virtualTreeContainer: VirtualTreeContainerExtra;
}): ComponentSet[] => {
  const logger = Logger.childFromRoot('gitDiff:gitComponentSetArray');

  return groupings
    .map((grouping) => {
      logger.debug(
        `building componentSet for ${grouping.path} (deletes: ${grouping.deletes.length} adds: ${grouping.adds.length} modifies: ${grouping.modifies.length})`,
      );

      const componentSet = new ComponentSet(undefined, registry);
      if (sourceApiVersion) {
        componentSet.sourceApiVersion = sourceApiVersion;
      }

      const filterSourceBehaviorOptionsBetaDeletions = (component: SourceComponent): boolean => {
        const customLabelsType = registry.getTypeByName('customlabels');
        if (component.type === customLabelsType) {
          logger.debug(`remove '${component.xml as string}' from deletes due to sourceBehaviourOptionsBeta.`);
          return customLabelsType.strategies?.transformer !== 'decomposedLabels';
        }
        return true;
      };

      grouping.deletes
        .flatMap((filename) => resolverForDeletes.getComponentsFromPath(filename))
        .filter(isDefined)
        .filter(filterSourceBehaviorOptionsBetaDeletions)
        .forEach((component) => {
          // if the component supports partial delete AND there are files that are not deleted,
          // set the component for deploy, not for delete.
          if (supportsPartialDelete(component) && component.content && virtualTreeContainer.exists(component.content)) {
            // all bundle types have a directory name
            try {
              resolverForNonDeletes
                .getComponentsFromPath(component.content)
                .filter(isDefined)
                .map((nonDeletedComponent) => componentSet.add(nonDeletedComponent));
            } catch {
              logger.warn(
                `unable to find component at ${component.content}.  That's ok if it was supposed to be deleted`,
              );
            }
          } else {
            componentSet.add(component, DestructiveChangesType.POST);
          }
        });

      grouping.adds
        .flatMap((filename) => resolverForNonDeletes.getComponentsFromPath(filename))
        .filter(isDefined)
        .forEach((component) => componentSet.add(component));

      grouping.modifies
        .filter((filename) => {
          if (!parseMetadataXml(filename)) {
            resolverForNonDeletes
              .getComponentsFromPath(filename)
              .filter(isDefined)
              .forEach((component) => componentSet.add(component));
            return false;
          }
          return true;
        })
        .map((filename) => {
          const [ref2Component] = resolverForNonDeletes.getComponentsFromPath(filename).filter(isDefined); // git path only conaints files
          const [ref1Component] = resolverForDeletes.getComponentsFromPath(filename).filter(isDefined); // git path only conaints files
          return { ref1Component, ref2Component, filename };
        })
        .filter((comp) => {
          if (
            resolverForDeletes.forceIgnoredPaths.has(comp.filename) ||
            resolverForNonDeletes.forceIgnoredPaths.has(comp.filename)
          ) {
            return false;
          }
          return true;
        })
        .filter((comp) => {
          if (!comp.ref1Component || !comp.ref2Component) {
            logger.warn(`unable to resolve ${comp.filename} in both git refs; skipping metadata comparison`);
            return false;
          }
          return true;
        })
        .filter((comp) => {
          if (equal(comp.ref1Component.parseXmlSync(comp.filename), comp.ref2Component.parseXmlSync(comp.filename))) {
            return false;
          }
          return true;
        })
        .filter((comp) => {
          if (comp.ref1Component.type.strictDirectoryName === true || !comp.ref1Component.type.children) {
            resolverForNonDeletes
              .getComponentsFromPath(comp.filename)
              .filter(isDefined)
              .forEach((component) => componentSet.add(component));
            return false;
          }
          return true;
        })
        .forEach((comp) => {
          const getUniqueIdentifier = (component: SourceComponent): string =>
            `${component.type.name}#${getString(component, component.type.uniqueIdElement as string) as string}`;

          const ref1Children = comp.ref1Component.getChildren();
          const ref2Children = comp.ref2Component.getChildren();
          const parseRef1Child = getChildXmlParser(comp.ref1Component);
          const parseRef2Child = getChildXmlParser(comp.ref2Component);
          const ref1ChildrenById = new Map(ref1Children.map((child) => [getUniqueIdentifier(child), child]));
          const ref2ChildrenById = new Map(ref2Children.map((child) => [getUniqueIdentifier(child), child]));

          for (const child of ref1Children) {
            if (!ref2ChildrenById.has(getUniqueIdentifier(child))) {
              componentSet.add(child, DestructiveChangesType.POST);
            }
          }
          for (const child of ref2Children) {
            const previousChild = ref1ChildrenById.get(getUniqueIdentifier(child));
            if (!previousChild) {
              componentSet.add(child);
              continue;
            }
            if (!equal(parseRef1Child(previousChild), parseRef2Child(child))) {
              componentSet.add(child);
            }
          }
        });

      // there may have been ignored files, but componentSet.add doesn't automatically track them.
      // We'll manually set the ignored paths from what the resolver has been tracking
      componentSet.forceIgnoredPaths = new Set(
        [...(componentSet.forceIgnoredPaths ?? [])]
          .concat(Array.from(resolverForDeletes.forceIgnoredPaths))
          .concat(Array.from(resolverForNonDeletes.forceIgnoredPaths)),
      );

      return componentSet;
    })
    .filter((componentSet) => componentSet.size > 0 || componentSet.forceIgnoredPaths?.size);
};
