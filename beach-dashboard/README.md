# Beach and family dashboard

A full-screen page for an old tablet: waves, wind, tide, water and air for the
morning, mid-afternoon and late afternoon, today and tomorrow, plus webcams and a
spoken report. A second screen shows a family Google Calendar. Host it on Netlify:
the calendar needs the function in `netlify/functions`.

- Forecast: Open-Meteo (free for non-commercial use), refreshed every 30 minutes.
- Webcams: edit `public/webcams.js`.
- Voice: the tablet's own text-to-speech voice.
- Shark flag: Shark Spotters publishes no feed we can read, so the page only links to them.
- Family calendar: the secret iCal address is typed in on each device and kept only in
  that browser. The function passes it to Google and stores nothing. Never put the
  address in this repository.
- Ask button: "beach report", "beach report for tomorrow", "what's on today",
  "what's on tomorrow", "this week", "birthdays", "webcam", "stop". Needs Chrome, a
  microphone and an https address. Chrome sends the speech to Google to recognise it.

Tests: `npm install && npm test`
