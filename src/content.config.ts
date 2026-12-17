import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const archives = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/archives' }),
  schema: z.object({
    title: z.string(),
    code: z.string(),
    type: z.enum(['intel', 'story', 'update', 'character', 'location', 'faction', 'object', 'rule']),
    category: z.string(),
    status: z.enum(['public', 'limited', 'sealed']).default('public'),
    date: z
      .union([z.string(), z.date()])
      .optional()
      .transform((value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value)),
    era: z.string().optional(),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    source: z.string().optional(),
    pinned: z.boolean().default(false),
    aliases: z.array(z.string()).default([]),
    faction: z.string().optional(),
    role: z.string().optional(),
    firstAppearance: z.string().optional(),
    abilities: z.array(z.string()).default([]),
    goals: z.string().optional(),
    fears: z.string().optional(),
    speechStyle: z.string().optional(),
    taskFit: z.array(z.string()).default([]),
    relationships: z
      .array(
        z.object({
          name: z.string(),
          relation: z.string(),
          note: z.string().optional()
        })
      )
      .default([]),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string().optional()
        })
      )
      .default([])
  })
});

export const collections = { archives };
