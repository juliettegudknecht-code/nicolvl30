# Nico Lv. 30

A Christmas Eve birthday game for Nico, made by Juliette with a little help from Cosmo. Explore an illustrated Florida bay, catch Squirtle, Charmander, and Rayquaza, and open a birthday pack made for one trainer.

**[Play Birthday Bay](https://juliettegudknecht-code.github.io/nicolvl30/trail/)** · **[Open the birthday pack](https://juliettegudknecht-code.github.io/nicolvl30/?pack=1)**

## Playing the trail

1. Tap a creature on the map to start an encounter. Use arrows, WASD, the D-pad, or swipe to send Cosmo down a lane. He keeps moving and collects biscuits. Queue a direction before the junction to turn. Pikachu follows. Tap the buddies for the [Pikachu call on YouTube](https://www.youtube.com/watch?v=gF1FJRM8Wck). The recording plays in the game’s inline embed. Offline, Pikachu’s call appears as text.
2. Flick upward in the encounter or select **Toss a treat** when the ring shrinks. Cosmo helps after a few misses. Rayquaza circles above Tiki Hut Lookout and has a tighter catch window. Pikachu stays beside Cosmo on the trail.
3. Earn 100 XP for each new creature. Open the **Dex** to see who you’ve found. All three encounters add up to 300 XP.

You can explore the stops in any order from the couch. The map uses illustrated locations and requires no GPS permission. The map and pack share progress during one playthrough. A fresh visit or refresh starts a new game, including the starter, Dex, XP, kisses, and card unlock.

Catch Squirtle, Charmander, and Rayquaza to unseal **For Nico** and unlock the Cosmo chase. The surprise tracker shows three Pokémon and Cosmo as four steps. Each catch reveals another riddle, and the clue stays on the map. Tap Juliette on the map to talk. Each first catch adds a memory to the Dex, including the Mote selfie and the hibachi date with the forgotten purse. Find Naruto by the hibachi spot and Frieren near the lookout to collect their two charms. Watch for a manatee and calf at Mote and log their sighting in the Dex. Choose **Catch Cosmo** to follow him to the birthday pack.

## Xbox-style controller

Pair a Bluetooth Xbox controller with the device running the game. In a browser that exposes a standard gamepad, press a button to wake it. Move with the D-pad or left stick. A interacts or throws, B backs out, X opens the Dex, Y opens Juliette’s letter, and Menu opens the birthday pack. LB and RB cycle through available controls. A phone can mirror the game to a compatible TV.

## The birthday pack

Choose a starter, enter **Nico** as the trainer name, and use the Rare Candy to reach level 30. Cosmo has the card. Open the sealed pack and toss him a biscuit when the ring turns gold. Catch him to unlock the card for this playthrough. The pack also includes Juliette’s letter, Cosmo’s treat game, a sunset drive, a ramen mission, and a choice for the next date.

## Desktop, mobile, and installed play

| Where you play | What to expect |
| --- | --- |
| Desktop browser | A wide overworld with a docked action menu. Click a creature or use Tab and Enter. |
| Phone browser | Tap the map and use the encounter controls beneath it in portrait. The map adapts when you rotate the phone. |
| Installed web app | Open the trail and select **Install game**. On iPhone, open it in Safari and use **Share → Add to Home Screen**. The trail caches its map, creatures, and field guide for offline play after the initial online load. |

The first online trail visit also prepares the birthday pack for offline play. The official Indigo League opening and the recorded Pikachu call share one radio embedded in the game screen. Audio needs a connection. If the browser blocks autoplay, tap the game or the embedded play control. Use the music button to mute the theme. The GitHub Pages edition is the playable preview. The native iPhone and TestFlight release comes after design approval.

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
| `index.html` | Birthday pack entry point |
| `birthday-template.txt`, `birthday-loader.js`, `cosmo-catch.js` | Original birthday scenes and the Cosmo card encounter |
| `app.webmanifest`, `sw.js` | Birthday pack installation and offline assets |
