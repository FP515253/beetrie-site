import { getCollection, type CollectionEntry } from 'astro:content';

export type ReleaseEntry = CollectionEntry<'releases'>;
export type BlogEntry = CollectionEntry<'blog'>;

/**
 * Fetches all release articles sorted by releaseVersion descending (e.g. 27A before 26D)
 * and then by partNumber ascending within each release.
 */
export async function getSortedReleases(): Promise<ReleaseEntry[]> {
  const releases = await getCollection('releases');
  return releases.sort((a, b) => {
    const versionCmp = b.data.releaseVersion.localeCompare(a.data.releaseVersion, undefined, {
      numeric: true,
      sensitivity: 'base',
    });
    if (versionCmp !== 0) return versionCmp;
    return a.data.partNumber - b.data.partNumber;
  });
}

/**
 * Extracts unique release versions in descending order (newest release first).
 */
export function getReleaseVersions(releases: ReleaseEntry[]): string[] {
  return [...new Set(releases.map((p) => p.data.releaseVersion))].sort((a, b) =>
    b.localeCompare(a, undefined, { numeric: true, sensitivity: 'base' })
  );
}

/**
 * Returns the latest documented release version string.
 */
export function getLatestReleaseVersion(releases: ReleaseEntry[]): string {
  const versions = getReleaseVersions(releases);
  return versions[0] || '26D';
}

/**
 * Computes the dynamic total parts count for a given releaseVersion
 * from the actual articles present in the collection (no hardcoded totalParts needed).
 */
export function getSeriesTotalParts(releases: ReleaseEntry[], version: string): number {
  const matching = releases.filter((r) => r.data.releaseVersion === version);
  if (matching.length === 0) return 1;
  const maxPartNumber = Math.max(...matching.map((r) => r.data.partNumber));
  return Math.max(matching.length, maxPartNumber);
}

/**
 * Uniform styling metadata for release actionRequired badges.
 */
export function getActionBadgeStyle(actionRequired: ReleaseEntry['data']['actionRequired']) {
  switch (actionRequired) {
    case 'Mandatory Action':
      return {
        shortLabel: 'Mandatory',
        fullLabel: '⚠ Mandatory Action',
        classes: 'bg-rose-50 text-rose-700 border-rose-200',
      };
    case 'Regression Risk':
      return {
        shortLabel: 'Risk Warning',
        fullLabel: '⚡ Regression Risk',
        classes: 'bg-amber-50 text-amber-800 border-amber-200',
      };
    case 'Opt-In Feature':
    default:
      return {
        shortLabel: 'Opt-In',
        fullLabel: '✨ Opt-In Feature',
        classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      };
  }
}
