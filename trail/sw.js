const cacheName = 'nico-bay-trail-v126';
const home = new URL('./', self.registration.scope).href;
function refreshFiles() {
  return caches.open(cacheName).then(cache => cache.addAll([
    home, './habitat-pier.webp', './habitat-grill.webp', './habitat-beach.webp', './duo-game.js?v=113', './festival.js?v=112', './jigglypuff.png', './cutesy.js?v=1', './birthday-confetti.js?v=8', './cosmo-rainbow.webp', './cards/nico-juliette-shiny.jpg', './cards/nico-juliette-shiny-duo.png', './collection.css?v=116', './postcards.css?v=118', './cards/cosmo.jpg?v=87', './cards/cosmo-shiny.jpg?v=87', './cards/squirtle.jpg?v=88', './cards/squirtle-shiny.jpg?v=88', './cards/charmander.jpg?v=88', './cards/charmander-shiny.jpg?v=88', './cards/rayquaza.jpg?v=88', './cards/rayquaza-shiny.jpg?v=88', './birthday-bay.webp', './field-cards.css?v=33', './story.css?v=48', './clue-chest.png', './mote-selfie.jpg', './night-out.jpg', './snack-board.jpg', './squirtle-shiny.png', './charmander-shiny.png', './rayquaza-shiny.png', './cosmo-shiny.webp', './squirtle.png', './charmander.png', './rayquaza.png', './fonts/pkmn-western.woff2', './fonts/card-title.woff2', './fonts/game-label.woff2', './trail.js?v=118', './trail.css?v=33', './app.webmanifest', './fonts/trail-bold.woff2', './fonts/exo2.woff2', './fonts/roboto.woff2',
    '../birthday-template.txt', '../cosmo-catch.js?v=113', '../cosmo-catch.css?v=29', '../Nico-Lv-30.png', '../cosmo.webp', '../game-world.webp', './cameos.js?v=112', './comic-0.webp', './comic-1.webp', './comic-2.webp', './comic-3.webp', './manatees.js?v=112', './mote-family.webp', './cards/jigglypuff.jpg?v=105', './cards/manatees.jpg?v=105', './cards/naruto.jpg?v=105', './cards/frieren.jpg?v=105', './cards/pikachu.jpg?v=105', './maze.js?v=115', '../controller.js?v=115', '../trainer-music.js?v=100', '../letter.css?v=32', './fonts/patrick-hand.woff2', './fonts/silkscreen.woff2', '../run.js?v=115', '../pika.js?v=73', '../pika.png', '../squirtle-catch.mp3', '../charmander-catch.mp3', '../rayquaza-catch.mp3', '../pika-cry.mp3', '../cosmo-woof.mp3?v=57', '../cosmo-180.png', '../cosmo-192.png', '../cosmo-512.png'
  ].map(url => new Request(new URL(url, home), {cache:'reload'}))));
}
self.addEventListener('install', event => {
  event.waitUntil(refreshFiles().then(() => self.skipWaiting()));
});
self.addEventListener('message', event => {
  if (event.data !== 'refresh-birthday-bay' || !event.ports[0]) return;
  const port = event.ports[0];
  event.waitUntil(refreshFiles().then(() => port.postMessage('ready'), () => port.postMessage('failed')));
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
