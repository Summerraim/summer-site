import { matchesMusicTag, sortMusic } from './music-sort';
import { MUSIC_PAGE_SIZE, pageCount, pageItems } from './music-pagination';

type CardItem = { node: HTMLElement; order: number; date: string; tags: string[] };

const initialized = new WeakSet<HTMLElement>();

function chevron(path: string): string {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + path + '"></path></svg>';
}

function setupMusicLibrary(library: HTMLElement) {
  if (initialized.has(library)) return;
  const list = library.querySelector<HTMLElement>('#music-list-container');
  if (!list) return;
  initialized.add(library);

  const cards: CardItem[] = [...list.querySelectorAll<HTMLElement>(':scope > [data-track-order]')].map(node => ({
    node,
    order: Number(node.dataset.trackOrder),
    date: node.dataset.trackDate ?? '',
    tags: JSON.parse(node.dataset.trackTags ?? '[]') as string[],
  }));
  const pager = library.querySelector<HTMLElement>('[data-music-pagination]');
  const emptyMessage = library.querySelector<HTMLElement>('[data-music-filter-empty]');
  let sort: 'default' | 'recent' = 'default';
  let filter = 'all';
  let page = 1;

  function markSelected(selector: string, selected: HTMLButtonElement) {
    for (const option of library.querySelectorAll<HTMLButtonElement>(selector)) {
      const active = option === selected;
      option.setAttribute('aria-pressed', String(active));
      option.classList.toggle('anime-active', active);
    }
  }

  function arrow(label: string, path: string, target: number, disabled: boolean) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'music-page-btn music-page-arrow';
    button.setAttribute('aria-label', label);
    button.disabled = disabled;
    button.dataset.musicPage = String(target);
    button.innerHTML = chevron(path);
    return button;
  }

  function renderPager(current: number, last: number) {
    if (!pager) return;
    pager.replaceChildren();
    pager.hidden = last <= 1;
    if (last <= 1) return;

    pager.append(arrow('上一页', 'm15 18-6-6 6-6', current - 1, current <= 1));
    const numbers = document.createElement('div');
    numbers.className = 'music-page-numbers';
    for (const item of pageItems(current, last)) {
      if (item === 'ellipsis') {
        const dots = document.createElement('span');
        dots.className = 'music-page-ellipsis';
        dots.setAttribute('aria-hidden', 'true');
        dots.textContent = '…';
        numbers.append(dots);
      } else if (item === current) {
        const span = document.createElement('span');
        span.className = 'music-page-current';
        span.setAttribute('aria-current', 'page');
        span.textContent = String(item);
        numbers.append(span);
      } else {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'music-page-btn music-page-number';
        button.dataset.musicPage = String(item);
        button.setAttribute('aria-label', '第 ' + item + ' 页');
        button.textContent = String(item);
        numbers.append(button);
      }
    }
    pager.append(numbers, arrow('下一页', 'm9 18 6-6-6-6', current + 1, current >= last));
  }

  function render(scrollToTop = false) {
    const matching = cards.filter(card => matchesMusicTag(card.tags, filter));
    const ordered = sortMusic(matching, sort);
    const last = pageCount(ordered.length);
    page = Math.min(Math.max(page, 1), last);
    const start = (page - 1) * MUSIC_PAGE_SIZE;
    const visible = new Set(ordered.slice(start, start + MUSIC_PAGE_SIZE).map(card => card.node));
    const others = cards.filter(card => !matching.includes(card));

    list!.append(...ordered.map(card => card.node), ...others.map(card => card.node));
    for (const card of cards) card.node.hidden = !visible.has(card.node);
    if (emptyMessage) emptyMessage.hidden = !(filter !== 'all' && ordered.length === 0);
    renderPager(page, last);

    if (scrollToTop) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      library.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
    }
  }

  library.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const sortButton = event.target.closest<HTMLButtonElement>('button[data-music-sort]');
    if (sortButton) {
      const next = sortButton.dataset.musicSort;
      if (next !== 'default' && next !== 'recent') return;
      sort = next;
      page = 1;
      markSelected('button[data-music-sort]', sortButton);
      render();
      return;
    }
    const filterButton = event.target.closest<HTMLButtonElement>('button[data-music-filter]');
    if (filterButton) {
      filter = filterButton.dataset.musicFilter ?? 'all';
      page = 1;
      markSelected('button[data-music-filter]', filterButton);
      render();
      return;
    }
    const pageButton = event.target.closest<HTMLButtonElement>('button[data-music-page]');
    if (pageButton && !pageButton.disabled) {
      const next = Number(pageButton.dataset.musicPage);
      if (!Number.isFinite(next)) return;
      page = next;
      render(true);
    }
  });

  render();
}

function initMusicLibraries() {
  document.querySelectorAll<HTMLElement>('[data-music-library]').forEach(setupMusicLibrary);
}

initMusicLibraries();
document.addEventListener('astro:page-load', initMusicLibraries);
