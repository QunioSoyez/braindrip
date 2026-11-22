import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every post lives in its own folder: src/content/posts/<post-name>/index.md
// Images for that post go in the same folder.
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/index.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      description: z.string().optional(),
      tags: z.array(z.string()).default([]),
      // draft: true keeps a post off the live site
      draft: z.boolean().default(false),
      // optional cover image, path relative to the post folder, e.g. ./cover.jpg
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

export const collections = { posts };
