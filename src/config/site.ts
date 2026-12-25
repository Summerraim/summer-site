export const site = {
  name: 'Summer',
  subtitle: '游戏开发者 / 设计者',
  intro: '',
  avatar: '/assets/avatar.jpg',
  contacts: [] as { label: string; url: string }[],
  hue: 240,
};
export interface NavigationItem { label: string; path?: string; icon?: string; children?: { label: string; path: string; icon?: string }[] }
export const navigation: NavigationItem[] = [
  { label: '首页', icon: 'home', path: '/' },
  { label: '项目', icon: 'work', path: '/projects/' },
  { label: '技能', icon: 'psychology', children: [
    { label: '技能总览', icon: 'psychology', path: '/skills/' },
    { label: '技术文章', icon: 'article', path: '/skills/articles/' },
    { label: '学习记录', icon: 'school', path: '/skills/learning/' },
  ] },
  { label: '游戏拆解', icon: 'sports-esports', children: [
    { label: '游戏经历', icon: 'sports-esports', path: '/game-breakdown/games/' },
    { label: '拆解文章', icon: 'article', path: '/game-breakdown/articles/' },
  ] },
  { label: '时间线', icon: 'timeline', path: '/timeline/' },
  { label: '更多', icon: 'more-horiz', children: [
    { label: '随笔', icon: 'article', path: '/more/essays/' },
    { label: '音乐', icon: 'music-note', path: '/more/music/' },
    { label: '影音', icon: 'movie', path: '/more/media/' },
    { label: '阅读', icon: 'menu-book', path: '/more/reading/' },
    { label: '实验与创作', icon: 'science', path: '/more/lab/' },
    { label: '留言板', icon: 'chat', path: '/more/guestbook/' },
  ] },
  { label: '关于我', icon: 'person', path: '/about/' },
];
