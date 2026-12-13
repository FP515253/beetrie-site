import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const blogPosts = await getCollection('blog');
  const releasePosts = await getCollection('releases');

  const allItems = [
    ...blogPosts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${post.slug}/`,
      categories: [post.data.module, ...(post.data.tags || [])],
    })),
    ...releasePosts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/releases/${post.slug}/`,
      categories: [post.data.module, post.data.releaseVersion, post.data.actionRequired, ...(post.data.tags || [])],
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: 'BeeTrie | Oracle Cloud SCM Technical Advisory',
    description:
      'Technical insights, release readiness guides, and deep-dive troubleshooting for Oracle Cloud SCM, OIC, and BI Publisher.',
    site: context.site || 'https://beetrie.netlify.app',
    items: allItems,
    customData: `<language>en-us</language>`,
  });
}
