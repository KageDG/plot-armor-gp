# Tidemark

Tower defense for two sides. The keepers build towers and traps around a lighthouse, the deep sends creatures to put it out. 1v1 or 2v2, against bots or online, with regular or draft rules. A match lasts up to 4:45.

| File | What is in it |
| --- | --- |
| `js/data.js` | All rules, 6 classes with 15 cards each, 6 maps. Change numbers here. |
| `js/sim.js`, `js/bot.js` | The match and the bots. Deterministic: same seed and commands give the same match everywhere. Only use `+ - * /` and `Math.sqrt/floor/min/max/abs` here. |
| `js/room.js` | Seats, class pick, map roll, draft, rematch. Runs in the page for bot games and on the server for online games. |
| `js/art-*.js`, `js/sculpt.js` | Every picture, drawn from code. |
| `js/gfx.js`, `js/view.js` | WebGL 2 light, water and effects. |
| `js/hud.js`, `js/menu.js`, `js/dom.js` | Interface. |
| `js/config.js` | Address of the online server. Empty means bots only. |

```bash
node tools/balance.mjs 8          # 432 bot matches: win rates per class, card and map (add "2 2" for 2v2)
node tools/roomtest.mjs           # online matches with bad connections, checks that all devices agree
node tools/sheet.mjs deep a.png   # contact sheet of the sprites: deep, keep or icon
node tools/single.mjs out.html    # the whole game in one file
```

`tools/sheet.mjs` needs `sharp`, `tools/single.mjs` needs `esbuild`.

When files change, raise the number in `sw.js`, so installed copies update. The online setup is described in `servers/tidemark/README.md`.

Fonts: Jacquard 24 and Jersey 15, SIL Open Font License, see `fonts/`.
