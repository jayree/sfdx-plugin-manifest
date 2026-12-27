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
import path from 'node:path';
import { ComponentSet, RegistryAccess } from '@salesforce/source-deploy-retrieve';
import { SfProject, Lifecycle, Logger, SfError } from '@salesforce/core';
import fs from 'graceful-fs';
import { GitDiffResolver } from '../resolve/gitDiffResolver.js';
let logger;
const getLogger = () => {
    if (!logger) {
        logger = Logger.childFromRoot('gitDiff:ComponentSetExtra');
    }
    return logger;
};
/** The files do not have to exist. The paths can reach the project through a link, and `projectPath` is one of them. */
const createPathFilter = (projectPath, fsPaths) => {
    const isIn = (folder, file) => {
        const relative = path.relative(folder, file);
        return relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
    };
    const realProjectPath = fs.realpathSync(projectPath);
    const realFsPaths = fsPaths.map((fsPath) => fs.realpathSync(fsPath));
    return (file) => {
        const realFile = path.join(realProjectPath, path.relative(projectPath, file));
        return fsPaths.some((fsPath) => isIn(fsPath, file)) || realFsPaths.some((fsPath) => isIn(fsPath, realFile));
    };
};
export class ComponentSetExtra extends ComponentSet {
    // eslint-disable-next-line complexity
    static async fromGitDiff(input) {
        let fsPaths;
        let registry = new RegistryAccess();
        let tree;
        let ref1;
        let ref2;
        if (Array.isArray(input)) {
            ref1 = input[0];
            ref2 = input[1];
        }
        else if (typeof input === 'object') {
            if (Array.isArray(input.ref)) {
                ref1 = input.ref[0];
                ref2 = input.ref[1];
            }
            else {
                ref1 = input.ref;
            }
            fsPaths = input.fsPaths;
            registry = input.registry ?? registry;
            tree = input.tree ?? tree;
        }
        else {
            ref1 = input;
        }
        const project = await SfProject.resolve();
        fsPaths = fsPaths ?? project.getUniquePackageDirectories().map((pDir) => pDir.fullPath);
        fsPaths = fsPaths?.map((filepath) => {
            const resolved = path.resolve(filepath);
            if (!fs.existsSync(resolved)) {
                throw new SfError(`The sourcepath "${resolved}" is not a valid source file path.`);
            }
            return resolved;
        });
        getLogger().debug(`Building ComponentSet from sourcepath: ${fsPaths.join(', ')}`);
        const gitDiffResolver = new GitDiffResolver(project, registry);
        const gitDiffResult = await gitDiffResolver.resolve(ref1, ref2);
        const include = new ComponentSet([], registry);
        const markedForDelete = new ComponentSet([], registry);
        const sourceBehaviorOptions = project.getSfProjectJson().get('sourceBehaviorOptions'); // can be removed as soon as sourceBehaviorOptions becomes available in the default registry
        const childsTobeReplacedByParent = [];
        if (!sourceBehaviorOptions?.includes('decomposeWorkflowBeta')) {
            childsTobeReplacedByParent.push(...Object.keys(registry.getTypeByName('workflow').children?.types ?? {}));
        }
        if (!sourceBehaviorOptions?.includes('decomposeSharingRulesBeta')) {
            childsTobeReplacedByParent.push(...Object.keys(registry.getTypeByName('sharingrules').children?.types ?? {}));
        }
        for (const component of gitDiffResult.getSourceComponents()) {
            if (!component.isMarkedForDelete()) {
                if (component.parent && childsTobeReplacedByParent.includes(component.type.id)) {
                    getLogger().debug(`add parent ${component.parent.type.name}:${component.parent.fullName} of ${component.type.name}:${component.fullName} to manifest`);
                    include.add(component.parent);
                }
                include.add(component);
            }
            else {
                markedForDelete.add(component, component.getDestructiveChangesType());
            }
        }
        const components = ComponentSet.fromSource({
            fsPaths,
            include,
            tree,
            registry,
        });
        const isSelected = createPathFilter(project.getPath(), fsPaths);
        for (const component of markedForDelete.getSourceComponents()) {
            // `include` limits only the components that exist locally.
            if (![component.xml, component.content].some((file) => file && isSelected(file)))
                continue;
            components.add(component, component.getDestructiveChangesType());
        }
        let localSourceComponents = [];
        for (const localComponent of components.getSourceComponents()) {
            localSourceComponents = localSourceComponents.concat(localComponent.getChildren());
            localSourceComponents = localSourceComponents.concat(localComponent);
        }
        const lifecycle = Lifecycle.getInstance();
        // eslint-disable-next-line @typescript-eslint/await-thenable
        for await (const component of include.getSourceComponents()) {
            if (!localSourceComponents.find((localComponent) => component.type.name === localComponent.type.name && component.fullName === localComponent.fullName)) {
                await lifecycle.emitWarning(`The component "${component.type.name}:${component.fullName}" was not found locally.`);
            }
        }
        return components;
    }
}
//# sourceMappingURL=componentSetExtra.js.map