// The whole game without a single pixel: page, folds, scoring, blots, plates. Runs in the browser and in Node (tools/bot.mjs).
import { rand, pick, shuffle, clamp, hash } from './util.js';
import { KIND, SEEN, WELL, LAW, PAPER, NEED, PIG, BLACK } from './content.js';

export const W = 10, H = 14; // page size. Origin in the middle, y points up.
export const SESSIONS = 7, PLATES = 3;
const BASE = [400, 900, 1500, 2600, 4000, 6000, 9000, 13000, 17500, 23000, 30000, 37000, 47000, 60000, 67000, 88000, 110000, 126000, 160000, 195000, 235000];
const LAWS = ['pins', 'holes', 'candle', 'eye', 'ruler', 'flood', 'silent'];

export const plateNo = S => (S.session - 1) * PLATES + S.plate - 1;
export function targetOf(S) { const i = plateNo(S), t = i < BASE.length ? BASE[i] : BASE[BASE.length - 1] * 1.75 ** (i - BASE.length + 1), k = t * (PAPER[S.paper].target || 1) * (1 + .3 * S.fever); const m = 10 ** Math.max(1, Math.floor(Math.log10(k)) - 1); return Math.round(k / m) * m; }
/** Sum of a fixed number over paper and all answers. */
export function stat(S, k) { let v = PAPER[S.paper].stat?.[k] || 0; for (const p of S.seen) v += SEEN[p.id].stat?.[k] || 0; return v; }
export const reach = S => .6 * (1 + stat(S, 'reach'));
export const pageCount = S => 11 + stat(S, 'count');
export const slots = S => 5 + (PAPER[S.paper].stat?.slots || 0);

let uid = 1;
const drop = (s, p, more) => ({ s, p, v: KIND[s].v, ...more });
export function newRun({ seed = (Math.random() * 2 ** 31) | 0, paper = 'plate', fever = 0, open = null, daily = null } = {}) {
  const S = { v: 1, seed, rng: hash(seed + ':' + paper + fever), paper, fever, daily, session: 1, plate: 1, gold: 4, well: [], bag: [], seen: [], slots: 5, blots: [], stains: [], creases: [], pins: [], holes: [], score: 0, target: 0, folds: 0, law: null, laws: [], burn: 0, look: 0, turns: 0, offer: null, open: open || Object.keys(NEED).concat(Object.keys(SEEN), Object.keys(WELL)),
    stats: { folds: 0, burst: 0, meet: 0, best: 0, total: 0, dead: 0, soaks: 0, voids: 0, eclipses: 0, gold: 0, colour: { 1: 0, 2: 0, 4: 0 }, plates: 0, time: 0 }, over: false };
  S.slots = slots(S); S.laws = shuffle(S, LAWS.slice()).slice(0, SESSIONS - 1); for (const p of PIG) for (const s of ['beetle', 'beetle', 'beetle', 'moth', 'carp', 'snail']) S.well.push(drop(s, p));
  if (PAPER[paper].gild) shuffle(S, S.well).slice(0, PAPER[paper].gild).forEach(b => b.g = 1);
  if (PAPER[paper].fever) S.seen.push({ id: pick(S, Object.keys(SEEN).filter(i => SEEN[i].rar === 3 && i !== 'myself')), n: 0 });
  startPlate(S); return S;
}

// ---------------------------------------------------------------- plate
export function startPlate(S) {
  S.score = 0; S.target = targetOf(S); S.folds = 7 + stat(S, 'folds'); S.creases = []; S.stains = []; S.blots = []; S.pins = []; S.holes = []; S.burn = 0; S.turns = 0; S.offer = null; S.n0 = S.folds;
  S.law = S.plate === PLATES ? (S.session === SESSIONS ? 'examiner' : S.laws[(S.session - 1) % S.laws.length]) : null;
  const a = () => (rand(S) - .5) * 2;
  if (S.law === 'pins') { const s = rand(S) < .5 ? 1 : -1; S.pins = [[-3.4 + a() * .7, s * (4.6 + a() * 1.2)], [3.2 + a() * .8, s * (5 + a())]]; }
  if (S.law === 'holes') S.holes = [[-2.4 + a() * .7, 3.6 + a(), 1.5], [2.5 + a() * .7, .2 + a(), 1.7], [-1.6 + a() * .7, -4 + a(), 1.45]];
  if (S.law === 'eye') S.look = pick(S, PIG);
  S.bag = [];
  if (S.law === 'examiner') for (const x of [-2.1, 2.1]) S.blots.push(blot(S, drop('eye', 7), x, 1.6));
  const n = pageCount(S) - S.blots.length; for (let i = 0; i < n; i++) spawn(S);
  for (let i = 0; i < voids(S); i++) spawn(S, drop('void', BLACK));
}
const voids = S => (S.session >= 6 ? 3 : S.session >= 4 ? 2 : S.session >= 2 ? 1 : 0) + (PAPER[S.paper].voids || 0) + (S.fever >= 3 ? 1 : 0);
const blot = (S, d, x, y) => ({ id: uid++ + Math.floor(rand(S) * 1e6) * 1e4, s: d.s, p: d.p, v: Math.max(1, d.v - (d.s === 'eye' ? 0 : stat(S, 'cheap'))), g: d.g || 0, x, y, a: rand(S) * 6.283, r: KIND[d.s].r });
function draw(S) { if (!S.bag.length) S.bag = shuffle(S, S.well.map((_, i) => i)); return S.well[S.bag.pop()] || S.well[0]; }
export function inHole(S, x, y, pad = 0) { for (const h of S.holes) if (Math.hypot(x - h[0], y - h[1]) < h[2] + pad) return true; return false; }
const lim = S => [W / 2 - .85 - S.burn, H / 2 - .85 - S.burn];
function spot(S) { const [lx, ly] = lim(S); let best = null, bd = -1; for (let i = 0; i < 26; i++) { const x = (rand(S) * 2 - 1) * lx, y = (rand(S) * 2 - 1) * ly; if (inHole(S, x, y, .4)) continue; let d = 9; for (const b of S.blots) d = Math.min(d, Math.hypot(b.x - x, b.y - y) - (b.r - .8)); for (const p of S.pins) d = Math.min(d, Math.hypot(p[0] - x, p[1] - y) + .6); if (d > 2.1 && rand(S) < .5) return [x, y]; if (d > bd) { bd = d; best = [x, y]; } } return best || [0, 0]; }
export function spawn(S, d) { const [x, y] = spot(S), b = blot(S, d || draw(S), x, y); S.blots.push(b); return b; }

// ---------------------------------------------------------------- fold
/** Crease for "pull the paper from A to B": n points to the side that is lifted, points with dot(p, n) > c are on the flap. */
export function crease(ax, ay, bx, by) { const dx = ax - bx, dy = ay - by, l = Math.hypot(dx, dy) || 1e-6, nx = dx / l, ny = dy / l; return { nx, ny, c: (ax + bx) / 2 * nx + (ay + by) / 2 * ny }; }
/** The Proper Plate only allows upright and level creases. */
export function straighten(k, ax, ay) { const v = Math.abs(k.nx) > Math.abs(k.ny), l = (ax * k.nx + ay * k.ny - k.c) * 2, nx = v ? Math.sign(k.nx) : 0, ny = v ? 0 : Math.sign(k.ny); return { nx, ny, c: ax * nx + ay * ny - l / 2 }; }
export const side = (k, x, y) => x * k.nx + y * k.ny - k.c;
export const mirror = (k, x, y) => { const d = 2 * side(k, x, y); return [x - d * k.nx, y - d * k.ny]; };
/** Both ends of a line on the page, or null if it misses the page. */
export function ends(k) { const P = [[-W / 2, -H / 2], [W / 2, -H / 2], [W / 2, H / 2], [-W / 2, H / 2]], o = []; for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4], u = side(k, ...a), v = side(k, ...b); if (u > 0 !== v > 0) { const t = u / (u - v); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return o.length === 2 ? o : null; }
const cross = (a, b) => { if (!a || !b) return false; const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return o(a[0], a[1], b[0]) * o(a[0], a[1], b[1]) < 0 && o(b[0], b[1], a[0]) * o(b[0], b[1], a[1]) < 0; };

/** What would meet if the page were folded like this? No randomness, changes nothing. */
export function look(S, k) {
  const f = { nx: k.nx, ny: k.ny, c: k.c, contacts: [], soaks: [], caught: [], swallowed: [], burst: new Set(), tones: 0, lonely: 0, crossings: 0, blocked: null };
  for (const p of S.pins) if (side(k, p[0], p[1]) > -.15) { f.blocked = p; }
  const E = ends(k); if (!E) f.blocked = f.blocked || [0, 0]; f.crossings = S.creases.filter(o => cross(E, ends(o))).length;
  const up = [], down = []; for (const b of S.blots) (side(k, b.x, b.y) > 0 ? up : down).push(b);
  const R = reach(S), met = new Set(), eaten = new Set(), wolf = stat(S, 'wolf');
  for (const a of up) { const [mx, my] = mirror(k, a.x, a.y); if (inHole(S, a.x, a.y) || inHole(S, mx, my)) continue;
    for (const b of down) { const d = Math.hypot(b.x - mx, b.y - my), q = a.r + b.r; if (d > R * q || inHole(S, b.x, b.y)) continue;
      const wild = a.s === 'mask' || b.s === 'mask', dark = (a.p === BLACK) + (b.p === BLACK);
      const c = { a, b, x: (mx + b.x) / 2, y: (my + b.y) / 2, d, dead: d < .24 * q, depth: Math.abs(side(k, b.x, b.y)), tone: wild || (a.p & b.p) > 0, kin: wild || a.s === b.s, dark };
      met.add(a); met.add(b); if (dark === 1 && !wolf) { const v = a.p === BLACK ? b : a; if (v.s !== 'eye') { eaten.add(v); f.swallowed.push({ v, by: v === a ? b : a, c }); } continue; } f.contacts.push(c); } }
  f.contacts = f.contacts.filter(c => !eaten.has(c.a) && !eaten.has(c.b)).sort((p, q) => p.depth - q.depth);
  for (const c of f.contacts) for (const b of [c.a, c.b]) f.burst.add(b);
  // spiders and the web answer pull in neighbours on the same side
  const grab = (b, rad, max) => { const near = S.blots.filter(o => !met.has(o) && !f.burst.has(o) && o.p !== BLACK && o.s !== 'eye' && side(k, o.x, o.y) > 0 === side(k, b.x, b.y) > 0).map(o => [Math.hypot(o.x - b.x, o.y - b.y), o]).filter(o => o[0] < rad).sort((p, q) => p[0] - q[0]).slice(0, max); for (const [, o] of near) { f.burst.add(o); f.caught.push({ b: o, by: b }); } };
  const web = stat(S, 'web'); for (const b of [...f.burst]) { if (b.s === 'spider') grab(b, 2.9, 3); if (web && b.p !== BLACK) grab(b, 2.9, 1); }
  // single blots landing in wet ink on the other side
  const any = stat(S, 'anywet'); for (const b of S.blots) { if (f.burst.has(b) || met.has(b) || b.p === BLACK || b.s === 'eye') continue; const [mx, my] = mirror(k, b.x, b.y), up1 = side(k, b.x, b.y) > 0; if (inHole(S, mx, my) || inHole(S, b.x, b.y)) continue;
    const s = S.stains.find(s => s.w > 0 && ((s.p & b.p) || b.s === 'mask' || (any && s.p !== 1 && s.p !== 2 && s.p !== 4)) && side(k, s.x, s.y) > 0 !== up1 && Math.hypot(s.x - mx, s.y - my) < s.r + b.r * .15); if (s) { f.soaks.push({ b, s, x: up1 ? mx : b.x, y: up1 ? my : b.y }); f.burst.add(b); } else if (up1) f.lonely++; }
  for (const b of f.burst) if (b.p !== BLACK) f.tones |= b.p; f.valid = !f.blocked && f.contacts.length + f.soaks.length + f.swallowed.length > 0; f.any = !f.blocked;
  return f;
}

/** Turns a fold into points, step by step, so the screen can show every step. Changes nothing. */
export function score(S, f) {
  let ink = 0, mult = 0; const steps = [], deaf = S.law === 'silent' && S.creases.length % 2 === 1, counted = new Set();
  const seen = S.seen.map((p, i) => { let j = i; while (j >= 0 && SEEN[S.seen[j].id].copy) j--; return j >= 0 ? { p: S.seen[j], def: SEEN[S.seen[j].id], i } : null; }).filter(Boolean);
  const add = (o, type, more) => { if (!o) return; if (o.ink) ink += o.ink; if (o.mult) mult += o.mult; if (o.x) mult *= o.x; ink = Math.round(ink); mult = Math.round(mult * 100) / 100; steps.push({ type, ink: o.ink || 0, mult: o.mult || 0, x: o.x || 0, I: ink, M: mult, ...more }); };
  const each = (hook, ...a) => { if (!deaf) for (const { p, def, i } of seen) if (def[hook]) add(def[hook](...a, S, p), 'seen', { i, at: a[0] }); };
  const worth = b => S.law === 'eye' && b.p === S.look ? 0 : b.v;
  const one = (b) => { if (counted.has(b)) return; counted.add(b); if (b.p === BLACK) return; if (b.g) add({ x: 1.4 }, 'gold', { b }); if (b.s === 'moth') add({ mult: 3 }, 'kind', { b }); if (b.s === 'firefly') add({ x: 1.5 }, 'kind', { b }); each('blot', b); };
  const note = stat(S, 'note'), wolf = stat(S, 'wolf');
  f.contacts.forEach((c, i) => {
    let times = 1 + (c.a.s === 'heron' || c.b.s === 'heron' ? 1 : 0); if (!deaf) for (const { def } of seen) if (def.twice?.(c, i, S)) times++;
    for (let t = 0; t < times; t++) {
      if (c.dark === 2) add({ x: stat(S, 'eclipse') ? 5 : 2, mult: mult ? 0 : 1 }, 'eclipse', { c });
      else if (c.dark && wolf) add({ ink: 30 + (c.a.p === BLACK ? c.b : c.a).v, mult: 3 }, 'wolf', { c });
      else { add({ ink: worth(c.a) + worth(c.b), mult: 1 + (c.tone ? 2 : 0) + (c.kin ? 2 : 0) + (c.tone && c.kin ? 1 : 0) + note }, 'meet', { c, again: t > 0, what: c.a.s === 'eye' && c.b.s === 'eye' ? 'Eye to eye' : c.tone && c.kin ? 'Twins' : c.tone ? 'Same colour' : c.kin ? 'Same kind' : 'Meeting' }); if (c.dead) add({ mult: 2 }, 'dead', { c }); }
      each('contact', c); if (c.a.s === 'eye' && c.b.s === 'eye') add({ x: 3 }, 'eyes', { c });
    } one(c.a); one(c.b);
  });
  for (const o of f.caught) { add({ ink: worth(o.b), mult: 1 }, 'caught', { o }); one(o.b); }
  for (const o of f.soaks) { add({ ink: worth(o.b) + 4, mult: 1 }, 'soak', { o }); if (!deaf) each('soak', o); one(o.b); }
  if (steps.length) { if (!deaf) each('fold', f); if (stat(S, 'graph')) { const st = Math.max(Math.abs(f.nx), Math.abs(f.ny)) > .996; add({ x: st ? 1.5 : .8 }, 'paper', {}); } if (S.law === 'examiner' && !steps.some(s => s.type === 'eyes')) add({ x: .5 }, 'law', {}); }
  return { ink, mult, total: Math.round(ink * mult), steps, deaf };
}

/** Press the page: score, burst, stain, count down. Returns everything the screen needs to act it out. */
export function press(S, k) {
  const f = look(S, k); if (!f.any) return null; const r = score(S, f), wetMore = stat(S, 'wet'), flood = S.law === 'flood', made = [];
  if (!r.deaf) S.seen.forEach(p => SEEN[p.id].after?.(f, S, p));
  for (const s of S.stains) s.w = Math.max(0, s.w - 1);
  const stain = (b, p, rad, w) => { for (const [x, y] of [[b.x, b.y], mirror(k, b.x, b.y)]) if (Math.abs(x) < W / 2 && Math.abs(y) < H / 2 && !flood) { const s = { x, y, r: rad, p, w: w + wetMore }; S.stains.push(s); made.push(s); } };
  // wet puddles print themselves onto the other side
  for (const s of S.stains.slice()) if (s.w > 0 && !made.includes(s)) { const [x, y] = mirror(k, s.x, s.y); if (Math.abs(x) < W / 2 && Math.abs(y) < H / 2 && !S.stains.some(o => o.w > 0 && o.p === s.p && Math.hypot(o.x - x, o.y - y) < .6)) S.stains.push({ x, y, r: s.r * .86, p: s.p, w: s.w }); }
  const mixP = new Map(); for (const c of f.contacts) if (!c.dark) { const p = (c.a.p | c.b.p) & 7; mixP.set(c.a, p); mixP.set(c.b, p); }
  const gone = [...f.burst].filter(b => b.s !== 'eye'); for (const b of gone) { const j = b.s === 'jelly'; if (b.p !== BLACK) stain(b, mixP.get(b) || b.p, j ? 1.9 : 1.05, j ? 4 : 2); }
  for (const o of f.swallowed) { o.by.r = Math.min(1.35, o.by.r + .12); gone.push(o.v); }
  S.blots = S.blots.filter(b => !gone.includes(b)); S.stains = S.stains.filter(s => s.w > 0 || made.includes(s)).slice(-40);
  const T = S.stats; T.folds++; T.burst += gone.length; T.meet = Math.max(T.meet, f.contacts.length); T.best = Math.max(T.best, r.total); T.total += r.total; T.dead += f.contacts.filter(c => c.dead).length; T.soaks += f.soaks.length; T.voids += f.contacts.some(c => c.dark) || f.swallowed.length ? 1 : 0; T.eclipses += f.contacts.filter(c => c.dark === 2).length; for (const b of gone) { if (b.g) T.gold++; for (const p of PIG) if (b.p & p && b.p !== BLACK) T.colour[p]++; } T.maxBurst = Math.max(T.maxBurst || 0, gone.length);
  S.score += r.total; S.folds--; S.creases.push({ nx: k.nx, ny: k.ny, c: k.c });
  return { f, r, gone, won: S.score >= S.target, lost: S.score < S.target && S.folds <= 0 };
}

/** After a fold everything left on the page moves, then new blots drip in. Returns what happened. */
export function live(S) {
  const [lx, ly] = lim(S), moves = [], born = [], lost = [], ate = [], still = stat(S, 'still'), last = S.creases[S.creases.length - 1]; S.turns++;
  const burn = (S.law === 'candle' ? .34 : 0) + stat(S, 'burn'); if (burn) S.burn = Math.min(3, S.burn + burn);
  const go = (b, x, y) => { const [LX, LY] = lim(S); const X = clamp(x, -LX, LX), Y = clamp(y, -LY, LY), from = [b.x, b.y]; if (Math.hypot(X - b.x, Y - b.y) < .05) return; b.a = Math.atan2(Y - b.y, X - b.x) - Math.PI / 2; b.x = X; b.y = Y; moves.push({ b, from }); };
  for (const b of S.blots.slice()) {
    if (!S.blots.includes(b)) continue; const f = b.a + Math.PI / 2;
    if (b.s === 'hare' && S.blots.length < pageCount(S) + 4) { const [x, y] = spot(S), n = { ...blot(S, b, b.x, b.y), v: b.v, a: b.a + 2 }; S.blots.push(n); born.push(n); n.from = b.id; go(n, clamp(x, b.x - 3, b.x + 3), clamp(y, b.y - 3, b.y + 3)); }
    if (still || b.fresh) continue;
    if (b.s === 'beetle' || b.s === 'spider' || b.s === 'mask' || b.s === 'hare' || b.s === 'jelly') { let a = f + (rand(S) - .5) * .9; const d = b.s === 'beetle' ? 1.7 : 1.2; if (Math.abs(b.x + Math.cos(a) * d) > lx || Math.abs(b.y + Math.sin(a) * d) > ly) a += Math.PI * (.6 + rand(S) * .8); go(b, b.x + Math.cos(a) * d, b.y + Math.sin(a) * d); }
    else if (b.s === 'moth' && last) { const d = side(last, b.x, b.y), t = clamp(Math.abs(d) - .9, 0, 2.2) * Math.sign(d); go(b, b.x - last.nx * t + (rand(S) - .5), b.y - last.ny * t + (rand(S) - .5)); }
    else if (b.s === 'carp' || b.s === 'heron' || b.s === 'firefly') { const puddle = b.s === 'carp' && S.stains.filter(s => s.w > 0 && Math.hypot(s.x - b.x, s.y - b.y) < 4).sort((p, q) => Math.hypot(p.x - b.x, p.y - b.y) - Math.hypot(q.x - b.x, q.y - b.y))[0]; const a = puddle ? Math.atan2(puddle.y - b.y, puddle.x - b.x) : f + (rand(S) - .5) * 1.6, d = puddle ? Math.min(2.6, Math.hypot(puddle.x - b.x, puddle.y - b.y)) : 1.8; go(b, b.x + Math.cos(a) * d, b.y + Math.sin(a) * d); if (b.s === 'carp') { const s = S.stains.find(s => s.w > 0 && Math.hypot(s.x - b.x, s.y - b.y) < s.r); if (s) { b.v += 6; b.r = Math.min(1.25, b.r + .06); ate.push({ b, ink: 6 }); } } }
    else if (b.s === 'snail') { const a = f + (rand(S) - .5) * .7; S.stains.push({ x: b.x, y: b.y, r: .72, p: b.p, w: 2, trail: 1 }); go(b, b.x + Math.cos(a) * .9, b.y + Math.sin(a) * .9); }
    else if (b.s === 'toad') { const [x, y] = spot(S); go(b, x, y); }
    else if (b.s === 'crow') { const v = S.blots.filter(o => o !== b && o.v <= b.v && o.p !== BLACK && o.s !== 'eye' && Math.hypot(o.x - b.x, o.y - b.y) < 3.4).sort((p, q) => Math.hypot(p.x - b.x, p.y - b.y) - Math.hypot(q.x - b.x, q.y - b.y))[0]; if (v) { S.blots.splice(S.blots.indexOf(v), 1); go(b, v.x, v.y); b.v += v.v; b.r = Math.min(1.3, b.r + .1); ate.push({ b, v, ink: v.v }); } else go(b, b.x + (rand(S) - .5) * 3, b.y + (rand(S) - .5) * 3); }
    else if (b.s === 'void') { const v = S.blots.filter(o => o !== b && o.s !== 'eye').sort((p, q) => Math.hypot(p.x - b.x, p.y - b.y) - Math.hypot(q.x - b.x, q.y - b.y))[0]; if (v) { const d = Math.hypot(v.x - b.x, v.y - b.y), t = Math.min(1, Math.max(0, d - 1.6)); go(b, b.x + (v.x - b.x) / d * t, b.y + (v.y - b.y) / d * t); } }
    else if (b.s === 'eye') { const a = f + (rand(S) - .5) * 2.4; go(b, clamp(b.x + Math.cos(a) * 2, -3.3, 3.3), clamp(b.y + Math.sin(a) * 2, -5.2, 5.2)); }
    if (S.law === 'flood' && S.blots.includes(b)) { const m = moves.find(m => m.b === b), from = m ? m.from : [b.x, b.y]; b.y -= 1.9; if (b.y < -ly) b.y += ly * 2 - .4; if (!m) moves.push({ b, from }); if (from[1] < b.y - 4) moves.find(m => m.b === b).wrap = 1; }
  }
  if (S.burn) for (const b of S.blots.slice()) if (Math.abs(b.x) > W / 2 - S.burn - .1 || Math.abs(b.y) > H / 2 - S.burn - .1) { if (b.s === 'eye' || b.s === 'void') go(b, b.x, b.y); else { S.blots.splice(S.blots.indexOf(b), 1); lost.push(b); } }
  settle(S, moves); if (S.law === 'eye') S.look = PIG[(PIG.indexOf(S.look) + 1 + Math.floor(rand(S) * 2)) % 3];
  if (stat(S, 'saint')) { const c = S.blots.filter(b => !b.g && b.p !== BLACK && b.s !== 'eye'); if (c.length) { const b = pick(S, c); b.g = 1; ate.push({ b, gold: 1 }); } }
  const area = 1 - S.burn * (2 / W + 2 / H) * .8; for (let n = Math.round(pageCount(S) * area) - S.blots.filter(b => b.s !== 'void').length; n > 0; n--) born.push(spawn(S)); if (S.blots.filter(b => b.s === 'void').length < voids(S) && rand(S) < .5) born.push(spawn(S, drop('void', BLACK)));
  return { moves, born, lost, ate };
}
/** Nobody stands on anybody. */
function settle(S, moves) { const [lx, ly] = lim(S), start = new Map(S.blots.map(b => [b, [b.x, b.y]])); for (let n = 0; n < 14; n++) { let ok = true; for (let i = 0; i < S.blots.length; i++) for (let j = i + 1; j < S.blots.length; j++) { const a = S.blots[i], b = S.blots[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, m = (a.r + b.r) * .98; if (d < m) { ok = false; const t = (m - d) / 2 / d; a.x -= dx * t; a.y -= dy * t; b.x += dx * t; b.y += dy * t; } } for (const b of S.blots) { b.x = clamp(b.x, -lx, lx); b.y = clamp(b.y, -ly, ly); for (const h of S.holes) { const dx = b.x - h[0], dy = b.y - h[1], d = Math.hypot(dx, dy) || .01, m = h[2] + .5; if (d < m) { b.x = h[0] + dx / d * m; b.y = h[1] + dy / d * m; ok = false; } } } if (ok) break; } for (const [b, p] of start) if (Math.hypot(p[0] - b.x, p[1] - b.y) > .02 && !moves.some(m => m.b === b)) moves.push({ b, from: p }); }

// ---------------------------------------------------------------- what do you see?
export const pay = S => ({ base: S.plate === PLATES ? 5 : 3, left: Math.ceil(S.folds / 2), extra: stat(S, 'pay') });
export function finishPlate(S) { const p = pay(S); p.sum = p.base + p.left + p.extra; S.gold += p.sum; S.stats.plates++; for (const s of S.seen) if (s.id === 'door' && S.folds >= 2) s.n++; S.turnCost = 2; offer(S); return p; }
export function offer(S) {
  const open = id => S.open.includes(id), have = new Set(S.seen.map(s => s.id)), out = [], boss = S.plate === PLATES;
  const ids = Object.keys(SEEN).filter(i => open(i) && !have.has(i)), roll = (rar) => { const c = ids.filter(i => SEEN[i].rar === rar && !out.some(o => o.id === i)); return c.length ? pick(S, c) : null; };
  const seen = () => { const r = rand(S) * (boss ? .75 : 1), id = roll(r < .07 + S.session * .012 ? 3 : r < .42 + S.session * .02 ? 2 : 1) || roll(1) || roll(2) || roll(3); if (id) out.push({ t: 'seen', id }); };
  seen(); seen(); if (rand(S) < .72) { const w = Object.keys(WELL).filter(i => open(i) || !NEED[i]), kinds = w.filter(i => KIND[i] && i !== 'beetle'), rest = w.filter(i => !KIND[i]); if (rand(S) < .62) { const id = pick(S, kinds); out.push({ t: 'well', id, p: rand(S) < .5 ? 0 : pick(S, PIG) }); } else out.push({ t: 'well', id: pick(S, rest) }); } else seen();
  S.offer = shuffle(S, out); S.free = 1; return S.offer;
}
export const price = o => o.t === 'well' ? 3 : [0, 4, 6, 9][SEEN[o.id].rar];
export const costOf = (S, o) => S.free > 0 ? 0 : price(o);
export function turnPlate(S) { if (S.gold < S.turnCost) return false; const f = S.free; S.gold -= S.turnCost; S.turnCost++; offer(S); S.free = f; return true; }
export const sellFor = s => Math.max(1, Math.floor(price({ t: 'seen', id: s.id }) / 2));
export function forget(S, i) { const s = S.seen.splice(i, 1)[0]; S.gold += sellFor(s); return s; }
export function answer(S, i) {
  const o = S.offer[i], c = costOf(S, o); if (o.taken || S.gold < c) return false; if (o.t === 'seen' && S.seen.length >= S.slots) return 'full';
  S.gold -= c; if (S.free > 0) S.free--; o.taken = 1;
  if (o.t === 'seen') S.seen.push({ id: o.id, n: 0 });
  else if (KIND[o.id]) for (let n = 0; n < 3; n++) S.well.push(drop(o.id, o.p || PIG[n]));
  else if (o.id === 'gild') shuffle(S, S.well.filter(b => !b.g)).slice(0, 3).forEach(b => b.g = 1);
  else if (o.id === 'less') { const w = S.well.slice().sort((a, b) => (a.v + (a.g ? 20 : 0)) - (b.v + (b.g ? 20 : 0))).slice(0, 4); if (S.well.length > 9) S.well = S.well.filter(b => !w.includes(b)); }
  else if (o.id === 'swell') { const n = {}; for (const b of S.well) n[b.s] = (n[b.s] || 0) + 1; const top = Object.keys(n).sort((a, b) => n[b] - n[a])[0]; for (const b of S.well) if (b.s === top) b.v += 4; }
  else { const p = { red: 1, blue: 2, yellow: 4 }[o.id]; shuffle(S, S.well.filter(b => b.p !== p)).slice(0, 5).forEach(b => b.p = p); }
  return true;
}
export function nextPlate(S) { if (++S.plate > PLATES) { S.plate = 1; S.session++; } startPlate(S); }
export const finished = S => S.session === SESSIONS && S.plate === PLATES;
/** Keeps loaded games from handing out ids that are already taken. */
export function wake(S) { for (const b of S.blots) uid = Math.max(uid, b.id + 1); return S; }
