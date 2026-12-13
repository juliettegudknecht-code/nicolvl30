# Nico Lv. 30

[Play Birthday Bay on GitHub Pages](https://juliettegudknecht-code.github.io/nicolvl30/)

A Christmas Eve birthday game from Juliette to Nico. Cosmo has made off with a birthday pack, Pikachu is following him around, and there’s a little note tucked into his collar.

## Start on the map

A two-panel Christmas Eve scene opens on the pier. Choose **Next** to see where Cosmo goes, or **Skip intro** to start walking. The little treasure chest holds Juliette’s current handwritten clue. **Mark on map** plants its numbered flag at the next Pokémon or anime stop so Nico can walk there himself. The other button takes him straight there. Tap the chest or Juliette on the map to read it. The nine notes lead through the bay in order. Explore freely between stops. The Poké Ball closes around each catch and wobbles before the card appears. Each first catch adds a numbered trading card to the Dex. Turn a card over for Juliette’s handwritten postcard from that stop. Squirtle’s has their real Mote selfie. Open any collected card again from the Dex.

| Action | Phone or tablet | Desktop |
| --- | --- | --- |
| Walk | Tap a treat path, swipe, or open D-pad below the map | Click a path or use the arrow keys or WASD |
| Approach a Pokémon | Tap its map marker or walk to its stop | Click its marker or walk to its stop |
| Catch | Tap the Pokémon, flick up or choose **Throw Poké Ball** when the ring shrinks | Click the throw button |
| Hear Pikachu | Tap Cosmo or Pikachu | Click either buddy |
| Reread a clue | Tap Juliette or her treasure chest | Click either, or focus it and press Enter |

Cosmo keeps moving until he reaches a dead end. Queue a direction before a junction to turn. The optional D-pad opens below the map and leaves the shoreline clear. Pikachu travels beside him. Party and Quests open over the same map. Closing a game returns Nico to the spot he left.

<details>
<summary>The route and the four cards (birthday spoilers)</summary>

1. Squirtle waits at Mote Aquarium, where Juliette and Nico took their selfie and where Nico now works with the manatees.
2. Naruto, from Nico’s favorite show and the pajamas Juliette got him, leaves a ramen charm.
3. Charmander keeps the grill warm at Hibachi Corner. This is where Juliette left her purse.
4. Frieren, from the first anime they watched together, leaves a staff charm.
5. Rayquaza circles their beach-date spot at Tiki Hut Lookout.
6. All three catches unseal Juliette’s handwritten letter.
7. Tap or flick a treat toward Cosmo to collect **004/004**. His card puts the birthday trio together at the aquarium. Find the three sparkles to unlock his shiny edition, then save either print from the Dex.
8. The note on the wrapper leads to Nico’s gold birthday card, which he can save.
9. At Lv. 30, the birthday gifts open at midnight on December 24, Florida time. Nico picks hibachi or his own date, then chooses Key West or another trip. He can return to either pick from the ticket.

Nico can save a PNG ticket for two with their date, destination and all four catches on it.

Each Pokémon’s card pictures Nico and Juliette on their date at that stop. Tap **Hunt shiny** and find three sparkles for its alternate illustration. Both editions can be flipped or saved during that run. Starting a new adventure resets the shiny hunts, including the couple’s matching game. Collected cards stay in the Dex.

The manatee and calf at Mote have an optional sighting in the Dex. Tap Jigglypuff at St. Pete Country Fest and cheer for an encore to save a second sighting.

</details>

## Play on a phone, desktop or TV

**iPhone or iPad.** Open the game in Safari. Use Share and **Add to Home Screen** to launch it as a web app. On compact screens, **Bag** opens the letter, pack, and minigames. The letter has tap-through pages and the date photos open in their own view. In portrait the controls sit below the map. Wider screens put them beside the bay.

**Desktop or Android.** Use the browser link, or install it through the browser’s app menu when offered. The map, notes, four field cards, birthday card, minigames and Pikachu’s cry are available offline after the first online load finishes caching. An ordinary browser refresh starts a fresh trail and keeps the binder. The installed app resumes the adventure. Opening a note or switching games keeps the current run.

**Xbox-style controller.** Pair the controller to the device running the browser. Use the left stick or D-pad to move, A to interact, B to back out, X for the Dex and Y for the letter. The shoulder buttons cycle through controls. A compatible TV can mirror the phone or computer.

**Soundtrack.** The map requests the Pokémon Theme when it opens. The intro buttons give mobile browsers a tap to start playback. The header’s Theme button can also start it. The compact Spotify player stays with the map, loops when the available audio ends, and accepts Pause from the header. Cosmo’s treat encounter switches to an Apple Music preview of Fleetwood Mac’s “Say You Love Me.” The encounter has its own play button for browsers that require a tap, and leaving returns to the map theme when music is enabled. The available track or preview depends on Spotify and needs internet. Pikachu’s short cry plays locally.

## Run the game locally

From the repository root, start a static server.

```sh
python3 -m http.server 8000
```

Open [Birthday Bay locally](http://localhost:8000/). There is no package-install or build step. GitHub Pages serves the files on `main`. Use the published HTTPS version to check Home Screen launch and offline play.

| Source | What it controls |
| --- | --- |
| `trail/index.html`, `trail/trail.css`, `trail/field-cards.css`, `trail/collection.css`, `trail/postcards.css`, `trail/story.css` | Map layout, opening scene, clue chest and collectible cards |
| `trail/trail.js`, `trail/maze.js` | Ordered clues, Dex, movement and catches |
| `trail/cameos.js`, `trail/manatees.js` | Anime visitors, charms and aquarium sightings |
| `cosmo-catch.js`, `run.js` | Cosmo’s Poké Ball encounter, birthday rewards, date choice and fresh runs |
| `trainer-music.js`, `pika.js` | Streaming soundtrack and the local Pikachu voice clip |
| `birthday-template.txt`, `birthday-loader.js` | Original personal keepsakes and optional birthday games |
| `sw.js`, `trail/sw.js` | Offline assets for the birthday games and trail |

## Art and sound

Jigglypuff’s festival card uses its [official Pokémon illustration distributed by PokéAPI](https://github.com/PokeAPI/sprites/blob/master/sprites/pokemon/other/official-artwork/39.png). The three Pokémon battle sprites are from the [PokéAPI sprite collection](https://github.com/PokeAPI/sprites/tree/master/sprites/pokemon/versions/generation-v/black-white). The [partner Pikachu cry](https://play.pokemonshowdown.com/audio/cries/pikachu-starter.mp3) is distributed by Pokémon Showdown. The soundtrack uses the [Pokémon Theme on Spotify](https://open.spotify.com/track/3mNH9BXFcNElEFbgKqmq1J). The map and battle commands use [PKMN Western by Nue](https://github.com/nue-of-k/pkmn). Juliette’s notes use Patrick Hand. Barlow Condensed, Silkscreen, Roboto and Exo 2 are served with the game. Their license files are in [the font directory](trail/fonts/).
