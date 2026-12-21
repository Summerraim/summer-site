import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { availableTags } from './config/tags';
import { postTypes } from './lib/post-types';

const markdown = (folder: string) => glob({ pattern: '**/*.md', base: './src/content/' + folder });
const text = z.string().trim().min(1);
const day = z.union([z.iso.date(), z.date()]).transform((value) => typeof value === 'string' ? value : value.toISOString().slice(0, 10));
const tags = z.array(text).default([]).transform((values) => {
  for (const tag of new Set(values)) {
    if (!availableTags.some(known => known === tag)) console.warn('[标签] 未登记：' + tag);
  }
  return [...new Set(values)];
});
const webLink = z.url({ protocol: /^https?$/ });
const projects = defineCollection({
  loader: markdown('projects'),
  schema: ({ image }) => z.object({
    title: text, date: day, cover: image(), description: text, role: text, tags,
    order: z.number().int().default(100), videoUrl: webLink.optional(), demoUrl: webLink.optional(), sourceUrl: webLink.optional(),
    relatedPosts: z.array(reference('posts')).default([]), relatedTimeline: z.array(text).default([]),
  }),
});
const games = defineCollection({
  loader: markdown('games'),
  schema: z.object({
    title: text, date: day, genres: z.array(text).min(1), platform: text.optional(),
    playHours: z.number().nonnegative().optional(), impression: text.optional(), tags,
    relatedPosts: z.array(reference('posts')).default([]),
  }),
});
const posts = defineCollection({
  loader: markdown('posts'),
  schema: ({ image }) => z.object({
    title: text, date: day, type: z.enum(postTypes), tags,
    description: text.optional(), cover: image().optional(),
    game: reference('games').optional(), relatedProjects: z.array(reference('projects')).default([]),
    artist: text.optional(), link: webLink.optional(),
  }),
});
export const collections = { projects, games, posts };
