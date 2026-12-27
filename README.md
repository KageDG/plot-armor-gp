# Kage Arcade

Nine browser games and a small launcher to start them.

**Play:** https://kagedg.github.io/plot-armor-gp/

The launcher has two looks, switchable at the top right (or with `T`): **Retro**, a console with cartridges, and **Crayon**, a game library as if a little kid had drawn it. Arrow keys, Enter, touch, mouse and gamepad all work.

| Game | What it is | Folder |
| --- | --- | --- |
| [Plot Armor GP](https://kagedg.github.io/plot-armor-gp/plot-armor-gp/) | 3D fun racer that parodies shonen anime, solo or online | `games/plot-armor-gp` |
| [Sevenfold](https://kagedg.github.io/plot-armor-gp/sevenfold/) | Roguelike about an inkblot test: you fold the page to make living ink meet | `games/sevenfold` |
| [Moonfray](https://kagedg.github.io/plot-armor-gp/moonfray/) | Cel-shaded action roguelite | `games/moonfray` * |
| [Genewild](https://kagedg.github.io/plot-armor-gp/genewild/) | Creature-building roguelike | `games/genewild` * |
| [Overtone](https://kagedg.github.io/plot-armor-gp/overtone/) | Turn-based roguelike in 2.5D pixel art | `games/overtone` * |
| [Kontur](https://kagedg.github.io/plot-armor-gp/kontur/) | Strategy roguelike drawn as a comic page | `games/kontur` |
| [Ferngeist](https://kagedg.github.io/plot-armor-gp/ferngeist/) | Tactical pixel-art RPG | `games/ferngeist` |
| [Beistand](https://kagedg.github.io/plot-armor-gp/beistand/) | Voxel roguelike where the body is the board | `games/beistand` |
| [Posedrift](https://kagedg.github.io/plot-armor-gp/posedrift/) | Kart racer with mid-air poses | `games/posedrift` |

\* These folders hold the finished web build for now, not yet the original source code.

## Working on it

```bash
node scripts/build-site.mjs            # builds everything into site/
node scripts/build-site.mjs kontur     # rebuilds one game and the launcher
npx serve site                         # look at the result
```

- Kontur, Ferngeist, Beistand and Posedrift are plain HTML and JavaScript. Edit the files, no build step needed.
- A game with a `package.json` is built with `npm run build:pages` (or `build`), and its `dist` folder is published.
- `launcher/games.js` lists the games. To add one, create `games/<id>/`, add an entry there, put two pictures into `launcher/art/` (`<id>.png` with 225 x 175 pixels and `<id>-label.png` with 80 x 80) and a drawing into `SCENES` in `launcher/crayon.js`.
- Sevenfold is plain HTML and JavaScript as well. `js/rules.js` holds all rules without any drawing, `js/content.js` all answers, creatures, special plates and papers. `node games/sevenfold/tools/bot.mjs 40 0.2` lets a bot play 40 runs, for balancing. `tools/desk.py` renders the desk with Blender (`pip install bpy`).

Every push to `main` builds and publishes the site through GitHub Actions. *Settings > Pages > Source* has to be set to "GitHub Actions".

The launcher fonts (Pixelify Sans, Jersey 10, Gochi Hand, Finger Paint) are under the SIL Open Font License, see `launcher/fonts/`.
