const initialized = new WeakSet<HTMLFormElement>();
function initFilter() {
  const form = document.querySelector<HTMLFormElement>('[data-breakdown-filter]');
  if (!form || initialized.has(form)) return;
  initialized.add(form);
  const rows = [...document.querySelectorAll<HTMLElement>('[data-post-entry]')];
  const feedback = document.querySelector<HTMLElement>('[data-no-matches]');
  const sync = () => {
    const data = new FormData(form);
    const name = String(data.get('title') ?? '').trim().toLowerCase();
    const tag = String(data.get('tag') ?? '');
    for (const row of rows) row.hidden = !(row.dataset.name?.toLowerCase().includes(name) && (!tag || (JSON.parse(row.dataset.tags ?? '[]') as string[]).includes(tag)));
    if (feedback) feedback.hidden = rows.length === 0 || rows.some(row => !row.hidden);
  };
  const input = form.elements.namedItem('tag');
  if (input instanceof HTMLSelectElement) input.value = new URLSearchParams(location.search).get('tag') ?? '';
  form.addEventListener('submit', event => { event.preventDefault(); sync(); });
  form.addEventListener('input', sync);
  sync();
}
initFilter();
document.addEventListener('astro:page-load', initFilter);
