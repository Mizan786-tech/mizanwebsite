import test from 'node:test';
import assert from 'node:assert/strict';
import handler, { timetable, starts } from '../netlify/functions/salaah.mjs';
const row = (d, t = ['03:47', '05:28', '12:35', '16:20', '19:43', '21:17']) => `<tr><th scope="row">Tue ${d}</th>${t.map(x => `<td>${x}</td>`).join('')}</tr>`;
const page = (rows, cap = 'Cape Town — December 2026') => `<table><caption>${cap}</caption><tbody>${rows.join('\n')}</tbody></table>`;
const full = Array.from({ length: 31 }, (_, i) => row(i + 1));
test('reads a whole month', () => { const t = timetable(page(full)); assert.equal(t.month, '2026-12'); assert.equal(t.days.length, 31); assert.deepEqual(t.days[0], [227, 328, 755, 980, 1183, 1277]); });
test('refuses a short, scrambled or missing timetable', () => {
  assert.equal(timetable(page(full.slice(0, 30))), null);
  assert.equal(timetable(page([row(1, ['05:28', '03:47', '12:35', '16:20', '19:43', '21:17']), ...full.slice(1)])), null);
  assert.equal(timetable('<h1>Under maintenance</h1>'), null);
});
test('reads announced month starts, taking the year from the title', () => {
  const h = `<h3>Moonsighting Results | Start of Jumaadal Aakhirah 1448</h3><p>The crescent was not sighted in South Africa. 1st Jumaadal Aakhirah 1448 corresponds to Wednesday 11 November 2026.</p>
<h3>Moonsighting Results | Start of Rajab 1448</h3><p>In South Africa, the first day of Rajab 1448 corresponds to Friday, 11th December 2026, in-sha-Allah.</p>
<h3>Moonsighting Data | Start of Rajab 1448</h3><p>The sighting shall be on Wed 09 Dec 2026.</p>
<h3>Moonsighting Results | Start of Rabi &#8216;al Thaani 1448</h3><p>the first day of Rabi &#8216;al Thaani 1447 corresponds to Sunday, 13th September 2026</p>
<h3>Moonsighting Results | Start of Sha&#8217;baan 1448</h3><p>To follow.</p><h3>Moonsighting Data | Other</h3><p>corresponds to Friday, 1st January 2027</p>`;
  assert.deepEqual(starts(h), { '1448-6': '2026-11-11', '1448-7': '2026-12-11', '1448-4': '2026-09-13' });
});
test('one site being down does not lose the other', async () => {
  const real = globalThis.fetch;
  globalThis.fetch = async u => { if (/jamiat/.test(u)) throw new Error('down'); return new Response(page(full)); };
  try { const r = await (await handler()).json(); assert.equal(r.months, null); assert.equal(r.times.days.length, 31); } finally { globalThis.fetch = real; }
});
