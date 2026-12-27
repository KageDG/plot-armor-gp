# Plot Armor GP

[Deutsch](README.de.md)

A 3D fun racer that parodies shonen anime, for phones (portrait first), browsers and desktop. With RPG level-ups in the middle of the race, ultimates, bots and online multiplayer.

**Play:** https://kagedg.github.io/plot-armor-gp/plot-armor-gp/

![Menu and three tracks](docs/screenshot.webp)

The game starts in English. German is available in the options or with `?lang=de`.

## Quick start

```bash
npm install
npm run build
npm start          # http://localhost:8787, game and multiplayer server in one
```

Phone on the same Wi-Fi: open `http://<your computer's IP>:8787`. Multiplayer works right away.

| Command | Purpose |
| --- | --- |
| `npm run dev` + `npm run server` | development with hot reload (port 5173, server on 8787) |
| `npm run desktop` | desktop version in its own window (downloads Electron the first time) |
| `npm run package:mac` / `package:win` | packaged app in `release/` (unsigned) |
| `npm test` | twelve complete races without graphics as a regression test |
| `docker compose up -d --build` | server in a container; NGINX example in `docs/nginx.conf` |

## Hosting

**GitHub Pages (default, no server needed).** Every push to `main` builds and publishes the game. Once, under *Settings > Pages*, choose "GitHub Actions" as the source.

Online rooms run peer-to-peer there (WebRTC): one player's browser is the host and computes bots, items and ranking, everyone else connects to it directly. The public PeerJS broker only helps to establish the connection. If the host leaves or locks their phone, the next player takes over the running race; anyone who returns gets their kart back. Direct connections can fail on strict mobile or company networks. Players can technically see each other's IP address.

**Your own server.** With `npm start`, Docker or the Render blueprint `render.yaml`, a Node server hosts the rooms. That is more robust and does not depend on any player.

## Controls

| | Touch | Keyboard | Gamepad |
| --- | --- | --- | --- |
| Steer | put a thumb down and slide | A/D, arrows | left stick |
| Drift (hold), trick (in the air) | DRIFT | Space | RB, RT, A |
| Item | item button | E, Shift | X |
| Ultimate | portrait | Q, F | Y |
| Pick a card | tap | 1, 2, 3 | – |
| Brake | small button on the left | S, down arrow | LT, B |

The kart accelerates by itself. Rocket start: press and hold drift just before "GO". Set drifting to "Automatic" in the options to play with one thumb. The steering assist keeps the kart on the road and fits a drift to the corner; steering makes it tighter or wider.

## The game

- **8 original drivers**, each a parody of a shonen trope (power-up hero, hero student with a useless power, final boss in form 3 of 37, very visible ninja, treasure pirate, secret old master, monster hunter, grandmaster of posing), each with their own kart, stats and ultimate.

![All drivers](docs/drivers.webp)

- **Level-ups during the race:** aura orbs, drifts, tricks, hits and overtakes give XP. Each level lets you pick one of three cards (15 perks in three rarities).
- **Permanent progress:** driver levels, skill points, talismans, coins, ranks from E to Final Boss.
- **4 tracks, 8 items, a tournament arc** with fixed rivals and points.
- **Bots always fill up to eight karts,** online too. If someone leaves, a bot takes over their kart.

## Structure

```
src/shared/   physics, tracks, bots, host logic (runs in the browser AND on the server)
src/client/   rendering (Three.js), HUD, menus, audio, input, networking
server/       Node server: website + WebSocket rooms
desktop/      Electron shell
blender/      Python scripts that build every model in Blender
art/          .blend sources and GLB exports
tools/        model packer, music and sound synthesis
dev/          viewers for models and tracks (with npm run dev: /dev/viewer.html, /dev/world.html?t=0&at=5)
```

**Networking:** each client simulates its own kart, so steering has no delay. The host decides bots, items, hits and ranking. All messages are absolute states and may get lost. This is meant for games among friends: positions are only roughly checked, and there is no cheat protection for leaderboards.

**Changing models:** `pip install bpy cairocffi numpy scipy pillow fonttools brotli`, then `npm run models`. A single driver: `python3 blender/racers.py kenta && python3 tools/pack.py`. The `.blend` files open directly in Blender; after exporting a GLB to `art/glb/`, run `python3 tools/pack.py`. The lettering in `blender/textures.py` needs the font "Noto Sans CJK JP Black".

**Changing music:** `npm run audio` (numpy, scipy, ffmpeg).

**Texts:** `T('English', 'Deutsch')` from `src/shared/lang.ts`.

**New track:** add an entry in `src/shared/tracks.ts` (control points, ramps, items) and a colour scheme in `src/client/gfx/themes.ts`; the landscape is generated from them. Decoration lives in `world.ts` under `decorate()`.

## Legal

Drivers, models, textures, music and sounds were made for this project and parody genre tropes, not specific series. Fonts: Dela Gothic One and M PLUS Rounded 1c (SIL Open Font License, see `src/client/fonts`). Libraries: Three.js, ws and PeerJS (MIT).
