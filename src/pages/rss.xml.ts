import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getProfile, getSortedProjects } from '../lib/content';

export async function GET(context: APIContext) {
  const [profile, projects] = await Promise.all([
    getProfile(),
    getSortedProjects(),
  ]);

  const items = projects.map((project) => ({
    title: `Case Study: ${project.data.title}`,
    pubDate: new Date('2026-12-01'),
    description: project.data.summary,
    link: `/projects/${project.id}/`,
  }));

  return rss({
    title: `${profile.name} — Systems & Case Studies`,
    description: profile.seoDescription,
    site: context.site ?? 'https://navdeesh-official.github.io',
    items,
  });
}
