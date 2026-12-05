import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const eserler = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/eserler' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      image: image(),
      year: z.number().optional(),
      technique: z.string().optional(),
      size: z.string().optional(),
      order: z.number().default(100),
      sold: z.boolean().default(false),
    }),
});

export const collections = { eserler };
