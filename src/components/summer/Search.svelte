<script lang="ts">
  type Result = { url: string; meta: { title?: string; type?: string }; raw_content?: string };
  type Index = { search: (query: string) => Promise<{ results: Array<{data: () => Promise<Result>}> }>; options: (options: { baseUrl: string }) => Promise<void> };
  let { indexUrl }: { indexUrl: string } = $props();
  let dialog: HTMLDialogElement;
  let index: Promise<Index> | undefined;
  let query = $state('');
  let results = $state<Result[]>([]);
  let status = $state('');
  let request = 0;
  function load() {
    return index ??= import(/* @vite-ignore */ indexUrl).then(async (engine: Index) => {
      await engine.options({ baseUrl: import.meta.env.BASE_URL });
      return engine;
    }).catch(error => { index = undefined; throw error; });
  }
  async function search(event: SubmitEvent) {
    event.preventDefault();
    const version = ++request;
    const keyword = query.trim();
    results = [];
    status = '';
    if (!keyword) return;
    status = '搜索中…';
    try {
      const response = await (await load()).search(keyword);
      const matches = await Promise.all(response.results.slice(0, 20).map(result => result.data()));
      if (version !== request) return;
      results = matches.filter(match => match.meta.type && match.meta.type !== '页面');
      status = results.length ? '' : '没有找到相关内容。';
    } catch { if (version === request) status = '搜索索引不可用，请在构建后预览。'; }
  }
</script>
<button type="button" class="control" data-site-search onclick={() => dialog.showModal()}>搜索</button>
<dialog bind:this={dialog} aria-labelledby="search-title">
  <div class="header"><h2 id="search-title">全站搜索</h2><button type="button" class="control" onclick={() => dialog.close()}>关闭</button></div>
  <form onsubmit={search}><input aria-label="搜索关键词" placeholder="输入关键词" bind:value={query} /><button class="control">搜索</button></form>
  <p role="status">{status}</p>
  <ul>{#each results as result (result.url)}<li><a href={result.url}>{result.meta.title ?? result.url}</a> <small>{result.meta.type ?? '页面'}</small></li>{/each}</ul>
</dialog>
<style>
  dialog{margin:auto;width:min(36rem,95vw);max-height:78vh;color:inherit;background:var(--card-bg);border:0;border-radius:1rem;padding:1.25rem;box-shadow:0 16px 80px #0005}
  dialog::backdrop{background:#00122870}.header,form{display:flex;gap:.5rem;align-items:center;justify-content:space-between}input{flex:1;min-width:0;padding:.65rem;border:1px solid var(--line-divider);border-radius:.5rem}ul{padding-left:1rem}li{margin-block:.65rem}small{color:var(--btn-content)}
</style>
