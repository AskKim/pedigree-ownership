/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Pedigree Ownership Attribution Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-ownership`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-ownership',
  version: '0.1.0-alpha.1',
  moduleId: 'ownership',
  kind: 'panel',
  title: 'Pedigree Ownership Attribution Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([]),
  sourceFileCount: 2,
  sourceFiles: Object.freeze([
    'src/domain/ownershipAttribution.ts',
    'src/components/animalEditor/Ownership.tsx',
  ]),
});
