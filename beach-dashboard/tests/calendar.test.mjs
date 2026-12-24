import test from 'node:test';
import assert from 'node:assert/strict';
import handler, { agenda, allowed } from '../netlify/functions/calendar.mjs';
const ev = s => 'BEGIN:VEVENT\r\n' + s.trim().split('\n').join('\r\n') + '\r\nEND:VEVENT\r\n';
const ICS = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:x\r\nBEGIN:VTIMEZONE\r\nTZID:Africa/Johannesburg\r\nBEGIN:STANDARD\r\nTZOFFSETFROM:+0200\r\nTZOFFSETTO:+0200\r\nTZNAME:SAST\r\nDTSTART:19700101T000000\r\nEND:STANDARD\r\nEND:VTIMEZONE\r\n' +
  ev('UID:1\nSUMMARY:Lunch\nDTSTART:20261224T110000Z\nDTEND:20261224T120000Z') +
  ev('UID:2\nSUMMARY:Sam birthday\nDTSTART;VALUE=DATE:20101228\nDTEND;VALUE=DATE:20101229\nRRULE:FREQ=YEARLY') +
  ev('UID:3\nSUMMARY:Swimming\nDTSTART;TZID=Africa/Johannesburg:20260101T160000\nDTEND;TZID=Africa/Johannesburg:20260101T170000\nRRULE:FREQ=WEEKLY\nEXDATE;TZID=Africa/Johannesburg:20270107T160000') +
  ev('UID:3\nSUMMARY:Swimming moved\nRECURRENCE-ID;TZID=Africa/Johannesburg:20261231T160000\nDTSTART;TZID=Africa/Johannesburg:20261230T090000\nDTEND;TZID=Africa/Johannesburg:20261230T100000') +
  ev('UID:4\nSUMMARY:Camping\nDTSTART;VALUE=DATE:20261223\nDTEND;VALUE=DATE:20261228') +
  ev('UID:5\nSUMMARY:Old\nDTSTART:20260101T110000Z\nDTEND:20260101T120000Z') +
  ev('UID:6\nSUMMARY:Off\nSTATUS:CANCELLED\nDTSTART:20261225T110000Z\nDTEND:20261225T120000Z') + 'END:VCALENDAR\r\n';
const list = agenda(ICS, Date.parse('2026-12-24T10:00:00Z')), get = t => list.filter(e => e.title === t);
test('single, all-day and multi-day events', () => {
  assert.equal(get('Lunch')[0].start, '2026-12-24T13:00');
  assert.deepEqual(get('Camping')[0], { title: 'Camping', start: '2026-12-23', end: '2026-12-27', allDay: true });
  assert.equal(get('Old').length + get('Off').length, 0);
});
test('repeating events, exceptions and skipped dates', () => {
  assert.deepEqual(get('Sam birthday').map(e => e.start), ['2026-12-28']);
  assert.equal(get('Swimming moved')[0].start, '2026-12-30T09:00');
  const s = get('Swimming').map(e => e.start);
  assert.equal(s[0], '2026-12-24T16:00');
  assert.ok(!s.some(x => /2026-12-31|2027-01-07/.test(x)) && s.includes('2027-01-14T16:00'));
});
test('only Google calendar links are fetched', async () => {
  const good = 'https://calendar.google.com/calendar/ical/a%40group.calendar.google.com/private-abc/basic.ics';
  assert.equal(allowed(good), good);
  for (const bad of ['http://calendar.google.com/calendar/ical/a/b/basic.ics', 'https://calendar.google.com.evil.com/calendar/ical/a/b/basic.ics', 'https://169.254.169.254/', 'x', undefined]) assert.equal(allowed(bad), null);
  const r = await handler(new Request('http://x/api/calendar', { method: 'POST', body: JSON.stringify({ url: 'https://example.com' }) }));
  assert.equal(r.status, 400);
});
