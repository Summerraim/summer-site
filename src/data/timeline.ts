export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  description?: string;
  link?: { kind: 'project' | 'post'; id: string };
}
export const timeline: TimelineEntry[] = [];
