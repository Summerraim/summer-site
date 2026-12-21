import test from 'node:test';
import assert from 'node:assert/strict';
import { recentActivity } from '../src/lib/activity.ts';

test('seven days include today and the previous six days, grouped by date and type', () => {
  const publications = [
    { date:'2026-11-13', type:'项目' },
    { date:'2026-11-14', type:'技术文章' },
    { date:'2026-11-20', type:'游戏拆解' },
    { date:'2026-11-20', type:'项目' },
    { date:'2026-11-20', type:'游戏拆解' },
    { date:'2026-11-21', type:'游戏拆解' },
  ];
  assert.deepEqual(recentActivity(publications, '2026-11-20'), [
    { date:'2026-11-20', counts:[['游戏拆解',2],['项目',1]] },
    { date:'2026-11-14', counts:[['技术文章',1]] },
  ]);
});
