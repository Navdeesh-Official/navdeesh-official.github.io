import { defineCollection, z } from 'astro:content';
import { file, glob } from 'astro/loaders';

const linkSchema = z.object({
  label: z.string(),
  url: z.string(),
});

const profile = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/profile' }),
  schema: z.object({
    name: z.string(),
    headline: z.string(),
    subheadline: z.string(),
    location: z.string(),
    stage: z.string(),
    target: z.string(),
    email: z.string(),
    domains: z.array(z.string()),
    availability: z.string(),
    seoDescription: z.string(),
    links: z.object({
      github: z.string(),
      academicArchive: z.string(),
      nullAuthority: z.string(),
      linkedin: z.string().optional(),
    }),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    status: z.enum(['Active', 'Shipped', 'Research', 'Experiment', 'Concept']),
    period: z.string(),
    role: z.string(),
    domains: z.array(z.string()),
    stack: z.array(z.string()),
    featured: z.boolean().default(false),
    order: z.number(),
    showOnCv: z.boolean().default(true),
    cvOrder: z.number().optional(),
    cvBullets: z.array(z.string()),
    architectureLayers: z
      .array(
        z.object({
          layer: z.string(),
          detail: z.string(),
          diagramLabel: z.string().optional(),
          diagramLines: z.array(z.string()).optional(),
        })
      )
      .optional(),
    media: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string(),
          kind: z.enum(['image', 'video']).default('image'),
          aspect: z.enum(['16/10', '16/9']).default('16/10'),
          poster: z.string().optional(),
          width: z.number().optional(),
          height: z.number().optional(),
        })
      )
      .optional(),
    metrics: z.array(z.string()).optional(),
    links: z.array(linkSchema).default([]),
  }),
});

const trajectory = defineCollection({
  loader: file('./src/content/trajectory/entries.json'),
  schema: z.object({
    id: z.string(),
    kind: z.enum(['Education', 'Leadership', 'Research', 'Experience']),
    title: z.string(),
    organization: z.string(),
    location: z.string(),
    period: z.string(),
    summary: z.string(),
    highlights: z.array(z.string()),
    order: z.number(),
    showOnCv: z.boolean().default(true),
    url: z.string().optional(),
  }),
});

const honors = defineCollection({
  loader: file('./src/content/honors/entries.json'),
  schema: z.object({
    id: z.string(),
    category: z.enum(['Olympiad', 'Hackathon', 'Language', 'Fellowship', 'Award']),
    title: z.string(),
    issuer: z.string(),
    period: z.string(),
    detail: z.string(),
    order: z.number(),
    showOnCv: z.boolean().default(true),
  }),
});

const skills = defineCollection({
  loader: file('./src/content/skills/groups.json'),
  schema: z.object({
    id: z.string(),
    category: z.string(),
    items: z.array(z.string()),
    order: z.number(),
  }),
});

const publications = defineCollection({
  loader: file('./src/content/publications/entries.json'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    venue: z.string(),
    year: z.string(),
    authors: z.array(z.string()),
    kind: z.enum(['Paper', 'Preprint', 'Workshop', 'Talk']),
    url: z.string().optional(),
    showOnCv: z.boolean().default(true),
  }),
});

const now = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/now' }),
  schema: z.object({
    updated: z.string(),
    headline: z.string(),
    focusAreas: z.array(
      z.object({
        label: z.string(),
        summary: z.string().optional(),
        detail: z.string(),
      })
    ),
  }),
});

export const collections = {
  profile,
  projects,
  trajectory,
  honors,
  skills,
  publications,
  now,
};
