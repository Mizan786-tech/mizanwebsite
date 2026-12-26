// Reads two public pages for the Salaah page, because browsers may not read them directly:
// 1. the Muslim Judicial Council's salaah timetable for this month (mjc.org.za);
// 2. the start of each Hijri month as announced for the United Ulama Council of South Africa (jamiatsa.org).
// The Hijri date printed on the MJC page is NOT used: in December 2026 it followed the Saudi calculated
// calendar and ran a day ahead of the South African announcement.
const MJC = 'https://mjc.org.za/salaah-times/', MOON = 'https://jamiatsa.org/blog/?category=moonsighting';
const MO = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const p2 = n => String(n).padStart(2, '0');

const text = html => html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ');

export function timetable(html) {
  const cap = /<caption>[^<]*?([A-Z][a-z]+) (20\d\d)\s*<\/caption>/.exec(html), m = cap ? MO.indexOf(cap[1].toLowerCase()) : -1;
  if (m < 0) return null;
  const body = html.slice(cap.index, html.indexOf('</table>', cap.index)), days = [];
  for (const [, d, cells] of body.matchAll(/<tr[^>]*><th[^>]*>\s*[A-Za-z]+ (\d{1,2})\s*<\/th>([\s\S]*?)<\/tr>/g)) {
    const t = [...cells.matchAll(/<td[^>]*>\s*([01]\d|2[0-3]):([0-5]\d)\s*<\/td>/g)].map(x => +x[1] * 60 + +x[2]);
    if (+d !== days.length + 1 || t.length !== 6 || t.some((x, i) => i && x <= t[i - 1])) return null;
    days.push(t);
  }
  return days.length === new Date(Date.UTC(+cap[2], m + 1, 0)).getUTCDate() ? { month: cap[2] + '-' + p2(m + 1), days } : null;
}

const NAMES = [/muh/, /safar/, /rabi.*aw+al|rabi.*[uo]+la/, /rabi.*(th|s)a+n/, /jum.*[uo]+la/, /jum.*(akh|th?a+n)/, /rajab/, /sha.?b/, /rama/, /shaw/, /qa.?[dt]|qi.?d/, /hij/];
export function starts(html) {
  const out = {}, re = /Moonsighting Results \| Start of (.{3,30}?) (1[45]\d\d)\b((?:(?!Moonsighting ).){0,300}?)(?:corresponds? to|will be(?: on)?|is(?: on)?) (?:[A-Z][a-z]+day),? (\d{1,2})(?:st|nd|rd|th)? ([A-Z][a-z]+) (20\d\d)/g;
  for (const [, name, year, , d, mon, y] of text(html).matchAll(re)) {
    const m = NAMES.findIndex(r => r.test(name.toLowerCase())), g = MO.indexOf(mon.toLowerCase());
    // The year comes from the title: the body of the September 2026 notice misprinted it.
    if (m >= 0 && g >= 0 && !out[year + '-' + (m + 1)]) out[year + '-' + (m + 1)] = y + '-' + p2(g + 1) + '-' + p2(d);
  }
  return Object.keys(out).length ? out : null;
}

const read = async (url, parse) => {
  try {
    const r = await fetch(url, { headers: { 'user-agent': 'FamilyDashboard/1.0' }, signal: AbortSignal.timeout(8000) });
    return r.ok ? parse(await r.text()) : null;
  } catch { return null; }
};

export default async () => {
  const [times, months] = await Promise.all([read(MJC, timetable), read(MOON, starts)]);
  // Netlify keeps one answer for an hour, so the two sites are asked at most about once an hour.
  return new Response(JSON.stringify({ times, months }), { headers: { 'content-type': 'application/json', 'cache-control': 'no-cache',
    'netlify-cdn-cache-control': 'public, durable, s-maxage=' + (times && months ? 3600 : 300) } });
};
export const config = { path: '/api/salaah' };
