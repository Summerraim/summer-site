import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const paths = ['','projects','skills','skills/articles','skills/learning','game-breakdown/games','game-breakdown/articles','timeline','more/essays','more/music','more/media','more/reading','more/lab','more/guestbook','about'];
const html = route => readFileSync('dist/' + (route ? route + '/' : '') + 'index.html', 'utf8');

test('only main is swapped and every route has an identical outside shell', () => {
  const config = readFileSync('astro.config.mjs', 'utf8');
  assert.match(config, /containers:\s*\['main'\]/);
  for (const route of paths) {
    const markup = html(route);
    const mains = [...markup.matchAll(/<main\b[^>]*>([\s\S]*?)<\/main>/g)];
    assert.equal(mains.length, 1, route || 'home');
    assert.ok(mains[0][0].includes('id="swup-container"'), route || 'home');
    for (const id of ['navbar', 'banner-wrapper', 'sidebar', 'right-sidebar']) {
      assert.ok(markup.includes('id="' + id + '"'), route + ': ' + id);
      assert.ok(!mains[0][0].includes('id="' + id + '"'), route + ': ' + id);
    }
    assert.ok(!mains[0][0].includes('data-mizuki-mascot'), route || 'home');
  }
});
test('about and skills render with the Mizuki Markdown wrapper, even when empty', () => {
  for (const route of ['about', 'skills']) {
    const output = html(route);
    assert.ok(output.includes('prose-base !max-w-none custom-md'), route);
    assert.ok(output.includes('card-base z-10 px-9 py-6 relative w-full'), route);
  }
});
test('music heading contains an anime-style card grid instead of a separate post-list heading card', () => {
  const markup = html('more/music');
  const library = markup.match(/<section[^>]+data-music-library\b[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(library, 'music page card');
  const heading = library.indexOf('<h1');
  const grid = library.indexOf('id="music-list-container"');
  assert.ok(heading >= 0 && grid > heading, 'page title precedes the grid inside the same card');
  assert.match(library, /anime-grid-container/);
  assert.match(library.slice(heading, grid), /data-music-sort="default"[^>]*aria-pressed="true"/);
  assert.match(library.slice(heading, grid), /data-music-sort="recent"[^>]*aria-pressed="false"/);
});

test('all approved routes build under the Pages base', () => {
  for (const route of paths) assert.match(html(route), /Summer/);
  assert.ok(html('').includes('href="/summer-site/projects/"'));
  assert.ok(!existsSync('dist/archive/index.html'));
  assert.ok(!existsSync('dist/game-breakdown/index.html'));
});
test('homepage cards use Mizuki post padding and centered columns', () => {
  const home = html('');
  for (const id of ['featured-projects','featured-breakdowns','in-progress','recent-activity']) {
    assert.match(home, new RegExp('<section[^>]*id="' + id + '"[^>]*class="card-base'));
  }
  assert.ok(home.includes('md:pl-9'));
  assert.ok(home.includes('md:pt-7'));
  assert.ok(home.includes('before:h-5'));
  assert.ok(home.includes('md:flex!'));
});

test('the homepage has four ordered sections and shows activity or its empty state', () => {
  const home = html('');
  let previous = -1;
  for (const id of ['featured-projects','featured-breakdowns','in-progress','recent-activity']) {
    const index = home.indexOf('id="' + id + '"');
    assert.ok(index > previous, id);
    previous = index;
  }
  const activity = home.slice(home.indexOf('id="recent-activity"')).split('</section>')[0];
  assert.match(activity, /最近七天暂无更新|<time datetime="[0-9-]+"/);
});

test('all routes keep the expanding search field and results inside the navbar', () => {
  for (const route of paths) {
    const navbar = html(route).split('id="navbar"')[1]?.split('</nav>')[0] ?? '';
    for (const id of ['search-bar', 'search-input-desktop', 'search-panel']) {
      assert.ok(navbar.includes('id="' + id + '"'), (route || 'home') + ': ' + id);
    }
    assert.ok(navbar.includes('data-site-search'));
    assert.ok(!navbar.includes('<dialog'), route || 'home');
  }
});

test('dropdowns retain their labels and children without arrow icons', () => {
  const markup = html('');
  const navbar = markup.split('id="navbar"')[1]?.split('</nav>')[0] ?? '';
  assert.ok(navbar.includes('id="navbar-links-container"'));
  const triggers = [...navbar.matchAll(/<button[^>]*data-dropdown-trigger[^>]*>/g)].map(match => match[0]);
  assert.equal(triggers.length, 3);
  for (const [i, label] of ['技能', '游戏拆解', '更多'].entries()) {
    assert.ok(triggers[i].includes('aria-label="' + label + '"'), label);
  }
  assert.ok(!navbar.includes('dropdown-arrow'));
  for (const route of ['/skills/articles/', '/game-breakdown/games/', '/more/essays/']) {
    assert.ok(html('').includes('href="/summer-site' + route + '"'), route);
  }
});

test('all pages keep search and theme together in a separate navigation group', () => {
  for (const route of paths) {
    const controls = html(route).split('data-nav-tools')[1]?.split('</nav>')[0] ?? '';
    assert.ok(controls.includes('data-site-search'), route || 'home');
    assert.ok(controls.includes('data-theme-toggle'), route || 'home');
  }
});

test('the original mascot loads its host and model under the Pages base', () => {
  for (const route of ['', 'projects']) {
    const markup = html(route);
    assert.ok(markup.includes('data-mizuki-mascot'), route || 'home');
    assert.ok(markup.includes('src="/summer-site/pio/live2d-host.html"'));
  }
  const host = readFileSync('dist/pio/live2d-host.html', 'utf8');
  assert.ok(host.includes('src="./l2d-widget.min.js"'));
  const modelDir = 'dist/pio/models/NOIR/';
  const refs = JSON.parse(readFileSync(modelDir + 'noir.model3.json', 'utf8')).FileReferences;
  for (const file of [refs.Moc, refs.Physics, refs.DisplayInfo, ...refs.Textures]) assert.ok(existsSync(modelDir + file), file);
});

test('home uses the Mizuki banner and three-column shell without a visitor tracker', () => {
  const markup = html('');
  for (const id of ['banner-wrapper', 'banner-carousel', 'header-waves', 'main-grid', 'sidebar', 'content-wrapper', 'right-sidebar']) {
    assert.ok(markup.includes('id="' + id + '"'), id);
  }
  const right = markup.split('id="right-sidebar"')[1]?.split('</aside>')[0] ?? '';
  assert.deepEqual([...right.matchAll(/data-content-stat="([^"]+)"/g)].map(match => match[1]), ['projects', 'posts', 'breakdowns']);
  assert.ok(!markup.split('id="sidebar"')[1].split('</aside>')[0].includes('data-content-stat'));
  assert.ok(!/umami|googletagmanager|busuanzi|music-player/i.test(markup));
  assert.ok(html('projects').includes('id="right-sidebar"'));
});

test('every section uses the shared Mizuki cards, waves and frosted navigation', () => {
  for (const route of paths) {
    const markup = html(route);
    const main = markup.split('<main')[1]?.split('</main>')[0] ?? '';
    assert.ok(main.includes('class="card-base'), route || 'home');
    assert.ok(markup.includes('data-transparent-mode="semifull"'), route || 'home');
    const waves = markup.split('id="header-waves"')[1]?.split('</svg>')[0] ?? '';
    assert.equal(waves.split('<use').length - 1, 4, route || 'home');
  }
});
