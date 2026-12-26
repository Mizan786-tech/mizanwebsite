import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const w = {}; const cx = vm.createContext({ window: w });
for (const f of ['moondata.js', 'salaah.js']) vm.runInContext(fs.readFileSync(new URL('../public/' + f, import.meta.url), 'utf8'), cx);
const S = w.Salaah, mins = s => +s.slice(0, 2) * 60 + +s.slice(3);
// Published by the Muslim Judicial Council at mjc.org.za/salaah-times, December 2026.
const MJC = `1 03:47 05:28 12:35 16:20 19:43 21:17
2 03:47 05:28 12:36 16:20 19:43 21:19
3 03:46 05:28 12:36 16:21 19:44 21:20
4 03:46 05:28 12:36 16:21 19:45 21:21
5 03:46 05:28 12:37 16:22 19:46 21:22
6 03:45 05:28 12:37 16:22 19:47 21:23
7 03:45 05:28 12:38 16:23 19:48 21:24
8 03:45 05:28 12:38 16:23 19:48 21:25
9 03:45 05:28 12:39 16:23 19:49 21:26
10 03:45 05:28 12:39 16:24 19:50 21:27
11 03:45 05:29 12:40 16:24 19:51 21:28
12 03:45 05:29 12:40 16:25 19:51 21:28
13 03:45 05:29 12:40 16:25 19:52 21:29
14 03:45 05:29 12:41 16:26 19:53 21:30
15 03:45 05:29 12:41 16:26 19:53 21:31
16 03:46 05:30 12:42 16:27 19:54 21:31
17 03:46 05:30 12:42 16:27 19:55 21:32
18 03:46 05:31 12:43 16:28 19:55 21:33
19 03:47 05:31 12:43 16:28 19:56 21:33
20 03:47 05:31 12:44 16:29 19:56 21:34
21 03:47 05:32 12:44 16:29 19:57 21:34
22 03:48 05:32 12:45 16:30 19:57 21:35
23 03:48 05:33 12:45 16:30 19:58 21:35
24 03:49 05:33 12:46 16:31 19:58 21:36
25 03:50 05:34 12:46 16:31 19:59 21:36
26 03:50 05:35 12:47 16:32 19:59 21:36
27 03:51 05:35 12:47 16:32 19:59 21:37
28 03:52 05:36 12:48 16:33 20:00 21:37
29 03:52 05:37 12:48 16:33 20:00 21:37
30 03:53 05:37 12:49 16:34 20:00 21:37
31 03:54 05:38 12:49 16:34 20:00 21:37`;
test('matches the MJC timetable for December 2026 within a minute', () => {
  const off = []; let one = 0;
  for (const line of MJC.trim().split('\n')) {
    const [d, ...t] = line.split(' ');
    S.times('2026-12-' + d.padStart(2, '0')).forEach((x, i) => { const e = Math.round(x.t * 60) - mins(t[i]); if (e) one++; if (Math.abs(e) > 1) off.push(`${d} ${x.n} ${e}`); });
  }
  assert.deepEqual(off, []); assert.ok(one < 20, one + ' times a minute out');
});
test('every day for ten years has times in order', () => {
  for (let n = S.dayNo('2026-12-01'); n < S.dayNo('2036-12-01'); n++) {
    const t = S.times(S.iso(n)).map(x => x.t);
    for (let i = 1; i < 6; i++) assert.ok(t[i] > t[i - 1], S.iso(n));
  }
});
test('Hijri dates follow the official South African month starts', () => {
  const M = S.months();
  const h = d => { const x = S.hijri(S.dayNo(d), M); return x.d + ' ' + x.m.name + ' ' + x.m.y; };
  assert.equal(h('2026-12-10'), '30 Jumada al-Akhirah 1448');
  assert.equal(h('2026-12-11'), '1 Rajab 1448');
  assert.equal(h('2026-12-26'), '16 Rajab 1448');
  for (let i = 1; i < M.length; i++) assert.ok([29, 30].includes(M[i].s - M[i - 1].s), M[i].k);
});
test('a correction moves one month and keeps lengths of 29 or 30 days', () => {
  for (const a of [-1, 1]) {
    const M = S.months({ '1448-8': a }), i = M.findIndex(m => m.k === '1448-8');
    assert.equal(M[i].s, S.dayNo('2027-01-10') + a);
    assert.ok([29, 30].includes(M[i + 1].s - M[i].s));
  }
});
test('moon phases', () => {
  const m = S.moon(Date.parse('2026-12-24T01:28:00Z'));
  assert.equal(m.name, 'Full moon'); assert.ok(m.lit > 0.99);
  assert.equal(S.moon(Date.parse('2026-12-27T10:00:00Z')).name, 'Waning gibbous');
});
test('announced month starts are used, a wild one is ignored, and the next month keeps 29 or 30 days', () => {
  const at = (off, k) => { const m = S.months({}, off).find(x => x.k === k); return [S.iso(m.s), m.ok]; };
  assert.deepEqual(at({ '1448-8': '2027-01-09' }, '1448-8'), ['2027-01-09', true]);
  assert.deepEqual(at({ '1448-8': '2027-01-20' }, '1448-8'), ['2027-01-10', false]);
  assert.deepEqual(at({ '1448-8': '2027-01-11' }, '1448-8'), ['2027-01-10', false]); // would make Rajab 31 days
  const M = S.months({}, { '1448-8': '2027-01-09' });
  for (let i = 1; i < 12; i++) assert.ok([29, 30].includes(M[i].s - M[i - 1].s), M[i].k);
});
