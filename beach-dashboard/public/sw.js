// Lets the installed app open without a connection. It keeps only the page's own files:
// never the calendar, the forecast or anything from another site.
var CACHE = 'shell-6';
var FILES = ['/', '/webcams.js', '/services.js', '/beaches.js', '/moondata.js', '/salaah.js', '/scene.js', '/halaal/', '/halaal/data.js', '/fredoka.woff2', '/manifest.webmanifest', '/icons/192.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (n) { return n !== CACHE; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || FILES.indexOf(u.pathname) < 0) return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var copy = r.clone(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(u.pathname, copy); })); }
    return r;
  }).catch(function () { return caches.match(u.pathname); }));
});
