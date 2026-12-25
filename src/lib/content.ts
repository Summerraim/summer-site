import { getCollection, type CollectionEntry } from 'astro:content';
import { postLabels, type PostType } from './post-types';
import { recentActivity } from './activity';
import { musicTracks } from './music';
export const today = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date());
export const byDate = <T extends { data: { date: string } }>(a: T, b: T) => b.data.date.localeCompare(a.data.date);
const published = (data: { date: string }) => data.date <= today();
export async function getProjects() { return (await getCollection('projects', e => published(e.data))).sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id)); }
export async function getGames() { return (await getCollection('games', e => published(e.data))).sort(byDate); }
export async function getPosts(types?: readonly PostType[]) { return (await getCollection('posts', e => published(e.data) && (!types || types.includes(e.data.type)))).sort(byDate); }
export function getMusicTracks() { const date = today(); return musicTracks.filter(track => track.date <= date); }
export function selectFeatured<T extends { id: string }>(items: readonly T[], ids: readonly string[]) {
  const index = new Map(items.map(item => [item.id, item]));
  return [...new Set(ids)].flatMap(id => { const item = index.get(id); return item ? [item] : []; });
}
export function activityFor(projects: CollectionEntry<'projects'>[], games: CollectionEntry<'games'>[], posts: CollectionEntry<'posts'>[]) {
  return recentActivity([
    ...projects.map(({ data }) => ({ date: data.date, type: '项目' })),
    ...games.map(({ data }) => ({ date: data.date, type: '游戏经历' })),
    ...getMusicTracks().map(({ date }) => ({ date, type: postLabels.music })),
    ...posts.map(({ data }) => ({ date: data.date, type: postLabels[data.type] })),
  ], today());
}
