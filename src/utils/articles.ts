import type { CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blog'>;
export type ReleaseEntry = CollectionEntry<'releases'>;

/**
 * Formats a Date consistently across blog cards, release cards, and article headers.
 */
export function formatDisplayDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

/**
 * Estimates reading time from raw markdown body when frontmatter readTime is omitted.
 */
export function estimateReadTime(body?: string, explicitReadTime?: string | null): string {
  if (explicitReadTime && explicitReadTime.trim().length > 0) {
    return explicitReadTime.trim();
  }
  if (!body) return '5 min read';
  const plainText = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#>*_\-\[\]()]/g, ' ');
  const words = plainText.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(2, Math.ceil(words / 210));
  return `${minutes} min read`;
}

/**
 * Extracts integer minutes from a readTime string (e.g., "8 min read" -> 8) for sorting/totals.
 */
export function parseReadTimeMinutes(readTime?: string | null, body?: string): number {
  const label = estimateReadTime(body, readTime);
  const match = label.match(/\d+/);
  return match ? parseInt(match[0], 10) : 5;
}

/**
 * Computes the top related blog posts scored by matching module and overlapping tags.
 */
export function getRelatedBlogPosts(
  currentSlug: string,
  module: string,
  tags: string[] | null | undefined,
  allPosts: BlogEntry[],
  limit = 3
): BlogEntry[] {
  const normalizedTags = new Set((tags || []).map((t) => t.toLowerCase()));

  return allPosts
    .filter((p) => p.slug !== currentSlug)
    .map((post) => {
      let score = 0;
      if (post.data.module === module) score += 3;
      const postTags = (post.data.tags || []).map((t) => t.toLowerCase());
      for (const tag of postTags) {
        if (normalizedTags.has(tag)) score += 2;
      }
      return { post, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.post.data.pubDate.valueOf() - a.post.data.pubDate.valueOf();
    })
    .slice(0, limit)
    .map((entry) => entry.post);
}

/**
 * Finds adjacent (newer / older) blog posts in a date-descending sorted list.
 */
export function getAdjacentBlogPosts(
  currentSlug: string,
  sortedPosts: BlogEntry[]
): { newerPost: BlogEntry | null; olderPost: BlogEntry | null } {
  const idx = sortedPosts.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return { newerPost: null, olderPost: null };
  return {
    newerPost: idx > 0 ? sortedPosts[idx - 1] : null,
    olderPost: idx < sortedPosts.length - 1 ? sortedPosts[idx + 1] : null,
  };
}

/**
 * Computes top tags ranked by frequency across a collection.
 */
export function getTopTags(
  posts: Array<BlogEntry | ReleaseEntry>,
  limit = 12
): Array<{ tag: string; count: number }> {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const rawTag of post.data.tags || []) {
      const tag = rawTag.trim();
      if (!tag) continue;
      counts.set(tag, (counts.get(tag) || 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
    .slice(0, limit);
}
