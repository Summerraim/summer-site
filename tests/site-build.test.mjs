import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const paths = ['','projects','skills','skills/articles','skills/learning','game-breakdown/games','game-breakdown/articles','timeline','more/essays','more/music','more/media','more/reading','more/lab','more/guestbook','about'];
const html = route => readFileSync('dist/' + (route ? route + '/' : '') + 'index.html', 'utf8');
test('all approved routes build under the Pages base', () => {
  for (const route of paths) assert.match(html(route), /Summer/);
  assert.ok(html('').includes('href="/summer-site/projects/"'));
  assert.ok(!existsSync('dist/archive/index.html'));
  assert.ok(!existsSync('dist/game-breakdown/index.html'));
});
test('the homepage has four ordered sections, with search only there', () => {
  const home = html('');
  let previous = -1;
  for (const id of ['featured-projects','featured-breakdowns','in-progress','recent-activity']) {
    const index = home.indexOf('id="' + id + '"');
    assert.ok(index > previous, id);
    previous = index;
  }
  assert.match(home, /data-site-search/);
  assert.doesNotMatch(html('projects'), /data-site-search/);
  assert.match(home, /最近七天暂无更新/);
});
