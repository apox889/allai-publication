import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const news = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    published_at: z.coerce.date(),
    updated_at: z.coerce.date().optional(),
    author_slug: z.string().default('editorial-team'),
    category: z.enum([
      'news',
      'quiet-releases',
      'claude',
      'antigravity',
      'codex',
      'viral-audit',
      'deep-dive',
      'skills',
      'reddit-hypes',
    ]),
    original_reporting: z.object({
      outlet_name: z.string(),
      url: z.string().url(),
      credit_prefix: z.string().default('Via'),
    }),
    what_actually_changed: z.string(),
    key_takeaways: z.array(z.string()).min(1).max(6),
    artifacts: z
      .array(
        z.object({
          label: z.string(),
          type: z.enum(['repo', 'snippet', 'link', 'command']),
          url: z.string().optional(),
          code: z.string().optional(),
        })
      )
      .default([]),
    image: z
      .union([
        z.object({
          url: z.string(),
          alt: z.string().default('Article cover image'),
        }),
        z.string().transform((val) => ({ url: val, alt: 'Article cover image' })),
      ])
      .optional(),
    is_sponsored: z.boolean().default(false),
    sponsor_name: z.string().optional().default(''),
    sponsor_disclosure: z.string().optional().default(''),
    corrections: z
      .array(
        z.object({
          timestamp: z.coerce.date(),
          note: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { news };
