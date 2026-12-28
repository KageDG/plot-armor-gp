# Kage Arcade

Nine browser games and a small launcher to start them.

**Play:** https://kagedg.github.io/plot-armor-gp/

The launcher has two looks, switchable at the top right (or with `T`): **Retro**, a console with cartridges, and **Crayon**, a game library as if a little kid had drawn it. Arrow keys, Enter, touch, mouse and gamepad all work.

| Game | What it is | Folder |
| --- | --- | --- |
| [Plot Armor GP](https://kagedg.github.io/plot-armor-gp/plot-armor-gp/) | 3D fun racer that parodies shonen anime, solo or online | `games/plot-armor-gp` |
| [Moonfray](https://kagedg.github.io/plot-armor-gp/moonfray/) | Cel-shaded action roguelite | `games/moonfray` * |
| [Genewild](https://kagedg.github.io/plot-armor-gp/genewild/) | Creature-building roguelike | `games/genewild` * |
| [Overtone](https://kagedg.github.io/plot-armor-gp/overtone/) | Turn-based roguelike in 2.5D pixel art | `games/overtone` * |
| [Kontur](https://kagedg.github.io/plot-armor-gp/kontur/) | Strategy roguelike drawn as a comic page | `games/kontur` |
| [Ferngeist](https://kagedg.github.io/plot-armor-gp/ferngeist/) | Tactical pixel-art RPG | `games/ferngeist` |
| [Beistand](https://kagedg.github.io/plot-armor-gp/beistand/) | Voxel roguelike where the body is the board | `games/beistand` |
| [Posedrift](https://kagedg.github.io/plot-armor-gp/posedrift/) | Kart racer with mid-air poses | `games/posedrift` |
| [Last Match](https://kagedg.github.io/plot-armor-gp/last-match/) | Bomb-laying roguelike in a fireworks factory, made for phones held upright | `games/last-match` |

\* These folders hold the finished web build for now, not yet the original source code.

## Working on it

```bash
node scripts/build-site.mjs            # builds everything into site/
node scripts/build-site.mjs kontur     # rebuilds one game and the launcher
npx serve site                         # look at the result
```

- Kontur, Ferngeist, Beistand, Posedrift and Last Match are plain HTML and JavaScript. Edit the files, no build step needed.
- Last Match draws all its pictures from code in `games/last-match/tools/` (`cast.mjs`, `world.mjs`, `items.mjs`); `node games/last-match/tools/bake.mjs` renders them into `art/`. `node games/last-match/tools/bot.mjs 20` lets a bot play 20 runs without a screen, for balancing. Cards, enemies and floors are in `js/data.js`.
- A game with a `package.json` is built with `npm run build:pages` (or `build`), and its `dist` folder is published.
- `launcher/games.js` lists the games. To add one, create `games/<id>/`, add an entry there, put two pictures into `launcher/art/` (`<id>.png` with 225 x 175 pixels and `<id>-label.png` with 80 x 80) and a drawing into `SCENES` in `launcher/crayon.js`.

Every push to `main` builds and publishes the site through GitHub Actions. *Settings > Pages > Source* has to be set to "GitHub Actions".

The launcher fonts (Pixelify Sans, Jersey 10, Gochi Hand, Finger Paint) are under the SIL Open Font License, see `launcher/fonts/`.
