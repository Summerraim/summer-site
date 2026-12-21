export const href = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
const slug = (id: string) => id.split('/').map(encodeURIComponent).join('/');
export const projectHref = (id: string) => href('/projects/' + slug(id) + '/');
export const postHref = (id: string) => href('/posts/' + slug(id) + '/');
export const gameHref = (id: string) => href('/game-breakdown/games/#' + encodeURIComponent(id));
