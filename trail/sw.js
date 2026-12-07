const cacheName = 'nico-bay-trail-v23';
const home = new URL('./', self.registration.scope).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([
    home, './birthday-bay.webp', './trail.js?v=23', './trail.css?v=23', './app.webmanifest', './fonts/trail-bold.woff2', './fonts/exo2.woff2', './fonts/roboto.woff2',
    '../birthday-template.txt', '../cosmo.webp', '../game-world.webp', './cameos.js', './manatees.js', './maze.js?v=22', '../controller.js?v=23', '../trainer-music.js?v=23', '../letter.css', './fonts/caveat.woff2', './fonts/silkscreen.woff2', '../run.js?v=23', '../pika.js', '../pika.png', '../cosmo-180.png', '../cosmo-192.png', '../cosmo-512.png'
  ].map(url => new Request(new URL(url, home), {cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(
    key => key.startsWith('nico-bay-trail-') && key !== cacheName
  ).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.match(home)));
  } else {
    event.respondWith(caches.open(cacheName).then(async cache =>
      await cache.match(event.request) || fetch(event.request)
    ));
  }
});
