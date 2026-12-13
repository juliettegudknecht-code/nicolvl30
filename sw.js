const prefix = 'nicolvl30-birthday-';
const cacheName = prefix + 'v112';
const home = new URL('./', self.registration.scope).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll([home, './controller.js?v=106', './trainer-music.js?v=100', './birthday-ui.css?v=100', './trail/birthday-bay.webp', './trail/fonts/silkscreen.woff2', './letter.css?v=32', './trail/fonts/patrick-hand.woff2', './run.js?v=111', './pika.js?v=73', './pika.png', './squirtle-catch.mp3', './charmander-catch.mp3', './rayquaza-catch.mp3', './pika-cry.mp3', './cosmo-woof.mp3?v=57', './birthday-template.txt', './birthday-loader.js?v=106', './cosmo-catch.js?v=112', './cosmo-catch.css?v=29', './trail/fonts/trail-bold.woff2', './trail/fonts/roboto.woff2', './trail/fonts/exo2.woff2', './app.webmanifest', './cosmo-192.png', './cosmo-512.png', './cosmo-180.png', './cosmo.webp', './game-world.webp', './Nico-Lv-30.png'])
  ).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(home)) return;
  if (event.request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      try {
        const response = await fetch(event.request);
        if (response.ok && event.request.url === home) await cache.put(home, response.clone());
        return response;
      } catch {
        return await cache.match(home) || Response.error();
      }
    })());
  } else {
    event.respondWith(caches.open(cacheName).then(async cache =>
      await cache.match(event.request) || fetch(event.request)
    ));
  }
});
