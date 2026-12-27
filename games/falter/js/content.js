// Everything you can meet, wear or read. T(en, de) texts are picked at display time.
export const FAMS = ['ember', 'silk', 'moon', 'static', 'rime', 'umbra'];
export const FAM = {
  ember: { n: ['Ember', 'Glut'], c: '#ff7a2e', c2: '#ffd27a' }, silk: { n: ['Silk', 'Seide'], c: '#f3e3c3', c2: '#fff8ea' },
  moon: { n: ['Moon', 'Mond'], c: '#9db4ff', c2: '#e8edff' }, static: { n: ['Static', 'Funke'], c: '#3fe0ff', c2: '#d6fbff' },
  rime: { n: ['Rime', 'Reif'], c: '#8fe9d8', c2: '#effffa' }, umbra: { n: ['Umbra', 'Umbra'], c: '#b05cff', c2: '#ecd0ff' },
};
// v: values per level, {0} {1} are filled from them
export const GIFTS = {
  kindle: { f: 'ember', v: [[6], [10], [15]], n: ['Kindled Thread', 'Glutfaden'], d: ['Your thread sets foes ablaze: {0} damage per second for 3 s.', 'Dein Faden setzt Gegner in Brand: {0} Schaden pro Sekunde, 3 s lang.'], i: 'M4 20 20 4M12 12c-3-3 1-5 0-8 4 2 5 6 2 9' },
  wick: { f: 'ember', v: [[30], [50], [75]], n: ['Wick', 'Docht'], d: ['Every full orbit makes the thread hit {0}% harder until you let go.', 'Jede volle Umrundung macht den Faden {0}% stärker, bis du loslässt.'], i: 'M12 21v-9M12 12c-4-3 0-6 0-9 0 3 4 6 0 9M8 21h8' },
  cinder: { f: 'ember', v: [[14], [22], [32]], n: ['Cinder Trail', 'Aschespur'], d: ['Letting go leaves a burning trail: {0} damage per second.', 'Loslassen hinterlässt eine brennende Spur: {0} Schaden pro Sekunde.'], i: 'M3 19c4 0 4-5 8-5s4-6 10-9M6 15l1-2M11 11l1-3M16 15l2-2' },
  wildfire: { f: 'ember', v: [[2], [3], [4]], n: ['Wildfire', 'Lauffeuer'], d: ['When a burning foe dies, the fire leaps to {0} others.', 'Stirbt ein brennender Gegner, springt das Feuer auf {0} andere über.'], i: 'M7 20c-4-4 0-7 0-11 3 3 4 7 0 11M17 20c-4-4 0-7 0-11 3 3 4 7 0 11M12 13c-2-3 0-5 0-9 2 3 3 6 0 9' },
  flash: { f: 'ember', v: [[25], [45], [70]], n: ['Flashpoint', 'Flammpunkt'], d: ['Novas reach {0}% further and set everything on fire.', 'Novas reichen {0}% weiter und entzünden alles.'], i: 'M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3 3M16 16l3 3M5 19l3-3M16 8l3-3M12 10a2 2 0 100 4 2 2 0 000-4' },
  tothe: { f: 'ember', v: [[14], [22], [32]], n: ['To the Flame', 'Ans Licht'], d: ['{0}% more damage for every bit of wing you have lost.', '{0}% mehr Schaden für jedes Stück Flügel, das dir fehlt.'], i: 'M12 21c-5-3-6-8-3-12 1 2 2 2 2 0 0-3 1-5 3-6 0 4 5 6 4 12-1 4-4 6-6 6z' },
  long: { f: 'silk', v: [[14], [28], [42]], n: ['Long Thread', 'Langer Faden'], d: ['Reach lights from {0}% further away and swing in wider circles.', 'Erreiche Lichter aus {0}% größerer Entfernung und zieh weitere Kreise.'], i: 'M3 12h18M3 9v6M21 9v6M9 12c1-4 5 4 6 0' },
  second: { f: 'silk', v: [[50], [75], [100]], n: ['Second Strand', 'Zweiter Strang'], d: ['A second thread ties you to the next light and cuts for {0}% damage.', 'Ein zweiter Faden bindet dich ans nächste Licht und schneidet mit {0}% Schaden.'], i: 'M12 20 4 5M12 20l8-15M4 5a1 1 0 100-.1M20 5a1 1 0 100-.1' },
  hang: { f: 'silk', v: [[2.5], [3.5], [5]], n: ['Left Hanging', 'Hängen gelassen'], d: ['When you let go, the thread stays taut for {0} s and keeps cutting.', 'Lässt du los, bleibt der Faden {0} s gespannt und schneidet weiter.'], i: 'M4 5 20 14M4 5v5M20 14v5M9 8v3M14 11v4' },
  cocoon: { f: 'silk', v: [[4], [3], [2]], n: ['Cocoon', 'Kokon'], d: ['{0} thread hits wrap a foe up. Wrapped foes hold still for 2.5 s and take 50% more.', '{0} Fadentreffer wickeln einen Gegner ein. Er hält 2,5 s still und nimmt 50% mehr Schaden.'], i: 'M12 3c5 3 5 15 0 18-5-3-5-15 0-18M8 8l8 3M7 12l10 3M8 6l7 2' },
  snare: { f: 'silk', v: [[18], [30], [46]], n: ['Snare', 'Schlinge'], d: ['A full orbit pulls the noose tight: {0} damage to everything inside the circle.', 'Eine volle Umrundung zieht die Schlinge zu: {0} Schaden für alles im Kreis.'], i: 'M12 4a8 8 0 107 4M12 8a4 4 0 104 4M19 8l2-4M19 8l-4-1' },
  spindle: { f: 'silk', v: [[12], [22], [32]], n: ['Spindle', 'Spindel'], d: ['Circle lights {0}% faster.', 'Umkreise Lichter {0}% schneller.'], i: 'M12 2v20M8 7h8M8 17h8M9 7c3 3 3 7 0 10M15 7c-3 3-3 7 0 10' },
  little: { f: 'moon', v: [[1, 10], [2, 13], [3, 17]], n: ['Little Moon', 'Kleiner Mond'], d: ['Moons that circle you: {0}. Each one hits for {1}.', 'Monde, die dich umkreisen: {0}. Jeder trifft für {1}.'], i: 'M12 9a3 3 0 100 6 3 3 0 000-6M12 2a10 10 0 019 6M20 9a1.500 1.500 0 100-.1' },
  tide: { f: 'moon', v: [[1], [1.6], [2.4]], n: ['Tidal Pull', 'Gezeiten'], d: ['Your light drags foes into the path of your thread.', 'Dein Licht zieht Gegner in die Bahn deines Fadens.'], i: 'M3 9c3-4 6 4 9 0s6 4 9 0M3 16c3-4 6 4 9 0s6 4 9 0' },
  full: { f: 'moon', v: [[40], [65], [100]], n: ['Full Moon', 'Vollmond'], d: ['Every third orbit rings out: {0} damage all around you.', 'Jede dritte Umrundung schlägt eine Welle: {0} Schaden rund um dich.'], i: 'M12 6a6 6 0 100 12 6 6 0 000-12M12 1v2M12 21v2M1 12h2M21 12h2' },
  halo: { f: 'moon', v: [[1], [2], [3]], n: ['Halo', 'Halo'], d: ['Adds a pale moon that swallows shots. It returns after {1} s.', 'Ein blasser Mond fängt Geschosse ab. Er kehrt nach {1} s zurück.'], i: 'M12 4a8 8 0 100 16 8 8 0 000-16M12 9a3 3 0 100 6 3 3 0 000-6' },
  crater: { f: 'moon', v: [[24], [38], [56]], n: ['Cratered', 'Krater'], d: ['Letting go hurls a moon at the nearest foe for {0} damage.', 'Loslassen schleudert einen Mond auf den nächsten Gegner: {0} Schaden.'], i: 'M15 5a5 5 0 100 .1M4 20l6-6M3 14l4-4M10 21l4-4' },
  harvest: { f: 'moon', v: [[40], [30], [22]], n: ['Harvest Moon', 'Erntemond'], d: ['Every {0} kills mend a piece of wing.', 'Alle {0} Opfer heilen ein Stück Flügel.'], i: 'M16 3a9 9 0 100 18 7 7 0 010-18M9 12h4M11 10v4' },
  dust: { f: 'static', v: [[1, 40], [2, 45], [3, 50]], n: ['Static Dust', 'Knisterstaub'], d: ['Thread hits leap to other foes nearby (up to {0}) for {1}% damage.', 'Fadentreffer springen auf andere Gegner in der Nähe über (bis zu {0}): {1}% Schaden.'], i: 'M13 2 6 13h5l-1 9 8-12h-5z' },
  ground: { f: 'static', v: [[20], [32], [48]], n: ['Grounded', 'Geerdet'], d: ['Grabbing a light sends a bolt from it into the nearest foe: {0} damage.', 'Greifst du ein Licht, fährt ein Blitz daraus in den nächsten Gegner: {0} Schaden.'], i: 'M12 2v10M5 12h14M8 16h8M11 20h2' },
  over: { f: 'static', v: [[12, 30], [10, 40], [8, 55]], n: ['Overcharge', 'Überladung'], d: ['After {0} cuts, letting go calls lightning on 5 foes for {1}.', 'Nach {0} Schnitten ruft das Loslassen Blitze auf 5 Gegner: {1} Schaden.'], i: 'M8 2 4 9h3l-1 6M18 2l-4 7h3l-1 6M13 8l-4 7h3l-1 7' },
  copper: { f: 'static', v: [[35], [60], [90]], n: ['Copper Veins', 'Kupferadern'], d: ['All lightning deals {0}% more damage and reaches further.', 'Alle Blitze machen {0}% mehr Schaden und reichen weiter.'], i: 'M12 22V8M12 14l-6-5V3M12 11l6-4V3M12 8V3' },
  live: { f: 'static', v: [[10], [18], [26]], n: ['Live Wire', 'Unter Strom'], d: ['{0}% chance that a thread hit counts double and stuns.', '{0}% Chance, dass ein Fadentreffer doppelt zählt und betäubt.'], i: 'M2 12h5l2-6 4 12 3-9 2 3h4' },
  after: { f: 'static', v: [[30], [48], [70]], n: ['Afterimage', 'Nachbild'], d: ['Every wingbeat leaves a decoy that bursts for {0} damage.', 'Jeder Flügelschlag hinterlässt ein Trugbild, das mit {0} Schaden platzt.'], i: 'M9 6c-6-3-7 8 0 6-5 5 2 8 2 2V7M15 6c6-3 7 8 0 6 5 5-2 8-2 2V7' },
  hoar: { f: 'rime', v: [[4], [3], [2]], n: ['Hoarfrost Thread', 'Raureiffaden'], d: ['Thread hits chill. {0} of them freeze a foe solid for 1.8 s.', 'Fadentreffer kühlen aus. Nach {0} davon friert ein Gegner 1,8 s ein.'], i: 'M12 2v20M3 7l18 10M21 7 3 17M9 3l3 3 3-3M9 21l3-3 3 3' },
  shatter: { f: 'rime', v: [[24], [38], [56]], n: ['Shatter', 'Splittern'], d: ['Frozen foes break into shards that hit neighbours for {0}.', 'Gefrorene Gegner zerspringen und treffen Nachbarn für {0}.'], i: 'M12 3 9 10l-6 2 6 2 3 7 3-7 6-2-6-2zM5 4l2 2M19 4l-2 2M5 20l2-2M19 20l-2-2' },
  wake: { f: 'rime', v: [[2.5], [3.5], [5]], n: ['Cold Wake', 'Kältespur'], d: ['Your flight leaves a freezing mist for {0} s that slows foes and shots.', 'Dein Flug hinterlässt {0} s lang Frostnebel, der Gegner und Geschosse bremst.'], i: 'M3 18c5 0 5-8 10-8 4 0 4-4 8-6M4 12h.1M9 17h.1M14 15h.1M18 10h.1' },
  glass: { f: 'rime', v: [[28], [21], [15]], n: ['Glass Wings', 'Glasflügel'], d: ['Ice catches one hit for you and grows back after {0} s.', 'Eis fängt einen Treffer für dich ab und wächst nach {0} s nach.'], i: 'M12 21c-6-4-8-8-8-15 3 0 6-1 8-3 2 2 5 3 8 3 0 7-2 11-8 15zM9 8l5 6' },
  winter: { f: 'rime', v: [[9], [15], [23]], n: ['Winter Star', 'Winterstern'], d: ['The light you circle radiates cold: {0} damage per second and slower foes.', 'Das Licht, das du umkreist, strahlt Kälte ab: {0} Schaden pro Sekunde, bremst Gegner.'], i: 'M12 9a3 3 0 100 6 3 3 0 000-6M12 1v5M12 18v5M2 6l4 3M18 15l4 3M22 6l-4 3M6 15l-4 3' },
  still: { f: 'rime', v: [[30], [45], [60]], n: ['Stillness', 'Stille'], d: ['While you circle a light, shots fly {0}% slower.', 'Während du kreist, fliegen Geschosse {0}% langsamer.'], i: 'M12 4a8 8 0 100 16 8 8 0 000-16M12 8v4h4' },
  eyes: { f: 'umbra', v: [[14], [20], [28]], n: ['Eyespots', 'Augenflecken'], d: ['Ordinary foes below {0}% health die at the sight of your wings.', 'Normale Gegner unter {0}% Leben sterben beim Anblick deiner Flügel.'], i: 'M2 12c5-8 15-8 20 0-5 8-15 8-20 0M12 9a3 3 0 100 6 3 3 0 000-6' },
  adapt: { f: 'umbra', v: [[40], [65], [100]], n: ['Dark-Adapted', 'Dunkeladaptiert'], d: ['Up to {0}% more damage the closer the hole is.', 'Bis zu {0}% mehr Schaden, je näher das Loch ist.'], i: 'M3 20c4-8 14-8 18 0M12 4v7M9 8l3 3 3-3' },
  owl: { f: 'umbra', v: [[9], [7], [5]], n: ['Owl Eyes', 'Eulenaugen'], d: ['Every {0} s your wings flash and stun everything nearby.', 'Alle {0} s blitzen deine Flügel auf und betäuben alles in der Nähe.'], i: 'M7 8a4 4 0 100 8 4 4 0 000-8M17 8a4 4 0 100 8 4 4 0 000-8M7 12h.1M17 12h.1M12 15v3' },
  help: { f: 'umbra', v: [[20], [35], [50]], n: ['Second Helping', 'Nachschlag'], d: ['The hole is {0}% more grateful for what you feed it.', 'Das Loch ist {0}% dankbarer für alles, was du ihm fütterst.'], i: 'M3 11h18c0 6-4 9-9 9s-9-3-9-9M8 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4' },
  lens: { f: 'umbra', v: [[50], [90], [140]], n: ['Gravity Lens', 'Gravitationslinse'], d: ['When you let go you bend towards foes and ram them {0}% harder.', 'Beim Loslassen krümmt sich dein Flug zu Gegnern, und du rammst {0}% stärker.'], i: 'M3 20C8 20 8 6 20 5M20 5l-5-1M20 5l-3 4M9 12a2 2 0 100 .1' },
  devour: { f: 'umbra', v: [[10], [16], [24]], n: ['Small Appetite', 'Kleiner Hunger'], d: ['{0}% of the fallen collapse into a tiny black hole.', '{0}% der Opfer kollabieren zu einem winzigen schwarzen Loch.'], i: 'M12 9a3 3 0 100 6 3 3 0 000-6M4 10c2-6 14-7 16 0M20 14c-2 6-14 7-16 0' },
  // two families at once
  fuse: { duo: ['ember', 'silk'], v: [[45]], n: ['Fuse', 'Zündschnur'], d: ['Threads left hanging burn down to their light and set off a nova.', 'Hängende Fäden brennen bis zu ihrem Licht herunter und zünden eine Nova.'], need: 'hang', i: 'M4 20c8 0 4-10 12-10M18 8a3 3 0 100-.1M18 2v2M22 8h2M21 4l1-1' },
  plasma: { duo: ['ember', 'static'], v: [[60]], n: ['Plasma', 'Plasma'], d: ['Lightning ignites. Burning foes take {0}% more from it.', 'Blitze entzünden. Brennende Gegner nehmen dadurch {0}% mehr Schaden.'], i: 'M12 12a4 4 0 100 .1M12 2l1 5 3-3M22 12l-5 1 3 3M12 22l-1-5-3 3M2 12l5-1-3-3' },
  shock: { duo: ['ember', 'rime'], v: [[30]], n: ['Thermal Shock', 'Thermoschock'], d: ['Freezing a burning foe cracks it: {0} damage plus 12% of its health.', 'Friert ein brennender Gegner ein, reißt er: {0} Schaden plus 12% seines Lebens.'], i: 'M12 2 9 9l5 3-4 4 2 6M4 8l3 2M4 16l3-1M20 8l-3 1M20 16l-3-2' },
  marion: { duo: ['moon', 'silk'], v: [[45]], n: ['Marionette', 'Marionette'], d: ['Your moons hang on threads that cut for {0}% damage.', 'Deine Monde hängen an Fäden, die mit {0}% Schaden schneiden.'], need: 'little', i: 'M4 4h16M8 4v9M16 4v6M8 13a3 3 0 100 .1M16 10a3 3 0 100 .1' },
  newmoon: { duo: ['moon', 'umbra'], v: [[2]], n: ['New Moon', 'Neumond'], d: ['Your moons go dark, pull foes in and hit twice as hard.', 'Deine Monde werden dunkel, ziehen Gegner an und treffen doppelt so hart.'], need: 'little', i: 'M12 4a8 8 0 100 16 8 8 0 000-16M12 8a4 4 0 100 8 4 4 0 000-8M12 10v4' },
  comet: { duo: ['moon', 'rime'], v: [[16]], n: ['Comet Halo', 'Kometenhalo'], d: ['Your moons fling ice splinters for {0} damage.', 'Deine Monde schleudern Eissplitter für {0} Schaden.'], need: 'little', i: 'M16 8a4 4 0 100 .1M12 12l-8 8M9 9l-5 3M15 15l-3 5' },
  wire: { duo: ['static', 'silk'], v: [[14]], n: ['Telegraph', 'Telegraf'], d: ['Every thread crackles and shocks foes beside it for {0}.', 'Jeder Faden knistert und trifft Gegner daneben für {0}.'], i: 'M2 6h20M6 6v14M18 6v14M9 10l2 2-2 2 2 2M14 10l-1 2 2 2-1 2' },
  thunder: { duo: ['static', 'umbra'], v: [[26]], n: ['Thunderhead', 'Gewitterfront'], d: ['Tiny black holes strike with lightning for {0}.', 'Winzige schwarze Löcher schleudern Blitze für {0}.'], need: 'devour', i: 'M6 12a5 5 0 015-7 5 5 0 018 5 3 3 0 01-1 6H7a3 3 0 01-1-4M12 14l-2 4h3l-1 4' },
  zero: { duo: ['rime', 'umbra'], v: [[45]], n: ['Absolute Zero', 'Absoluter Nullpunkt'], d: ['Frozen foes below {0}% health simply stop existing.', 'Gefrorene Gegner unter {0}% Leben hören einfach auf zu existieren.'], i: 'M12 4a8 8 0 100 16 8 8 0 000-16M6 6l12 12' },
  suns: { duo: ['ember', 'moon'], v: [[34]], n: ['Little Suns', 'Kleine Sonnen'], d: ['Your moons burn. Every full orbit they flare for {0}.', 'Deine Monde brennen. Bei jeder vollen Umrundung lodern sie auf: {0} Schaden.'], need: 'little', i: 'M8 10a3 3 0 100 .1M17 16a2.500 2.500 0 100 .1M8 3v1M2 10h1M4 5l1 1M17 10v1M22 16h1M20 12l1-1' },
  // plain
  scales: { v: [[1]], plain: 1, n: ['Thicker Scales', 'Dichtere Schuppen'], d: ['One more piece of wing, freshly grown.', 'Ein Stück Flügel mehr, frisch gewachsen.'], i: 'M12 21C5 17 4 11 5 4c3 1 5 1 7-1 2 2 4 2 7 1 1 7 0 13-7 17M12 8v8M8 12h8' },
  beat: { v: [[1]], plain: 1, n: ['Another Wingbeat', 'Noch ein Flügelschlag'], d: ['One more wingbeat before you need a light.', 'Ein Flügelschlag mehr, bevor du ein Licht brauchst.'], i: 'M12 20V9M12 12C4 14 3 6 4 4c4 0 8 2 8 6M12 12c8 2 9-6 8-8-4 0-8 2-8 6' },
  nectar: { v: [[2]], plain: 1, n: ['Nectar', 'Nektar'], d: ['Mends {0} pieces of wing.', 'Heilt {0} Stücke Flügel.'], i: 'M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11' },
};
for (const k in GIFTS) GIFTS[k].id = k;
for (const [i, g] of [[0, 12], [1, 9], [2, 7]]) GIFTS.halo.v[i] = [i + 1, g];

// Real moths. Wing outlines in wing space: x runs outwards from the body, y towards the head.
export const SPECIES = [
  { id: 'luna', latin: 'Actias luna', n: ['Luna Moth', 'Mondspinner'], cost: 0, hp: 5, orbit: 1, reach: 1, dmg: 1, darts: 2, c: '#a8f0b8', glow: [.45, 1, .62],
    trait: ['Grabbing a light within a second of letting go keeps all your speed.', 'Greifst du binnen einer Sekunde das nächste Licht, behältst du dein ganzes Tempo.'], ult: ['Moonrise', 'Mondaufgang'], ud: ['Every light in sight goes nova, and none of them burn out.', 'Jedes sichtbare Licht wird zur Nova, und keines verlischt.'] },
  { id: 'maple', latin: 'Dryocampa rubicunda', n: ['Rosy Maple Moth', 'Rosiger Ahornspinner'], cost: 60, hp: 6, orbit: .98, reach: 1, dmg: .92, darts: 2, c: '#ff9ac0', glow: [1, .55, .7],
    trait: ['Nectar and mending always give one piece more.', 'Nektar und Heilung geben immer ein Stück mehr.'], ult: ['Sugar Rush', 'Zuckerschub'], ud: ['5 s of invincible, sticky-sweet speed. Mends one piece of wing.', '5 s unverwundbares, klebrig-süßes Tempo. Heilt ein Stück Flügel.'] },
  { id: 'atlas', latin: 'Attacus atlas', n: ['Atlas Moth', 'Atlasspinner'], cost: 120, hp: 7, orbit: .84, reach: 1.12, dmg: 1.3, darts: 1, c: '#ff9a4d', glow: [1, .55, .25],
    trait: ['Enormous. Thread hits shove foes away from you.', 'Riesig. Fadentreffer stoßen Gegner von dir weg.'], ult: ['Snake Wings', 'Schlangenflügel'], ud: ['One beat of these wings flattens everything near and wipes out all shots.', 'Ein Schlag dieser Flügel plättet alles in der Nähe und löscht alle Geschosse.'] },
  { id: 'hawk', latin: 'Macroglossum stellatarum', n: ['Hummingbird Hawk-Moth', 'Taubenschwänzchen'], cost: 160, hp: 4, orbit: 1.18, reach: .96, dmg: .95, darts: 4, c: '#ffb45e', glow: [1, .68, .35],
    trait: ['Four wingbeats. Ramming a foe gives one back.', 'Vier Flügelschläge. Einen Gegner zu rammen gibt einen zurück.'], ult: ['Eighty Beats', 'Achtzig Schläge'], ud: ['The world runs at a quarter speed for 4 s. You do not.', 'Die Welt läuft 4 s lang mit einem Viertel Tempo. Du nicht.'] },
  { id: 'death', latin: 'Acherontia atropos', n: ["Death's-Head", 'Totenkopfschwärmer'], cost: 220, hp: 3, orbit: 1.06, reach: 1, dmg: 1.15, darts: 2, c: '#ffd34d', glow: [1, .8, .3],
    trait: ['Ordinary foes below 15% health die at once. The hole adores you.', 'Normale Gegner unter 15% Leben sterben sofort. Das Loch vergöttert dich.'], ult: ['Requiem', 'Requiem'], ud: ['A shriek that ends every ordinary foe below half health and stuns the rest.', 'Ein Schrei, der jeden normalen Gegner unter halbem Leben beendet und den Rest betäubt.'] },
  { id: 'sunset', latin: 'Chrysiridia rhipheus', n: ['Sunset Moth', 'Sonnenfalter'], cost: 300, hp: 4, orbit: 1.04, reach: 1.05, dmg: .9, darts: 2, c: '#4de0c0', glow: [.4, 1, .8],
    trait: ['Starts with one random gift from each of two families.', 'Startet mit je einer zufälligen Gabe aus zwei Familien.'], ult: ['Prism', 'Prisma'], ud: ['For 5 s you are tied to every light in reach at once.', '5 s lang bist du mit jedem Licht in Reichweite gleichzeitig verbunden.'] },
];

export const PERKS = [
  { id: 'hp', max: 2, cost: [40, 110], n: ['Thick Cocoon', 'Dicker Kokon'], d: ['+1 piece of wing', '+1 Stück Flügel'] },
  { id: 'reroll', max: 3, cost: [25, 60, 120], n: ['Fussy', 'Wählerisch'], d: ['+1 reroll per flight', '+1 Neuwurf pro Flug'] },
  { id: 'start', max: 1, cost: [90], n: ['Head Start', 'Vorsprung'], d: ['Begin with a gift', 'Beginne mit einer Gabe'] },
  { id: 'ult', max: 2, cost: [50, 100], n: ['Restless', 'Unruhig'], d: ['+15% faster special', '+15% schnellere Spezialfähigkeit'] },
  { id: 'silk', max: 2, cost: [45, 95], n: ['Silk Gland', 'Seidendrüse'], d: ['+20% moonsilk', '+20% Mondseide'] },
  { id: 'revive', max: 1, cost: [200], n: ['Second Pupation', 'Zweite Verpuppung'], d: ['Come back once per flight', 'Kehre einmal pro Flug zurück'] },
];

export const BIOMES = [
  { id: 'dusk', n: ['The Dusk', 'Die Dämmerung'], sub: ['Someone left the suns on.', 'Jemand hat die Sonnen angelassen.'], boss: 'weaver',
    bg: ['#05030f', '#1a0b33', '#4a1a4f'], gas: ['#b2476f', '#4b3bb0', '#ffb070'], sun: ['#ffae42', '#ff7a2c', '#ffcf73'], table: [['mite', 5, 2, 0], ['burr', 4, 1, 0], ['spinner', 3, 3, 1], ['bat', 3, 3, 1]] },
  { id: 'deep', n: ['The Deep', 'Die Tiefe'], sub: ['Not every light means well.', 'Nicht jedes Licht meint es gut.'], boss: 'angler',
    bg: ['#010a10', '#03262e', '#07525a'], gas: ['#0f8a8a', '#1d4fa8', '#7dffcf'], sun: ['#74f7dc', '#48c8ff', '#b9ffa6'], table: [['jelly', 4, 3, 0], ['mite', 2, 2, 0], ['eel', 3, 5, 0], ['puffer', 3, 3, 1], ['lure', 2, 2, 0]] },
  { id: 'lamps', n: ['Porchlight', 'Lampenviertel'], sub: ['It hums. You will like it. That is the problem.', 'Es summt. Es wird dir gefallen. Das ist das Problem.'], boss: 'zapper',
    bg: ['#0d0703', '#2b1607', '#5a3312'], gas: ['#c9862f', '#6b4a8a', '#ffe08a'], sun: ['#ffd06a', '#ffae3c', '#ff9450'], table: [['wasp', 4, 3, 0], ['bulbs', 3, 4, 0], ['lighter', 3, 4, 1], ['beetle', 3, 4, 0], ['mite', 2, 2, 0]] },
  { id: 'cabinet', n: ['The Cabinet', 'Das Kabinett'], sub: ['So this is where you all went.', 'Hierhin seid ihr also alle verschwunden.'], boss: 'collector', paper: 1,
    bg: ['#efe4cc', '#e3d3b2', '#cdb78e'], gas: ['#3a2a55', '#7a3a2a', '#1f4a55'], sun: ['#d9842a', '#c4562f', '#e0b040'], table: [['origami', 5, 3, 0], ['blot', 3, 4, 0], ['glasslens', 2, 5, 1], ['pinfall', 3, 3, 0], ['wasp', 2, 3, 1]] },
];

export const FOES = { // hp, radius, food for the hole
  mite: { hp: 9, r: .24, food: 1, n: ['Mite', 'Milbe'], d: ['Hungry, small, never alone.', 'Hungrig, klein, nie allein.'] },
  burr: { hp: 20, r: .42, food: 2, n: ['Burr', 'Klette'], d: ['Bursts into spines. Cut it from afar.', 'Platzt in Stacheln. Schneide sie aus der Ferne.'] },
  spinner: { hp: 30, r: .46, food: 4, n: ['Spinner', 'Spinnerin'], d: ['Hangs webs between the lights.', 'Hängt Netze zwischen die Lichter.'] },
  bat: { hp: 26, r: .5, food: 4, n: ['Echo Bat', 'Echofledermaus'], d: ['First the call, then the bat.', 'Erst kommt der Ruf, dann die Fledermaus.'] },
  jelly: { hp: 34, r: .58, food: 3, n: ['Drifter', 'Treiberin'], d: ['Splits in two when cut. Mind the hems.', 'Teilt sich beim Schnitt. Vorsicht am Saum.'] },
  eel: { hp: 13, r: .33, food: 1, n: ['Ribbon Eel', 'Bandaal'], d: ['Cut it in half and you have two problems.', 'Halbiert man ihn, hat man zwei Probleme.'] },
  puffer: { hp: 40, r: .5, food: 4, n: ['Puffer', 'Kugelfisch'], d: ['Takes a deep breath before it hurts.', 'Holt tief Luft, bevor es wehtut.'] },
  lure: { hp: 38, r: .55, food: 5, n: ['False Light', 'Falsches Licht'], d: ['Flickers pink at the edges. Do not hold on.', 'Flackert rosa am Rand. Halt dich nicht fest.'] },
  wasp: { hp: 34, r: .42, food: 4, n: ['Paper Wasp', 'Papierwespe'], d: ['Keeps its distance and its grudges.', 'Hält Abstand und ist nachtragend.'] },
  bulbs: { hp: 36, r: .42, food: 3, n: ['Filaments', 'Glühfäden'], d: ['Two bulbs, one arc. Break either.', 'Zwei Birnen, ein Bogen. Eine reicht.'] },
  lighter: { hp: 60, r: .55, food: 6, n: ['Lamplighter', 'Laternenträger'], d: ['Counts to three, then fills the sky.', 'Zählt bis drei und füllt dann den Himmel.'] },
  beetle: { hp: 52, r: .55, food: 5, n: ['Mirror Beetle', 'Spiegelkäfer'], d: ['Threads slide off. Ram it or use a nova.', 'Fäden gleiten ab. Ramm ihn oder nutz eine Nova.'] },
  origami: { hp: 22, r: .38, food: 2, n: ['Folded Moth', 'Gefalteter Falter'], d: ['Flies in formation, creased with care.', 'Fliegt in Formation, sorgfältig gefaltet.'] },
  blot: { hp: 54, r: .62, food: 3, n: ['Blot', 'Klecks'], d: ['Every cut makes more of it.', 'Jeder Schnitt macht mehr davon.'] },
  glasslens: { hp: 62, r: .66, food: 6, n: ['Magnifier', 'Lupe'], d: ['Keep out of the bright spot.', 'Bleib aus dem hellen Fleck.'] },
  pin: { hp: 1, r: .2, food: 0, n: ['Pin', 'Nadel'], d: ['Somebody up there is aiming.', 'Da oben zielt jemand.'] },
};
export const BOSSES = {
  weaver: { hp: 590, food: 40, n: ['The Orb-Weaver', 'Die Radnetzspinnerin'], sub: ['She has re-hung the constellations.', 'Sie hat die Sternbilder neu aufgehängt.'] },
  angler: { hp: 2300, food: 50, n: ['The Angler', 'Der Angler'], sub: ['One of these lights has teeth.', 'Eins dieser Lichter hat Zähne.'] },
  zapper: { hp: 4400, food: 60, n: ['The Porch Light', 'Das Verandalicht'], sub: ['Warm. Bright. Forty thousand volts.', 'Warm. Hell. Vierzigtausend Volt.'] },
  collector: { hp: 8800, food: 0, n: ['The Collector', 'Der Sammler'], sub: ['He has kept a place for you.', 'Er hat dir einen Platz freigehalten.'] },
};

export const WINDOWS = {
  gift: { n: ['Gift', 'Gabe'] }, nectar: { n: ['Nectar', 'Nektar'], i: GIFTS.nectar.i, c: '#ff9ac0' }, silk: { n: ['Moonsilk', 'Mondseide'], i: 'M12 4a8 8 0 100 16 8 8 0 000-16M6 8l12 8M5 12l11 7M8 5l11 7', c: '#dfe6ff' },
  hunt: { n: ['Hard Way', 'Harter Weg'], i: 'M5 4l14 16M19 4 5 20M12 3v3M3 12h3M18 12h3', c: '#ff4a5e' }, talk: { n: ['The Hole Wants a Word', 'Das Loch will reden'], i: 'M12 4c6 0 9 3 9 7s-3 7-9 7l-5 4v-5c-3-1-4-3-4-6 0-4 3-7 9-7', c: '#b05cff' },
};

export const NIGHTS = [
  ['Foes are tougher.', 'Gegner sind zäher.'], ['The hole climbs faster.', 'Das Loch steigt schneller.'], ['More elites.', 'Mehr Elite-Gegner.'], ['You start with one piece of wing less.', 'Du startest mit einem Stück Flügel weniger.'],
  ['Bosses are angrier.', 'Bosse sind wütender.'], ['Shots fly faster.', 'Geschosse fliegen schneller.'], ['Mending gives one piece less.', 'Heilung gibt ein Stück weniger.'], ['The hole offers only two gifts.', 'Das Loch bietet nur zwei Gaben an.'],
];

// Bargains with the hole. Effects are read by the simulation.
export const TALKS = [
  { t: ['You have such a lot of wing. I have none. Do you see how that looks?', 'Du hast so viel Flügel. Ich habe keinen. Siehst du, wie das wirkt?'], o: [{ n: ['Give it a piece of wing', 'Ein Stück Flügel geben'], e: ['−1 wing, two gifts', '−1 Flügel, zwei Gaben'], fx: { hp: -1, gifts: 2 } }, { n: ['Keep your wings', 'Flügel behalten'], e: ['+12 moonsilk', '+12 Mondseide'], fx: { silk: 12 } }] },
  { t: ['I could close my eyes for a while. I would need something to dream about.', 'Ich könnte kurz die Augen schließen. Ich bräuchte nur etwas zum Träumen.'], o: [{ n: ['Tell it about the sun', 'Von der Sonne erzählen'], e: ['The hole falls far behind, but wakes hungrier', 'Das Loch fällt weit zurück, erwacht aber hungriger'], fx: { calm: 1 } }, { n: ['Sing instead', 'Lieber singen'], e: ['Special fully charged', 'Spezialfähigkeit voll geladen'], fx: { ult: 1 } }] },
  { t: ['I swallowed a library once. Most of it was about you. Pick a page.', 'Ich habe mal eine Bibliothek verschluckt. Das meiste handelte von dir. Such dir eine Seite aus.'], o: [{ n: ['The first page', 'Die erste Seite'], e: ['One random gift, two levels', 'Eine zufällige Gabe, zwei Stufen'], fx: { rand: 2 } }, { n: ['The last page', 'Die letzte Seite'], e: ['+30% damage, −1 maximum wing', '+30% Schaden, −1 maximaler Flügel'], fx: { dmg: .3, max: -1 } }] },
  { t: ['Is it lonely, being that small? I ask because being this large is.', 'Ist es einsam, so klein zu sein? Ich frage, weil es das ist, so groß zu sein.'], o: [{ n: ['Sometimes', 'Manchmal'], e: ['Mend 2 pieces', 'Heilt 2 Stücke'], fx: { heal: 2 } }, { n: ['Not right now', 'Gerade nicht'], e: ['A gift', 'Eine Gabe'], fx: { gifts: 1 } }] },
  { t: ['Fair is fair. You feed me, I feed you. Shall we both have too much?', 'Gleiches Recht für alle. Du fütterst mich, ich füttere dich. Wollen wir beide zu viel haben?'], o: [{ n: ['Yes', 'Ja'], e: ['Twice the gratitude, 25% more foes, until the boss', 'Doppelte Dankbarkeit, 25% mehr Gegner, bis zum Boss'], fx: { feast: 1 } }, { n: ['Moderation', 'Maßvoll bleiben'], e: ['+1 maximum wing', '+1 maximaler Flügel'], fx: { max: 1 } }] },
  { t: ['I found this moon. It was not using itself.', 'Ich habe diesen Mond gefunden. Er hat sich selbst nicht gebraucht.'], o: [{ n: ['Adopt it', 'Adoptieren'], e: ['Little Moon', 'Kleiner Mond'], fx: { gift: 'little' } }, { n: ['Let it go', 'Ziehen lassen'], e: ['+1 wingbeat', '+1 Flügelschlag'], fx: { darts: 1 } }] },
  { t: ['Do you know what the others said, right at the end? Nothing. They were on a pin.', 'Weißt du, was die anderen ganz am Ende gesagt haben? Nichts. Sie steckten auf einer Nadel.'], o: [{ n: ['What others?', 'Welche anderen?'], e: ['A gift, and a bad feeling', 'Eine Gabe und ein ungutes Gefühl'], fx: { gifts: 1, omen: 1 } }, { n: ['Fly on', 'Weiterfliegen'], e: ['+15% speed', '+15% Tempo'], fx: { speed: .15 } }] },
];

// What the hole says. One line at a time, bent along the horizon.
export const LINES = {
  start: [["I'm not chasing you. I'm following you. There is a difference.", 'Ich jage dich nicht. Ich folge dir. Das ist ein Unterschied.'], ['There you are. You always come back smaller than I remember.', 'Da bist du ja. Du kommst immer kleiner zurück, als ich dich in Erinnerung habe.'], ['Up you go. I will hold the bottom.', 'Hinauf mit dir. Ich halte unten die Stellung.'], ['Leave a little light for me.', 'Lass mir ein bisschen Licht übrig.']],
  feed: [['Oh. Crunchy.', 'Oh. Knusprig.'], ['That one had a family. Delicious family.', 'Der hatte Familie. Köstliche Familie.'], ['More of the small ones, please.', 'Mehr von den Kleinen, bitte.'], ['I can feel it in my singularity.', 'Das geht direkt in die Singularität.'], ['You cook, I clean.', 'Du kochst, ich räume ab.'], ['Mm. Tastes like Tuesday.', 'Mm. Schmeckt nach Dienstag.']],
  gift: [['For you. I have no hands, so just take it.', 'Für dich. Ich habe keine Hände, also nimm es dir einfach.'], ['You feed me, I dress you.', 'Du fütterst mich, ich kleide dich ein.'], ['Something shiny, before I forget myself.', 'Etwas Glänzendes, bevor ich mich vergesse.'], ['Hold still. This will look lovely on you.', 'Halt still. Das wird dir wunderbar stehen.']],
  hurt: [['Careful. I want you whole.', 'Vorsicht. Ich will dich am Stück.'], ['You are dropping bits. I am not complaining.', 'Du verlierst Teile. Ich beschwere mich nicht.'], ['That looked like it hurt. It fell in, so I checked.', 'Das sah schmerzhaft aus. Es ist reingefallen, ich habe nachgesehen.']],
  low: [['You could rest here. It is very quiet.', 'Du könntest dich hier ausruhen. Es ist sehr still.'], ['One more tear and you will be all holes. Like me.', 'Noch ein Riss, und du bestehst nur aus Löchern. Wie ich.']],
  spit: [['Not yet. You are not ripe.', 'Noch nicht. Du bist nicht reif.'], ['Ptoo. Fur.', 'Pfui. Pelz.'], ['We agreed: dessert comes last.', 'Wir hatten abgemacht: Nachtisch zum Schluss.']],
  nova: [['A whole sun! You spoil me.', 'Eine ganze Sonne! Du verwöhnst mich.'], ['Bless you.', 'Gesundheit.']],
  weaver: [['She owes me a constellation. Take a leg for me.', 'Sie schuldet mir ein Sternbild. Nimm ihr ein Bein für mich ab.']], angler: [['Count the lights. Then count the teeth.', 'Zähl die Lichter. Dann zähl die Zähne.']],
  zapper: [['Even I look away from that one.', 'Selbst ich schaue da lieber weg.']], collector: [['That is him. That is where they all went. Let me up.', 'Das ist er. Da sind sie alle hin. Lass mich hoch.']],
  allies: [['They remember how to fly. Look.', 'Sie wissen noch, wie man fliegt. Sieh nur.']],
  won: [['He was the only thing I ever wanted to eat on purpose.', 'Er war das Einzige, was ich je absichtlich fressen wollte.']],
  dead: [['There, there. I would have been gentler.', 'Na, na. Ich wäre sanfter gewesen.'], ['No. Not him. Give it back, it was mine.', 'Nein. Nicht er. Gib es zurück, das war meins.'], ['I looked away for one second.', 'Ich habe nur eine Sekunde weggeschaut.'], ['Come back when you have grown another one of you.', 'Komm wieder, wenn dir ein neues Du gewachsen ist.']],
};

export const EPITHET = { ember: ['incendiaria', 'cineris', 'ardens', 'flammea'], silk: ['textrix', 'filaria', 'serica', 'pendula'], moon: ['lunifera', 'satellita', 'selene', 'pallida'], static: ['fulgurans', 'electra', 'crepitans', 'tonans'], rime: ['glacialis', 'pruinosa', 'vitrea', 'hiemalis'], umbra: ['tenebrosa', 'oculata', 'nocturna', 'vorax'], none: ['simplex', 'modesta', 'brevis', 'innocens'] };
