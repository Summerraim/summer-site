import test from 'node:test';
import assert from 'node:assert/strict';
import { matchesMusicTag, sortMusic } from '../src/lib/music-sort.ts';
import { MUSIC_PAGE_SIZE, pageCount, pageItems } from '../src/lib/music-pagination.ts';

const tracks = [
  { title: 'A', date: '2026-12-23', order: 0 },
  { title: 'B', date: '2026-12-25', order: 1 },
  { title: 'C', date: '2026-12-24', order: 2 },
  { title: 'D', date: '2026-12-25', order: 3 },
];

test('recent sorts by date, keeps same-day order and restores the file order', () => {
  const sorted = sortMusic(tracks, 'recent');
  assert.deepEqual(sorted.map(track => track.title), ['B', 'D', 'C', 'A']);
  assert.deepEqual(sortMusic(sorted, 'default'), tracks);
  assert.deepEqual(tracks.map(track => track.title), ['A', 'B', 'C', 'D']);
});
test('music tag filter matches tags and keeps All showing everything', () => {
  assert.equal(matchesMusicTag(['日语'], '日语'), true);
  assert.equal(matchesMusicTag(['日语', '夜鹿'], '夜鹿'), true);
  assert.equal(matchesMusicTag(['日语'], '夜鹿'), false);
  assert.equal(matchesMusicTag([], 'all'), true);
});

test('music uses 45 songs per page and Mizuki-style page windows', () => {
  assert.equal(MUSIC_PAGE_SIZE, 45);
  assert.equal(pageCount(0), 1);
  assert.equal(pageCount(45), 1);
  assert.equal(pageCount(46), 2);
  assert.equal(pageCount(90), 2);
  assert.equal(pageCount(91), 3);
  assert.deepEqual(pageItems(1, 1), [1]);
  assert.deepEqual(pageItems(2, 3), [1, 2, 3]);
  assert.deepEqual(pageItems(1, 10), [1, 2, 3, 4, 5, 'ellipsis', 10]);
  assert.deepEqual(pageItems(5, 10), [1, 2, 3, 4, 5, 6, 7, 'ellipsis', 10]);
});

