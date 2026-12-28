import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    layout: z.string().optional(),
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.coerce.date(),
    description: z.string().nullish(),
    image: z.string(),
    author: z.string().default('Elian Daiva'),
    tags: z.array(z.string()).default([]),
    credits: z.object({
      client: z.string().optional(),
      team: z.array(z.object({ name: z.string(), role: z.string() })).default([]),
      imageCredit: z.object({
        text: z.string(),
        sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
      }).optional(),
    }).default({ team: [{ name: 'Elian Daiva', role: 'Lead Engineer' }] }),
  }),
});

// Blog posts: longer-form writing
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Recent hacks: small experiments, linked out to a repo/demo
const lab = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lab' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    url: z.string().url().optional(),
    stack: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { works, notes, lab };
