// BEISTAND – Regeln ohne Grafik. Läuft im Browser und in Node (Simulation).
export const NX = 9, NY = 11, NZ = 5, N = NX * NY * NZ, M = 4;      // Körper in Zellen, jede Zelle = 4x4x4 Voxel
export const I = (x, y, z) => x + NX * (y + NY * z);
export const XYZ = i => [i % NX, Math.floor(i / NX) % NY, Math.floor(i / (NX * NY))];
const inside = (x, y, z) => x >= 0 && y >= 0 && z >= 0 && x < NX && y < NY && z < NZ;
const N6 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
export const NB = Array.from({ length: N }, (_, i) => { const [x, y, z] = XYZ(i); return N6.filter(d => inside(x + d[0], y + d[1], z + d[2])).map(d => I(x + d[0], y + d[1], z + d[2])); });
export const T = { LEER: 0, FLEISCH: 1, PANZER: 2, KERN: 3, KNOTEN: 4, GAS: 5, DORN: 6 };

export function RNG(seed) {
  let s = seed >>> 0;
  const f = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  f.int = (a, b) => a + Math.floor(f() * (b - a + 1)); f.pick = a => a[Math.floor(f() * a.length)]; f.ch = p => f() < p;
  f.mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  return f;
}
export const newSeed = () => Math.floor(Math.random() * 2 ** 31);

// ───────────────────────── Prinzipien (Fähigkeiten)
export const ESS = {
  schwere: { n: 'Gravity', t: 'Also hits the block beneath every hit.', c: '#7a5cff', w: ['Lead', 'Plumb', 'Plunge', 'Anvil'] },
  echo: { n: 'Echo', t: 'Strikes the same spot again next round.', c: '#19c8e8', w: ['Echo', 'Reverb', 'Double', 'Refrain'] },
  naht: { n: 'Seam', t: 'The wound can\'t regrow for 2 rounds.', c: '#ff4f9a', w: ['Thread', 'Needle', 'Hem', 'Yarn'] },
  glut: { n: 'Ember', t: 'Neighboring blocks burn away.', c: '#ff7a1a', w: ['Ember', 'Spark', 'Ash', 'Tinder'] },
  riss: { n: 'Crack', t: 'Blocks next to it crack. Cracked blocks shatter together.', c: '#8ef0c8', w: ['Splinter', 'Glass', 'Break', 'Shard'] },
  kehr: { n: 'Turn', t: 'Turns the enemy by 90° and mirrors its attacks.', c: '#e8d020', w: ['Turning', 'Spinning', 'Mirror', 'Twist'] },
};
export const EK = Object.keys(ESS);

// ───────────────────────── Angriffsformen: Umriss + Wucht
export const FORMS = {
  punkt: { n: ['stab', 'finger', 'nail'], s: [[0, 0]], w: 3, c: 1, st: 'stich' },
  faust: { n: ['fist', 'blow', 'paw'], s: [[0, 0], [1, 0], [0, 1], [1, 1]], w: 1, c: 1, st: 'faust' },
  schnitt: { n: ['cut', 'blade', 'scythe'], s: [[-1, 0], [0, 0], [1, 0], [2, 0]], w: 1, c: 1, st: 'klinge' },
  kreuz: { n: ['cross', 'star', 'sigil'], s: [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]], w: 2, c: 2, st: 'wurf' },
  block: { n: ['wall', 'roller', 'gate'], s: [[-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [1, 1]], w: 1, c: 2, st: 'faust' },
  lanze: { n: ['lance', 'spear', 'thorn'], s: [[0, 0], [0, 1]], w: 4, c: 2, st: 'stich' },
  winkel: { n: ['hook', 'claw', 'sickle'], s: [[0, 0], [1, 0], [0, 1], [0, 2]], w: 2, c: 2, st: 'klinge' },
  ring: { n: ['ring', 'hoop', 'noose'], s: [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]], w: 2, c: 2, st: 'wurf' },
  streu: { n: ['rain', 'swarm', 'hail'], s: [[0, 0], [-1, 1], [1, 1], [-1, -1], [1, -1]], w: 1, c: 1, st: 'schwarm' },
};
export const FK = Object.keys(FORMS);
const cap = s => s[0].toUpperCase() + s.slice(1);
export function mkAtk(form, ess, r, plain) {
  const F = FORMS[form], a = { form, s: F.s.map(p => p.slice()), w: F.w, c: F.c, e: ess ? [ess] : [], st: F.st, sd: r.int(1, 1e6), lv: 0 };
  a.n = plain ? r.pick({ stich: ['Poke', 'Nudge'], faust: ['Smack', 'Thump'], klinge: ['Swipe', 'Rip'], wurf: ['Splat', 'Blot'], schwarm: ['Spray', 'Drip'] }[F.st]) : nameAtk(a, r); return a;
}
export function nameAtk(a, r) { const F = FORMS[a.form], pre = a.e.length ? r.pick(ESS[a.e[0]].w) : r.pick(['Steel', 'Night', 'Storm', 'Stone', 'Thunder', 'Wolf']); return pre + ' ' + cap(r.pick(F.n)); }
export const rot = (s, q) => s.map(([x, y]) => { for (let i = 0; i < q; i++) [x, y] = [y, -x]; return [x, y]; });

// ───────────────────────── Genom → Körper (Zellen + feine Voxel)
export const STARTER = [
  { id: 'schwere', n: 'Lump', f: ['faust', 'punkt', 'block', 'schnitt'], es: [1, 0, 1, 0], hue: 255 },
  { id: 'echo', n: 'Hum', f: ['streu', 'punkt', 'schnitt', 'kreuz'], es: [1, 1, 0, 0], hue: 190 },
  { id: 'naht', n: 'Tangle', f: ['schnitt', 'faust', 'punkt', 'ring'], es: [1, 1, 0, 0], hue: 332 },
  { id: 'glut', n: 'Flicker', f: ['faust', 'streu', 'punkt', 'lanze'], es: [1, 1, 0, 0], hue: 20 },
  { id: 'riss', n: 'Splinter', f: ['streu', 'schnitt', 'lanze', 'punkt'], es: [1, 1, 0, 0], hue: 155 },
  { id: 'kehr', n: 'Whirl', f: ['schnitt', 'punkt', 'faust', 'winkel'], es: [0, 1, 1, 0], hue: 48 },
];
export const KOPF = ['schaedel', 'kubus', 'bluete', 'maske', 'vogel', 'helm', 'augen', 'lampe', 'scheibe'];
export const UNTEN = ['beine', 'schweif', 'robe', 'spinne', 'sockel'];
export const STOFF = ['knochen', 'metall', 'samt', 'lack', 'gefieder', 'perl', 'chitin', 'glas', 'karo', 'messing', 'leder'];
export const GENE0 = { faust: 0, arm: 0, platten: 0, brust: 0, hoerner: 0, stacheln: 0, fluegel: 0, halo: 0, arme2: 0, maul: 0, augen: 0, adern: 0, finne: 0, ranken: 0, schulter: 0 };
export function newGenome(ess, seed) {
  const r = RNG(seed), st = STARTER.find(s => s.id === ess);
  return { seed, ess, wach: 0, hue: (st.hue + r.int(-12, 12) + 360) % 360, hue2: (st.hue + r.pick([150, 180, 210, 95])) % 360, sat: .62 + r() * .2, li: .5 + r() * .1, kopf: null, unten: null, stoff: null, pose: r.int(0, 5), g: { ...GENE0 }, wuchs: 0, hist: [] };
}
export function awakenGenome(G, traits, r) {
  G.wach = 1; G.kopf = traits.kopf; G.unten = traits.unten; G.stoff = traits.stoff; G.pose = r.int(0, 5); G.bulk = +(.0 + r() * .9).toFixed(2); G.hue2 = (G.hue + r.pick([150, 180, 205, 60, 300])) % 360; return G;
}
export function randomGenome(r, wild = 3) {
  const G = awakenGenome(newGenome(r.pick(EK), r.int(1, 1e9)), { kopf: r.pick(KOPF), unten: r.pick(UNTEN), stoff: r.pick(STOFF) }, r);
  G.hue = r.int(0, 359); G.hue2 = (G.hue + r.pick([150, 180, 200, 60, 280])) % 360; const ks = Object.keys(GENE0); for (let i = 0; i < wild; i++) G.g[r.pick(ks)]++; G.g.arme2 = Math.min(1, G.g.arme2); return G;
}
// Einfache Körperteile in Zell-Koordinaten. part: 0 Rumpf 1 Kopf 2 Arm links 3 Arm rechts 4 Unterleib 5/6 Zweitarme 7 Rücken
export function primsOf(G) {
  const P = [], r = RNG(G.seed * 7 + 13), g = G.g, cx = 4.5, cz = 2.5;
  const ell = (part, col, x, y, z, a, b, c, o) => P.push({ t: 0, part, col, x, y, z, a, b, c, ...o });
  const box = (part, col, x, y, z, a, b, c, o) => P.push({ t: 1, part, col, x, y, z, a, b, c, ...o });
  const capS = (part, col, x, y, z, X, Y, Z, ra, rb = ra, o) => P.push({ t: 2, part, col, x, y, z, X, Y, Z, ra, rb, ...o });
  const A = {};                                                          // Anker: Zellen für Knoten und Kern
  if (!G.wach) {
    const w = G.wuchs * .09, j = () => (r() - .5) * .35;
    if (G.ess === 'schwere') { ell(0, 0, cx, 2.4, cz, 2.9 + w, 2.5, 2.1); ell(0, 0, cx, 4.6 + w, cz, 2.1, 1.7 + w, 1.7); box(4, 1, cx, .5, cz, 3 + w, .5, 2.1); ell(2, 0, 1.5 - w, 3.4 + j(), cz + .3, 1.25, 1.2, 1.1); ell(3, 0, 7.5 + w, 2.9 + j(), cz + .3, 1.3, 1.2, 1.1); A.a = [1, 3, 2]; A.b = [7, 2, 2]; A.c = [4, 5, 3]; A.d = [4, 1, 3]; A.k = [4, 3, 2]; }
    if (G.ess === 'echo') { for (let i = 0; i < 4; i++) ell(i ? 0 : 4, i % 2, cx + Math.sin(i * 1.9) * .35, 1.2 + i * 1.55, cz, 2.7 - i * .35 + w, .92, 1.9 - i * .15); ell(1, 1, cx, 7.2 + w, cz, 1.1, .8, 1); capS(2, 0, 3, 4, cz, 1.2, 5.4, cz + .4, .7, .85); capS(3, 0, 6, 3.4, cz, 7.9, 2.6, cz + .4, .7, .85); A.a = [1, 5, 2]; A.b = [7, 2, 2]; A.c = [4, 6, 2]; A.d = [4, 1, 3]; A.k = [4, 3, 2]; }
    if (G.ess === 'naht') { ell(0, 0, cx, 3.6, cz, 2.6 + w, 2.7 + w, 2.2); for (let i = 0; i < 4; i++) capS(0, 1, 2 + i * 1.5, 1.6 + r() * 1.2, cz + 1.7, 3 + i * 1.2 + j(), 5 + r(), cz + 1.5, .28); capS(2, 1, 2.4, 4.6, cz, .9, 6.3, cz, .62, .7); capS(3, 1, 6.6, 3, cz, 8.1, 1.4, cz + .4, .62, .7); capS(4, 1, 4, 1, cz, 3.2, .2, cz + .6, .7); A.a = [1, 5, 2]; A.b = [7, 1, 2]; A.c = [4, 5, 3]; A.d = [4, 2, 4]; A.k = [4, 3, 2]; }
    if (G.ess === 'glut') { ell(4, 1, cx, 1.4, cz, 2.6 + w, 1.4, 2); ell(0, 0, cx, 3.2, cz, 2.3 + w, 2.2, 1.9); capS(0, 0, cx, 4.5, cz, cx + .5, 7.6 + w, cz, 1.45, .55); capS(2, 0, 2.7, 3.4, cz, 1.2, 5.6, cz + .3, .8, .62); capS(3, 0, 6.3, 3.2, cz, 7.8, 4.9 + w, cz + .3, .8, .62); A.a = [1, 5, 2]; A.b = [7, 4, 2]; A.c = [4, 6, 2]; A.d = [4, 1, 3]; A.k = [4, 3, 2]; }
    if (G.ess === 'riss') { capS(0, 0, cx, .6, cz, cx - .3, 7.4 + w, cz, 1.9, .75, { k: 1 }); capS(2, 0, 3.3, 2.2, cz, 1, 5.6 + w, cz + .3, .95, .65, { k: 1 }); capS(3, 0, 5.8, 2, cz, 7.8, 4.4 + w, cz + .3, .95, .65, { k: 1 }); capS(4, 1, 4.4, 1, cz + .4, 3.4, .4, cz + 1.4, 1, .7, { k: 1 }); capS(0, 1, 5.4, 2, cz + .6, 6, 4.6, cz + 1.3, .7, .4, { k: 1 }); A.a = [1, 5, 2]; A.b = [7, 4, 2]; A.c = [4, 6, 2]; A.d = [4, 1, 3]; A.k = [4, 3, 2]; }
    if (G.ess === 'kehr') { ell(0, 0, cx, 3.6, cz, 2.3 + w, 2.5, 1.9); for (let i = 0; i < 14; i++) { const a = i / 13 * Math.PI * 1.9 - .6, R = 1 + i * .17; ell(i < 7 ? 2 : 3, 1, cx + Math.cos(a) * (R + .9), 3.6 + Math.sin(a) * (R + .6), cz + .5, .78, .78, .9); } capS(4, 0, 4.5, 1.4, cz, 4.8, .3, cz, 1, .7); A.a = [6, 5, 2]; A.b = [2, 2, 2]; A.c = [4, 5, 3]; A.d = [4, 2, 3]; A.k = [4, 3, 2]; }
    // Schleichendes Wachstum schon vor dem Erwachen
    if (g.hoerner) capS(1, 2, 3.4, 6, cz, 3 - g.hoerner * .1, 7.2 + g.hoerner * .5, cz, .5, .3); if (g.platten) box(0, 2, cx, 3.6, 4.2, 1 + g.platten * .4, 1 + g.platten * .3, .4, { pz: 1 }); if (g.stacheln) for (let i = 0; i < Math.min(5, g.stacheln + 1); i++) capS(7, 2, 2.6 + i, 4 + (i % 2), 1.4, 2.4 + i * 1.05, 5.2 + (i % 2), .5, .45, .3); if (g.schulter) ell(0, 2, cx, 5.4, cz, 2.4, .6, 1.6); if (g.ranken) for (let i = 0; i < Math.min(4, g.ranken + 1); i++) capS(4, 2, 2.4 + i * 1.4, 1.5, cz + 1, 1.8 + i * 1.8, .3, cz + 1.4, .45);
    A.auge = [cx, G.ess === 'schwere' ? 4.6 : 4.9, 3 + g.augen * .5];
    return { P, A };
  }
  const bulk = 1 + (G.bulk ?? .4) + g.brust * .13, wi = 1.35 + bulk * .5, th = .72 + g.arm * .1;
  // Unterleib
  if (G.unten === 'beine') { for (const s of [-1, 1]) { const st = s * (G.pose % 2 ? 1.05 : .8), kx = cx + st * 1.5, kz = cz + (s > 0 ? .7 : 0); capS(4, 0, cx + st * .75, 4.2, cz, kx, 2.3, kz, .95, .72); capS(4, 1, kx, 2.3, kz, cx + st * 1.7, .5, cz, .7, .8); box(4, 2, cx + st * 1.75, .3, cz + .45, .72, .32, 1.15); const L = { v: 1 }; ell(4, 0, cx + st * 1.05, 3.3, kz + .15, 1, 1.15, .98, L); ell(4, 2, kx, 2.3, kz + .55, .5, .56, .42, L); ell(4, 4, kx, 2.3, kz + .92, .2, .2, .12, L); ell(4, 1, cx + st * 1.6, 1.5, cz + .1, .82, .85, .85, L); capS(4, 2, cx + st * 1.68, .95, cz, cx + st * 1.69, 1.06, cz, .88, .88, L); ell(4, 2, cx + st * 1.75, .42, cz + 1.3, .66, .4, .6, L); } A.d = [4, 4, 3]; }
  if (G.unten === 'schweif') { let x = cx, y = 4.2; for (let i = 0; i < 7; i++) { const X = cx + Math.sin(i * .85 + G.pose) * (.35 + i * .22), Y = 4.2 - i * .62; capS(4, i % 2, x, y, cz, X, Y, cz, 1.25 - i * .12, 1.2 - i * .13); if (i % 2) capS(4, 2, X, Y, cz, X + .02, Y + .12, cz, 1.25 - i * .13, 1.2 - i * .13, { v: 1 }); ell(4, 4, X, Y + .05, cz + 1.12 - i * .13, .16, .16, .14, { v: 1 }); x = X; y = Y; } A.d = [4, 4, 3]; }
  if (G.unten === 'robe') { capS(4, 0, cx, 4.3, cz, cx, .7, cz, 1.3, 2.35, { sq: .8 }); P.push({ t: 3, part: 4, col: 2, x: cx, y: .22, z: cz, a: 2.45, c: .22, ax: 'y' }); capS(4, 1, cx, 4, cz + 1, cx, .5, cz + 1.9, .35, .5); for (let i = 0; i < 7; i++) { const a = -1.3 + i * .433; capS(4, i % 2 ? 1 : 0, cx + Math.sin(a) * 1.15, 3.9, cz + Math.cos(a) * 1.1, cx + Math.sin(a) * 2.42, .45, cz + Math.cos(a) * 1.98, .16, .34, { v: 1 }); if (i % 2) ell(4, 4, cx + Math.sin(a) * 2.45, .55, cz + Math.cos(a) * 2.15, .16, .16, .16, { v: 1 }); } A.d = [4, 3, 3]; }
  if (G.unten === 'spinne') { ell(4, 0, cx, 3.6, cz, 1.8, 1.1, 1.6); for (const [s, z] of [[-1, 3.4], [1, 3.4], [-1, 1.4], [1, 1.4]]) { capS(4, 1, cx + s, 3.6, z, cx + s * 2.9, 3.9, z, .6); capS(4, 2, cx + s * 2.9, 3.9, z, cx + s * 3.7, .4, z, .58, .4); } A.d = [4, 3, 3]; }
  if (G.unten === 'sockel') { capS(4, 0, cx, 4.2, cz, cx, 2, cz, 1, .85); P.push({ t: 3, part: 4, col: 2, x: cx, y: 1.45, z: cz, a: 1.7, c: 1.5 }); ell(4, 1, cx, 1.45, cz, .8, .8, 1.9); A.d = [4, 3, 2]; }
  // Rumpf: breite Brust, schmale Taille
  ell(0, 0, cx, 6.75, cz, wi + .55, 1.55, 1.35 + bulk * .15); capS(0, 1, cx, 4.3, cz, cx, 6, cz, 1.12 + bulk * .12, 1.3 + bulk * .15); box(0, 2, cx, 4.35, cz, 1.45 + bulk * .1, .28, 1.35);
  if (g.brust) for (const s of [-1, 1]) ell(0, 1, cx + s * .95, 7, cz + 1.15, .85 + g.brust * .05, .75, .5);
  A.k = [4, 6, 2]; const V = { v: 1 };
  for (const s of [-1, 1]) { ell(0, 0, cx + s * (.62 + bulk * .12), 7.15, cz + .92 + bulk * .12, .78 + bulk * .1, .62, .5, V); ell(0, 0, cx + s * (1 + bulk * .22), 6, cz + .55, .5, .95, .7, V); for (let i = 0; i < 3; i++) ell(0, 1, cx + s * .42, 6.05 - i * .52, cz + 1.16 + bulk * .1, .36, .24, .2, V); }
  P.push({ t: 3, part: 0, col: 2, x: cx, y: 7.95, z: cz, a: 1.02, c: .12, ax: 'y', v: 1 }); P.push({ t: 3, part: 0, col: 2, x: cx, y: 4.36, z: cz + 1.38, a: .44, c: .16, ax: 'z', v: 1 }); ell(0, 4, cx, 4.36, cz + 1.52, .22, .22, .14, V);
  if (G.pose % 3 === 0) for (const s of [-1, 1]) capS(0, 2, cx + s * (wi + .2), 7.9, cz + .5, cx + s * .15, 6.2, cz + 1.35 + bulk * .12, .13, .1, V); if (G.pose % 3 === 1) { capS(0, 2, cx - wi - .1, 7.8, cz + .6, cx + 1.2, 4.6, cz + 1.25, .15, .15, V); for (let i = 0; i < 4; i++) ell(0, 4, cx - wi * .75 + i * .62, 7.2 - i * .72, cz + 1.4 + bulk * .1, .13, .13, .13, V); } if (G.pose % 3 === 2) { P.push({ t: 4, part: 0, col: 2, x: cx, y: 7.1, z: cz + 1.35 + bulk * .14, a: .5, c: .12, v: 1 }); ell(0, 4, cx, 7.1, cz + 1.4 + bulk * .13, .24, .24, .2, V); }
  // Arme: fünf große Posen
  const PO = [[[-2.7, 5.2], [-3.4, 3.6], [2.8, 8.4], [3.5, 9.9]], [[-3, 8.2], [-2.5, 9.8], [2.9, 5.3], [3.5, 3.6]], [[-3.3, 6.4], [-3.5, 8.6], [3.3, 6.4], [3.5, 8.6]], [[-3.2, 5.6], [-3.4, 3.8], [3.2, 5.6], [3.4, 3.8]], [[-3.3, 6.3], [-3.5, 4.4], [3.2, 7.8], [3.5, 9.4]], [[-3.1, 7.9], [-3.5, 9.6], [3.1, 7.9], [3.5, 9.6]]][G.pose];
  const fr = .82 + Math.min(4, g.faust) * .07;
  for (const s of [-1, 1]) {
    const [E, Hn] = s < 0 ? [PO[0], PO[1]] : [PO[2], PO[3]], part = s < 0 ? 2 : 3, sx = cx + s * (wi + .35), hx = Math.max(.95, Math.min(8.05, cx + Hn[0])), hy = Math.max(.9, Math.min(10.1, Hn[1]));
    capS(part, 0, sx, 7.15, cz, cx + E[0], E[1], cz, th, th * .92); capS(part, 1, cx + E[0], E[1], cz, hx, hy, cz + .5, th * .92, th * .86); box(part, 2, (cx + E[0] + hx) / 2, (E[1] + hy) / 2, cz + .25, .6, .34, .8); ell(part, 0, hx, hy, cz + .5, fr, fr * .95, fr);
    { const X = cx + E[0], Y = E[1], mx = (sx + X) / 2, my = (7.15 + Y) / 2, nx = (X + hx) / 2, ny = (Y + hy) / 2, dx = hx - X, dy = hy - Y, dl = Math.hypot(dx, dy) || 1, ux = dx / dl, uy = dy / dl;
      ell(part, 0, mx, my, cz + .22, th * .98, th * .98, th, V); ell(part, 2, X, Y, cz - .1, th * .72, th * .72, th * .95, V); ell(part, 1, nx - ux * .3, ny - uy * .3, cz + .3, th * .98, th * .98, th, V); for (const k of [.18, .62, .8]) capS(part, k > .7 ? 4 : 2, X + dx * k - uy * .02, Y + dy * k, cz + .25 + k * .25, X + dx * (k + .05), Y + dy * (k + .05), cz + .27 + k * .25, th * 1.06, th * 1.02, V);
      for (let i = 0; i < 4; i++) { const o = (i - 1.5) * fr * .46; ell(part, 0, hx - uy * o + ux * .12, hy + ux * o + uy * .12, cz + .5 + fr * .72, fr * .25, fr * .25, fr * .42, V); ell(part, 2, hx - uy * o + ux * fr * .72, hy + ux * o + uy * fr * .72, cz + .5 + fr * .5, fr * .15, fr * .15, fr * .2, V); } capS(part, 0, hx - ux * .1 + uy * fr * .75 * s, hy - uy * .1 - ux * fr * .75 * s, cz + .7, hx + ux * .3 + uy * fr * .3 * s, hy + uy * .3 - ux * fr * .3 * s, cz + .5 + fr * 1.02, fr * .24, fr * .2, V); }
    if (g.finne) for (let i = 0; i < Math.min(3, g.finne); i++) capS(part, 2, cx + E[0], E[1] + .2 - i * .3, cz - .5, cx + E[0] + s * .9, E[1] + .9 - i * .3, cz - 1.4, .36, .22);
    ell(part, g.schulter ? 2 : 1, sx, 7.4, cz, .95 + g.schulter * .12, .8 + g.schulter * .12, 1 + g.schulter * .08); if (g.schulter > 1) capS(part, 2, sx, 7.9, cz, sx + s * .7, 9, cz, .5, .25);
    A[s < 0 ? 'a' : 'b'] = [Math.floor(hx), Math.floor(hy), 2 + (cz + .5 >= 3 ? 1 : 0)];
  }
  if (g.arme2) for (const s of [-1, 1]) { capS(s < 0 ? 5 : 6, 1, cx + s * 1.8, 5.8, cz - .4, cx + s * 3, 4.6, cz + .6, .58, .55); capS(s < 0 ? 5 : 6, 0, cx + s * 3, 4.6, cz + .6, cx + s * 2.5, 3.2, cz + 1.5, .55, .7); }
  // Kopf
  capS(1, 1, cx, 7.9, cz, cx, 8.6, cz, .62); const hy = 9.35; A.c = [4, 9, 2]; A.auge = null;
  if (G.kopf === 'schaedel') { ell(1, 0, cx, hy + .2, cz, 1.15, 1.05, 1.2); ell(1, 0, cx, hy - .7, cz + .35, .74, .4, .8, { e: 3 }); for (const s of [-1, 1]) { ell(1, 0, cx + s * .62, hy - .18, cz + .95, .34, .2, .3, V); capS(1, 0, cx + s * .2, hy + .55, cz + 1.12, cx + s * .8, hy + .72, cz + .9, .16, .12, V); } for (let i = 0; i < 6; i++) ell(1, 4, cx + (i - 2.5) * .2, hy - .56, cz + 1.12 - Math.abs(i - 2.5) * .05, .085, .16, .08, V); A.auge = [cx, hy + .15, 2, 'hohl']; }
  if (G.kopf === 'kubus') { ell(1, 0, cx, hy + .1, cz, 1.16, 1.1, 1.14, { e: 7 }); ell(1, 2, cx, hy + 1.08, cz, 1.24, .17, 1.22, { e: 6 }); ell(1, 2, cx, hy - .88, cz, 1.2, .14, 1.18, { e: 6, v: 1 }); for (const s of [-1, 1]) P.push({ t: 3, part: 1, col: 2, x: cx + s * 1.12, y: hy + .1, z: cz, a: .4, c: .16, v: 1 }); capS(1, 2, cx + .6, hy + 1.2, cz, cx + .85, hy + 1.6, cz - .1, .07, .05, V); A.auge = [cx, hy + .1, 1, 'schirm']; }
  if (G.kopf === 'bluete') { ell(1, 1, cx, hy, cz, .85, .85, 1); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + .45; ell(1, 0, cx + Math.cos(a) * 1.15, hy + Math.sin(a) * 1.05, cz - .1, .6, .6, .45); ell(1, 2, cx + Math.cos(a + .45) * .92, hy + Math.sin(a + .45) * .88, cz + .28, .34, .34, .26, V); capS(1, 1, cx + Math.cos(a) * .9, hy + Math.sin(a) * .85, cz + .32, cx + Math.cos(a) * 1.5, hy + Math.sin(a) * 1.4, cz + .22, .06, .04, V); } A.auge = [cx, hy, 2]; }
  if (G.kopf === 'maske') { ell(1, 1, cx, hy, cz - .1, 1, 1.15, 1); ell(1, 0, cx, hy, cz + .72, .86, 1.12, .62, { e: 2.6 }); capS(1, 0, cx, hy + .1, cz + 1.3, cx, hy - .25, cz + 1.42, .1, .15, V); for (const s of [-1, 1]) { capS(1, 2, cx + s * .22, hy + .42, cz + 1.28, cx + s * .7, hy + .6, cz + 1.04, .07, .05, V); capS(1, 4, cx + s * .5, hy - .05, cz + 1.22, cx + s * .5, hy - .62, cz + 1.08, .06, .03, V); } capS(1, 2, cx - .26, hy - .52, cz + 1.26, cx + .26, hy - .52, cz + 1.26, .08, .08, V); capS(1, 2, cx - .9, hy + .9, cz, cx - 1.7, hy + 1.5, cz, .35, .2); capS(1, 2, cx + .9, hy + .9, cz, cx + 1.7, hy + 1.5, cz, .35, .2); A.auge = [cx, hy + .15, 2, 'schlitz']; }
  if (G.kopf === 'vogel') { ell(1, 0, cx, hy + .1, cz, .95, .95, 1.1); for (const s of [-1, 1]) { capS(1, 1, cx + s * .3, hy + .62, cz + .98, cx + s * .92, hy + .72, cz + .3, .13, .08, V); for (let i = 0; i < 3; i++) capS(1, i % 2 ? 2 : 0, cx + s * .8, hy - .1 - i * .2, cz, cx + s * 1.15, hy + .05 - i * .3, cz - .95, .15, .05, V); } capS(1, 2, cx, hy - .05, cz + .9, cx, hy - .4, cz + 2.2, .48, .16); for (let i = 0; i < 3; i++) capS(1, 1, cx, hy + .7, cz - .4 * i, cx, hy + 1.5 + .1 * i, cz - .9 - .5 * i, .3, .16); A.auge = [cx, hy + .25, 2]; }
  if (G.kopf === 'helm') { ell(1, 0, cx, hy + .05, cz, 1.05, 1.2, 1.15); ell(1, 1, cx, hy + .05, cz + .55, .92, .27, .72, { e: 3 }); capS(1, 2, cx, hy + .3, cz + 1.12, cx, hy - .9, cz + 1.02, .13, .2, V); for (const s of [-1, 1]) { capS(1, 2, cx + s * .15, hy + .38, cz + 1.12, cx + s * .98, hy + .32, cz + .5, .08, .08, V); for (let i = 0; i < 3; i++) ell(1, 1, cx + s * .48, hy - .42 - i * .2, cz + .93, .16, .05, .16, V); P.push({ t: 3, part: 1, col: 2, x: cx + s * 1, y: hy + .05, z: cz, a: .32, c: .12, v: 1 }); } capS(1, 1, cx, hy + 1.1, cz + .6, cx, hy + .7, cz - 1.4, .28); A.auge = [cx, hy + .05, 1, 'schlitz']; }
  if (G.kopf === 'augen') { ell(1, 0, cx, hy, cz, 1.2, .95, 1.1); A.auge = [cx, hy, 6]; capS(1, 1, cx - .5, hy - .8, cz + .9, cx - .7, hy - 1.4, cz + 1.2, .26, .15); capS(1, 1, cx + .5, hy - .8, cz + .9, cx + .7, hy - 1.4, cz + 1.2, .26, .15); }
  if (G.kopf === 'lampe') { box(1, 2, cx, hy + 1, cz, 1.05, .2, 1.05); box(1, 2, cx, hy - .85, cz, .9, .2, .9); box(1, 4, cx, hy, cz, .75, .8, .75); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(1, 2, cx + a * .8, hy, cz + b * .8, .16, .9, .16); }
  if (G.kopf === 'scheibe') { P.push({ t: 3, part: 1, col: 2, x: cx, y: hy + .1, z: cz, a: 1.3, c: .75, ax: 'z' }); P.push({ t: 3, part: 1, col: 0, x: cx, y: hy + .1, z: cz + .1, a: 1.02, c: .85, ax: 'z' }); A.auge = [cx, hy + .1, 1, 'zeiger']; }
  // Schleichende Gene
  if (g.hoerner) for (const s of [-1, 1]) { const L = .7 + g.hoerner * .28; capS(1, 2, cx + s * .7, hy + .8, cz, cx + s * (.9 + L * .5), Math.min(10.9, hy + .7 + L), cz + .2, .36, .16); }
  if (g.platten) for (let i = 0; i < Math.min(4, g.platten); i++) box(i < 2 ? 0 : 4, 2, cx, [7, 5.7, 4.2, 3][i], 4, 1.5 - i * .15 + g.platten * .1, .55, .38, { pz: 1 });
  if (g.stacheln) for (let i = 0; i < Math.min(5, g.stacheln + 1); i++) capS(7, 2, cx, 8 - i * .9, 1.4, cx, 8.7 - i * .9, .2, .42, .16);
  if (g.fluegel) for (const s of [-1, 1]) for (let i = 0; i < Math.min(4, 1 + g.fluegel); i++) capS(7, i % 2 ? 1 : 2, cx + s * .8, 7.2 - i * .3, 1, cx + s * 3.6, 9 - i * 1.15, .6, .5, .36);
  if (g.halo) P.push({ t: 4, part: 7, col: 4, x: cx, y: 9, z: .7, a: 1.7 + Math.min(3, g.halo) * .13, c: .3 });
  if (g.ranken) for (let i = 0; i < Math.min(5, g.ranken + 1); i++) capS(7, 1, cx + (i - 2) * .6, 5.4, 1.1, cx + (i - 2) * 1.35, 2.4 - (i % 2) * .7, .7, .34, .24);
  if (g.maul) box(0, 3, cx, 5.35, cz + 1.25, .6 + g.maul * .15, .22 + g.maul * .05, .4);
  return { P, A };
}
export function hit(p, x, y, z) {
  if (p.t === 0) { if (p.e) return Math.abs((x - p.x) / p.a) ** p.e + Math.abs((y - p.y) / p.b) ** p.e + Math.abs((z - p.z) / p.c) ** p.e < 1; const a = (x - p.x) / p.a, b = (y - p.y) / p.b, c = (z - p.z) / p.c; return a * a + b * b + c * c < 1; }
  if (p.t === 1) return Math.abs(x - p.x) < p.a && Math.abs(y - p.y) < p.b && Math.abs(z - p.z) < p.c;
  if (p.t === 2) { const dx = p.X - p.x, dy = p.Y - p.y, dz = p.Z - p.z, L = dx * dx + dy * dy + dz * dz || 1; let t = ((x - p.x) * dx + (y - p.y) * dy + (z - p.z) * dz) / L; t = t < 0 ? 0 : t > 1 ? 1 : t; const R = p.ra + (p.rb - p.ra) * t, a = Math.abs(x - p.x - dx * t), b = Math.abs(y - p.y - dy * t), c = Math.abs(z - p.z - dz * t) / (p.sq || 1); return p.k ? a + b * .5 + c < R * 1.25 : a * a + b * b + c * c < R * R; }
  if (p.t === 3) { if (p.ax === 'y') { const a = x - p.x, b = z - p.z; return a * a + b * b < p.a * p.a && Math.abs(y - p.y) < p.c; } const q = p.ax === 'z' ? x - p.x : z - p.z, l = p.ax === 'z' ? z - p.z : x - p.x, b = y - p.y; return q * q + b * b < p.a * p.a && Math.abs(l) < p.c; }
  const a = x - p.x, b = y - p.y, R = Math.sqrt(a * a + b * b); return Math.abs(R - p.a) < p.c && Math.abs(z - p.z) < p.c;
}
const cache = new Map();
// Liefert Zellen (Regeln) und feine Voxel (Grafik) aus einem Genom.
export function sculpt(G, lite) {
  const key = JSON.stringify([G.seed, G.ess, G.wach, G.kopf, G.unten, G.pose, G.bulk, G.g, G.wuchs, G.panzer, G.fix]) + (lite ? 'l' : ''); const c0 = cache.get(key); if (c0) return c0;
  const { P, A } = primsOf(G), X = NX * M, Y = NY * M, Z = NZ * M, S = X * Y * Z, col = new Int8Array(S).fill(-1), part = new Int8Array(S).fill(-1), cnt = new Uint8Array(N);
  for (let pi = 0; pi < P.length; pi++) {                               // nur den Kasten um jedes Teil abtasten
    if (P[pi].v) continue;                                               // reine Zierde zählt nicht
    const p = P[pi], e = Math.max(p.a || 0, p.b || 0, p.ra || 0, p.rb || 0, p.c || 0, p.t === 2 ? .01 : 0) * (p.k ? 2.6 : 1.05), lo = (a, b) => Math.max(0, Math.floor((Math.min(a, b ?? a) - e) * M)), hi = (a, b, m) => Math.min(m, Math.ceil((Math.max(a, b ?? a) + e) * M));
    const x0 = lo(p.x, p.X), x1 = hi(p.x, p.X, X), y0 = lo(p.y, p.Y), y1 = hi(p.y, p.Y, Y), z0 = lo(p.z, p.Z), z1 = hi(p.z, p.Z, Z);
    for (let z = z0; z < z1; z++) for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (hit(p, (x + .5) / M, (y + .5) / M, (z + .5) / M)) { const i = x + X * (y + Y * z); col[i] = p.col; part[i] = p.part; }
  }
  for (let z = 0; z < Z; z++) for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) if (col[x + X * (y + Y * z)] >= 0) cnt[I(x >> 2, y >> 2, z >> 2)]++;
  const typ = new Int8Array(N), ph = new Int8Array(N), cp = new Int8Array(N).fill(-1), node = new Int8Array(N).fill(-1), core = [];
  for (let i = 0; i < N; i++) if (cnt[i] >= 18) { typ[i] = T.FLEISCH; ph[i] = 1; }
  // Kern und Knoten sitzen fest an ihren Ankern
  const r = RNG(G.seed + 99), put = (a, t, h) => { const i = I(...a); typ[i] = t; ph[i] = h; return i; };
  core.push(put(A.k, T.KERN, 9)); const NK = ['a', 'b', 'c', 'd']; NK.forEach((k, j) => { const i = put(A[k], T.KNOTEN, 1); node[i] = j; });
  if (G.fix?.zwilling) { const a = A.d.slice(); a[1] = Math.max(1, a[1] - 1); a[2] = 2; const i = I(...a); if (node[i] < 0) core.push(put(a, T.KERN, 9)); }
  // Lose Zellen zum Kern verbinden: nur was zusammenhängt, zählt
  for (let pass = 0; pass < 8; pass++) { const L = linked(typ, core); let bad = -1; for (const k of NK) { const i = I(...A[k]); if (!L[i]) { bad = i; break; } } if (bad < 0) break; let [x, y, z] = XYZ(bad); const [kx, ky, kz] = A.k; for (let s = 0; s < 14; s++) { if (z !== kz) z += Math.sign(kz - z); else if (Math.abs(y - ky) > 1) y += Math.sign(ky - y); else if (x !== kx) x += Math.sign(kx - x); else y += Math.sign(ky - y); const i = I(x, y, z); if (L[i]) break; if (!typ[i]) { typ[i] = T.FLEISCH; ph[i] = 1; } } }
  const L = linked(typ, core); for (let i = 0; i < N; i++) if (typ[i] && !L[i]) typ[i] = 0;
  // Panzer: Vorderseite zuerst, Menge aus Genen
  const flesh = []; for (let i = 0; i < N; i++) if (typ[i] === T.FLEISCH) { const [x, y, z] = XYZ(i); const front = z + 1 >= NZ || !typ[I(x, y, z + 1)], d = Math.abs(x - A.k[0]) + Math.abs(y - A.k[1]) * .8; flesh.push([i, (front ? 0 : 3) + d + ((Math.abs(x - 4) * 7 + y * 13 + z * 5 + G.seed) % 11) * .14]); }
  flesh.sort((a, b) => a[1] - b[1]); const np = Math.min(flesh.length, (G.wach ? 3 : 1) + G.g.platten * 3 + G.g.schulter + (G.panzer || 0)); for (let k = 0; k < np; k++) { typ[flesh[k][0]] = T.PANZER; ph[flesh[k][0]] = 2; }
  const rest = r.mix(flesh.slice(np).map(q => q[0])); let q = 0; for (let k = 0; k < (G.fix?.gas || 0) && q < rest.length; k++) typ[rest[q++]] = T.GAS; for (let k = 0; k < (G.fix?.dorn || 0) && q < rest.length; k++) typ[rest[q++]] = T.DORN;
  if (!lite) for (let i = 0; i < N; i++) if (typ[i]) { const [x, y, z] = XYZ(i), v = {}; for (let a = 0; a < 64; a++) { const p = part[x * M + (a & 3) + X * (y * M + (a >> 2 & 3) + Y * (z * M + (a >> 4)))]; if (p >= 0) v[p] = (v[p] || 0) + 1; } let best = -1, bn = 0; for (const k in v) if (v[k] > bn) { bn = v[k]; best = +k; } cp[i] = best; }
  if (!lite) for (let k = 0; k < 6; k++) for (let i = 0; i < N; i++) if (typ[i] && cp[i] < 0) { const n = NB[i].find(q => typ[q] && cp[q] >= 0); if (n !== undefined) cp[i] = cp[n]; else if (k === 5) cp[i] = 0; }
  const out = { typ, ph, node, core, P, A, cp, count: typ.reduce((a, t) => a + (t ? 1 : 0), 0) }; if (cache.size > 90) cache.clear(); cache.set(key, out); return out;
}
export function linked(typ, cores) { const L = new Uint8Array(N), q = []; for (const c of cores) if (typ[c]) { L[c] = 1; q.push(c); } while (q.length) { const i = q.pop(); for (const n of NB[i]) if (typ[n] && !L[n]) { L[n] = 1; q.push(n); } } return L; }

// ───────────────────────── Blickrichtung: 0 vorn, 1 seine linke Flanke, 2 Rücken, 3 andere Flanke
export const wOf = s => s % 2 ? NZ : NX, dOf = s => s % 2 ? NX : NZ;
export function cellAt(s, u, v, k) { return s === 0 ? I(u, v, NZ - 1 - k) : s === 2 ? I(NX - 1 - u, v, k) : s === 1 ? I(NX - 1 - k, v, NZ - 1 - u) : I(k, v, u); }
export function uvOf(s, i) { const [x, y, z] = XYZ(i); return s === 0 ? [x, y] : s === 2 ? [NX - 1 - x, y] : s === 1 ? [NZ - 1 - z, y] : [z, y]; }

// ───────────────────────── Kampf
function mkBody(G, hp, max) { const s = sculpt(G, true); return { G, hp, max, side: 0, typ: s.typ.slice(), ph: s.ph.slice(), T0: s.typ, H0: s.ph, node: s.node, core: s.core.slice(), sew: new Uint8Array(N), burn: new Uint8Array(N), crack: new Uint8Array(N) }; }
export const cloneBody = b => ({ ...b, typ: b.typ.slice(), ph: b.ph.slice(), sew: b.sew.slice(), burn: b.burn.slice(), crack: b.crack.slice(), core: b.core.slice() });
export const cloneB = B => ({ ...B, p: cloneBody(B.p), e: cloneBody(B.e), used: B.used.slice(), intents: B.intents.map(x => ({ ...x })), echo: B.echo.map(x => ({ ...x })), log: [], snap: B.snap, ghost: true });
export function nodeCell(b, j) { for (let i = 0; i < N; i++) if (b.node[i] === j) return i; return -1; }
export const nodeUp = (b, j) => { const i = nodeCell(b, j); return i >= 0 && b.typ[i] === T.KNOTEN; };

export function startFight(R, foe) {
  const p = mkBody(R.G, R.hp, R.max), e = mkBody(foe.G, foe.hp, foe.hp); e.H0 = e.H0.slice(); for (let i = 0; i < N; i++) if (e.T0[i] === T.KNOTEN) e.ph[i] = e.H0[i] = foe.siegel || 1;
  const B = { p, e, foe, atk: R.atk, st: R.stats, pas: R.passive, acc: R.acc, turn: 0, en: 0, used: [0, 0, 0, 0], poses: 1, steps: 0, rausch: R.stats.rausch0 + (R.acc.includes('kette') ? 3 : 0), rmax: 10, intents: [], echo: [], log: [], over: 0, seed: R.seed + R.act * 971 + R.step * 77, snap: null, ghost: false, nAtk: 0, kills: 0 };
  if (foe.law === 'spiegel') B.mir = 0; plan(B); newTurn(B, true); return B;
}
const ev = (B, k, o) => { if (!B.ghost) B.log.push({ k, ...o, s: B.film ? { e: cloneBody(B.e), p: cloneBody(B.p), en: B.en, rausch: B.rausch } : null }); };
function rnd(B) { B.seed = (B.seed + 0x6D2B79F5) | 0; let t = Math.imul(B.seed ^ B.seed >>> 15, 1 | B.seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }

// Ein Schlag: jede Umriss-Zelle ist ein Strahl mit Wucht, der sich durch Blöcke frisst.
export function strike(B, who, a, u, v, o = {}) {
  const b = who === 'e' ? B.e : B.p, foeHit = who === 'e', s = b.side, W = wOf(s), Dp = dOf(s), gone = [], res = { gone, fall: [], heart: 0, rays: [], cancel: 0 }, w = a.w + (o.plus || 0);
  const pierce = foeHit && B.pas === 'brecher', before = foeHit ? B.intents.filter(q => nodeUp(b, q.j)).length : 0;
  const kill = i => { if (!b.typ[i] || b.typ[i] === T.KERN) return; const t = b.typ[i]; b.typ[i] = 0; b.ph[i] = 0; b.burn[i] = 0; const c = b.crack[i]; b.crack[i] = 0; gone.push(i); if (t === T.GAS) boom.push(i); if (t === T.DORN && foeHit) { B.p.hp -= 1; res.dorn = (res.dorn || 0) + 1; } if (c) for (const n of NB[i]) if (b.crack[n]) { if (b.typ[n] === T.KERN) { b.crack[n] = 0; heart(1); } else kill(n); } };
  const heart = d => { if (d > 0) res.heart += d; }, boom = [];
  const dmg = (i, k) => { if (b.typ[i] === T.KERN) { heart(k); return k; } if (b.crack[i]) { kill(i); return 1; } const h = pierce ? 1 : b.ph[i]; if (k >= h) { kill(i); return h; } b.ph[i] -= k; return k; };
  for (const [dx, dy] of a.s) {
    const U = u + dx, V = v + dy, ray = { u: U, v: V, hits: [] }; res.rays.push(ray); if (U < 0 || V < 0 || U >= W || V >= NY) continue; let k = w;
    for (let q = 0; q < Dp && k > 0; q++) { const i = cellAt(s, U, V, q); if (!b.typ[i]) continue; ray.hits.push(i); if (b.typ[i] === T.KERN) { if (b.typ[i]) heart(k); ray.core = k; k = 0; break; } k -= dmg(i, k); }
  }
  for (let q = 0; q < boom.length; q++) { const [x, y, z] = XYZ(boom[q]); ev(B, 'boom', { who, i: boom[q] }); for (let a1 = -1; a1 < 2; a1++) for (let b1 = -1; b1 < 2; b1++) for (let c1 = -1; c1 < 2; c1++) if (inside(x + a1, y + b1, z + c1)) { const i = I(x + a1, y + b1, z + c1); if (b.typ[i]) dmg(i, 2); } }
  const direct = gone.slice();
  if (a.e.includes('schwere')) for (const i of direct) { const [x, y, z] = XYZ(i); if (y > 0) { const d = I(x, y - 1, z); if (b.typ[d]) dmg(d, 1); } }
  if (a.e.includes('riss')) for (const i of direct) for (const n of NB[i]) if (b.typ[n]) b.crack[n] = 1;
  if (a.e.includes('naht')) for (const i of gone) b.sew[i] = 2;
  if (a.e.includes('glut')) { let c = 0; for (const i of direct.length ? direct : res.rays.flatMap(q => q.hits)) for (const n of NB[i]) if (b.typ[n] && !b.burn[n] && c < 4) { b.burn[n] = 2; c++; } }
  sever(b, res);
  for (const i of gone.concat(res.fall)) if (b.node[i] >= 0) { heart(1); (res.nodes ||= []).push(b.node[i]); }     // jedes verlorene Siegel schmerzt
  if (a.e.includes('naht')) for (const i of res.fall) b.sew[i] = 2;
  if (foeHit) {
    if (B.pas === 'schnitter' && res.fall.length >= 4) res.heart += 2; if (B.st.gier && res.gone.length + res.fall.length >= 7) { B.p.hp = Math.min(B.p.max, B.p.hp + B.st.gier); res.heal = B.st.gier; }
    res.cancel = before - B.intents.filter(q => nodeUp(b, q.j)).length; if (res.cancel > 0 && B.pas === 'konter') { B.en += res.cancel; res.back = res.cancel; }
    if (!o.free) B.rausch = Math.min(B.rmax, B.rausch + Math.floor((res.gone.length + res.fall.length) / 3) + res.cancel * 2);
    if (a.e.includes('echo') && !o.echo) B.echo.push({ s, a: { ...a, w: Math.max(1, a.w - 1), e: a.e.filter(x => x !== 'echo') }, u, v });
    if (a.e.includes('kehr') || (B.foe.law === 'kreisel' && !o.echo)) { b.side = (b.side + 1) % 4; res.turned = 1; }
    if (a.e.includes('kehr')) for (const q of B.intents) { q.s = q.s.map(([x, y]) => [-x, y]); const [x, y, z] = XYZ(q.cell); q.cell = I(NX - 1 - x, y, z); aim(B, q); }
  } else { if (B.pas === 'dornen' && res.heart) { B.e.hp -= 2; res.back = 2; } if (B.foe.law === 'fressen') { const c = Math.floor((res.gone.length + res.fall.length) / 2); if (c) regrow(B.e, c); } }
  if (res.heart) { if (!foeHit && B.acc.includes('rose') && !B.rose && B.p.hp - res.heart <= 0) { res.heart = B.p.hp - 1; B.rose = 1; res.rose = 1; } b.hp -= res.heart; }
  return res;
}
function sever(b, res) { const L = linked(b.typ, b.core); for (let i = 0; i < N; i++) if (b.typ[i] && !L[i]) { b.typ[i] = 0; b.ph[i] = 0; b.burn[i] = b.crack[i] = 0; res.fall.push(i); } }
// Nachwachsen: vom Rest aus nach außen. Der eigene Begleiter wächst zuerst zu fehlenden Attacken hin.
export function regrow(b, n, toNode) {
  const out = []; if (n <= 0) return out;
  const miss = []; for (let i = 0; i < N; i++) if (b.T0[i] && !b.typ[i]) miss.push(i); if (!miss.length) return out;
  const dist = new Int16Array(N).fill(-1), q = b.core.slice(); q.forEach(i => dist[i] = 0); for (let h = 0; h < q.length; h++) for (const k of NB[q[h]]) if (b.T0[k] && dist[k] < 0) { dist[k] = dist[q[h]] + 1; q.push(k); }
  for (let c = 0; c < n; c++) {
    let pick = -1;
    if (toNode) { const par = new Int16Array(N).fill(-2), Q = []; for (let i = 0; i < N; i++) if (b.typ[i]) { par[i] = -1; Q.push(i); } for (let h = 0; h < Q.length && pick < 0; h++) { const i = Q[h]; if (b.node[i] >= 0 && !b.typ[i]) { let j = i; while (par[j] >= 0 && !b.typ[par[j]]) j = par[j]; pick = j; } else for (const k of NB[i]) if (par[k] === -2 && b.T0[k] && !b.typ[k] && !b.sew[k]) { par[k] = i; Q.push(k); } } }
    if (pick < 0) { let bd = 1e9; for (let i = 0; i < N; i++) if (b.T0[i] && !b.typ[i] && !b.sew[i] && dist[i] < bd && NB[i].some(k => b.typ[k])) { bd = dist[i]; pick = i; } }
    if (pick < 0) break; b.typ[pick] = b.T0[pick]; b.ph[pick] = b.H0[pick]; b.crack[pick] = 0; b.burn[pick] = 0; out.push(pick);
  }
  return out;
}
export const plusOf = (B, a) => (B.pas === 'auftakt' && !B.nAtk ? 1 : 0) + (B.pas === 'finale' && B.en === a.c ? 1 : 0) + (B.acc.includes('handschuh') && a.c === 1 && !B.nAtk ? 1 : 0);
export const canAtk = (B, i) => !B.over && !B.used[i] && B.en >= B.atk[i].c && nodeUp(B.p, i);
export function attack(B, i, q, u, v) {
  const a = B.atk[i]; if (!canAtk(B, i)) return null; const pl = plusOf(B, a); B.en -= a.c; B.used[i] = 1; const side = B.e.side, res = strike(B, 'e', { ...a, s: rot(a.s, q) }, u, v, { plus: pl }); B.nAtk++;
  if (B.foe.law === 'zoll' && B.nAtk === 3) { B.p.hp -= 2; res.zoll = 2; }
  ev(B, 'atk', { i, a, q, u, v, side, res }); check(B); return res;
}
export function rush(B, u, v) { const res = strike(B, 'e', { s: [[0, 0]], w: B.st.rauschW, e: [] }, u, v, { free: 1 }); ev(B, 'rush', { u, v, side: B.e.side, res }); check(B); return res; }
export const stepCost = B => B.pas === 'laeufer' && !B.steps ? 0 : B.st.schritt > B.steps ? 0 : 1;
export function circle(B, d) { const c = stepCost(B); if (B.en < c) return false; B.en -= c; B.steps++; B.e.side = (B.e.side + d + 4) % 4; ev(B, 'circle', { d }); return true; }
export const poseCost = B => B.poses > 0 ? 0 : 1;
export function pose(B, d) { const c = poseCost(B); if (B.en < c) return false; B.en -= c; if (!c) B.poses--; B.p.side = (B.p.side + d + 4) % 4; B.intents.forEach(q => aim(B, q)); ev(B, 'pose', { d }); return true; }
function check(B) { if (!B.over) { if (B.p.hp <= 0) B.over = -1; else if (B.e.hp <= 0) B.over = 1; if (B.over) ev(B, 'over', { w: B.over }); } }

export function endTurn(B, sim) {
  if (B.over) return; const F = B.foe;
  for (const q of B.intents) { if (!nodeUp(B.e, q.j)) { ev(B, 'miss', { j: q.j }); continue; } const side = B.p.side, res = strike(B, 'p', q, q.u, q.v); ev(B, 'foe', { q, side, res }); check(B); if (B.over) return; }
  if (sim) return;
  for (const [n, b] of [['e', B.e], ['p', B.p]]) { const res = { gone: [], fall: [], heart: 0 }; const nb = []; for (let i = 0; i < N; i++) if (b.burn[i]) { const t = b.burn[i]; b.burn[i] = 0; if (b.typ[i] === T.KERN) res.heart++; else if (b.typ[i]) { b.ph[i]--; if (b.ph[i] <= 0) { b.typ[i] = 0; res.gone.push(i); } } if (t > 1) { const c = NB[i].filter(k => b.typ[k] && !b.burn[k]); if (c.length) nb.push(c[Math.floor(rnd(B) * c.length)]); } } nb.forEach(i => { if (b.typ[i]) b.burn[i] = 1; }); if (res.gone.length || res.heart) { sever(b, res); b.hp -= res.heart; ev(B, 'burn', { who: n, res }); } }
  check(B); if (B.over) return;
  if (F.law === 'zeit' && B.turn % 3 === 0) { const S = B.snap; B.e = Object.assign(cloneBody(S), { side: B.e.side }); ev(B, 'zeit', {}); }
  else { const up = [0, 1, 2, 3].filter(j => nodeUp(B.e, j)).length, g = regrow(B.e, F.wuchs + (F.law === 'wuchs' ? 3 : 0) + (up ? 0 : 5)); if (g.length) ev(B, 'grow', { who: 'e', g }); }
  if (F.law === 'wander') { const c = B.e.core[0], o = NB[c].filter(i => B.e.typ[i] === T.FLEISCH || B.e.typ[i] === T.PANZER); if (o.length) { const n = o[Math.floor(rnd(B) * o.length)]; B.e.typ[c] = 1; B.e.ph[c] = 1; B.e.T0 = B.e.T0.slice(); B.e.H0 = B.e.H0.slice(); B.e.T0[c] = 1; B.e.H0[c] = 1; B.e.typ[n] = B.e.T0[n] = T.KERN; B.e.ph[n] = B.e.H0[n] = 9; B.e.core[0] = n; ev(B, 'wander', { n }); } }
  if (B.e.side && F.law !== 'traege') { B.e.side = B.e.side === 3 ? 0 : B.e.side - 1; ev(B, 'face', {}); }
  for (const b of [B.e, B.p]) for (let i = 0; i < N; i++) if (b.sew[i]) b.sew[i]--;
  plan(B); newTurn(B);
}
function newTurn(B, first) {
  const keep = B.pas === 'geduld' && !first ? Math.min(2, B.en) : 0; B.turn++; B.en = B.st.energie + keep + (first && B.acc.includes('hut') ? 1 : 0); B.used = [0, 0, 0, 0]; B.nAtk = 0; B.steps = 0; B.poses = B.st.posen;
  if (B.foe.law === 'zeit') { B.snap = cloneBody(B.e); }
  if (!first) { const g = regrow(B.p, B.st.wuchs, true); if (g.length) ev(B, 'grow', { who: 'p', g }); }
  ev(B, 'turn', { n: B.turn }); const E = B.echo; B.echo = []; for (const q of E) { const s = B.e.side; B.e.side = q.s; const res = strike(B, 'e', q.a, q.u, q.v, { echo: 1 }); if (!res.turned) B.e.side = s; ev(B, 'echo', { a: q.a, u: q.u, v: q.v, side: q.s, res }); check(B); if (B.over) return; }
}
// Gegner plant: welcher Knoten schlägt wohin auf deinen Körper?
const aim = (B, q) => { [q.u, q.v] = uvOf(B.p.side, q.cell); };
function plan(B) {
  const F = B.foe, up = [0, 1, 2, 3].filter(j => F.atk[j] && nodeUp(B.e, j)); B.intents = []; const big = F.law === 'fahrplan' && (B.turn + 1) % 3 === 0;
  const sh = up.map(j => [j, rnd(B)]).sort((a, b) => a[1] - b[1]).map(q => q[0]); if (big && up.includes(3)) { sh.splice(sh.indexOf(3), 1); sh.unshift(3); } const n = Math.min(sh.length, F.zahl);
  for (let k = 0; k < n; k++) {
    const j = sh[k], a = F.atk[j], q = Math.floor(rnd(B) * 4), s = rot(a.s, q), side = B.p.side; let best = null;
    const giant = big && j === 3; const S = giant ? FORMS.block.s : s, w = giant ? a.w + 3 : a.w; const goal = rnd(B);
    const pool = []; for (let i = 0; i < N; i++) if (B.p.typ[i]) pool.push(i);
    for (let t = 0; t < 16; t++) { const cell = t < 4 ? B.p.core[0] : t < 8 && nodeUp(B.p, t - 4) ? nodeCell(B.p, t - 4) : pool[Math.floor(rnd(B) * pool.length)], [u, v] = uvOf(side, cell), c = cloneB(B); const res = strike(c, 'p', { s: S, w, e: [] }, u, v); const nodes = [0, 1, 2, 3].filter(m => nodeUp(B.p, m) && !nodeUp(c.p, m)).length, sc = res.heart * (goal < .55 ? 3 : 1.4) + nodes * (goal < .55 ? 1 : 4) + (res.gone.length + res.fall.length) * .25 + rnd(B) * F.dumm; if (!best || sc > best.sc) best = { sc, cell }; }
    const it = { j, s: S, w, e: a.e, cell: best.cell, st: a.st, sd: a.sd, big: giant }; aim(B, it); B.intents.push(it);
  }
}
// Vorschau: was passiert, wenn ich jetzt die Runde beende?
export function forecast(B) { const c = cloneB(B), out = []; for (const q of c.intents) { const ok = nodeUp(c.e, q.j); if (!ok) { out.push({ q, ok }); continue; } const res = strike(c, 'p', q, q.u, q.v); out.push({ q, ok, res }); } const lost = [0, 1, 2, 3].filter(j => nodeUp(B.p, j) && !nodeUp(c.p, j)); return { out, heart: B.p.hp - c.p.hp, lost, dead: c.p.hp <= 0 }; }
export function previewAtk(B, i, q, u, v) { const c = cloneB(B), a = B.atk[i], res = strike(c, 'e', { ...a, s: rot(a.s, q) }, u, v, { plus: plusOf(B, a) }); res.after = c; return res; }

// ───────────────────────── Gegner
export const LAW = {
  keins: ['No Rule', ''], wuchs: ['Overgrowth', 'Regrows 3 extra blocks every round.'], wander: ['Wandering Heart', 'Its heart slips one block further every round.'],
  kreisel: ['Spinning Top', 'Turns by 90° after every hit.'], fressen: ['Glutton', 'Whatever it knocks off you makes it grow.'], zoll: ['Toll', 'Your third attack each round costs 2 life.'],
  traege: ['Bulwark', 'Thick armor in front, but it never turns around to face you.'], dornen: ['Thornblood', 'Dark red blocks cost you 1 life when you smash them.'], gas: ['Powder Belly', 'Orange blocks explode.'],
  zwilling: ['Two Hearts', 'Both hearts share its life. One lies deeper.'], fahrplan: ['Timetable', 'Every 3rd round a huge blow comes out of its belly. Destroy the seal there first.'], zeit: ['Borrowed Time', 'Every 3rd round it undoes everything you did to it that round.'],
};
const VN = ['Luca', 'Vesna', 'Otto', 'Mireille', 'Dario', 'Ilse', 'Rafael', 'Noor', 'Bruno', 'Celeste', 'Kasimir', 'Yuna', 'Emil', 'Paloma', 'Aurelio', 'Greta'], NN = ['Ferrante', 'Krause', 'Beaumont', 'Okafor', 'Lindqvist', 'Moretti', 'Zimmer', 'Varga', 'Castell', 'Brandt', 'Duval', 'Sorel', 'Haas', 'Ricci'];
const S1 = ['VELVET', 'PAPER', 'HOLLOW', 'NEON', 'CARDINAL', 'STATIC', 'IVORY', 'SECOND', 'FERAL', 'GLASS', 'CRIMSON', 'TIN', 'SILENT', 'ELECTRIC', 'BROKEN', 'GOLDEN', 'LUNAR', 'SALT'], S2 = ['PARADE', 'VERDICT', 'CHOIR', 'ENGINE', 'ORCHID', 'ANTHEM', 'MIRAGE', 'SERMON', 'CARNIVAL', 'WITNESS', 'DOWNPOUR', 'ALIBI', 'BALLROOM', 'THESIS', 'ORBIT', 'HOTEL', 'GOSPEL', 'TANGO'];
export const spiritName = r => r.pick(S1) + ' ' + r.pick(S2), userName = r => r.pick(VN) + ' ' + r.pick(NN);
export const cryOf = (n, r) => { const a = (n.match(/[BCDFGHJKLMNPRSTVWZ]+/g) || ['D'])[0].slice(0, 1) + r.pick(['OLKA', 'URA', 'ANKA', 'OKA', 'AGA', 'IRI', 'ESSA', 'UMBA', 'ULA']); return a; };
export function makeFoe(R, kind, r) {
  const a = R.act, late = R.step, hp = Math.round(([12, 23, 38][a] + late * [.8, 1.4, 1.8][a]) * (kind === 'elite' ? 1.35 : 1)), laws = [['keins', 'traege', 'gas', 'wuchs', 'dornen'], ['kreisel', 'wander', 'fressen', 'traege', 'gas', 'zoll', 'dornen'], ['wander', 'zwilling', 'kreisel', 'zoll', 'fressen', 'wuchs']][a];
  let law = r.pick(laws); if (!R.fights) law = 'keins'; if (kind === 'elite' && law === 'keins') law = 'wuchs'; const G = randomGenome(r, 2 + a * 2); let zahl = R.fights ? [2, 3, 4][a] + (kind === 'elite' ? 1 : 0) : 1, wu = [2, 4, 5][a], ex = [1, 2, 3][a];
  G.panzer = [0, 3, 6][a]; const f = { kind, G, law, hp, siegel: [2, 4, 5][a], wuchs: wu, zahl, dumm: [5, 3, 1.5][a], n: userName(r), look: r.int(1, 1e9) };
  if (law === 'traege') { G.panzer = (G.panzer || 0) + 12; } if (law === 'gas') G.fix = { gas: 6 }; if (law === 'dornen') G.fix = { dorn: 10 }; if (law === 'zwilling') G.fix = { zwilling: 1 };
  if (kind === 'boss') { Object.assign(f, [{ n: 'Conductor Ottavio', law: 'fahrplan', hp: 24, zahl: 3, wuchs: 3, spirit: 'IRON TIMETABLE' }, { n: 'Curator Vesna', law: 'zwilling', hp: 42, zahl: 4, wuchs: 5, spirit: 'PAPER MUSEUM' }, { n: 'Clockmaker Aurelio', law: 'zeit', hp: 54, zahl: 4, wuchs: 4, spirit: 'BORROWED HOUR' }][a], { look: 700 + a }); G.fix = a === 1 ? { zwilling: 1 } : a === 2 ? { gas: 3 } : null; Object.assign(G, [{ kopf: 'lampe', unten: 'sockel', stoff: 'metall', hue: 8, hue2: 200, bulk: 1, pose: 3 }, { kopf: 'maske', unten: 'robe', stoff: 'perl', hue: 285, hue2: 60, bulk: .5, pose: 5 }, { kopf: 'scheibe', unten: 'spinne', stoff: 'messing', hue: 40, hue2: 330, bulk: .9, pose: 2 }][a]); G.g = { ...GENE0, ...[{ platten: 1, schulter: 2, faust: 2 }, { halo: 2, arme2: 1, augen: 2 }, { halo: 3, arme2: 1, schulter: 2, stacheln: 3, faust: 2 }][a] }; f.boss = 1; }
  f.spirit = f.spirit || spiritName(r); f.cry = cryOf(f.spirit, r);
  f.atk = [0, 1, 2, 3].map(j => { const form = r.pick(['punkt', 'faust', 'schnitt', 'kreuz', 'streu', 'winkel', 'lanze', a ? 'ring' : 'faust', a ? 'block' : 'schnitt']), q = mkAtk(form, null, r); q.w = (q.s.length < 3 ? 3 : q.s.length < 6 ? 2 : 1) + (R.fights ? 1 : 0) + [0, 2, 4][a] + (kind === 'boss' ? 1 : 0); if (a && r.ch(.35)) q.e = [r.pick(['schwere', 'glut', 'riss'])]; q.n = nameAtk(q, r); return q; });
  return f;
}

// ───────────────────────── Run
export const PASSIVE = {
  konter: ['Head Start', 'Destroy a seal before it strikes: +1 energy.'], schnitter: ['Reaper', 'Sever 4+ blocks at once: 2 damage to the heart.'], geduld: ['Long Breath', 'Up to 2 leftover energy carry over.'],
  brecher: ['Armor Breaker', 'Armor counts as flesh for you.'], laeufer: ['Orbiter', 'Circle for free once per round.'], auftakt: ['Upbeat', 'Your first attack each round: +1 force.'], finale: ['Final Chord', 'If an attack uses your last energy: +1 force.'], dornen: ['Shared Pain', 'When it hits your heart, it loses 2 life.'],
};
export const ITEMS = {
  knochen: { n: 'Bone', kopf: 'schaedel', unten: 'beine', stoff: 'knochen', h: 42, ax: 'wucht' }, zahnrad: { n: 'Cogwheel', kopf: 'kubus', unten: 'sockel', stoff: 'metall', h: 210, ax: 'tempo' }, rose: { n: 'Rose', kopf: 'bluete', unten: 'robe', stoff: 'samt', h: 345, ax: 'schutz' },
  maske: { n: 'Mask', kopf: 'maske', unten: 'schweif', stoff: 'lack', h: 280, ax: 'trick' }, feder: { n: 'Feather', kopf: 'vogel', unten: 'beine', stoff: 'gefieder', h: 180, ax: 'tempo' }, muschel: { n: 'Shell', kopf: 'helm', unten: 'schweif', stoff: 'perl', h: 320, ax: 'schutz' },
  spinne: { n: 'Spider', kopf: 'augen', unten: 'spinne', stoff: 'chitin', h: 100, ax: 'trick' }, laterne: { n: 'Lantern', kopf: 'lampe', unten: 'robe', stoff: 'glas', h: 55, ax: 'weite' }, wuerfel: { n: 'Dice', kopf: 'kubus', unten: 'beine', stoff: 'karo', h: 0, ax: 'trick' },
  helm: { n: 'Old Helmet', kopf: 'helm', unten: 'beine', stoff: 'metall', h: 225, ax: 'schutz' }, uhr: { n: 'Pocket Watch', kopf: 'scheibe', unten: 'sockel', stoff: 'messing', h: 38, ax: 'tempo' }, faust: { n: 'Boxing Glove', kopf: 'schaedel', unten: 'beine', stoff: 'leder', h: 5, ax: 'wucht' }, dolch: { n: 'Dagger', kopf: 'maske', unten: 'schweif', stoff: 'glas', h: 165, ax: 'weite' },
};
export const ACC = { hut: ['Hat', 'First round: +1 energy.'], handschuh: ['Gloves', 'Your first cost-1 attack each round: +1 force.'], schal: ['Scarf', 'One more turn every round.'], mantel: ['Coat', '+6 life.'], kette: ['Chain', 'Frenzy starts at 3.'], stiefel: ['Boots', 'Circle for free once per round.'], rose: ['Rose Pin', 'One deadly hit per fight leaves you 1 life.'], brosche: ['Brooch', 'After every fight you heal 3 more.'], ohrring: ['Earrings', 'Your guardian regrows 2 more blocks.'] };
const ORT = { a: 0 };
export const MUT = {
  zelle: { p: 10, ax: 'weite', g: 'arm', a: 1, can: (R, i) => R.atk[i].s.length < 12, t: (R, i) => `${R.atk[i].n}: 1 block bigger`, f: (R, i, x) => { R.atk[i].s.push(x); } },
  wucht: { p: 8, ax: 'wucht', g: 'faust', a: 1, can: (R, i) => R.atk[i].w < 6, t: (R, i) => `${R.atk[i].n}: +1 force`, f: (R, i) => R.atk[i].w++ },
  billig: { p: 3, ax: 'tempo', g: 'finne', a: 1, can: (R, i) => R.atk[i].c > 1, t: (R, i) => `${R.atk[i].n}: costs 1 less`, f: (R, i) => R.atk[i].c-- },
  prinzip: { p: 6, ax: 'trick', g: 'adern', a: 1, can: (R, i, x) => R.atk[i].e.length < 2 && !R.atk[i].e.includes(x), t: (R, i, x) => `${R.atk[i].n} gains ${ESS[x].n}`, f: (R, i, x) => { R.atk[i].e.push(x); } },
  panzer: { p: 6, ax: 'schutz', g: 'platten', t: () => '3 blocks turn into armor', f: () => { } },
  herz: { p: 6, ax: 'schutz', g: 'brust', t: () => '+4 life', f: R => { R.max += 4; R.hp += 4; } },
  wuchs: { p: 5, ax: 'schutz', g: 'ranken', t: () => 'Regrows 1 more block', f: R => R.stats.wuchs++ },
  drehung: { p: 2, ax: 'tempo', g: 'augen', can: R => R.stats.posen < 2, t: () => 'One more turn per round', f: R => R.stats.posen++ },
  schritt: { p: 3, ax: 'tempo', g: 'fluegel', can: R => R.stats.schritt < 1, t: () => 'Circle for free once per round', f: R => R.stats.schritt++ },
  rausch: { p: 4, ax: 'wucht', g: 'halo', can: R => R.stats.rauschN < 11, t: () => 'Frenzy: +1 blow', f: R => R.stats.rauschN++ },
  gier: { p: 2, ax: 'trick', g: 'maul', can: R => R.stats.gier < 2, t: () => 'Smash 7+ blocks at once: +1 life', f: R => R.stats.gier++ },
  schulter: { p: 4, ax: 'schutz', g: 'schulter', can: R => R.G.g.schulter < 3, t: () => 'Broader shoulders: arms are harder to sever', f: () => { } },
  energie: { p: 1, ax: 'tempo', g: 'arme2', can: R => R.stats.energie < 4 && R.G.wach, t: () => '+1 energy per round', f: R => R.stats.energie++ },
};
export function newRun(ess, seed, hero) {
  const r = RNG(seed), S = STARTER.find(s => s.id === ess), G = newGenome(ess, seed);
  return { v: 1, seed, act: 0, step: 0, ev: 0, fights: 0, hp: 20, max: 20, G, atk: S.f.map((f, i) => mkAtk(f, S.es[i] ? ess : null, r, true)), stats: { energie: 3, wuchs: 3, posen: 1, schritt: 0, rausch0: 0, rauschN: 6, rauschW: 1, gier: 0 }, acc: [], passive: null, items: [], spirit: S.n, cry: 'BLUB', user: userName(r), look: hero || r.int(1, 1e9), log: [] };
}
const growCell = (a, r) => { const has = new Set(a.s.map(p => p + '')), c = []; for (const [x, y] of a.s) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (!has.has([X, Y] + '') && Math.abs(X) < 4 && Math.abs(Y) < 4) c.push([X, Y]); } return r.pick(c); };
export function rollMut(R, r, ax, avoid = []) {
  for (let t = 0; t < 60; t++) {
    const ks = Object.keys(MUT).flatMap(k => Array(MUT[k].p * (ax && MUT[k].ax === ax ? 4 : 1)).fill(k)), k = r.pick(ks), m = MUT[k], i = m.a ? r.int(0, 3) : -1; let x = null; if (k === 'zelle') x = growCell(R.atk[i], r); if (k === 'prinzip') x = r.ch(.7) ? R.G.ess : r.pick(EK);
    if (m.can && !m.can(R, i, x)) continue; const id = k + i + (x || ''); if (avoid.some(a => a.k === k && (a.i === i || i < 0))) continue; return { k, i, x, id };
  }
  return { k: 'herz', i: -1, x: null, id: 'herz' };
}
export const mutText = (R, m) => MUT[m.k].t(R, m.i, m.x);
export function applyMut(R, m, r) { const d = MUT[m.k]; d.f(R, m.i, m.x); if (m.i >= 0) R.atk[m.i].lv++; R.G.g[d.g] = (R.G.g[d.g] || 0) + 1; if (d.g === 'arme2') R.G.g.arme2 = 1; R.G.wuchs++; R.G.hue = (R.G.hue + (r ? r.int(-7, 7) : 3) + 360) % 360; R.G.hist.push(m.k); }
export const cloneRun = R => JSON.parse(JSON.stringify(R));
export function offerMuts(R, n, r) { const o = []; while (o.length < n) o.push(rollMut(R, r, null, o)); return o; }
export function offerItems(R, r) { return r.mix(Object.keys(ITEMS).filter(k => !R.items.includes(k))).slice(0, 3).map(k => ({ it: k, m: rollMut(R, r, ITEMS[k].ax) })); }
export function takeItem(R, o, r) { const it = ITEMS[o.it]; R.items.push(o.it); if (R.items.length > 9) R.items.shift(); R.G.hue = Math.round(R.G.hue + ((it.h - R.G.hue + 540) % 360 - 180) * (R.G.wach ? .12 : .3) + 360) % 360; applyMut(R, o.m, r); R.ev++; }
export const mustWake = R => !R.G.wach && R.ev >= 3;
export function awaken(R, r) {
  const L = R.items.slice(-3).map(k => ITEMS[k]), T3 = { kopf: L[0].kopf, unten: L[1 % L.length].unten, stoff: L[2 % L.length].stoff }; awakenGenome(R.G, T3, r); R.spirit = spiritName(r); R.cry = cryOf(R.spirit, r);
  const pa = { wucht: ['auftakt', 'finale', 'brecher'], tempo: ['laeufer', 'geduld', 'finale'], schutz: ['dornen', 'geduld', 'konter'], trick: ['konter', 'schnitter', 'dornen'], weite: ['schnitter', 'laeufer', 'brecher'] }[L[2 % L.length].ax]; R.passive = r.pick(pa);
  R.atk.forEach((a, i) => { if (!a.e.length && r.ch(.6)) a.e = [R.G.ess]; if (i === 3 || r.ch(.5)) { const c = growCell(a, r); if (c && a.s.length < 12) a.s.push(c); } a.n = nameAtk(a, r); }); if (r.ch(.5)) R.atk[r.int(0, 1)].w++; R.max += 4; R.hp = Math.min(R.max, R.hp + 8); return R;
}
// Wegstrecke: pro Akt feste Zahl an Stationen, meist mit Auswahl
export const LEN = [7, 7, 7];
export function choices(R) {
  const r = RNG(R.seed * 3 + R.act * 1000 + R.step * 17 + 5), s = R.step, a = R.act; if (s === LEN[a] - 1) return [foeFor(R, { t: 'boss' }, 0)];
  if (!a) return [[{ t: 'event' }], [{ t: 'kampf' }], [{ t: 'event' }], [{ t: 'kampf' }, { t: 'kampf' }], [{ t: 'event' }], [{ t: 'elite' }, { t: 'rast' }, { t: 'kampf' }]][s].map((q, i) => foeFor(R, q, i));
  const pool = s === LEN[a] - 2 ? [['rast', 'schmiede', 'elite']] : [['kampf', 'event'], ['kampf', 'elite', 'event'], ['pakt', 'kampf', 'kampf'], ['event', 'schmiede', 'elite'], ['kampf', 'kampf', 'pakt']]; const p = s === LEN[a] - 2 ? pool[0] : s === 0 ? ['event', 'pakt'] : s === 1 ? ['kampf', 'elite'] : r.pick(pool); return p.map((t, i) => foeFor(R, { t }, i));
}
function foeFor(R, q, i) { if (q.t === 'kampf' || q.t === 'elite' || q.t === 'boss') q.foe = makeFoe(R, q.t, RNG(R.seed * 11 + R.act * 313 + R.step * 41 + i * 7 + 3)); return q; }
export const bossOf = R => makeFoe({ ...R, step: LEN[R.act] - 1 }, 'boss', RNG(R.seed * 11 + R.act * 313 + (LEN[R.act] - 1) * 41 + 3));
export function winFight(R, B) { R.fights++; R.hp = Math.min(R.max, Math.max(1, B.p.hp) + 2 + (R.acc.includes('brosche') ? 3 : 0)); }
export function giveAcc(R, k) { R.acc.push(k); if (k === 'mantel') { R.max += 6; R.hp += 6; } if (k === 'schal') R.stats.posen++; if (k === 'stiefel') R.stats.schritt++; if (k === 'ohrring') R.stats.wuchs += 2; }
export function advance(R) { R.step++; if (R.step >= LEN[R.act]) { R.act++; R.step = 0; if (R.act < 3) R.hp = Math.min(R.max, R.hp + Math.round(R.max * .4)); } return R.act >= 3; }
export const offerAcc = (R, r) => r.mix(Object.keys(ACC).filter(k => !R.acc.includes(k))).slice(0, 2);
export function reshape(R, i, r) { const a = R.atk[i], fs = r.mix(FK.filter(f => f !== a.form)).slice(0, 2); return fs.map(f => { const b = mkAtk(f, null, r); b.e = a.e.slice(); const up = Math.max(0, a.w - FORMS[a.form].w); b.w += up; b.c = Math.max(1, b.c - Math.max(0, FORMS[a.form].c - a.c)); for (let k = FORMS[a.form].s.length; k < a.s.length; k++) { const c = growCell(b, r); if (c) b.s.push(c); } b.w += b.c === 1 && b.s.length < 3 ? 1 : 0; b.n = nameAtk(b, r); b.lv = a.lv + 1; return b; }); }
