# Nico Lv. 30

A Christmas Eve birthday game for Nico, made by Juliette with a little help from Cosmo. Explore an illustrated Florida bay, catch Squirtle, Charmander, and Rayquaza, and open a birthday pack made for one trainer.

**[Play Birthday Bay](https://juliettegudknecht-code.github.io/nicolvl30/trail/)**

## Playing the trail

1. Tap a creature to send Cosmo to its stop, or steer him there yourself. The encounter opens on arrival. Use arrows, WASD, the D-pad, or swipe to send Cosmo down a lane. He keeps moving and collects biscuits. Queue a direction before the junction to turn. Pikachu follows. Tap either buddy for Pikachu’s game cry.
2. Flick upward in the encounter or select **Toss a treat** when the ring shrinks. Cosmo helps after a few misses. Rayquaza circles above Tiki Hut Lookout and has a tighter catch window. Pikachu stays beside Cosmo on the trail.
3. Earn 100 XP for each new creature. Each catch earns a numbered field card with its place, type and keepsake. Open the **Dex** and select a caught Pokémon to see its card again. All three encounters add up to 300 XP. A throw at the ring’s smallest point earns a **Perfect throw!** stamp. Press ↑ to toss from a keyboard.
4. Collect every biscuit on the trail for a happy-pug celebration. The Dex keeps the biscuit count. Confetti marks each catch, Cosmo’s pack, the card and the date pick, and stays off when the device asks for reduced motion.

Birthday Bay opens on the map with Cosmo and Pikachu already together. Open the folded note under the map to find the next stop. Each catch or charm earns a handwritten riddle from Juliette. Tap her portrait to reread the current note. The nine-step tracker ends with Nico’s date pick. You can wander anywhere, and the story advances in order. A refresh starts a fresh trail.

Squirtle’s note leads to Naruto, the ninja from Nico’s favorite show and the pajamas Juliette gave him. Charmander keeps watch at the hibachi where Juliette left her purse. Frieren, from the first anime they watched together, points toward Rayquaza at their tiki hut beach date. The three catches unseal Juliette’s letter. Follow the remaining notes to catch Cosmo, unwrap the birthday card and play the final level. Nico can choose hibachi, write in his own date, or keep it a surprise. The manatees at Mote have an optional Dex sighting.

## Xbox-style controller

Pair a Bluetooth Xbox controller with the device running the game. In a browser that exposes a standard gamepad, press a button to wake it. Move with the D-pad or left stick. A interacts or throws, B backs out, X opens the Dex, Y opens Juliette’s letter, and Menu opens the birthday pack. LB and RB cycle through available controls. A phone can mirror the game to a compatible TV.

## The birthday pack

The map opens Party, Quests and Dates directly. The birthday pack opens on the map too. Toss Cosmo a biscuit when the ring turns gold, then unfold the note on the wrapper. After the card reveal, Nico can save his card and choose the next date. **Back to map** returns him to the same spot.

## Desktop, mobile, and installed play

| Where you play | What to expect |
| --- | --- |
| Desktop browser | A wide overworld with a docked action menu. Click a creature or use Tab and Enter. |
| Phone browser | Tap the map and use the encounter controls beneath it in portrait. The map adapts when you rotate the phone. |
| Installed web app | Open the trail and select **Install game**. On iPhone, open it in Safari and use **Share → Add to Home Screen**. The trail caches its map, creatures, and field guide for offline play after the initial online load. |

The first online trail visit also prepares the birthday pack for offline play. The Pokémon Theme requests playback when the map opens and retries on the first game input if the browser blocks autoplay. **♫ Pause** stops it. The compact Spotify control stays in the trail menu and requires internet. The bundled [partner Pikachu cry](https://play.pokemonshowdown.com/audio/cries/pikachu-starter.mp3) plays directly on a tap and is cached for offline play.

## Run locally

From the repository root, serve the static files with Python 3.

```sh
python3 -m http.server 8000
```

Open [the local trail](http://localhost:8000/trail/) or [the local birthday pack](http://localhost:8000/?pack=1). There are no dependencies to install or build steps to run. Use the published HTTPS site to test installation and offline caching.

## Project layout

| Path | Purpose |
| --- | --- |
| `trail/index.html`, `trail/trail.css` | Responsive map, route controls, encounters, and field guide |
| `trail/birthday-bay.webp` | Illustrated island, buildings, roads, and waterfront |
| `trail/trail.js` | Encounter timing, creature sprites, XP, and saved collection |
| `trail/app.webmanifest`, `trail/sw.js` | Trail installation and offline assets |
| `index.html` | Map launch and embedded birthday scenes |
| `birthday-template.txt`, `birthday-loader.js`, `cosmo-catch.js` | Original birthday scenes and the Cosmo card encounter |
| `app.webmanifest`, `sw.js` | Birthday pack installation and offline assets |
