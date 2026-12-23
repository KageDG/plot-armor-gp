# Plot Armor GP

Anime-Parodie-Fun-Racer in 3D für Handy (Portrait zuerst), Browser und PC. Mit RPG-Level-ups mitten im Rennen, Ultis, Bots und Online-Multiplayer.

![Menü und drei Strecken](docs/screenshot.webp)

## Schnellstart

```bash
npm install
npm run build
npm start          # http://localhost:8787, Spiel und Multiplayer-Server in einem
```

Handy im selben WLAN: `http://<IP deines Rechners>:8787` öffnen. Damit klappt auch der Multiplayer sofort.

| Befehl | Zweck |
| --- | --- |
| `npm run dev` + `npm run server` | Entwicklung mit Hot Reload (Port 5173, Server auf 8787) |
| `npm run desktop` | PC-Version als eigenes Fenster (lädt beim ersten Mal Electron) |
| `npm run package:mac` / `package:win` | fertige App nach `release/` (unsigniert) |
| `npm test` | zwölf komplette Rennen ohne Grafik als Regressionstest |
| `docker compose up -d --build` | Server im Container; NGINX-Beispiel in `docs/nginx.conf` |

## Öffentlich ins Netz stellen (kostenlos)

1. Dieses Repo zu GitHub hochladen.
2. Bei [Render](https://render.com) **New > Blueprint** wählen und das Repo verbinden. `render.yaml` enthält alle Einstellungen.
3. Nach dem Bauen gibt es eine öffentliche Adresse `https://….onrender.com`. Privaten Raum erstellen, **Einladungslink teilen**, fertig.

Im kostenlosen Tarif schläft der Server nach 15 Minuten ohne Besucher ein und braucht dann rund eine Minute zum Aufwachen. Jeder andere Host mit Node oder Docker geht genauso.

## Steuerung

| | Touch | Tastatur | Gamepad |
| --- | --- | --- | --- |
| Lenken | Daumen auflegen und ziehen | A/D, Pfeile | linker Stick |
| Drift (halten), Trick (in der Luft) | DRIFT | Leertaste | RB, RT, A |
| Item | Item-Knopf | E, Umschalt | X |
| Ulti | Porträt | Q, F | Y |
| Karte wählen | antippen | 1, 2, 3 | – |
| Bremsen | kleiner Knopf links | S, Pfeil runter | LT, B |

Gas gibt das Kart selbst. Raketenstart: Drift kurz vor „LOS“ drücken und halten. In den Optionen lässt sich der Drift auf „Automatisch“ stellen, dann reicht ein Daumen.

## Spielidee

- **8 eigene Figuren** nach Genre-Klischees (Auserwählter, Teilzeit-Magical-Girl, Mecha mit Trennungsangst, Isekai-Trucker …), jede mit eigenem Kart, Werten und Ulti.
- **Level-ups im Rennen:** Aura-Kugeln, Drifts, Tricks, Treffer und Überholmanöver geben XP. Bei jedem Aufstieg wählst du eine von drei Karten (15 Perks in drei Seltenheiten).
- **Dauerhaft:** Figurenstufen, Fähigkeitspunkte, Talismane, Münzen, Ränge von E bis Endgegner.
- **4 Strecken, 8 Items, Turnier-Arc** mit festen Rivalen und Punktewertung.
- **Bots füllen immer auf acht Karts auf,** auch online. Geht jemand, übernimmt ein Bot sein Kart.

## Aufbau

```
src/shared/   Physik, Strecken, Bots, Host-Logik (läuft im Browser UND auf dem Server)
src/client/   Rendering (Three.js), HUD, Menüs, Audio, Eingabe, Netzwerk
server/       Node-Server: Webseite + WebSocket-Räume
desktop/      Electron-Hülle
blender/      Python-Skripte, die alle Modelle in Blender erzeugen
art/          .blend-Quellen und GLB-Exporte
tools/        Modell-Packer, Musik- und Sound-Synthese
dev/          Betrachter für Modelle und Strecken (unter npm run dev: /dev/viewer.html, /dev/world.html?t=0&at=5)
```

**Netzwerk:** Jeder Client simuliert sein eigenes Kart, deshalb fühlt sich Lenken ohne Verzögerung an. Der Host entscheidet über Bots, Items, Treffer und Platzierung. Alle Nachrichten sind absolute Zustände und dürfen verloren gehen. Das ist für Spiele unter Freunden gedacht: Die eigene Position wird nur grob geprüft, einen Cheat-Schutz für Ranglisten gibt es nicht.

**Modelle ändern:** `pip install bpy cairocffi numpy scipy pillow fonttools brotli`, dann `npm run models`. Einzelne Figur: `python3 blender/racers.py kenta && python3 tools/pack.py`. Die `.blend`-Dateien lassen sich auch direkt in Blender öffnen; nach dem Export als GLB nach `art/glb/` genügt `python3 tools/pack.py`. Die Schriftzüge in `blender/textures.py` brauchen die Schrift „Noto Sans CJK JP Black“.

**Musik ändern:** `npm run audio` (numpy, scipy, ffmpeg).

**Neue Strecke:** Eintrag in `src/shared/tracks.ts` (Kontrollpunkte, Rampen, Items) und ein Farbschema in `src/client/gfx/themes.ts`; die Landschaft entsteht daraus automatisch. Deko steht in `world.ts` unter `decorate()`.

## Rechtliches

Figuren, Modelle, Texturen, Musik und Sounds sind für dieses Projekt erstellt worden und parodieren nur Genre-Klischees, keine bestimmten Serien. Schriften: Dela Gothic One und M PLUS Rounded 1c (SIL Open Font License, siehe `src/client/fonts`). Bibliotheken: Three.js und ws (MIT).
