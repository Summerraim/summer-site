export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  description?: string;
  link?: { kind: 'project' | 'post'; id: string };
}
 export const timeline: TimelineEntry[] = [
     {
       id: '新建歌单',
       date: '2026-12-25',
       title: '完成 Unity 回合制项目原型',
       description: '第一次独立写完状态机和战斗流程。',
       link: { kind: 'project', id: 'dream-weavers' },
     },
     {
       id: 'read-game-design',
       date: '2026-11-20',
       title: '开始系统学习关卡设计',
     },
   ];
