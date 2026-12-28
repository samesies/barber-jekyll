import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    layout: z.string().optional(),
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().nullish(),
    image: z.string(),
    author: z.string().default('Elian Daiva'),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { works };
