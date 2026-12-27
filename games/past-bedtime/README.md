# Past Bedtime

A 3D racing roguelike for phones (portrait first), tablets and desktop browsers. When the house is asleep, the toys race through it. One night is one run: nine heats from 21:00 to sunrise, through the bedroom, the kitchen and the garden.

**Play:** https://kagedg.github.io/plot-armor-gp/past-bedtime/

![Bedroom, kitchen, garden](docs/screenshot.webp)

## The idea

- **You build the road.** After every heat you open a blister pack. It always holds two things: a part for your car and a piece for tomorrow's road, such as a loop, a jump, jelly or slime. Both or neither. Pieces come back in every heat, on a new track each time, and your rivals have to drive over them as well.
- **Parts and pieces belong together.** A kite wants jumps, magnet wheels want loops, rubber boots want slime.
- **Everything is a wind-up toy.** Hold the button in corners to wind the spring, let go for a boost. In the air the same button does a flip. Hold it before the start and let go in the green part of the ring.
- **Three batteries.** Miss the goal of a heat and one is empty.
- **Three things that are awake:** a wooden express train, a robot vacuum that eats the last in line, and the cat.
- 8 toys with their own talent, 25 parts, 11 pieces, 6 gadgets, 7 kinds of heat, 9 nightmare levels.

## Controls

| | Touch | Keyboard | Gamepad |
| --- | --- | --- | --- |
| Steer | put a thumb down and slide | arrows or A, D | left stick |
| Wind up, flip | WIND | Space | A, RB, RT |
| Gadget | round picture | E, Shift | X, Y |
| Pause | top right | Esc | Start |

Options: one-thumb mode (the spring winds itself), left-handed layout, three graphics levels. The game lowers its resolution by itself when a device cannot keep up.

## How it is made

Plain JavaScript modules, no build step. `lib/three.js` is a trimmed bundle of three.js that only manages buffers and matrices.

```
js/track.js    draws a closed loop on a grid, clicks the pieces into its straights, checks that nothing touches
js/sim.js      the race at 120 steps per second; cars live on the road (way, side, height), so loops and corkscrews just work
js/content.js  toys, parts, pieces, gadgets, heats and all numbers
js/run.js      one night: packs, notes, prices
js/gfx.js      the renderer: one surface shader, light maps, reflections with parallax, depth of field, bloom
js/world.js    puts room, road and toys into the scene; the road is one Blender model bent along the loop
js/audio.js    motor, effects and music, synthesized in the browser
blender/       every model, texture, light map and icon as Python scripts
lab.html       a page for looking at single spots: lab.html?room=kitchen&p=loop,jump&t=8
```

### Graphics

Nothing is downloaded or drawn by hand. All of it comes out of Blender:

```bash
pip install bpy opencv-python-headless numpy pyoidn fonttools brotli
cd blender
python3 cars.py && python3 track.py && python3 gear.py && python3 props.py   # models
python3 gear.py --icons && python3 icons.py                                  # icon sheet
python3 tiles.py                                                             # seamless textures
python3 rooms.py && python3 probes.py                                        # rooms with baked light (about an hour on two cores)
python3 cars.py --look cars.png dash boo                                     # quick studio picture while modelling
```

Look data (colour, roughness, metal, lacquer, softness, glow) sits in the vertices, so Blender and the game show the same material. Cycles bakes the light of each room into one light map, without the direct light of the main lamp. The game adds that lamp live, because it has to shine on a road that is different every time.

### Music

Three very old lullabies that stay up too late: "Twinkle, Twinkle" in the bedroom, Brahms' lullaby (1868) in the kitchen and "Frère Jacques" at dawn, all long in the public domain.

## Licences

three.js: MIT, see `lib/LICENSE-three.txt`. Fonts Bagel Fat One and Onest: SIL Open Font License, see `fonts/`.
