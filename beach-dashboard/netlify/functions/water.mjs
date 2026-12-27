// Beach water tests and alerts from the City of Cape Town's Beach Alerts site, which browsers may not read directly.
// The City's terms allow personal, non-commercial use with credit: keep the credit and the link on the page.
const SITE = 'https://beachalerts.capetown.gov.za/api/';
const day = s => (/^20\d\d-\d\d-\d\d/.exec(s || '') || [''])[0];

export function tests(j) {
  const out = {};
  for (const b of Array.isArray(j?.beaches) ? j.beaches : []) {
    if (b.code && b.name && day(b.lastSampleDate)) out[b.code] = { n: String(b.name), f: String(b.shortTermFlag || '').toLowerCase(), l: String(b.longTermFlag || '').toLowerCase(), d: day(b.lastSampleDate) };
  }
  return Object.keys(out).length ? out : null;
}
export function alerts(j) {
  if (!Array.isArray(j)) return null;
  return j.filter(a => a.title && Array.isArray(a.affectedBeachCodes)).map(a => {
    const t = String(a.title).trim(), state = [a.seawaterState, a.sandState, a.coastState, a.subtype].join(' ');
    return { t, m: String(a.message || '').trim().slice(0, 400), d: day(a.activeFrom), c: a.affectedBeachCodes.map(String),
      closed: /clos/i.test(t + ' ' + state) && !/re-?open|lifted|within/i.test(t) };
  });
}
const read = async (path, parse) => {
  try {
    const r = await fetch(SITE + path, { headers: { 'user-agent': 'FamilyDashboard/1.0', accept: 'application/json' }, signal: AbortSignal.timeout(8000) });
    return r.ok ? parse(await r.json()) : null;
  } catch { return null; }
};
export default async () => {
  const [beaches, news] = await Promise.all([read('beaches', tests), read('alerts/active', alerts)]);
  // One answer is kept for an hour, so the City's site is asked at most about once an hour.
  return new Response(JSON.stringify({ beaches, news }), { headers: { 'content-type': 'application/json', 'cache-control': 'no-cache',
    'netlify-cdn-cache-control': 'public, durable, s-maxage=' + (beaches && news ? 3600 : 300) } });
};
export const config = { path: '/api/water' };
