type Publication = { date: string; type: string };
const dayMs = 86400000;
export function recentActivity(entries: Publication[], today: string) {
  const cutoff = new Date(Date.parse(today) - 6 * dayMs).toISOString().slice(0, 10);
  const days = new Map<string, Map<string, number>>();
  for (const { date, type } of entries) {
    if (date < cutoff || date > today) continue;
    const counts = days.get(date) ?? new Map();
    counts.set(type, (counts.get(type) ?? 0) + 1);
    days.set(date, counts);
  }
  return [...days].sort(([a], [b]) => b.localeCompare(a)).map(([date, counts]) => ({ date, counts: [...counts] }));
}
