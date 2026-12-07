const cacheName = 'nico-bay-trail-v27';
const home = new URL('./', self.registration.scope).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([
    home, './birthday-bay.webp', './trail.js?v=27', './trail.css?v=27', './app.webmanifest', './fonts/trail-bold.woff2', './fonts/exo2.woff2', './fonts/roboto.woff2',
    '../birthday-template.txt', '../cosmo-catch.js?v=25', '../cosmo-catch.css?v=25', '../Nico-Lv-30.png', '../cosmo.webp', '../game-world.webp', './cameos.js?v=25', './manatees.js', './maze.js?v=25', '../controller.js?v=25', '../trainer-music.js?v=27', '../letter.css', './fonts/caveat.woff2', './fonts/silkscreen.woff2', '../run.js?v=25', '../pika.js?v=27', '../pika.png', '../pika-cry.mp3', '../cosmo-180.png', '../cosmo-192.png', '../cosmo-512.png'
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
