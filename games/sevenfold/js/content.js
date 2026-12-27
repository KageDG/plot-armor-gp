// Everything you can meet, answer or fold on. Pure data plus small scoring hooks, no drawing in here.
export const RED = 1, BLUE = 2, YELLOW = 4, BLACK = 8;
export const PIG = [RED, BLUE, YELLOW];
export const PIG_NAME = { 1: 'red', 2: 'blue', 4: 'yellow', 3: 'violet', 5: 'orange', 6: 'green', 7: 'brown', 8: 'black' };

// v: ink it is worth. r: size. text: what is special about it.
export const KIND = {
  beetle: { name: 'Beetle', v: 6, r: .82, text: 'Crawls straight ahead.' },
  moth: { name: 'Moth', v: 5, r: .92, text: '+3 mult when it meets something. Flies towards the last crease.' },
  carp: { name: 'Carp', v: 7, r: .95, text: 'Drinks wet ink it swims through: +6 ink each time.' },
  snail: { name: 'Snail', v: 4, r: .74, text: 'Leaves a trail of wet ink.' },
  spider: { name: 'Spider', v: 6, r: .84, text: 'When it meets something, its neighbours are caught, too.' },
  toad: { name: 'Toad', v: 13, r: .9, text: 'Worth a lot of ink. Jumps far.' },
  jelly: { name: 'Jellyfish', v: 7, r: .9, text: 'Bursts into a huge puddle that stays wet for long.' },
  crow: { name: 'Crow', v: 8, r: .92, text: 'Eats a smaller neighbour after each fold and keeps its ink.' },
  hare: { name: 'Hare', v: 5, r: .8, text: 'If nothing meets it, there are two of it.' },
  mask: { name: 'Mask', v: 6, r: .86, text: 'Always the same colour and kind as whatever it meets.' },
  heron: { name: 'Heron', v: 8, r: .95, text: 'Its meetings count twice.' },
  firefly: { name: 'Firefly', v: 4, r: .72, text: '\u00d71.5 mult when it meets something.' },
  void: { name: 'Blind spot', v: 0, r: .84, text: 'Swallows whatever it meets. Two of them cancel out: \u00d72.' },
  eye: { name: 'Eye', v: 20, r: 1.3, text: 'Cannot burst. When both eyes meet: \u00d73.' },
};

const near = (c, d) => c.depth < d;
// q: the answer. d: what it does. rar: 1 plain, 2 vivid, 3 fever dream.
// contact/blot/soak/fold return { ink, mult, x }. stat changes fixed numbers. after() lets an answer grow.
export const SEEN = {
  moths: { q: 'A moth.', d: 'Meetings close to the crease: +3 mult', rar: 1, contact: (c) => near(c, 1.8) && { mult: 3 } },
  dancers: { q: 'Two dancers.', d: 'Meetings of the same kind: +4 mult', rar: 1, contact: c => c.kin && { mult: 4 } },
  coat: { q: 'A red coat.', d: 'Red blots: +7 ink', rar: 1, blot: b => b.p & 1 && { ink: 7 } },
  deep: { q: 'Deep water.', d: 'Blue blots: +7 ink', rar: 1, blot: b => b.p & 2 && { ink: 7 } },
  eyelids: { q: 'The sun, through eyelids.', d: 'Yellow blots: +7 ink', rar: 1, blot: b => b.p & 4 && { ink: 7 } },
  handshake: { q: 'A handshake.', d: 'The meeting closest to the crease counts twice', rar: 1, twice: (c, i) => i === 0 },
  rain: { q: 'Rain on a window.', d: 'Blots that land in wet ink: +3 mult', rar: 1, soak: () => ({ mult: 3 }) },
  corridor: { q: 'A long corridor.', d: 'Meetings far from the crease: +18 ink', rar: 1, contact: c => c.depth > 3.6 && { ink: 18 } },
  book: { q: 'An open book.', d: 'Creases through the middle of the page: +6 mult', rar: 1, fold: f => Math.abs(f.c) < .8 && { mult: 6 } },
  garden: { q: "My mother's garden.", d: '+2 blots on every page', rar: 1, stat: { count: 2 } },
  fist: { q: 'A clenched fist.', d: 'Exactly one meeting in the fold: +25 ink, +5 mult', rar: 1, fold: f => f.contacts.length === 1 && { ink: 25, mult: 5 } },
  teeth: { q: 'Teeth.', d: 'Dead-centre meetings: +4 mult', rar: 1, contact: c => c.dead && { mult: 4 } },
  stairs: { q: 'Stairs.', d: '+1 mult for every fold already in this page', rar: 1, fold: (f, S) => S.creases.length && { mult: S.creases.length } },
  coin: { q: 'A coin under a carpet.', d: '+3 gold after every plate', rar: 1, stat: { pay: 3 } },
  crowd: { q: 'A crowd, from above.', d: '+1 mult for every 2 blots on the page', rar: 1, fold: (f, S) => ({ mult: Math.floor(S.blots.length / 2) }) },
  nothing: { q: 'Nothing. Just ink.', d: '+4 mult for every answer you have not given yet', rar: 1, fold: (f, S) => S.slots - S.seen.length > 0 && { mult: 4 * (S.slots - S.seen.length) } },
  bruise: { q: 'A bruise.', d: 'Meetings of two different colours: +14 ink', rar: 1, contact: c => !c.tone && { ink: 14 } },
  wound: { q: 'An old scar.', d: 'Every older crease you cross: +2 mult', rar: 1, fold: (f, S) => { const n = f.crossings; return n && { mult: 2 * n }; } },
  waving: { q: 'Somebody waving.', d: 'Every blot on the flap that meets nothing: +6 ink', rar: 1, fold: f => f.lonely && { ink: 6 * f.lonely } },

  cathedral: { q: 'A cathedral.', d: 'Upright creases: \u00d71.5', rar: 2, fold: f => Math.abs(f.nx) > .97 && { x: 1.5 } },
  twins: { q: 'Twins, not speaking.', d: 'Meetings of the same colour: \u00d71.25', rar: 2, contact: c => c.tone && { x: 1.25 } },
  snow: { q: 'The first snow.', d: 'The first fold of a page: \u00d72', rar: 2, fold: (f, S) => S.creases.length === 0 && { x: 2 } },
  web: { q: 'A net, or a veil.', d: 'Everything you burst also catches its closest neighbour', rar: 3, stat: { web: 1 } },
  kite: { q: 'A kite string.', d: 'Blots reach 20 % further', rar: 2, stat: { reach: .2 } },
  oil: { q: 'Oil on asphalt.', d: 'All three colours burst in one fold: \u00d71.8', rar: 2, fold: f => f.tones === 7 && { x: 1.8 } },
  wolf: { q: 'A wolf in the wheat.', d: 'Blind spots do not swallow: they give +30 ink, +3 mult', rar: 2, stat: { wolf: 1 } },
  lungs: { q: 'A pair of lungs.', d: 'Ink stays wet for 2 more folds', rar: 2, stat: { wet: 2 } },
  fishbone: { q: 'A fishbone.', d: 'Grows by +1 mult whenever 3 or more meet in one fold', rar: 2, grow: 'mult', fold: (f, S, p) => p.n && { mult: p.n }, after: (f, S, p) => { if (f.contacts.length >= 3) p.n++; } },
  buttons: { q: 'A jar of buttons.', d: 'Grows by +4 ink for every meeting of the same kind', rar: 2, grow: 'ink', fold: (f, S, p) => p.n && { ink: p.n }, after: (f, S, p) => { p.n += 4 * f.contacts.filter(c => c.kin).length; } },
  dog: { q: 'A dog, waiting.', d: 'Blots stay where they are. +2 mult', rar: 2, stat: { still: 1 }, fold: () => ({ mult: 2 }) },
  vase: { q: 'A broken vase, mended.', d: 'Creases are filled with gold: +3 mult for each one on the page', rar: 2, stat: { kintsugi: 1 }, fold: (f, S) => S.creases.length && { mult: 3 * S.creases.length } },
  vault: { q: 'A bank, at night.', d: '+1 mult for every 2 gold you keep', rar: 2, fold: (f, S) => S.gold > 1 && { mult: S.gold >> 1 } },
  threes: { q: 'Three witches.', d: 'Exactly three meetings: \u00d72', rar: 2, fold: f => f.contacts.length === 3 && { x: 2 } },
  hourglass: { q: 'An hourglass.', d: 'The last fold of a page: \u00d72.5', rar: 2, fold: (f, S) => S.folds === 1 && { x: 2.5 } },
  butcher: { q: 'A butterfly, or a pelvis.', d: 'Blots burst in one fold give +1 mult for each one after the third', rar: 2, fold: f => f.burst.size > 3 && { mult: f.burst.size - 3 } },
  orchard: { q: 'An orchard on fire.', d: 'Mixed puddles count for every colour. Landing in wet ink: +8 ink', rar: 2, stat: { anywet: 1 }, soak: () => ({ ink: 8 }) },

  eighth: { q: 'An eighth fold.', d: '+1 fold on every page', rar: 3, stat: { folds: 1 } },
  eclipse: { q: 'An eclipse.', d: 'Two blind spots that meet: \u00d75 instead of \u00d72', rar: 3, stat: { eclipse: 1 } },
  moon: { q: 'A second moon.', d: 'Dead-centre meetings: \u00d71.5', rar: 3, contact: c => c.dead && { x: 1.5 } },
  sea: { q: 'The sea, standing up.', d: 'Every meeting counts twice on the first fold of a page', rar: 3, twice: (c, i, S) => S.creases.length === 0 },
  door: { q: 'A door, slightly open.', d: 'Grows by \u00d70.2 for every plate finished with 2 or more folds left', rar: 3, grow: 'x', fold: (f, S, p) => p.n && { x: 1 + p.n * .2 } },
  saint: { q: 'A saint.', d: 'After every fold, one blot turns to gold', rar: 3, stat: { saint: 1 } },
  fire: { q: 'My house, burning.', d: '\u00d72.5. But the page burns from the edges', rar: 3, stat: { burn: .28 }, fold: () => ({ x: 2.5 }) },
  crows: { q: 'Seven crows.', d: 'The seventh fold of a page: \u00d77', rar: 3, fold: (f, S) => S.creases.length === 6 && { x: 7 } },
  myself: { q: 'Myself.', d: 'Copies the answer to its left', rar: 3, copy: 1 },
};

// Answers that change the inkwell instead of the rules.
export const WELL = {
  beetle: { q: 'Beetles. Obviously.' }, moth: { q: 'Something that wants the lamp.' }, carp: { q: 'Fish under ice.' }, snail: { q: 'Someone taking their time.' }, spider: { q: 'Something with eight legs.' }, toad: { q: 'A fat little king.' }, jelly: { q: 'A bell without a sound.' },
  crow: { q: 'A bad guest.' }, hare: { q: 'More of them every time I look.' }, mask: { q: 'A face that is not a face.' }, heron: { q: 'An old man in the reeds.' }, firefly: { q: 'A light that went out and came back.' },
  gild: { q: 'The same thing, but gold.', d: '3 blots in your inkwell turn to gold (\u00d71.4 when they meet)' },
  less: { q: 'Less than before.', d: 'Your 4 weakest blots leave the inkwell for good' },
  swell: { q: 'Something swollen.', d: 'All blots of your most common kind: +4 ink for good' },
  red: { q: 'All of it red.', d: '5 blots in your inkwell turn red' }, blue: { q: 'All of it blue.', d: '5 blots in your inkwell turn blue' }, yellow: { q: 'All of it yellow.', d: '5 blots in your inkwell turn yellow' },
};

// Every third plate has its own law.
export const LAW = {
  pins: { name: 'The Pinned Plate', d: 'Two pins hold the paper. You cannot lift them.' },
  holes: { name: 'The Moth-Eaten Plate', d: 'Nothing meets through a hole.' },
  candle: { name: 'The Burning Plate', d: 'After each fold the fire comes closer.' },
  eye: { name: 'The Watching Plate', d: 'The colour it stares at gives no ink. It looks away after each fold.' },
  ruler: { name: 'The Proper Plate', d: 'Only straight creases, please. Upright or level.' },
  flood: { name: 'The Drowned Plate', d: 'Everything drifts down, and puddles wash away.' },
  silent: { name: 'The Silent Plate', d: 'On every second fold, nobody listens to your answers.' },
  examiner: { name: "The Examiner's Plate", d: 'Two eyes. Folds where they meet count \u00d73. All other folds count half.' },
};

export const PAPER = {
  plate: { name: 'Plate paper', d: 'Heavy, cream, patient. Seven folds, no surprises.', need: null },
  blueprint: { name: 'Blueprint', d: 'Blots reach 15 % further. Targets are 15 % higher.', need: { t: 'Finish session I', f: m => m.best.session > 1 }, stat: { reach: .15 }, target: 1.15 },
  music: { name: 'Sheet music', d: 'Every meeting gives +1 mult more. Only six folds.', need: { t: 'Finish session II', f: m => m.best.session > 2 }, stat: { note: 1, folds: -1 } },
  graph: { name: 'Graph paper', d: 'Upright and level creases: \u00d71.5. All others: \u00d70.8.', need: { t: 'Have 4 meetings in one fold', f: m => m.best.meet >= 4 }, stat: { graph: 1 } },
  news: { name: 'Newsprint', d: '3 more blots on the page, each worth 2 ink less.', need: { t: 'Finish session III', f: m => m.best.session > 3 }, stat: { count: 3, cheap: 2 } },
  night: { name: 'Night paper', d: 'Black, for pale inks. Start with 5 gold blots, but one answer less fits in your head.', need: { t: 'Score 5,000 in one fold', f: m => m.best.fold >= 5000 }, stat: { slots: -1 }, gild: 5 },
  map: { name: 'Old map', d: 'Start with a fever dream. Blind spots from the first page on.', need: { t: 'Finish all seven sessions', f: m => m.wins > 0 }, fever: 1, voids: 1 },
};

// Locked answers and creatures. The rest is there from the start.
export const NEED = {
  jelly: { t: 'Finish session I', f: m => m.best.session > 1 }, crow: { t: 'Burst 100 blots', f: m => m.burst >= 100 }, hare: { t: 'Finish 15 plates', f: m => m.plates >= 15 }, mask: { t: 'Finish session II', f: m => m.best.session > 2 },
  heron: { t: 'Have 5 meetings in one fold', f: m => m.best.meet >= 5 }, firefly: { t: 'Score 2,000 in one fold', f: m => m.best.fold >= 2000 },
  oil: { t: 'Burst 60 blots', f: m => m.burst >= 60 }, fishbone: { t: 'Have 3 meetings in one fold', f: m => m.best.meet >= 3 }, vase: { t: 'Make 50 creases', f: m => m.folds >= 50 }, vault: { t: 'Keep 15 gold', f: m => m.best.gold >= 15 }, threes: { t: 'Play 3 tests', f: m => m.runs >= 3 },
  wolf: { t: 'Meet a blind spot', f: m => m.voids >= 1 }, orchard: { t: 'Land 25 blots in wet ink', f: m => m.soaks >= 25 }, web: { t: 'Burst 7 blots in one fold', f: m => m.best.burst >= 7 }, eighth: { t: 'Finish session III', f: m => m.best.session > 3 },
  eclipse: { t: 'Make two blind spots meet', f: m => m.eclipses >= 1 }, moon: { t: 'Land 30 dead-centre meetings', f: m => m.dead >= 30 }, sea: { t: 'Finish 5 plates with a single fold', f: m => m.one >= 5 }, door: { t: 'Finish 10 plates with 4 or more folds left', f: m => m.early >= 10 },
  saint: { t: 'Burst 20 gold blots', f: m => m.gold >= 20 }, fire: { t: 'Survive the Burning Plate', f: m => m.laws.includes('candle') }, crows: { t: 'Win a plate on the seventh fold, 5 times', f: m => m.last >= 5 }, myself: { t: 'Finish session V', f: m => m.best.session > 5 },
};
