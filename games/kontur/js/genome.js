// Das Erbgut eines Konturen: Körper, Merkmale, Farben, Attacken. Alles, was man sieht und spielt, hängt hier dran.
import { RNG, clamp, lerp, cap, newSeed } from './util.js';

export const TYPES = {
  W: { name: 'Force', beats: 'H', col: '#ff3b4e' },
  H: { name: 'Haste', beats: 'L', col: '#ffc400' },
  L: { name: 'Guile', beats: 'W', col: '#29b8ff' },
};
export const DIST = ['', 'Near', 'Mid', 'Far'];
export const STATS = { kraft: 'Power', tempo: 'Speed', weite: 'Reach', zaeh: 'Grit', blick: 'Focus', keim: 'Growth' };
export const GRADE = ['', 'E', 'D', 'C', 'B', 'A', '∞'];

// ---------- Die sechs formlosen Anfänge
export const ESSENCES = {
  tropfen: { name: 'Drop', desc: 'Soft and patient. Trickles through every gap.', lean: 'L', hue: 205, stats: { kraft: 1, tempo: 2, weite: 2, zaeh: 3, blick: 2, keim: 2 },
    body: { armThick: 1.05, waist: 1.05, head: 1.05 }, raw: [['Splash', 'H', 0, 1, 2, 'shot'], ['Gush', 'W', 1, 1, 1, 'strike'], ['Undertow', 'L', 1, 2, 3, 'warp'], ['Flood', 'L', 3, 1, 3, 'rise']] },
  splitter: { name: 'Splinter', desc: 'Sharp and nervous. Breaks before it bends.', lean: 'H', hue: 320, stats: { kraft: 3, tempo: 2, weite: 1, zaeh: 1, blick: 3, keim: 2 },
    body: { shoulder: 1.1, waist: .85, limb: 1.05 }, raw: [['Scratch', 'H', 0, 1, 1, 'barrage'], ['Edge', 'W', 1, 1, 2, 'strike'], ['Glare', 'L', 1, 1, 3, 'orbit'], ['Burst', 'W', 3, 1, 2, 'slam']] },
  faden: { name: 'Thread', desc: 'Thin and tough. Holds on to whatever it touches.', lean: 'L', hue: 275, stats: { kraft: 1, tempo: 2, weite: 3, zaeh: 2, blick: 2, keim: 2 },
    body: { armThick: .82, legThick: .85, limb: 1.14, waist: .8 }, raw: [['Whip', 'H', 0, 2, 3, 'shot'], ['Knot', 'L', 1, 1, 3, 'rise'], ['Yank', 'W', 1, 2, 3, 'warp'], ['Net', 'L', 3, 1, 3, 'orbit']] },
  glut: { name: 'Ember', desc: 'Hungry and loud. Always wants to push forward.', lean: 'W', hue: 18, stats: { kraft: 3, tempo: 3, weite: 1, zaeh: 2, blick: 1, keim: 2 },
    body: { chest: 1.12, armThick: 1.12, hip: .92 }, raw: [['Spark Strike', 'H', 0, 1, 1, 'barrage'], ['Jet of Flame', 'W', 1, 1, 2, 'uppercut'], ['Smolder', 'L', 1, 1, 2, 'rise'], ['Firefall', 'W', 3, 1, 1, 'slam']] },
  echo: { name: 'Echo', desc: 'Barely there and yet everywhere. Answers before you ask.', lean: 'H', hue: 165, stats: { kraft: 1, tempo: 3, weite: 3, zaeh: 1, blick: 2, keim: 2 },
    body: { limb: 1.06, chest: .92, head: 1.1 }, raw: [['Afterecho', 'H', 0, 1, 3, 'shot'], ['Double Hit', 'H', 1, 1, 2, 'barrage'], ['Silence', 'L', 1, 1, 3, 'orbit'], ['Thunder', 'W', 3, 1, 3, 'strike']] },
  last: { name: 'Load', desc: 'Heavy and slow. Where it stands, it stands.', lean: 'W', hue: 48, stats: { kraft: 3, tempo: 1, weite: 1, zaeh: 3, blick: 2, keim: 2 },
    body: { shoulder: 1.18, chest: 1.2, armThick: 1.28, legThick: 1.2, limb: .94, head: .92 }, raw: [['Shove', 'W', 0, 1, 1, 'strike'], ['Kick', 'H', 1, 1, 1, 'kick'], ['Attraction', 'L', 1, 2, 3, 'warp'], ['Impact', 'W', 3, 1, 1, 'slam']] },
};

// ---------- Motive: formen beim Erwachen die Identität
// fx: Zustand, den Attacken verursachen | shape: Partikelform | pal: [Haut, Rüstung, Akzent, Dunkel] als [h,s,l]
export const MOTIFS = {
  glas: { name: 'Glass', fx: 'mark', shape: 'shard', pals: [[[190, 45, 78], [325, 85, 60], [60, 100, 70], [265, 60, 22]], [[320, 60, 86], [185, 80, 42], [350, 95, 62], [230, 65, 20]]],
    pre: ['Shard', 'Splinter', 'Prism', 'Window'], names: [['Velvet', 'Stained', 'Broken', 'Cathedral'], ['Shrapnel', 'Window', 'Prism', 'Mosaic']], line: 'You can see right through it, and still see nothing.' },
  faden: { name: 'Thread', fx: 'bind', shape: 'thread', pals: [[[265, 45, 72], [355, 80, 52], [45, 90, 62], [280, 60, 18]], [[28, 55, 80], [285, 65, 48], [160, 75, 50], [320, 55, 18]]],
    pre: ['Thread', 'Needle', 'Loom', 'Knot'], names: [['Crimson', 'Sunday', 'Seven', 'Loose'], ['Seamstress', 'Stitches', 'Bobbin', 'Tapestry']], line: 'Everything hangs by it. Literally.' },
  uhr: { name: 'Clock', fx: 'stun', shape: 'gear', pals: [[[42, 60, 70], [195, 75, 36], [350, 80, 60], [215, 60, 16]], [[210, 30, 80], [30, 85, 52], [275, 70, 62], [250, 55, 18]]],
    pre: ['Hand', 'Pendulum', 'Second', 'Clockwork'], names: [['Late', 'Quarter', 'Midnight', 'Brass'], ['Clockwork', 'Overtime', 'Curfew', 'Pendulum']], line: 'It ticks even when nobody is listening.' },
  muenze: { name: 'Coin', fx: 'crit', shape: 'coin', pals: [[[48, 85, 62], [155, 70, 32], [340, 90, 60], [170, 60, 13]], [[285, 35, 78], [45, 95, 52], [175, 75, 42], [290, 60, 18]]],
    pre: ['Coin', 'Jackpot', 'Loose Change', 'Dice'], names: [['Lucky', 'Golden', 'Double', 'Loaded'], ['Jackpot', 'Tollbooth', 'Wager', 'Penny']], line: 'Heads: you win. Tails: the other one loses.' },
  motte: { name: 'Moth', fx: 'drain', shape: 'wing', pals: [[[75, 40, 76], [285, 50, 40], [35, 95, 62], [265, 50, 16]], [[335, 45, 82], [95, 45, 36], [55, 95, 66], [330, 50, 17]]],
    pre: ['Moth', 'Lamp', 'Dust', 'Cocoon'], names: [['Porchlight', 'Dusty', 'Paper', 'Lunar'], ['Serenade', 'Lullaby', 'Séance', 'Moth']], line: 'It circles every light you have left.' },
  rost: { name: 'Rust', fx: 'bleed', shape: 'nail', pals: [[[18, 65, 56], [180, 45, 38], [50, 95, 58], [15, 60, 14]], [[170, 35, 66], [14, 80, 46], [320, 70, 66], [195, 60, 14]]],
    pre: ['Rust', 'Nail', 'Iron', 'Anchor'], names: [['Rusty', 'Iron', 'Harbor', 'Tetanus'], ['Parade', 'Lungs', 'Anchor', 'Gospel']], line: 'Every cut it makes gets worse.' },
  papier: { name: 'Paper', fx: 'shield', shape: 'sheet', pals: [[[0, 0, 96], [350, 85, 56], [215, 85, 48], [240, 40, 15]], [[52, 70, 88], [225, 70, 48], [5, 85, 60], [230, 55, 16]]],
    pre: ['Paper', 'Fold', 'Letter', 'Ink'], names: [['Paper', 'Folded', 'Unsent', 'Blank'], ['Sermon', 'Tiger Lily', 'Postcard', 'Crane']], line: 'Blank. But it remembers everything.' },
  radio: { name: 'Radio', fx: 'reveal', shape: 'ring', pals: [[[170, 60, 62], [260, 65, 46], [340, 95, 64], [250, 65, 15]], [[355, 60, 72], [200, 80, 38], [70, 90, 58], [220, 65, 15]]],
    pre: ['Static', 'Frequency', 'Antenna', 'Feedback'], names: [['Static', 'Long Wave', 'Pirate', 'Dead Air'], ['Fever', 'Bulletin', 'Station', 'Choir']], line: 'Between the stations, someone is saying your name.' },
  bluete: { name: 'Blossom', fx: 'heal', shape: 'petal', pals: [[[95, 45, 64], [335, 85, 62], [48, 95, 66], [150, 60, 12]], [[340, 70, 84], [140, 55, 32], [20, 95, 62], [320, 60, 17]]],
    pre: ['Blossom', 'Thorn', 'Vine', 'Pollen'], names: [['Wild', 'Funeral', 'Greenhouse', 'Night'], ['Bouquet', 'Orchid Club', 'Thorns', 'Garden']], line: 'It grows best where something ends.' },
  knochen: { name: 'Bone', fx: 'bleed', shape: 'tooth', pals: [[[45, 40, 88], [270, 55, 38], [345, 90, 56], [270, 60, 12]], [[330, 25, 84], [205, 65, 30], [40, 95, 56], [210, 65, 12]]],
    pre: ['Bone', 'Jaw', 'Spine', 'Tooth'], names: [['Marrow', 'Ivory', 'Hollow', 'Milk'], ['Orchestra', 'Tooth', 'Cabaret', 'Ribcage']], line: 'It was always inside you. Now it\'s out.' },
};
export const FX = {
  mark: { name: 'Rift', txt: n => `Rift ${n}: every hit deals +${n} damage.` },
  bleed: { name: 'Bleed', txt: n => `Bleed ${n}: loses ${n} life at the end of the page.` },
  bind: { name: 'Bind', txt: () => 'Bind: can\'t move and hits weaker.' },
  stun: { name: 'Stall', txt: () => 'Stall: win the duel and its next panel is skipped.' },
  crit: { name: 'Luck', txt: n => `Luck: ${n * 8}% chance to deal double damage.` },
  drain: { name: 'Drain', txt: n => `Drain: heals you for ${n} on hit.` },
  heal: { name: 'Bloom', txt: n => `Bloom: heals ${n}, even without a hit.` },
  shield: { name: 'Shield', txt: n => `Shield ${n}: absorbs the next damage.` },
  reveal: { name: 'Listen', txt: () => 'Listen: reveals all enemy panels on the next page.' },
};

// Attackenformen: Endungen für Namen, Typ und Bewegungsrepertoire
export const KINDS = {
  barrage: { t: 'H', suf: ['Hail', 'Drumroll', 'Storm'], limb: 'arm' }, flurry: { t: 'H', suf: ['Dance', 'Gallop', 'Whirl'], limb: 'leg' }, shot: { t: 'H', suf: ['Volley', 'Rain', 'Shot'], limb: 'head' },
  strike: { t: 'W', suf: ['Fist', 'Thrust', 'Hammer'], limb: 'arm' }, slam: { t: 'W', suf: ['Plunge', 'Verdict', 'Drop'], limb: 'arm' }, kick: { t: 'W', suf: ['Kick', 'Scythe', 'Axe'], limb: 'leg' }, uppercut: { t: 'W', suf: ['Hook', 'Ascent', 'Arc'], limb: 'arm' },
  rise: { t: 'L', suf: ['Trap', 'Seed', 'Grave'], limb: 'back' }, orbit: { t: 'L', suf: ['Carousel', 'Cage', 'Wreath'], limb: 'back' }, warp: { t: 'L', suf: ['Step', 'Grip', 'Trick'], limb: 'head' },
};
const DMG = [5, 8, 11, 17];

const SYL = ['ZA', 'KA', 'VA', 'DO', 'GI', 'RO', 'BA', 'NU', 'TE', 'GO', 'SHA', 'VO', 'KE', 'RI', 'ZU', 'PA'];
function makeCry(r) { const a = r.pick(SYL), b = r.pick(SYL.filter(x => x !== a)); const c = a + b; return ['KESHA', 'BAKA', 'KABA', 'NUTE', 'PAKA', 'NUDO', 'NUTE', 'NUBA', 'VAGI', 'GIVA', 'GORI', 'KEVO'].includes(c) ? makeCry(r) : c; }

function newMove(name, type, cost, min, max, kind, r) {
  return { name, type, cost, min, max, kind, dmg: DMG[cost], step: kind === 'warp' ? -1 : 0, fx: null, fxN: 0, lv: 1,
    look: { hits: type === 'H' ? 6 + r.int(3) : 1, size: 1, amt: 8, trail: 2, roll: r.range(-.35, .35), limb: KINDS[kind].limb, shape: 'drop', spin: r.range(.5, 1.5), side: r.chance(.5) ? 1 : -1 } };
}

// ---------- Geburt: formlos
export function birth(ess, seed = newSeed()) {
  const r = RNG(seed), E = ESSENCES[ess];
  const j = (v, a) => v * r.range(1 - a, 1 + a), B = E.body;
  const b = { height: j(1, .05), shoulder: j(B.shoulder || 1, .1), chest: j(B.chest || 1, .1), waist: j(B.waist || 1, .1), hip: j(B.hip || 1, .1), limb: j(B.limb || 1, .06), armThick: j(B.armThick || 1, .1), legThick: j(B.legThick || 1, .1), head: j(B.head || 1, .06), hand: j(1.1, .1), headLong: r.range(-.2, .3), jaw: r.range(.2, .8) };
  const h = E.hue + r.range(-14, 14);
  return { seed, ess, stage: 0, form: 0, name: E.name, epithet: 'Formless Kontur', b,
    f: { horn: 0, hornCurve: r.range(-1, 1), hornN: 1 + r.int(2), crest: 0, pad: 0, padSpike: 0, spine: 0, arms2: 0, tail: 0, collar: 0, halo: 0, plate: 0, belt: 0, knee: 0, cuff: 0, kit: 0, blob: r.range(.9, 1.1) },
    face: { eyes: r.int(4), mouth: 0, lines: 0, slant: r.range(-.2, .5), glow: 0 }, emblem: 0,
    pal: [[h, 60, 17], [h, 85, 56], [h + 165, 90, 66], [h, 60, 14]], pat: { t: 0, scale: 1, amt: 0 },
    cry: makeCry(r), stats: { ...E.stats }, rule: null, motif: null, motif2: null, imprint: {}, log: [],
    moves: E.raw.map(m => newMove(m[0], m[1], m[2], m[3], m[4], m[5], r)), pose: r.int(6) };
}

export const clone = g => JSON.parse(JSON.stringify(g));

// ---------- Erwachen: die große Veränderung
export function awaken(g0, seed = newSeed(), forceMotif) {
  const g = clone(g0), r = RNG(seed);
  const top = Object.entries(g.imprint).sort((a, b) => b[1] - a[1]);
  g.motif = forceMotif || (top[0] ? top[0][0] : r.pick(Object.keys(MOTIFS)));
  g.motif2 = (top.find(([k]) => k !== g.motif) || [r.pick(Object.keys(MOTIFS).filter(k => k !== g.motif))])[0];
  const M = MOTIFS[g.motif], M2 = MOTIFS[g.motif2], E = ESSENCES[g.ess];
  g.stage = 1; g.form = 1;
  g.name = r.pick(M.names[0]) + ' ' + r.pick(r.chance(.8) ? M.names[1] : M2.names[1]);
  g.epithet = `${E.name} · ${M.name}`;
  g.pal = clone(r.pick(M.pals)).map(([h, s, l]) => [h + r.range(-10, 10), s, l]);
  if (r.chance(.4)) g.pal[2] = clone(M2.pals[0][1]);
  const f = g.f, bump = (k, a, b) => f[k] = r.range(a, b);
  bump('plate', .35, .7); bump('belt', .3, .9); bump('kit', .45, .65); bump('cuff', .2, .8);
  for (const k of r.some(['horn', 'crest', 'collar', 'halo'], 1)) bump(k, .5, .85);
  for (const k of r.some(['pad', 'knee', 'spine', 'tail', 'padSpike'], 2)) bump(k, .3, .65);
  f.hornN = 1 + r.int(2); f.hornCurve = r.range(-1, 1);
  for (const k of ['shoulder', 'chest', 'waist', 'armThick', 'legThick']) g.b[k] = clamp(g.b[k] * r.range(.88, 1.14), .72, 1.4);
  g.b.headLong = r.range(-.3, .7); g.b.jaw = r.range(.1, 1);
  g.face = { eyes: r.int(6), mouth: r.int(5), lines: 1 + r.int(4), slant: r.range(-.1, .6), glow: 1 }; g.emblem = 1 + r.int(5);
  g.pat = { t: 1 + r.int(5), scale: r.range(.8, 1.3), amt: r.range(.4, .6) };
  const used = new Set();
  g.moves = g.moves.map((m, i) => {
    const kinds = Object.keys(KINDS).filter(k => KINDS[k].t === m.type), kind = r.weighted(kinds, k => k === m.kind ? 2 : 1.4);
    const n = clone(m); n.kind = kind; n.old = m.name;
    let nm; do { nm = moveName(r, i === 2 ? M2 : M, kind); } while (used.has(nm)); used.add(nm); n.name = nm;
    n.look.limb = KINDS[kind].limb; n.look.shape = (i === 2 ? M2 : M).shape; n.look.size = r.range(1, 1.25); n.look.amt = 14; n.look.spin = r.range(.4, 1.8); n.look.roll = r.range(-.5, .5);
    n.dmg += 1 + (i === 3 ? 2 : 0);
    if (i === 1 || i === 3) { n.fx = M.fx; n.fxN = i === 3 ? 4 : 2; }
    if (i === 2) { n.fx = M2.fx; n.fxN = 2; }
    if (['barrage', 'slam', 'uppercut'].includes(kind) && n.max > 2) n.max = 2;
    if (kind === 'warp') n.step = -1; else if (n.step === -1) n.step = 0;
    return n;
  });
  g.pose = r.int(6);
  g.log.push(`Awakened as ${g.name}`);
  return g;
}
function moveName(r, M, kind) {
  const a = r.pick(M.pre); const s = r.pick(KINDS[kind].suf);
  return a + ' ' + s;
}

// ---------- Schleichende Veränderung: Aussehen
const PARTS = {
  arm: { b: ['armThick', 'hand', 'shoulder'], f: ['cuff', 'pad', 'padSpike'], txt: ['The arms grow heavier', 'The forearms harden', 'Something breaks through at the shoulders'] },
  leg: { b: ['legThick', 'limb', 'hip'], f: ['knee', 'belt'], txt: ['The legs stretch', 'Armor wraps around the knees', 'Its frame grows broader'] },
  head: { b: ['headLong', 'jaw', 'head'], f: ['horn', 'crest', 'halo'], txt: ['The skull lengthens', 'Something on the head keeps growing', 'Its gaze sharpens'] },
  back: { b: ['chest', 'waist', 'height'], f: ['spine', 'tail', 'collar', 'plate'], txt: ['Something pushes out of its back', 'The chest expands', 'New plates settle on'] },
};
const FEATN = { horn: 'Horns grow', crest: 'The crest rises', pad: 'The shoulder pieces get bigger', padSpike: 'Spikes burst from the shoulders', spine: 'Thorns sprout from the spine', tail: 'The tail gets longer', collar: 'The collar climbs higher', halo: 'A ring glows behind the head', plate: 'The breastplate closes', belt: 'The belt gets heavier', knee: 'Knee guards slide forward', cuff: 'The cuffs thicken', arms2: 'A second pair of arms feels its way out', kit: null };

export function mutateLook(g, r, { part, motif, amt = 1 } = {}) {
  const out = []; part ||= r.pick(Object.keys(PARTS)); const P = PARTS[part];
  if (motif && MOTIFS[motif]) {
    g.imprint[motif] = (g.imprint[motif] || 0) + 1;
    const mp = MOTIFS[motif].pals[0], i = 1 + r.int(2);
    let dh = ((mp[i][0] - g.pal[i][0] + 540) % 360) - 180;
    g.pal[i] = [g.pal[i][0] + dh * (g.form ? .22 : .4), lerp(g.pal[i][1], mp[i][1], .25), lerp(g.pal[i][2], mp[i][2], .2)];
    out.push(g.form ? `A touch of ${MOTIFS[motif].name} seeps into the colors` : `The shape shimmers like ${MOTIFS[motif].name}`);
    if (!g.form) g.moves.forEach(m => { if (r.chance(.4)) m.look.shape = MOTIFS[motif].shape; });
  }
  if (!g.form) { // noch formlos: Klumpen verziehen sich leicht
    for (const k of ['shoulder', 'limb', 'armThick', 'head', 'height']) g.b[k] = clamp(g.b[k] * r.range(1 - .07 * amt, 1 + .09 * amt), .7, 1.4);
    g.f.blob = r.range(.8, 1.2); g.form = 0; g.f.kit = Math.min(.3, g.f.kit + .1);
    out.push(r.pick(['The blob gains something like shoulders', 'For a moment it looked like a face', 'The outlines tremble and settle anew']));
    return out;
  }
  const bk = r.pick(P.b);
  if (bk === 'headLong' || bk === 'jaw') g.b[bk] = clamp(g.b[bk] + r.range(-.18, .3) * amt, -.4, 1.2); else g.b[bk] = clamp(g.b[bk] * (1 + r.range(.03, .09) * amt), .7, 1.5);
  const fk = r.weighted(P.f, k => g.f[k] > 0 ? 2.2 : 1), was = g.f[fk];
  g.f[fk] = clamp(was + r.range(.12, .24) * amt, 0, 1.35);
  out.push(was < .05 && fk !== 'horn' ? FEATN[fk] : FEATN[fk] || r.pick(P.txt));
  g.f.kit = clamp(g.f.kit + .06 * amt, 0, 1.3);
  if (r.chance(.25 * amt)) { g.pat.amt = clamp(g.pat.amt + .15, 0, 1); g.pat.scale *= r.range(.85, 1.12); out.push('The pattern on its skin wanders'); }
  if (r.chance(.12 * amt) && g.stage > 2 && g.f.arms2 < .5) { g.f.arms2 = 1; out.push(FEATN.arms2); }
  g.stage++;
  return out;
}
// Attacke wird sichtbar älter: mehr Treffer, größere Partikel, andere Spur
export function mutateMoveLook(m, r, amt = 1) {
  const L = m.look;
  L.size = clamp(L.size + r.range(.04, .12) * amt, .8, 2); L.amt = Math.min(40, L.amt + 2 + r.int(4)); L.roll = clamp(L.roll + r.range(-.2, .2), -.9, .9); L.spin = clamp(L.spin + r.range(-.3, .4), .2, 3);
  if (m.type === 'H') L.hits = Math.min(22, L.hits + 1 + r.int(2)); else if (r.chance(.3)) L.hits = Math.min(4, L.hits + 1);
  if (r.chance(.25)) L.trail = 1 + r.int(2);
  if (r.chance(.2)) L.side *= -1;
  m.lv++;
}

// ---------- Mutationen zur Auswahl (Stufenaufstieg)
const ROM = ['', '', ' II', ' III', ' IV', ' V', ' VI', ' VII', ' VIII', ' IX', ' X'];
export const moveTitle = m => m.name + (ROM[Math.min(10, Math.floor((m.lv + 1) / 2))] || '');
export function mutationOffers(g, r, n = 3) {
  const pow = 1 + Math.max(0, g.stats.keim - 2) * .25, list = [];
  const M = g.motif ? MOTIFS[g.motif] : null, M2 = g.motif2 ? MOTIFS[g.motif2] : null;
  g.moves.forEach((m, i) => {
    const add = Math.max(1, Math.round((m.cost ? 2 : 1.3) * pow)), T = moveTitle(m), w = m.lv < 4 ? 1.3 : .9;
    list.push({ w: 1.4 * w, move: i, title: T, txt: `Damage ${m.dmg} → ${m.dmg + add}`, op: ['dmg', i, add] });
    if (m.max < 3) list.push({ w: .8, move: i, title: T, txt: `Now reaches up to ${DIST[m.max + 1]}`, op: ['max', i] });
    if (m.min > 1) list.push({ w: .9, move: i, title: T, txt: `Now also hits ${DIST[m.min - 1]}`, op: ['min', i] });
    if (m.cost > 1) list.push({ w: .5, move: i, title: T, txt: `Now costs only ${m.cost - 1} Will`, op: ['cost', i] });
    if (m.fx) { const a = Math.max(1, Math.round(pow)); if (!['bind', 'stun', 'reveal'].includes(m.fx)) list.push({ w: 1, move: i, title: T, txt: `${FX[m.fx].name} ${m.fxN} → ${m.fxN + a}`, op: ['fxN', i, a] }); }
    else if (M) { const fx = r.chance(.6) ? M.fx : M2.fx; list.push({ w: 1.4, move: i, title: T, txt: `Gains ${FX[fx].name}. ${FX[fx].txt(2)}`, op: ['fx', i, fx, 2] }); }
    if (!m.guardUp) list.push({ w: .35, move: i, title: T, txt: 'Halves damage you take in the same panel', op: ['guardUp', i] });
  });
  for (const k in STATS) if (g.stats[k] < 6) list.push({ w: g.stats[k] < 3 ? 1 : .55, stat: k, title: STATS[k], txt: `${GRADE[g.stats[k]]} → ${GRADE[g.stats[k] + 1]}. ${STAT_TXT[k]}`, op: ['stat', k] });
  const out = []; let pool = list;
  while (out.length < n && pool.length) { const p = r.weighted(pool, x => x.w); out.push(p); pool = pool.filter(x => x !== p && !(x.move !== undefined && x.move === p.move) && !(x.stat && p.stat)); }
  return out;
}
export const STAT_TXT = {
  kraft: 'Force attacks hit harder.', tempo: 'Haste attacks hit harder, clashes get easier.', weite: 'Attacks out of range still deal some damage.',
  zaeh: 'More life; from C and A also more Will.', blick: 'Guile attacks hit harder, you see hidden panels more often.', keim: 'Mutations turn out stronger.',
};
export function applyMutation(g, o, r) {
  const [k, a, b, c] = o.op; let part;
  if (k === 'stat') { g.stats[a]++; part = { kraft: 'arm', tempo: 'leg', weite: 'arm', zaeh: 'back', blick: 'head', keim: 'back' }[a]; }
  else {
    const m = g.moves[a];
    if (k === 'dmg') m.dmg += b; if (k === 'max') m.max++; if (k === 'min') m.min--; if (k === 'cost') m.cost--; if (k === 'fxN') m.fxN += b; if (k === 'fx') { m.fx = b; m.fxN = c; } if (k === 'guardUp') m.guardUp = true;
    mutateMoveLook(m, r); part = m.look.limb;
  }
  const out = mutateLook(g, r, { part, amt: 1 }); g.log.push(`${o.title}: ${o.txt}`); return out;
}

// Gegner: gleich fertig erwacht und je nach Kapitel weiter mutiert
export function enemySpirit(r, depth, opt = {}) {
  let g = birth(opt.ess || r.pick(Object.keys(ESSENCES)), Math.floor(r.f() * 4e9));
  const ks = r.some(Object.keys(MOTIFS), 2); g.imprint = { [opt.motif || ks[0]]: 2, [ks[1]]: 1 };
  if (opt.formless) { mutateLook(g, r, { motif: ks[0] }); return g; }
  g = awaken(g, Math.floor(r.f() * 4e9), opt.motif);
  for (let i = 0; i < depth; i++) mutateLook(g, r, { amt: 1.1 });
  g.moves.forEach(m => { for (let i = 0; i < depth / 2; i++) mutateMoveLook(m, r); });
  if (opt.name) g.name = opt.name;
  return g;
}
