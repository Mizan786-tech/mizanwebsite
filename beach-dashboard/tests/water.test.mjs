import test from 'node:test';
import assert from 'node:assert/strict';
import handler, { tests, alerts } from '../netlify/functions/water.mjs';
const beach = { code: 'XCS01', name: 'Muizenberg', shortTermFlag: 'Green', longTermFlag: 'Good', lastSampleDate: '2026-12-18' };
const alert = (title, x = {}) => ({ title, message: 'm', activeFrom: '2026-12-17T08:00:00+02:00', affectedBeachCodes: ['XCS01'], seawaterState: 'Hidden', ...x });
test('reads results and skips broken rows', () => { assert.deepEqual(tests({ beaches: [beach, { name: 'x' }] }), { XCS01: { n: 'Muizenberg', f: 'green', l: 'good', d: '2026-12-18' } }); assert.equal(tests({}), null); assert.equal(tests(null), null); });
test('knows a closure from a reopening', () => {
  const c = l => alerts(l).map(a => a.closed);
  assert.deepEqual(c([alert('Beach temporarily closed'), alert('Beach reopened after closure'), alert('Buoys deployed'), alert('Sewage spill', { seawaterState: 'Closed' }), alert('Results within guidelines')]), [true, false, false, true, false]);
  assert.equal(alerts({ error: 1 }), null);
});
test('one part being down does not lose the other', async () => {
  const real = globalThis.fetch; globalThis.fetch = async u => { if (/alerts\/active/.test(u)) throw new Error('down'); return Response.json({ beaches: [beach] }); };
  try { const r = await (await handler()).json(); assert.equal(r.news, null); assert.ok(r.beaches.XCS01); } finally { globalThis.fetch = real; }
});
