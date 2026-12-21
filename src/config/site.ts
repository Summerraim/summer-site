export const site = {
  name: 'Summer',
  subtitle: '游戏开发者 / 设计者',
  intro: '',
  avatar: '',
  contacts: [] as { label: string; url: string }[],
  hue: 240,
};
export const navigation = [
  { label: '首页', path: '/' },
  { label: '项目', path: '/projects/' },
  { label: '技能', children: [
    { label: '技能总览', path: '/skills/' },
    { label: '技术文章', path: '/skills/articles/' },
    { label: '学习记录', path: '/skills/learning/' },
  ] },
  { label: '游戏拆解', children: [
    { label: '游戏经历', path: '/game-breakdown/games/' },
    { label: '拆解文章', path: '/game-breakdown/articles/' },
  ] },
  { label: '时间线', path: '/timeline/' },
  { label: '更多', children: [
    { label: '随笔', path: '/more/essays/' },
    { label: '音乐', path: '/more/music/' },
    { label: '影音', path: '/more/media/' },
    { label: '阅读', path: '/more/reading/' },
    { label: '实验与创作', path: '/more/lab/' },
    { label: '留言板', path: '/more/guestbook/' },
  ] },
  { label: '关于我', path: '/about/' },
];
