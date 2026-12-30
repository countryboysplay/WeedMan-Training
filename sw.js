// Saves the training on the device. Opens the saved copy right away, then checks for a
// newer one in the background, so updates show the next time it is opened.
// Photo names change when the photo changes, so an update only downloads new photos.
var CACHE = 'wm-training-91e6bf9c', PHOTOS = 'wm-training-photos';
var FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
var IMGS = ["img/06ab16da46.jpg", "img/07821753ef.jpg", "img/0dc25b0614.jpg", "img/132d8576c6.jpg", "img/138a1af3a3.jpg", "img/143ef252f8.jpg", "img/1448eae786.jpg", "img/15a6519247.jpg", "img/173db22ad2.jpg", "img/1c61a0ce1b.jpg", "img/20e0717267.jpg", "img/22747164c9.jpg", "img/25b30076f3.jpg", "img/263779ab26.jpg", "img/26b47ec683.jpg", "img/270bafa1ee.jpg", "img/27cb32c134.jpg", "img/285a973c88.jpg", "img/299b406625.jpg", "img/2a05a6e781.jpg", "img/2ab2cdabbc.jpg", "img/2d5418c749.jpg", "img/2f609fe29b.jpg", "img/308332ebb1.jpg", "img/32debe3959.jpg", "img/332ee5bb68.jpg", "img/3374342e9b.jpg", "img/3469286878.jpg", "img/36a3ffb87b.jpg", "img/3a162a1488.jpg", "img/3c42a2184a.jpg", "img/3c77a21d5a.jpg", "img/3d7edf8dd4.jpg", "img/3f0bf746a2.jpg", "img/3f7db563af.jpg", "img/4dbe94eff4.jpg", "img/4df427a5a5.jpg", "img/4e20a3facb.jpg", "img/4e40f1e3c3.jpg", "img/4e7f89a931.jpg", "img/511f348de5.jpg", "img/5145ec27dc.jpg", "img/519649f0db.jpg", "img/51bb8f86b7.jpg", "img/5238a7b9c5.jpg", "img/54282d4fa2.jpg", "img/56642895b1.jpg", "img/5b19b4b385.jpg", "img/620b5b35f1.jpg", "img/62a9b55c1e.jpg", "img/6357c2cc4f.jpg", "img/64691dd14d.jpg", "img/67a6bb5d37.jpg", "img/68d17e5ef4.jpg", "img/6a1451d7ed.jpg", "img/6bc673436b.jpg", "img/6e566c1e13.jpg", "img/6ed0710298.jpg", "img/70c6634d66.jpg", "img/7251988c04.jpg", "img/72e8bccaf9.jpg", "img/74b8170dab.jpg", "img/76f5aa3486.jpg", "img/7b4c8f2058.jpg", "img/7c59d63156.jpg", "img/7eda8e49b3.jpg", "img/872087cc7c.jpg", "img/88303f35cd.jpg", "img/8d36ab3373.jpg", "img/8dc8532c4f.jpg", "img/8de242a686.jpg", "img/8f2edad289.jpg", "img/90fdc115fb.jpg", "img/9249961bdc.jpg", "img/9423129c8f.jpg", "img/951a7bd2a7.jpg", "img/97a404c413.jpg", "img/97c98aa041.jpg", "img/983cac059f.jpg", "img/9902d6c6c6.jpg", "img/9bc9fd420d.jpg", "img/9c9b81968a.jpg", "img/9d5503434c.jpg", "img/9e1011122f.jpg", "img/9efbcafb48.jpg", "img/9fd8d66715.jpg", "img/a25141c399.jpg", "img/a3c17e3b07.jpg", "img/a4383d74fb.jpg", "img/a4a02eddc7.jpg", "img/a8b74da280.jpg", "img/a949e18004.jpg", "img/b6b8a0e03c.jpg", "img/b8adbc0a6a.jpg", "img/bae6e00693.jpg", "img/bdee2a846b.jpg", "img/be5845326a.jpg", "img/bee0dfb9ca.jpg", "img/c242be16e9.jpg", "img/cb833a82de.jpg", "img/cdf0d04ee5.jpg", "img/d197f81321.jpg", "img/d703972c81.jpg", "img/d869d5ad30.jpg", "img/dc89b9f834.jpg", "img/e01df31d19.jpg", "img/e0939b3a66.jpg", "img/e2760fc05c.jpg", "img/e47d4dd501.jpg", "img/e75878c041.jpg", "img/e960ccec68.jpg", "img/ea4da10884.jpg", "img/ebd094afc2.jpg", "img/ebf9d4899e.jpg", "img/eda20afd99.jpg", "img/eede8cd3d0.jpg", "img/eff84d3da0.jpg", "img/f71f0b89b1.jpg", "img/f9a94280c8.jpg", "img/faebd4f026.jpg", "img/fe0e73250c.jpg"];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'no-cache' }); }));
  }).then(function () { return caches.open(PHOTOS); }).then(function (c) {
    return Promise.all(IMGS.map(function (f) {
      return c.match(f).then(function (hit) { return hit || c.add(f); });
    }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('wm-training-') === 0 && k !== CACHE && k !== PHOTOS; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return caches.open(PHOTOS); }).then(function (c) {
    var keep = IMGS.map(function (f) { return new URL(f, self.registration.scope).href; });
    return c.keys().then(function (rs) {
      return Promise.all(rs.filter(function (r) { return keep.indexOf(r.url) < 0; }).map(function (r) { return c.delete(r); }));
    });
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.indexOf('/img/') > -1) {
    e.respondWith(caches.open(PHOTOS).then(function (c) {
      return c.match(e.request).then(function (hit) { return hit || fetch(e.request); });
    }));
    return;
  }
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
