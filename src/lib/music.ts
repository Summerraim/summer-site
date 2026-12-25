import { z } from 'astro/zod';
import { frontmatter } from '../data/music.md';

const text = z.string().trim().min(1);
const track = z.object({
  title: text,
  date: z.union([z.iso.date(), z.date()]).transform(value => typeof value === 'string' ? value : value.toISOString().slice(0, 10)),
  artist: text.optional(),
  tags: z.array(text).default([]),
  link: z.url({ protocol: /^https?$/ }).optional(),
  description: z.string().trim().optional(),
});

const { tracks } = z.object({ tracks: z.array(track) }).parse(frontmatter);
export const musicTracks = tracks.map((item, order) => ({ ...item, order }));
