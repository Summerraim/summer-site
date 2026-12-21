<script lang="ts">
  interface Slide { title: string; cover: string; description: string; role: string; tags: string[]; url: string }
  let { slides }: { slides: Slide[] } = $props();
  let current = $state(0);
  const slide = $derived(slides[current]);
  function move(offset: number) { current = (current + offset + slides.length) % slides.length; }
</script>
{#if slide}
  <div class="carousel" aria-roledescription="轮播" aria-label="精选项目">
    <div class="image">
      <a href={slide.url}><img src={slide.cover} alt={slide.title + '的封面'} /></a>
      {#if slides.length > 1}
        <button type="button" class="prev" onclick={() => move(-1)} aria-label="上一个项目">❮</button>
        <button type="button" class="next" onclick={() => move(1)} aria-label="下一个项目">❯</button>
      {/if}
    </div>
    <div aria-live="polite"><h3><a href={slide.url}>{slide.title}</a></h3><p>{slide.description}</p><p>我的职责：{slide.role}</p><ul class="pill-row">{#each slide.tags as tag}<li class="pill">{tag}</li>{/each}</ul><a class="control" href={slide.url}>查看详情 →</a></div>
    {#if slides.length > 1}<div class="position">{#each slides as item, index (item.url)}<button type="button" aria-label={'查看 ' + item.title} aria-current={current === index ? 'true' : undefined} onclick={() => current = index}>{current === index ? '●' : '○'}</button>{/each}</div>{/if}
  </div>
{/if}
<style>
.image{position:relative;overflow:hidden;border-radius:.9rem}img{width:100%;aspect-ratio:16/7;object-fit:cover;display:block}.image button{position:absolute;top:50%;translate:0 -50%;background:#162339b0;color:white;border-radius:.5rem;padding:.45rem .75rem}.prev{left:.7rem}.next{right:.7rem}h3{font-size:1.25rem;font-weight:750;margin:.75rem 0 .25rem}.control{margin-top:.65rem}.position{text-align:center;color:var(--btn-content)}.position button{padding:.15rem .4rem}
</style>
