<script lang="ts">
  import { onMount, tick } from 'svelte';

  type Result = { url: string; meta: { title?: string; type?: string } };
  type Index = {
    search: (query: string) => Promise<{ results: Array<{ data: () => Promise<Result> }> }>;
    options: (options: { baseUrl: string }) => Promise<void>;
  };
  let { indexUrl }: { indexUrl: string } = $props();
  let widget: HTMLDivElement;
  let desktopInput: HTMLInputElement;
  let mobileInput: HTMLInputElement;
  let desktopTrigger: HTMLButtonElement;
  let mobileTrigger: HTMLButtonElement;
  let mode = $state<'closed' | 'desktop' | 'mobile'>('closed');
  let query = $state('');
  let results = $state<Result[]>([]);
  let status = $state('');
  let index: Promise<Index> | undefined;

  function loadIndex() {
    return index ??= import(/* @vite-ignore */ indexUrl).then(async (engine: Index) => {
      await engine.options({ baseUrl: import.meta.env.BASE_URL });
      return engine;
    }).catch(error => { index = undefined; throw error; });
  }

  async function open(target: 'desktop' | 'mobile') {
    if (mode === target) return;
    mode = target;
    await tick();
    if (mode === target) (target === 'desktop' ? desktopInput : mobileInput)?.focus();
  }

  function close(restoreFocus = false) {
    const previous = mode;
    mode = 'closed';
    if (restoreFocus) (previous === 'desktop' ? desktopTrigger : mobileTrigger)?.focus();
  }

  onMount(() => {
    const breakpoint = matchMedia('(min-width: 1024px)');
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !widget.contains(event.target)) close();
    }
    const reset = () => close();
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('astro:before-swap', reset);
    breakpoint.addEventListener('change', reset);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('astro:before-swap', reset);
      breakpoint.removeEventListener('change', reset);
    };
  });

  $effect(() => {
    const keyword = query.trim();
    results = [];
    status = '';
    if (!keyword || mode === 'closed') return;
    let stale = false;
    status = '搜索中…';
    const timer = setTimeout(async () => {
      try {
        const response = await (await loadIndex()).search(keyword);
        const matches = await Promise.all(response.results.slice(0, 20).map(hit => hit.data()));
        if (stale) return;
        results = matches.filter(hit => hit.meta.type && hit.meta.type !== '页面');
        status = results.length ? '' : '没有找到相关内容。';
      } catch {
        if (!stale) status = '搜索索引不可用，请在构建后预览。';
      }
    }, 300);
    return () => { stale = true; clearTimeout(timer); };
  });
</script>

{#snippet searchIcon()}
  <svg class="" aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="m19.6 21l-6.3-6.3q-.75.6-1.725.95T9.5 16q-2.725 0-4.612-1.888T3 9.5t1.888-4.612T9.5 3t4.613 1.888T16 9.5q0 1.1-.35 2.075T14.7 13.3l6.3 6.3zM9.5 14q1.875 0 3.188-1.312T14 9.5t-1.312-3.187T9.5 5T6.313 6.313T5 9.5t1.313 3.188T9.5 14"/></svg>
{/snippet}

<div class="search-widget" bind:this={widget} data-site-search data-search-state={mode}
  onpointerleave={(event) => { if (event.pointerType === 'mouse' && mode === 'desktop' && !query.trim()) close(); }}
  onfocusout={(event) => { if (!(event.relatedTarget instanceof Node) || !widget.contains(event.relatedTarget)) close(); }}
  onkeydown={(event) => { if (event.key === 'Escape' && mode !== 'closed') { event.preventDefault(); close(true); } }}>
  <div class="hidden lg:block relative w-11 h-11 shrink-0">
    <div id="search-bar" class="flex transition-all items-center h-11 rounded-lg absolute right-0 top-0 shrink-0 {mode === 'desktop' ? 'w-48 bg-black/4 hover:bg-black/6 focus-within:bg-black/6 dark:bg-white/5 dark:hover:bg-white/10 dark:focus-within:bg-white/10' : 'w-11'}"
      onpointerdown={(event) => { if (mode === 'desktop' && event.target === event.currentTarget) event.preventDefault(); }}>
      <button type="button" class="search-desktop-trigger btn-plain rounded-lg h-11 w-11 shrink-0" bind:this={desktopTrigger}
        aria-label="搜索" aria-controls="search-input-desktop" aria-expanded={mode === 'desktop'} disabled={mode === 'desktop'}
        onmouseenter={() => open('desktop')} onclick={() => open('desktop')}>
        {@render searchIcon()}
      </button>
      <input id="search-input-desktop" type="search" aria-label="搜索关键词" placeholder="搜索…" bind:this={desktopInput}
        bind:value={query} hidden={mode !== 'desktop'} class="min-w-0 flex-1 pr-2 text-sm bg-transparent text-black/75 dark:text-white/75" />
    </div>
  </div>
  <button type="button" id="search-switch" class="btn-plain scale-animation lg:hidden! rounded-lg w-11 h-11 active:scale-90"
    bind:this={mobileTrigger} aria-label="搜索" aria-controls="search-panel" aria-expanded={mode === 'mobile'}
    onclick={() => mode === 'mobile' ? close(true) : open('mobile')}>
    {@render searchIcon()}
  </button>
  <div id="search-panel" class="float-panel search-panel absolute md:w-120 top-20 left-4 md:left-auto right-4 z-50 rounded-2xl p-2"
    hidden={mode === 'closed' || (mode === 'desktop' && !query.trim())}>
    <div id="search-bar-inside" class="flex relative lg:hidden items-center h-11 rounded-xl bg-black/4 dark:bg-white/5 px-3 gap-2" hidden={mode !== 'mobile'}>
      {@render searchIcon()}
      <input type="search" aria-label="搜索关键词" placeholder="搜索…" bind:this={mobileInput} bind:value={query} class="flex-1 min-w-0 bg-transparent text-sm" />
    </div>
    <p role="status" class="px-3 py-2 text-sm muted" hidden={!status}>{status}</p>
    {#each results as item (item.url)}
      <a href={item.url} class="transition block rounded-xl text-lg px-3 py-2 hover:bg-(--btn-plain-bg-hover) active:bg-(--btn-plain-bg-active)">
        <span class="font-bold">{item.meta.title ?? item.url}</span>
        <small class="ml-2 text-(--btn-content)">{item.meta.type}</small>
      </a>
    {/each}
  </div>
</div>

<style>
  /* Match Mizuki: the expanded bar supplies the focus background, not the input outline. */
  #search-input-desktop:focus { outline: 0; }
  .search-desktop-trigger:disabled { pointer-events: none; }
  #search-panel { max-height: calc(100vh - 100px); overflow-y: auto; }
  [hidden] { display: none !important; }
</style>
