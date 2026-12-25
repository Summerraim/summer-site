export function matchesMusicTag(tags: readonly string[], filter: string): boolean {
  return filter === 'all' || tags.includes(filter);
}

export function sortMusic<T extends { date: string; order: number }>(tracks: readonly T[], mode: 'default' | 'recent'): T[] {
  return [...tracks].sort((a, b) => (mode === 'recent' ? b.date.localeCompare(a.date) : 0) || a.order - b.order);
}
