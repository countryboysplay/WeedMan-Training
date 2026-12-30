// Saves the training on the device. Opens the saved copy right away, then checks for a
// newer one in the background, so updates show the next time it is opened.
var CACHE = 'wm-training-v6-2';
var FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('wm-training-') === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (saved) {
      var fresh = fetch(e.request).then(function (r) {
        if (!r.ok) return r;
        return c.put(e.request, r.clone()).then(function () { return r; });
      });
      if (!saved) return fresh;
      e.waitUntil(fresh.catch(function () {}));
      return saved;
    });
  }));
});
