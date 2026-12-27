// Vom Erbgut zum Körper: Skelett + Grundformen für Konturen, formlose Kleckse und Menschen.
import { RNG, lerp, clamp } from './util.js';
import { MOTIFS } from './genome.js';

const add = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];
const norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
const mir = (v, s) => [v[0] * s, v[1], v[2]];

export const BONES = ['hips', 'spine', 'chest', 'neck', 'head', 'uaL', 'faL', 'haL', 'uaR', 'faR', 'haR', 'thL', 'shL', 'ftL', 'thR', 'shR', 'ftR', 'ua2L', 'fa2L', 'ha2L', 'ua2R', 'fa2R', 'ha2R', 't1', 't2', 't3', 't4', 'fl1', 'fl2', 'fr1', 'fr2'];
export const PARENT = { hips: null, spine: 'hips', chest: 'spine', neck: 'chest', head: 'neck', uaL: 'chest', faL: 'uaL', haL: 'faL', uaR: 'chest', faR: 'uaR', haR: 'faR', thL: 'hips', shL: 'thL', ftL: 'shL', thR: 'hips', shR: 'thR', ftR: 'shR', ua2L: 'chest', fa2L: 'ua2L', ha2L: 'fa2L', ua2R: 'chest', fa2R: 'ua2R', ha2R: 'fa2R', t1: 'hips', t2: 't1', t3: 't2', t4: 't3', fl1: 'hips', fl2: 'fl1', fr1: 'hips', fr2: 'fr1' };
const BI = Object.fromEntries(BONES.map((b, i) => [b, i]));
export const REST = { arm: norm([.62, -.78, 0]), arm2: norm([.95, .12, -.28]), leg: norm([.07, -1, 0]), shin: norm([.03, -1, -.03]) };

export function makeRig(b) { // absolute Ruhepositionen
  const P = {}, L = b.limb, S = b.height;
  const thigh = .47 * L, shin = .46 * L, H = thigh + shin + .1;
  P.hips = [0, H, 0]; P.spine = [0, H + .15, 0]; P.chest = [0, H + .33, 0]; P.neck = [0, H + .33 + .27 * Math.sqrt(b.chest), -.01]; P.head = add(P.neck, [0, .09, .015]);
  for (const s of [1, -1]) {
    const q = s > 0 ? 'L' : 'R', d = mir(REST.arm, s), d2 = mir(REST.arm2, s);
    P['ua' + q] = add(P.chest, [s * .235 * b.shoulder, .165 * Math.sqrt(b.chest), -.01]); P['fa' + q] = add(P['ua' + q], d, .29 * L); P['ha' + q] = add(P['fa' + q], d, .29 * L);
    P['ua2' + q] = add(P.chest, [s * .2 * b.shoulder, .0, -.08]); P['fa2' + q] = add(P['ua2' + q], d2, .27 * L); P['ha2' + q] = add(P['fa2' + q], d2, .27 * L);
    P['th' + q] = add(P.hips, [s * .105 * b.hip, -.03, 0]); P['sh' + q] = add(P['th' + q], mir(REST.leg, s), thigh); P['ft' + q] = add(P['sh' + q], mir(REST.shin, s), shin);
    const f = s > 0 ? 'fl' : 'fr'; P[f + 1] = add(P.hips, [s * .1 * b.hip, .02, -.1]); P[f + 2] = add(P[f + 1], [s * .04, -.32, -.07]);
  }
  const td = norm([0, -.35, -1]); P.t1 = add(P.hips, [0, 0, -.09]); for (let i = 2; i < 5; i++) P['t' + i] = add(P['t' + (i - 1)], td, .2);
  P.scale = S; return P;
}

// Baukasten
function kit(P) {
  const out = [], G = { out };
  let bone = 0, reg = 0;
  G.on = (b, r = reg) => { bone = BI[b]; reg = r; return G; };
  const push = (o, x) => { out.push({ bone, reg, ...o, ...x }); return G; };
  G.cone = (a, b, ra, rb, x) => push({ t: 'cone', a, b, ra, rb }, x);
  G.ell = (c, r, x) => push({ t: 'ell', c, r }, x);
  G.box = (c, r, x) => push({ t: 'box', c, r }, x);
  G.disc = (c, n, r, h, x) => push({ t: 'disc', c, n, r, h }, x);
  G.spike = (a, d, len, ra, curve = [0, 0, 0], x) => {
    if (!x || !x.soft) return push({ t: 'spike', a, d, len, ra, curve, hard: true });
    let p = a, v = norm(d); const n = 4;
    for (let i = 0; i < n; i++) { const q = add(p, v, len / n); push({ t: 'cone', a: p, b: q, ra: ra * (1 - i / n) + .012, rb: ra * (1 - (i + 1) / n) + .012 }, x); p = q; v = norm(add(v, curve, 1 / n)); }
    return G;
  };
  return G;
}
const H = { hard: true, k: .008 }, HS = { hard: true, k: .02 };
function hand(G, P, q, s, size, r, dir, open) {
  G.on('ha' + q, r); const c = add(P['ha' + q], dir, .045 * size);
  G.ell(c, [.052 * size, .06 * size, .048 * size], { k: .02 });
  const side = [s * .78, .62, 0];
  if (open) { for (let i = 0; i < 4; i++) { const o = add(add(c, dir, .035 * size), [0, 0, (i - 1.5) * .024 * size]); G.cone(o, add(o, dir, .075 * size), .013 * size, .009 * size, { k: .01 }); } }
  else for (let i = 0; i < 4; i++) G.ell(add(add(add(c, dir, .04 * size), [0, 0, (i - 1.5) * .026 * size]), side, .008), [.02 * size, .022 * size, .015 * size], { k: .012 });
  G.cone(add(c, [0, 0, .045 * size]), add(add(c, dir, .04 * size), [0, 0, .052 * size]), .017 * size, .013 * size, { k: .012 });
}

function muscles(G, P, b, m, opt = {}) { // m = Muskelmaß, Regionen in opt
  const R = { torso: 0, arm: 0, fore: 0, hand: 0, leg: 0, shin: 0, foot: 1, ...opt.reg };
  const w = b.waist, c = b.chest, cy = P.chest[1], sh = b.shoulder;
  G.on('hips', R.leg).ell(add(P.hips, [0, .0, 0]), [.135 * b.hip, .105, .098], { k: .05 });
  G.on('spine', R.torso).cone(P.hips, P.chest, .096 * w, .118 * w, { k: .06 });
  G.on('chest', R.torso).ell([0, cy + .08, -.012], [.19 * c * (.55 + .45 * sh), .175 * Math.sqrt(c), .118 * Math.sqrt(c)], { k: .06 });
  if (m > .3) {
    for (const s of [1, -1]) {
      G.on('chest', R.torso).ell([s * .083 * c, cy + .105, .078 * c], [.094 * c, .07 * c, .056 * c], { k: .008, rot: [.12, 0, s * .2] });
      G.on('chest', R.torso).ell([s * .148 * c, cy + .015, -.02], [.055 * c, .14 * c, .075], { k: .02 });
      for (let i = 0; i < 3; i++) G.on('spine', R.torso).ell([s * .038 * w, P.spine[1] + .14 - i * .064, .096 * w - i * .003], [.038 * w, .032, .03], { k: .005 });
      G.on('chest', R.torso).cone(add(P.neck, [s * .02, .0, -.02]), add(P['ua' + (s > 0 ? 'L' : 'R')], [-s * .04, .035, -.01]), .045, .04, { k: .04 });
    }
  }
  G.on('neck', R.torso).cone(add(P.neck, [0, -.05, 0]), add(P.head, [0, .03, 0]), .055 * (1 + .2 * m), .048, { k: .03 });
  for (const s of [1, -1]) {
    const q = s > 0 ? 'L' : 'R', d = mir(REST.arm, s), a = b.armThick;
    const U = P['ua' + q], F = P['fa' + q], A = P['ha' + q];
    G.on('ua' + q, R.arm).ell(add(U, d, .022), [.088 * a, .09 * a, .084 * a], { k: .012 });
    G.cone(add(U, d, .05), F, .052 * a, .042 * a, { k: .03 }); G.ell(add(add(U, d, .15 * b.limb), [0, .0, .02]), [.054 * a, .078, .056 * a], { k: .01, rot: [0, 0, s * .67] });
    G.on('fa' + q, R.fore).cone(add(F, d, .0), A, .046 * a, .032 * a, { k: .025 }); G.ell(add(F, d, .085), [.058 * a, .09, .06 * a], { k: .02, rot: [0, 0, s * .67] });
    hand(G, P, q, s, b.hand * lerp(1, a, .5), R.hand, d, opt.open);
    const l = b.legThick, T = P['th' + q], S = P['sh' + q], O = P['ft' + q];
    G.on('th' + q, R.leg).cone(T, S, .098 * l, .058 * l, { k: .045 }); if (m > .3) { G.ell(add(lerp3(T, S, .42), [s * .022, 0, .03]), [.066 * l, .15, .07 * l], { k: .012 }); G.ell(add(lerp3(T, S, .72), [-s * .028, 0, .032]), [.04 * l, .07, .042 * l], { k: .008 }); }
    G.on('sh' + q, R.shin).cone(S, O, .056 * l, .036 * l, { k: .03 }); G.ell(add(lerp3(S, O, .28), [0, 0, -.028]), [.056 * l, .115, .058 * l], { k: .015 }); G.ell(add(S, [0, 0, .03]), [.04 * l, .045, .032 * l], { k: .015 });
    G.on('ft' + q, R.foot).cone(add(O, [0, -.045, -.035]), add(O, [s * .02, -.06, .145]), .052, .042, { k: .02 }); G.cone(add(O, [0, .1, 0]), add(O, [0, -.05, 0]), .054 * l, .05, { k: .02 });
  }
}
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

// ---------- formlose Kontur
function blobPrims(G, P, g) {
  const b = g.b, z = g.f.blob, r = RNG(g.seed + 5), K = .13, cy = P.chest[1], hy = P.head[1], e = g.ess;
  const y0 = P.hips[1], body = (x = {}) => { // Rumpf läuft nach unten in eine Pfütze aus, Arme sind nur Stummel
    G.on('hips', 0).ell([0, y0 - .02, 0], [.24 * b.hip * z, .26, .2], { k: K, ...x }); G.on('chest', 0).ell([0, cy + .02, -.01], [.27 * b.shoulder * z, .22, .19], { k: K, ...x });
    G.on('head', 0).ell(add(P.head, [0, .02, .03]), [.185 * b.head, .165 * b.head, .165 * b.head], { k: .08, ...x });
    G.on('hips', 0).cone([0, y0 - .1, 0], [0, .16, .02], .23 * b.hip * z, .3 * b.legThick, { k: K }).ell([0, .05, .03], [.42 * b.legThick, .07, .32], { k: .14 });
    for (let i = 0; i < 9; i++) { const t = i * .7 + g.seed % 5, R = .24 + .03 * (i % 3), h = y0 * (.75 + .3 * ((i * 7) % 4) / 4); G.cone([Math.cos(t) * R * .8, h, Math.sin(t) * R * .62], [Math.cos(t) * R * 1.35, .05, Math.sin(t) * R], .05, .075 + .02 * (i % 2), { k: .05 }); }
    for (let i = 0; i < 5; i++) { const t = i * 1.3 + g.seed % 7; G.ell([Math.cos(t) * .47, .03, Math.sin(t) * .36], [.1, .032, .08], { k: .06 }); }
    for (const s of [1, -1]) { const q = s > 0 ? 'L' : 'R', a = b.armThick; G.on('ua' + q, 0).cone(P['ua' + q], P['fa' + q], .09 * a, .062 * a, { k: K }); G.on('fa' + q, 0).cone(P['fa' + q], P['ha' + q], .062 * a, .085 * a, { k: .08 }); G.on('ha' + q, 0).ell(P['ha' + q], [.09 * b.hand, .105 * b.hand, .09 * b.hand], { k: .08 }); }
  };
  if (e === 'splitter') {
    body({ k: .05 });
    for (let i = 0; i < 15; i++) { const bn = r.pick(['chest', 'spine', 'head', 'uaL', 'uaR', 'faL', 'faR', 'hips', 'hips']); const c = add(P[bn], [r.range(-.12, .12), r.range(bn === 'hips' ? -.5 : -.12, .14), r.range(-.1, .1)]); G.on(bn, r.chance(.35) ? 1 : 0).box(c, [r.range(.05, .11), r.range(.07, .16), r.range(.05, .11)], { rot: [r.range(0, 3), r.range(0, 3), r.range(0, 3)], k: .01, hard: true, rd: .004 }); }
    G.on('head', 1).spike(add(P.head, [.03, .15, 0]), [.4, 1, -.2], .22, .06).spike(add(P.head, [-.05, .13, 0]), [-.5, 1, -.3], .15, .05);
  } else body();
  if (e === 'tropfen') { for (let i = 0; i < 5; i++) { const t = i * 1.26 + .4; G.on('head', i % 2 ? 1 : 0).ell(add(P.head, [Math.cos(t) * .2, .17 + (i % 3) * .06, Math.sin(t) * .14]), [.03 + .012 * (i % 3), .042 + .014 * (i % 3), .03 + .012 * (i % 3)], { k: .005 }); } G.on('head', 0).spike(add(P.head, [.02, .14, -.04]), [.5, .7, -.5], .16, .07, [1.2, -1.6, -.4], { k: .07, soft: true }); for (let i = 0; i < 7; i++) { const bn = r.pick(['faL', 'faR', 'haL', 'haR', 'hips', 'chest']); const c = add(P[bn], [r.range(-.09, .09), -.04, r.range(-.06, .1)]); G.on(bn, 0).cone(c, add(c, [0, -r.range(.1, .2), 0]), .035, .014, { k: .05 }).ell(add(c, [0, -.22, 0]), [.026, .034, .026], { k: .03 }); } }
  if (e === 'faden') { for (const bn of ['spine', 'chest', 'neck', 'uaL', 'uaR', 'faL', 'faR', 'hips']) { const s = bn.endsWith('L') ? 1 : bn.endsWith('R') ? -1 : 0, n = s ? (/[uf]a/.test(bn) ? mir(REST.arm, s) : [s * .05, -1, 0]) : [r.range(-.3, .3), 1, r.range(-.2, .2)]; const rad = s ? (/th|sh/.test(bn) ? .135 : .1) : bn === 'neck' ? .13 : bn === 'chest' ? .25 : .215; for (let i = 0; i < 3; i++) G.on(bn, i % 2 ? 2 : 1).disc(add(P[bn], n, .04 + i * .075), add(n, [r.range(-.2, .2), 0, r.range(-.2, .2)]), rad * r.range(.95, 1.12), .011, H); } }
  if (e === 'glut') { for (let i = 0; i < 9; i++) { const bn = i < 4 ? 'head' : r.pick(['chest', 'uaL', 'uaR', 'chest']); const c = add(P[bn], [i < 4 ? (i - 1.5) * .09 : r.range(-.09, .09), i < 4 ? .1 : .1, r.range(-.1, .02)]); G.on(bn, i % 3 === 0 ? 1 : 0).spike(c, [i < 4 ? (i - 1.5) * .8 : r.range(-.4, .4), 1, -.25], i < 4 ? .2 + (i % 2) * .09 : r.range(.2, .34), .062, [r.range(-.6, .6), .3, -.5], { k: .06, soft: true }); } }
  if (e === 'echo') { for (let i = 0; i < 5; i++) { const y = [.12, .22, .0, -.18, -.34][i]; G.on(i === 1 ? 'head' : i < 3 ? 'chest' : 'hips', i % 2 ? 1 : 2).disc([0, (i === 1 ? hy + .06 : cy) + (i === 1 ? 0 : y), 0], [r.range(-.25, .25), 1, r.range(-.2, .2)], [.3, .2, .33, .28, .24][i] * r.range(.95, 1.15), .012, H); } }
  if (e === 'last') { for (const s of [1, -1]) { G.on('ua' + (s > 0 ? 'L' : 'R'), 1).ell(add(P['ua' + (s > 0 ? 'L' : 'R')], [s * .02, .06, 0]), [.15, .12, .15], { k: .03 }); G.on('ha' + (s > 0 ? 'L' : 'R'), 1).ell(P['ha' + (s > 0 ? 'L' : 'R')], [.125, .13, .125], { k: .03 }); } G.on('chest', 1).ell([0, cy + .12, -.12], [.24, .18, .14], { k: .04 }); }
}

// ---------- erwachte Kontur
export function standPrims(g) {
  const b = g.b, f = g.f, P = makeRig(b), G = kit(P); G.P = P;
  if (!g.form) { blobPrims(G, P, g); return G; }
  const cy = P.chest[1], r = RNG(g.seed + 77), c = b.chest;
  muscles(G, P, b, 1, { reg: { fore: 0, hand: 1, foot: 1, shin: f.knee > .5 ? 1 : 0 } });
  const h = b.head * 1.14, hd = P.head, HL = b.headLong;
  // Kopf
  G.on('head', 0).ell(add(hd, [0, .085, .005 - HL * .03]), [.082 * h, (.108 + HL * .02) * h, (.094 + Math.max(0, HL) * .035) * h], { k: .02 });
  G.ell(add(hd, [0, .03 - b.jaw * .012, .035]), [(.05 + b.jaw * .016) * h, .05 * h, .055 * h], { k: .025 });
  G.on('head', 1).ell(add(hd, [0, .125, -.012 - HL * .05]), [.09 * h, .092 * h, (.1 + Math.max(0, HL) * .06) * h], { k: .008 }); // Helm
  G.on('head', 1).cone(add(hd, [0, .128, .085 * h]), add(hd, [0, .075, .102 * h]), .014, .008, { k: .015 }); // Nasensteg
  for (const s of [1, -1]) { G.on('head', 1).cone(add(hd, [s * .02, .105, .087 * h]), add(hd, [s * .078 * h, .122, .05]), .014, .012, { k: .008 }); G.on('head', 2).disc(add(hd, [s * .087 * h, .075, 0]), [1, 0, 0], .034 * h, .012, H); }
  if (f.horn > .02) for (const s of f.hornN > 1 ? [1, -1] : [1, -1]) { const o = f.hornN > 1 ? .062 : .04; G.on('head', 2).spike(add(hd, [s * o * h, .175 * h, .01]), [s * (.5 + (f.hornN > 1 ? .3 : 0)), .9, -.1 + f.hornCurve * .2], .1 + .3 * f.horn, .026 + .014 * f.horn, [s * f.hornCurve * 1.1, .2, -f.hornCurve * .9]); }
  if (f.crest > .02) for (let i = 0; i < 5; i++) { const a = -.35 + i * .42; G.on('head', i % 2 ? 1 : 2).spike(add(hd, [0, .12 + Math.cos(a) * .075, Math.sin(-a) * .08]), [0, Math.cos(a), -Math.sin(a) - .25], .05 + .2 * f.crest * (1 - Math.abs(i - 1.6) * .13), .026, [0, .2, -.6]); }
  if (f.halo > .02) { const R = .13 + .13 * f.halo, o = add(hd, [0, .1, -.1]); G.on('head', 2); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, q = (i + 1) / 16 * 6.283; G.cone(add(o, [Math.cos(a) * R, Math.sin(a) * R, 0]), add(o, [Math.cos(q) * R, Math.sin(q) * R, 0]), .012, .012, H); if (i % 4 === 0 && f.halo > .5) G.spike(add(o, [Math.cos(a) * R, Math.sin(a) * R, 0]), [Math.cos(a), Math.sin(a), 0], .08 * f.halo, .014); } G.cone(add(hd, [0, .1, -.06]), o, .012, .012, H); }
  // Rüstung
  if (f.plate > .02) { const p = Math.min(1.2, f.plate); G.on('chest', 1).ell([0, cy + .1, .012], [.2 * c * (.6 + .4 * b.shoulder), .145 + .02 * p, .142 * c], { k: .006 }); for (const s of [1, -1]) { G.on('chest', 1).ell([s * .078 * c, cy + .12, .1 * c], [.088 * c, .066 * c, .052 * c], { k: .02, rot: [.2, 0, s * .16] }); G.on('chest', 1).ell([s * .125 * c, cy + .015 - .04 * p, .0], [.07 * c, .08 + .06 * p, .1 * c], { k: .008 }); if (p > .75) G.on('spine', 1).ell([s * .05 * b.waist, P.spine[1] + .09, .055 * b.waist], [.06 * b.waist, .06, .055], { k: .005 }); } }
  if (f.collar > .02) for (const s of [1, -1]) for (let i = 0; i < 3; i++) G.on('chest', i === 1 ? 2 : 1).spike([s * (.07 + i * .035), P.neck[1] - .03 - i * .012, .03 - i * .055], [s * (.45 + i * .25), 1, .1 - i * .25], .09 + .17 * f.collar - i * .02, .034, [-s * .5, .4, 0]);
  if (f.belt > .02) { G.on('hips', 1).ell(add(P.hips, [0, .055, 0]), [.14 * b.hip, .034 + .022 * f.belt, .112], { k: .006 }); G.on('hips', 2).disc(add(P.hips, [0, .055, .112]), [0, 0, 1], .036 + .026 * f.belt, .016, H); }
  for (const s of [1, -1]) {
    const q = s > 0 ? 'L' : 'R', U = P['ua' + q], d = mir(REST.arm, s), F = P['fa' + q], A = P['ha' + q], S = P['sh' + q], a = b.armThick;
    if (f.pad > .02) { G.on('ua' + q, 1).ell(add(U, [s * .022, .035, 0]), [.088 * a + .04 * f.pad, .068 + .03 * f.pad, .09 * a + .03 * f.pad], { k: .008, rot: [0, 0, -s * .35] }); if (f.pad > .5) G.on('ua' + q, 1).ell(add(U, [s * .055, -.035, 0]), [.07 * a + .02 * f.pad, .045, .08 * a], { k: .006, rot: [0, 0, -s * .5] }); }
    if (f.padSpike > .02) for (let i = 0; i < 2 + Math.round(f.padSpike * 2); i++) G.on('ua' + q, 2).spike(add(U, [s * .05, .06, (i - 1.2) * .05]), [s * .8, 1, (i - 1.2) * .4], .07 + .15 * f.padSpike, .024, [s * .3, .3, 0]);
    if (f.cuff > .02) { G.on('fa' + q, 1).cone(add(F, d, .1), add(F, d, .24 * b.limb), .053 * a, .046 * a + .018 * f.cuff, { k: .006 }); G.on('fa' + q, 2).disc(add(F, d, .25 * b.limb), d, .054 * a + .024 * f.cuff, .012, H); if (f.cuff > .8) G.on('fa' + q, 2).spike(add(F, d, .12), [s * .5, .7, -.4], .14 * f.cuff, .022); }
    if (f.knee > .02) { G.on('sh' + q, 1).ell(add(S, [0, .01, .042]), [.055, .062 + .02 * f.knee, .035 + .012 * f.knee], { k: .006 }); if (f.knee > .4) G.on('sh' + q, 2).spike(add(S, [0, .03, .07]), [0, .8, .7], .05 + .1 * f.knee, .02); }
    if (f.arms2 > .3) { const e = mir(REST.arm2, s), z = .82 * a, U2 = P['ua2' + q], F2 = P['fa2' + q], A2 = P['ha2' + q]; G.on('ua2' + q, 0).ell(U2, [.06 * z, .06 * z, .06 * z], { k: .03 }).cone(U2, F2, .046 * z, .036 * z, { k: .025 }); G.on('fa2' + q, 1).cone(F2, A2, .043 * z, .032 * z, { k: .015 }); G.on('ha2' + q, 1).ell(add(A2, e, .04), [.055, .045, .048], { k: .02 }); for (let i = 0; i < 3; i++) G.cone(add(add(A2, e, .06), [0, 0, (i - 1) * .03]), add(add(A2, e, .12), [0, 0, (i - 1) * .04]), .014, .008, { k: .01 }); }
  }
  if (f.spine > .02) for (let i = 0; i < 5; i++) { const y = lerp(P.neck[1] - .02, P.hips[1] + .06, i / 4); G.on(i < 3 ? 'chest' : 'spine', 2).spike([0, y, -.1 * c + (i > 2 ? .02 : 0)], [0, .5 - i * .12, -1], (.07 + .2 * f.spine) * (1 - Math.abs(i - 1) * .13), .028, [0, .5, .2]); }
  if (f.tail > .02) { const n = Math.min(4, 2 + Math.round(f.tail * 2)); for (let i = 1; i < n; i++) G.on('t' + i, i % 2 ? 0 : 1).cone(P['t' + i], P['t' + (i + 1)], .05 - i * .009, .043 - i * .009, { k: .02 }); G.on('t' + n, 2).spike(P['t' + n], [0, -.2, -1], .08 + .14 * f.tail, .035); }
  KIT[g.motif](G, P, g, f.kit, r); if (f.kit > .75 && g.motif2) KIT[g.motif2](G, P, g, (f.kit - .5) * .8, r, true);
  return G;
}

// Bauteile, an denen man das Motiv erkennt. n wächst mit dem Kontur.
const KIT = {
  glas(G, P, g, n, r, sec) { const N = sec ? 3 : 4 + Math.round(n * 5); for (let i = 0; i < N; i++) { const s = i % 2 ? 1 : -1, y = .16 - (i >> 1) * .07; G.on('chest', i % 3 ? 2 : 1).box([s * (.1 + r.range(0, .1)), P.chest[1] + y, -.13 - r.range(0, .06)], [.022 + .012 * n, .1 + .16 * n * r.range(.6, 1), .008], { rot: [r.range(-.5, -.1), r.range(-.4, .4), -s * r.range(.4, 1.1)], ...H, rd: .002 }); } if (!sec) for (const q of ['L', 'R']) { const s = q === 'L' ? 1 : -1; G.on('fa' + q, 2).box(add(P['fa' + q], [s * .12, -.06, 0]), [.01, .1 + .09 * n, .03], { rot: [0, 0, s * .62], ...H, rd: .002 }); } },
  faden(G, P, g, n, r, sec) { for (const q of ['L', 'R']) { const s = q === 'L' ? 1 : -1, U = add(P['ua' + q], [s * .05, .1, 0]); G.on('ua' + q, 2).disc(U, [s * .4, 1, 0], .05 + .03 * n, .035 + .02 * n, H); G.on('ua' + q, 1).disc(add(U, [s * .02, .05 + .02 * n, 0]), [s * .4, 1, 0], .065 + .04 * n, .009, H).disc(add(U, [-s * .02, -.05 - .02 * n, 0]), [s * .4, 1, 0], .065 + .04 * n, .009, H); if (sec) continue; const d = mir(REST.arm, s); for (let i = 0; i < 2 + n * 4; i++) G.on(i % 2 ? 'fa' + q : 'th' + q, 2).disc(i % 2 ? add(P['fa' + q], d, .03 + i * .03) : add(P['th' + q], [s * .01, -.1 - i * .045, 0]), i % 2 ? d : [r.range(-.3, .3), 1, .1], i % 2 ? .062 * g.b.armThick : .098 * g.b.legThick, .006, H); } if (n > .8) for (let i = 0; i < 3; i++) G.on('head', 2).spike(add(P.head, [(i - 1) * .04, .17, -.05]), [(i - 1) * .6, 1, -.8], .25, .009); },
  uhr(G, P, g, n, r, sec) { const gear = (b, c, nn, R, reg) => { G.on(b, reg).disc(c, nn, R, .014, H); const u = Math.abs(nn[1]) > .8 ? [1, 0, 0] : norm([-nn[1], nn[0], 0]).map(v => v || 0), w = Math.hypot(...u) ? u : [1, 0, 0]; const v = [nn[1] * w[2] - nn[2] * w[1], nn[2] * w[0] - nn[0] * w[2], nn[0] * w[1] - nn[1] * w[0]]; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, dd = add(w.map(x => x * Math.cos(a)), v, Math.sin(a)); G.cone(add(c, dd, R * .9), add(c, dd, R * 1.22), .016, .012, H); } }; for (const q of ['L', 'R']) { const s = q === 'L' ? 1 : -1; gear('ua' + q, add(P['ua' + q], [s * .085, .02, 0]), [1, 0, 0], .055 + .045 * n, 2); } if (!sec) { gear('chest', [0, P.chest[1] + .08, -.15], [0, 0, 1], .13 + .12 * n, 1); G.on('chest', 2).cone([0, P.chest[1] + .08, -.17], [.06 + .06 * n, P.chest[1] + .2 + .1 * n, -.17], .011, .005, H); } },
  muenze(G, P, g, n, r, sec) { for (let i = 0; i < (sec ? 3 : 5 + n * 5); i++) { const a = (i - 4) * .38; G.on('hips', 2).disc(add(P.hips, [Math.sin(a) * .15 * g.b.hip, .03 - (i % 2) * .02, Math.cos(a) * .118]), [Math.sin(a), 0, Math.cos(a)], .024 + .013 * n, .009, H); } for (const q of ['L', 'R']) { const s = q === 'L' ? 1 : -1; for (let i = 0; i < 1 + n * 4; i++) G.on('ua' + q, i % 2 ? 1 : 2).disc(add(P['ua' + q], [s * (.03 + i * .012), .075 + i * .021, 0]), [s * .3, 1, 0], .075 + .015 * n - i * .006, .011, H); } if (!sec) G.on('head', 2).disc(add(P.head, [0, .16, .075]), [0, .35, 1], .028 + .012 * n, .012, H); },
  motte(G, P, g, n, r, sec) { for (const s of [1, -1]) { G.on('head', 2).spike(add(P.head, [s * .035, .18, .03]), [s * .5, 1, .5], .14 + .16 * n, .012, [s * .9, 0, .5]); if (sec) continue; for (let i = 0; i < 2; i++) G.on('chest', i ? 2 : 1).ell([s * (.2 + .13 * n), P.chest[1] + (i ? -.1 : .14) - .02, -.17 - i * .015], [.14 + .15 * n, (i ? .08 : .1) + .08 * n, .011], { rot: [0, s * .35, s * (i ? -.55 : .5)], ...HS }); } for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; G.on('chest', 2).ell([Math.cos(a) * .1, P.neck[1] - .025, Math.sin(a) * .085], [.04 + .014 * n, .032 + .014 * n, .04 + .014 * n], { k: .014 }); } },
  rost(G, P, g, n, r, sec) { for (const q of ['L', 'R']) { const s = q === 'L' ? 1 : -1; const c = add(P['ua' + q], [s * .02, .06, -.09]); G.on('chest', 1).cone(c, add(c, [s * .03, .1 + .16 * n, -.04]), .03, .034, H); G.on('chest', 3).disc(add(c, [s * .03, .11 + .16 * n, -.04]), [0, 1, 0], .024, .02, H); if (sec) continue; for (let i = 0; i < 2 + n * 3; i++) { const d = mir(REST.arm, s); G.on('fa' + q, 2).disc(add(add(P['fa' + q], d, .02 + i * .045), [0, .0, .05 * g.b.armThick]), [0, 0, 1], .016, .016, H); } G.on('sh' + q, 1).box(add(P['sh' + q], [s * .05, -.15, 0]), [.016, .11, .045], { rot: [0, 0, s * .1], ...H }); } if (!sec) for (let i = 0; i < 3 + n * 4; i++) G.on('chest', 2).spike([r.range(-.13, .13), P.chest[1] + r.range(-.02, .2), -.1], [r.range(-.8, .8), r.range(0, .8), -1], .08 + .1 * n, .013); },
  papier(G, P, g, n, r, sec) { for (const s of [1, -1]) { for (let i = 0; i < (sec ? 1 : 2 + Math.round(n * 1.5)); i++) G.on('chest', i % 2 ? 2 : 1).box([s * (.13 + i * .04), P.chest[1] + .2 - i * .06, -.12 - i * .015], [.075 + .07 * n, .035 + .02 * n, .006], { rot: [.2, s * .5, s * (.9 - i * .42)], ...H, rd: .001 }); if (!sec) G.on('hips', s > 0 ? 1 : 2).box(add(P.hips, [s * .1, -.12 - .05 * n, .1]), [.05 + .02 * n, .11 + .07 * n, .007], { rot: [-.16, s * .25, s * .12], ...H, rd: .001 }); } G.on('head', 1).spike(add(P.head, [0, .15, -.02]), [0, 1, -.25], .1 + .18 * n, .075, [0, 0, -.5], { k: .01 }); },
  radio(G, P, g, n, r, sec) { for (const s of [1, -1]) { G.on('head', 1).disc(add(P.head, [s * .095, .08, 0]), [1, 0, 0], .046 + .016 * n, .02, H); G.on('head', 2).cone(add(P.head, [s * .1, .1, 0]), add(P.head, [s * (.13 + .05 * n), .24 + .2 * n, -.03]), .008, .005, H).ell(add(P.head, [s * (.13 + .05 * n), .25 + .2 * n, -.03]), [.017, .017, .017], H); if (!sec) { const c = [s * .083 * g.b.chest, P.chest[1] + .105, .13 * g.b.chest]; G.on('chest', 3).disc(c, [s * .2, 0, 1], .045 + .02 * n, .018, H); G.on('chest', 2).disc(add(c, [0, 0, .014]), [s * .2, 0, 1], .022 + .01 * n, .012, H); } } if (!sec) for (let i = 0; i < 2 + n * 2; i++) G.on('chest', 1).box([0, P.chest[1] + .16 - i * .07, -.14], [.12 + .05 * n, .025, .035], { ...H }); },
  bluete(G, P, g, n, r, sec) { const fl = (b, c, nn, R) => { const u = [nn[1], -nn[0], 0], uu = Math.hypot(...u) > .1 ? norm(u) : [1, 0, 0], v = [nn[1] * uu[2] - nn[2] * uu[1], nn[2] * uu[0] - nn[0] * uu[2], nn[0] * uu[1] - nn[1] * uu[0]]; for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283, d = add(uu.map(x => x * Math.cos(a)), v, Math.sin(a)); G.on(b, 1).spike(add(c, d, R * .3), add(d, nn, .35), R, R * .36, nn, { k: .01 }); } G.on(b, 2).ell(add(c, nn, .012), [R * .3, R * .3, R * .3], H); }; for (const q of sec ? ['L'] : ['L', 'R']) { const s = q === 'L' ? 1 : -1; fl('ua' + q, add(P['ua' + q], [s * .06, .07, 0]), norm([s * .7, .7, .1]), .06 + .06 * n); } if (sec) return; fl('head', add(P.head, [.05, .17, -.03]), norm([.4, .8, -.3]), .04 + .06 * n); for (const q of ['L', 'R']) { const s = q === 'L' ? 1 : -1, T = P['th' + q]; for (let i = 0; i < 5; i++) { const a = i * 1.3, R = .092 * g.b.legThick - i * .006, p = y => add(T, [s * .03 * y + Math.cos(a + y * 3) * R, -.06 - y * .3, Math.sin(a + y * 3) * R]); G.on('th' + q, 2).cone(p(i / 5), p((i + 1) / 5), .012, .012, H); if (n > .5) G.spike(p(i / 5), [Math.cos(a), .3, Math.sin(a)], .05, .009); } } },
  knochen(G, P, g, n, r, sec) { for (const s of [1, -1]) { for (let i = 0; i < (sec ? 2 : 3 + Math.round(n)); i++) { const y = P.chest[1] + .06 - i * .06; let a = [s * .15 * g.b.chest, y, -.04], v = [s * .5, -.1, 1]; G.on(i < 2 ? 'chest' : 'spine', 2).spike(a, v, .16 + .07 * n, .018 + .005 * n, [-s * 2.6, -.2, -.3]); } if (!sec) for (let i = 0; i < 4; i++) G.on('head', 2).spike(add(P.head, [s * (.012 + i * .017), .012 + i * .004, .092 - i * .009]), [0, -1, .2], .035 + .03 * n, .009); } if (!sec) for (const q of ['L', 'R']) { const s = q === 'L' ? 1 : -1; G.on('fa' + q, 2).spike(add(P['fa' + q], [0, 0, 0]), [s * .5, .8, -.3], .1 + .15 * n, .026, [s * .4, .2, 0]); } },
};

// ---------- Menschen (User). Regionen: 0 Haut, 1 Mantel, 2 Haare/Akzent, 3 Hose
export function randomHuman(r, opt = {}) {
  const hue = r.range(0, 360);
  return { human: true, seed: Math.floor(r.f() * 1e9), b: { height: r.range(.94, 1.05), shoulder: r.range(.95, 1.25), chest: r.range(.9, 1.15), waist: r.range(.78, .98), hip: r.range(.9, 1.05), limb: r.range(1.02, 1.12), armThick: r.range(.85, 1.12), legThick: r.range(.85, 1.02), head: 1, hand: 1, headLong: 0, jaw: .5 },
    hair: r.int(7), hairLen: r.range(.6, 1.3), coat: r.int(4), collar: r.range(.3, 1.2), acc: r.int(5), hat: r.chance(.22) ? 1 + r.int(2) : 0,
    face: { brow: r.range(-.2, .6), eyes: r.int(4), mouth: r.int(4), mark: r.int(4), lash: r.chance(.4) }, emblem: 1 + r.int(5), pat: { t: r.int(6), scale: r.range(.8, 1.5), amt: r.range(.4, .9) },
    pal: [[r.pick([24, 22, 28, 18]), r.range(45, 65), r.pick([82, 74, 60, 42, 32])], [hue, r.range(55, 90), r.range(38, 62)], [hue + r.range(90, 270), r.range(60, 95), r.range(45, 70)], [hue + r.range(-60, 60), r.range(35, 60), r.range(16, 32)]], pose: r.int(6), ...opt };
}
export function humanPrims(h) {
  const b = h.b, P = makeRig(b), G = kit(P); G.P = P; const cy = P.chest[1], hd = P.head, c = b.chest;
  muscles(G, P, b, 1, { reg: { torso: h.coat === 3 ? 0 : 2, arm: h.coat === 3 ? 0 : 1, fore: h.coat === 2 || h.coat === 3 ? 0 : 1, hand: 0, leg: 3, shin: 3, foot: 1 } });
  G.on('neck', 0).cone(add(P.neck, [0, -.02, .004]), add(hd, [0, .03, .002]), .058, .054, { k: .01 });
  G.on('head', 0).ell(add(hd, [0, .098, .0]), [.08, .1, .092], { k: .02 }).ell(add(hd, [0, .038, .03]), [.055, .052, .056], { k: .025 }).cone(add(hd, [0, .095, .088]), add(hd, [0, .064, .106]), .008, .013, { k: .012 });
  for (const s of [1, -1]) G.on('head', 0).ell(add(hd, [s * .081, .08, -.005]), [.013, .026, .018], { k: .008 });
  // Haare
  const L = h.hairLen, R = RNG(h.seed + 3); G.on('head', 2);
  if (!h.hat) {
    G.ell(add(hd, [0, .13, -.022]), [.092, .09, .095], { k: .012 });
    if (h.hair === 0) for (let i = 0; i < 4; i++) G.ell(add(hd, [0, .185 + i * .012, .075 - i * .045]), [.075 - i * .004, .045, .05], { k: .025 }); // Tolle
    if (h.hair === 1) for (let i = 0; i < 9; i++) { const a = -1.3 + i * .32; G.spike(add(hd, [Math.sin(a) * .07, .15 + Math.cos(a) * .04, R.range(-.04, .03)]), [Math.sin(a) * 1.1, 1, R.range(-.6, .2)], .12 + .1 * L, .036, [R.range(-.5, .5), 0, -.4]); }
    if (h.hair === 2) for (let i = 0; i < 6; i++) G.on(i > 2 ? 'neck' : 'head', 2).cone(add(hd, [(i % 3 - 1) * .055, .1, -.08]), add(hd, [(i % 3 - 1) * .1, -.12 - .14 * L, -.1]), .042, .012, { k: .015 }); // lang
    if (h.hair === 3) for (let i = 0; i < 3; i++) for (const s of [1, -1]) G.ell(add(hd, [s * (.062 + i * .01), .17 - i * .05, .045 - i * .05]), [.034, .034, .034], { k: .006 }); // Locken
    if (h.hair === 4) for (let i = 0; i < 6; i++) G.spike(add(hd, [0, .19 - Math.max(0, i - 2) * .028, .06 - i * .034]), [0, 1, -.1 - i * .2], .1 + .1 * L, .03, [0, 0, -.8]); // Kamm
    if (h.hair === 5) { G.cone(add(hd, [0, .17, -.08]), add(hd, [0, .19, -.15]), .03, .035, { k: .02 }); for (let i = 0; i < 4; i++) G.cone(add(hd, [0, .19 - i * .075, -.15 - Math.sin(i) * .03]), add(hd, [0, .115 - i * .075, -.16 - Math.sin(i + 1) * .03]), .035 - i * .006, .03 - i * .006, { k: .01 }); for (const s of [1, -1]) G.cone(add(hd, [s * .05, .17, .07]), add(hd, [s * .085, .04, .06]), .02, .006, { k: .01 }); }
    if (h.hair === 6) for (const s of [1, -1]) { G.ell(add(hd, [s * .075, .11, -.02]), [.04, .09 * L, .07], { k: .015 }); G.cone(add(hd, [0, .2, .05]), add(hd, [s * .09, .1, .07]), .022, .012, { k: .01 }); }
  } else {
    G.ell(add(hd, [0, .1, -.03]), [.09, .075, .09], { k: .012 });
    if (h.hat === 1) { G.on('head', 1).ell(add(hd, [0, .165, -.012]), [.1, .075, .105], { k: .006 }).disc(add(hd, [0, .148, .1]), [0, 1, .15], .072, .01, H); G.on('head', 2).disc(add(hd, [0, .175, .09]), [0, .1, 1], .02, .01, H); }
    else { G.on('head', 1).disc(add(hd, [0, .15, 0]), [.08, 1, .1], .165, .01, H).cone(add(hd, [0, .15, 0]), add(hd, [0, .23, -.01]), .092, .08, { k: .01 }); G.on('head', 2).disc(add(hd, [0, .172, 0]), [.08, 1, .1], .098, .016, H); }
  }
  // Mantel
  const w = b.waist;
  if (h.coat !== 3) {
    for (const s of [1, -1]) {
      G.on('chest', 1).ell([s * .112 * c, cy + .075, .03], [.1 * c, .19, .124 * c], { k: .012 }).ell([s * .11, cy + .2, -.02], [.09, .045, .08], { k: .02 });
      G.on('spine', 1).ell([s * .075 * w, P.spine[1] + .07, .012], [.065 * w, .15, .105 * w], { k: .012 });
      if (h.collar > .02) { G.on('chest', 1).cone([s * .075, P.neck[1] - .03, .055], [s * .085, P.neck[1] + .05 + .06 * h.collar, .02], .026, .016, { k: .01 }).cone([s * .085, P.neck[1] - .02, .0], [s * .095, P.neck[1] + .04 + .06 * h.collar, -.05], .028, .016, { k: .02 }); }
      const f = s > 0 ? 'fl' : 'fr';
      if (h.coat !== 2) { G.on('hips', 1).ell(add(P.hips, [s * .075, .02, -.035]), [.085, .09, .085], { k: .012 }); G.on(f + 1, 1).box(add(P[f + 1], [s * .03, -.15, -.025]), [.085, .19, .014], { rot: [.2, s * -.5, s * .1], ...H }); if (h.coat === 0) G.on(f + 2, 1).box(add(P[f + 2], [s * .045, -.12, -.03]), [.1, .17, .012], { rot: [.22, s * -.5, s * .15], ...H }); }
    }
    G.on('chest', 1).ell([0, cy + .08, -.07], [.17 * c, .18, .075 * c], { k: .01 }); G.on('spine', 1).ell([0, P.spine[1] + .06, -.05], [.12 * w, .15, .07], { k: .02 });
  }
  G.on('hips', 2).ell(add(P.hips, [0, .075, 0]), [.128 * b.hip, .022, .108], { k: .005 }).disc(add(P.hips, [0, .075, .107]), [0, 0, 1], .028, .012, H);
  if (h.acc === 1) for (const s of [1, -1]) G.on('ua' + (s > 0 ? 'L' : 'R'), 2).ell(add(P['ua' + (s > 0 ? 'L' : 'R')], [s * .03, .05, 0]), [.09, .05, .085], { k: .006, rot: [0, 0, -s * .4] });
  if (h.acc === 2) for (let i = 0; i < 7; i++) { const a = -1.2 + i * .4; G.on('chest', 2).ell([Math.sin(a) * .075, P.neck[1] - .045 - Math.cos(a) * .035, .1 + Math.cos(a) * .035], [.014, .014, .014], H); }
  if (h.acc === 3) for (const q of ['L', 'R']) { const s = q === 'L' ? 1 : -1, d = mir(REST.arm, s); G.on('fa' + q, 2).disc(add(P['fa' + q], d, .22), d, .055, .024, H); }
  if (h.acc === 4) for (const s of [1, -1]) G.on('head', 2).ell(add(hd, [s * .085, .045, 0]), [.012, .022, .012], H);
  return G;
}
// Einzelner Unterarm mit Faust, zeigt nach +z: für Schlaghagel
export function fistPrims(g) {
  const G = kit({}), a = g.form === 0 ? 1.25 : g.b.armThick, f = g.f, k = b => ({ k: b });
  G.on('hips', 0).cone([0, 0, -.32], [0, 0, 0], .05 * a, .038 * a, k(.02)); G.on('hips', g.form ? 1 : 0).ell([0, 0, .06], [.06 * a, .056 * a, .062 * a], k(.03));
  if (g.form) { for (let i = 0; i < 4; i++) G.ell([(i - 1.5) * .028 * a, -.01, .11], [.017 * a, .026 * a, .02 * a], k(.01)); G.cone([0, 0, -.18], [0, 0, -.03], .053 * a, .05 * a + .018 * f.cuff, k(.006)); G.on('hips', 2).disc([0, 0, -.02], [0, 0, 1], .055 * a + .024 * f.cuff, .012, H); if (f.cuff > .6) G.spike([0, .04, -.1], [0, 1, -.7], .16 * f.cuff, .024); }
  return G;
}
