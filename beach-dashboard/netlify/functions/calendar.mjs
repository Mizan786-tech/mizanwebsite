// Reads a Google Calendar "secret iCal address" for the tablet, because Google does
// not let web pages fetch it directly. The address comes from the tablet with each
// request and is never stored or logged here. Only titles and times are returned.
import ICAL from 'ical.js';

const DAYS = 62, MAX = 5e6, OFFSET = 72e5; // Cape Town is always UTC+2
const reply = (status, body) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export function allowed(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && u.host === 'calendar.google.com' && !u.username &&
      /^\/calendar\/ical\/[^/]+\/[^/]+\/basic\.ics$/.test(u.pathname) ? u.origin + u.pathname : null;
  } catch { return null; }
}

const dayOf = ms => new Date(ms).toISOString().slice(0, 10);
const local = t => new Date(t.toUnixTime() * 1000 + OFFSET).toISOString().slice(0, 16);

export function agenda(text, now = Date.now()) {
  const cal = new ICAL.Component(ICAL.parse(text));
  const first = dayOf(now + OFFSET), last = dayOf(now + OFFSET + DAYS * 864e5), out = [];
  const add = (item, start, end) => {
    if (item.component.getFirstPropertyValue('status') === 'CANCELLED') return;
    const allDay = start.isDate;
    let s, e;
    if (allDay) {
      s = start.toString();
      e = dayOf(Math.max(Date.parse(s), Date.parse(end.toString()) - 864e5)); // iCal end dates are exclusive
    } else { s = local(start); e = local(end); }
    if (e.slice(0, 10) < first || s.slice(0, 10) > last) return;
    out.push({ title: String(item.summary || 'Busy').slice(0, 200), start: s, end: e, allDay });
  };
  for (const v of cal.getAllSubcomponents('vevent')) {
    try {
      const ev = new ICAL.Event(v);
      if (ev.isRecurrenceException()) continue; // applied through its parent event
      if (!ev.isRecurring()) { add(ev, ev.startDate, ev.endDate); continue; }
      const it = ev.iterator();
      for (let n = 0, t; n < 20000 && (t = it.next()); n++) {
        const day = t.isDate ? t.toString() : local(t).slice(0, 10);
        if (day > last) break;
        if (Date.parse(day) < Date.parse(first) - 40 * 864e5) continue;
        const o = ev.getOccurrenceDetails(t);
        add(o.item, o.startDate, o.endDate);
      }
    } catch { /* skip one unreadable event, keep the rest */ }
  }
  return out.sort((a, b) => a.start < b.start ? -1 : a.start > b.start ? 1 : 0).slice(0, 400);
}

export default async req => {
  if (req.method !== 'POST') return reply(405, { error: 'POST only' });
  let url;
  try { url = allowed((await req.json()).url); } catch { /* handled below */ }
  if (!url) return reply(400, { error: 'link' });
  try {
    const r = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(8000) });
    if (!r.ok) return reply(r.status === 404 || r.status === 403 ? 400 : 502, { error: r.status === 404 || r.status === 403 ? 'link' : 'google' });
    const text = await r.text();
    if (text.length > MAX) return reply(502, { error: 'size' });
    return reply(200, { events: agenda(text) });
  } catch { return reply(502, { error: 'google' }); }
};
export const config = { path: '/api/calendar' };
