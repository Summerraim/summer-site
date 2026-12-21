export const postTypes = ['technical', 'learning', 'breakdown', 'essay', 'thought', 'music', 'media', 'reading', 'lab'] as const;
export type PostType = typeof postTypes[number];
export const postLabels: Record<PostType, string> = {
  technical: '技术文章', learning: '学习记录', breakdown: '游戏拆解',
  essay: '随笔', thought: '短想法', music: '音乐记录', media: '影音记录', reading: '阅读记录', lab: '实验与创作',
};
