export const MUSIC_PAGE_SIZE = 45;

export function pageCount(total: number, size: number = MUSIC_PAGE_SIZE): number {
  return Math.max(1, Math.ceil(total / size));
}

/** Same page-number window as Mizuki's Pagination.astro. */
export function pageItems(current: number, lastPage: number): Array<number | 'ellipsis'> {
  const ADJ_DIST = 2;
  const VISIBLE = ADJ_DIST * 2 + 1;
  let count = 1;
  let l = current;
  let r = current;
  while (0 < l - 1 && r + 1 <= lastPage && count + 2 <= VISIBLE) { count += 2; l--; r++; }
  while (0 < l - 1 && count < VISIBLE) { count++; l--; }
  while (r + 1 <= lastPage && count < VISIBLE) { count++; r++; }

  const pages: Array<number | 'ellipsis'> = [];
  if (l > 1) pages.push(1);
  if (l === 3) pages.push(2);
  if (l > 3) pages.push('ellipsis');
  for (let i = l; i <= r; i++) pages.push(i);
  if (r < lastPage - 2) pages.push('ellipsis');
  if (r === lastPage - 2) pages.push(lastPage - 1);
  if (r < lastPage) pages.push(lastPage);
  return pages;
}
