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
- Salaah: `public/salaah.js` works out the times (Fajr 18 degrees, Isha 17, Shafi'i Asr). All
  186 of the Muslim Judicial Council's December 2026 times agree to within a minute.
- Hijri months: `public/moondata.js` holds announced starts up to `HIJRI_OFFICIAL`, then expected
  ones, which can be a day out. Each device can move a month by a day. Moon phases run to 2036.
- Installs on phones: Chrome on Android offers Install; on iPhone or iPad use Safari, Share,
  Add to Home Screen. Connect the calendar inside the installed app.

Tests: `npm install && npm test`
