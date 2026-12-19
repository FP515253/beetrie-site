import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq?: 'daily' | 'weekly' | 'monthly';
  priority?: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = site ? site.toString().replace(/\/$/, '') : 'https://beetrie.netlify.app';

  const [blogPosts, releasePosts] = await Promise.all([
    getCollection('blog'),
    getCollection('releases'),
  ]);

  const sortedBlogs = [...blogPosts].sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  const sortedReleases = [...releasePosts].sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const latestBlogDate = sortedBlogs[0]?.data.pubDate;
  const latestReleaseDate = sortedReleases[0]?.data.pubDate;
  const latestOverallDate =
    latestBlogDate && latestReleaseDate
      ? latestBlogDate > latestReleaseDate
        ? latestBlogDate
        : latestReleaseDate
      : latestBlogDate || latestReleaseDate;

  const entries: SitemapEntry[] = [
    {
      loc: `${baseUrl}/`,
      lastmod: latestOverallDate ? formatDate(latestOverallDate) : undefined,
      changefreq: 'weekly',
      priority: '1.0',
    },
    {
      loc: `${baseUrl}/blog/`,
      lastmod: latestBlogDate ? formatDate(latestBlogDate) : undefined,
      changefreq: 'weekly',
      priority: '0.9',
    },
    {
      loc: `${baseUrl}/releases/`,
      lastmod: latestReleaseDate ? formatDate(latestReleaseDate) : undefined,
      changefreq: 'weekly',
      priority: '0.9',
    },
    ...sortedReleases.map((post) => ({
      loc: `${baseUrl}/releases/${post.slug}/`,
      lastmod: formatDate(post.data.pubDate),
      changefreq: 'monthly' as const,
      priority: '0.8',
    })),
    ...sortedBlogs.map((post) => ({
      loc: `${baseUrl}/blog/${post.slug}/`,
      lastmod: formatDate(post.data.pubDate),
      changefreq: 'monthly' as const,
      priority: '0.8',
    })),
  ];

  const urlsXml = entries
    .map((entry) => {
      const lines = [`    <loc>${escapeXml(entry.loc)}</loc>`];
      if (entry.lastmod) lines.push(`    <lastmod>${entry.lastmod}</lastmod>`);
      if (entry.changefreq) lines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
      if (entry.priority) lines.push(`    <priority>${entry.priority}</priority>`);
      return `  <url>\n${lines.join('\n')}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
