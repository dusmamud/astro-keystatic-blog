import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Keystatic writes posts as .mdoc files into src/content/posts.
// This collection mirrors the schema in keystatic.config.ts so Astro can
// list and render them. `cover` is a plain path string (public/ images).
const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    pubDate: z.coerce.date(),
    cover: z.string().optional(),
  }),
});

export const collections = { posts };
