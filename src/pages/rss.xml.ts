import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getProfile, getPublishedWriting, getSortedProjects } from '../lib/content';

export async function GET(context: APIContext) {
  const [profile, posts, projects] = await Promise.all([
    getProfile(),
    getPublishedWriting(),
    getSortedProjects(),
  ]);

  const items = [
    ...posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      link: `/writing/${post.id}/`,
    })),
    ...projects.map((project) => ({
      title: `Case Study: ${project.data.title}`,
      pubDate: new Date('2026-12-01'),
      description: project.data.summary,
      link: `/projects/${project.id}/`,
    })),
  ];

  return rss({
    title: `${profile.name} — Systems & Notes`,
    description: profile.seoDescription,
    site: context.site ?? 'https://navdeesh-official.github.io',
    items,
  });
}
