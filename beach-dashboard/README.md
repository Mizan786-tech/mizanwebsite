# Beach and family dashboard

A full-screen page for an old tablet: waves, wind, tide, water and air for the
morning, mid-afternoon and late afternoon, for the next 10 days at 17 Cape Town beaches,
plus webcams and a spoken report. The menu opens the family Google Calendar, salaah times
with the Hijri calendar and moon phases, and City services. Muizenberg is the home page. Host it on Netlify:
the calendar needs the function in `netlify/functions`.

- Forecast: Open-Meteo (free for non-commercial use), refreshed every 30 minutes.
- Webcams: edit `public/webcams.js`.
- Voice: the tablet's own text-to-speech voice.
- Shark flag: Shark Spotters publishes no feed we can read, so the page only links to them.
- Family calendar: the secret iCal address is typed in on each device and kept only in
  that browser. The function passes it to Google and stores nothing. Never put the
  address in this repository.
- Ask button: "beach report", "ten day report", "surf at Strand on Friday",
  "next salaah", "when is maghrib", "islamic date", "moon", "what's on today",
  "what's on tomorrow", "this week", "birthdays", "webcam", "stop". Needs Chrome, a
  microphone and an https address. Chrome sends the speech to Google to recognise it.
- "Hey Anas" switch: off by default. While on, the page listens all the time (Chrome sends
  that sound to Google) and acts only on what follows the name.
- City services: poster details and phone numbers are in `public/services.js`.
- Beaches: `public/beaches.js`. Neighbouring beaches can fall in the same square of the wave
  model and then show the same waves. Webcams show for Muizenberg only.
- Look: `public/scene.js` draws the beach for the real time of day, wave height and moon. Green, amber
  and red are used only for conditions. Heading font: Fredoka (OFL, licence in `public/`).
- Best beaches: one request compares all the beaches for wind, waves, water and rain.
- Backup weather: MET Norway, asked only when Open-Meteo does not answer. Credit must stay in the footer.
- Salaah: `netlify/functions/salaah.mjs` reads the MJC timetable for the month, at most about once an hour.
  A row is used only if it is within 6 minutes of our own sums in `public/salaah.js`, which also fill in when
  the site is down or the new month is not out yet.
- Hijri months: the same function reads the announced starts from Jamiatul Ulama South Africa's moonsighting
  results. The Hijri date on the MJC page is not used: it followed the Saudi calendar, a day ahead.
  `public/moondata.js` holds expected starts for months not announced yet. Each device can move a month by a day. Moon phases run to 2036.
- Halaal and masjid nearby: `public/halaal/`, a page of its own. The places are in `data.js`, one per line, and were
  checked on 27 December 2026. MJC certificates end on 31 December, so check them again in January. "Use my location"
  works only on https; the position is used in the page and never sent or kept. Keep the OpenStreetMap credit.
  Ask for "halaal restaurants" or "masjid near me".
- Traffic: each beach in `beaches.js` has its usual roads and a name for Google Maps and Waze, which show live driving time.
  The traffic map with cameras is SANRAL's own embed (i-traffic.co.za, Extras, Embedded Map). Its terms forbid copying the
  camera pictures or data and linking to pages other than the home page and `/map`. For our own traffic list, ask SANRAL for an API key.
- Water quality: `netlify/functions/water.mjs` reads the City's Beach Alerts results and notices, about once an hour. Its terms
  allow personal, non-commercial use with credit, so keep the credit. Closed or twice-failed beaches are left out of Best beaches.
- Emergency page: numbers are in `services.js`. Opens offline. Ask "emergency" or "we had a crash".
- Installs on phones: Chrome on Android offers Install; on iPhone or iPad use Safari, Share,
  Add to Home Screen. Connect the calendar inside the installed app.

Tests: `npm install && npm test`
