// Brings the rules to life: the folding hand, moving blots, light under the paper. Everything that changes every frame.
import { Renderer, kindNo, PAPERS, PIG_CSS } from './render.js';
import * as Q from './rules.js';
import { KIND, BLACK } from './content.js';
import { clamp, mix, smooth, ease, toward } from './util.js';
import { chord, rustle, play } from './audio.js';
import { M } from './save.js';

export const R = new Renderer(document.getElementById('gl'));
export const G = { S: null, phase: 'none', speed: 1, look: null, pt: [0, 0], calm: false, wide: false, onLook: null, title: 0 };
const V = new Map(), waits = [], tweens = [];
export const wait = s => new Promise(r => waits.push({ t: s, r }));
export const tween = (d, f) => new Promise(r => { f(0); tweens.push({ t: 0, d, f, r }); });
export const buzz = p => { if (M.opt.buzz && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { } };

// ---------------------------------------------------------------- blots
const view = b => { let v = V.get(b.id); if (!v) V.set(b.id, v = { x: b.x, y: b.y, a: b.a, r: b.r, born: 1, walk: 0, fear: 0, flat: 0, gold: b.g ? 1 : 0, lx: 0, ly: 0, seed: (b.id * .61803) % 1, move: null, wt: Math.random() * 9 }); return v; };
export function syncBlots() { V.clear(); if (G.S) for (const b of G.S.blots) view(b); }
export const dropView = b => V.delete(b.id);
/** New blots fall onto the paper as drops and turn into animals. */
export function drip(list, gap = .055) { list.forEach((b, i) => { const v = view(b); v.born = 0; v.fall = -.05 - i * gap; v.i = i; }); return wait(.42 + list.length * gap); }
export function moveBlots(res) {
  for (const m of res.moves) { const v = view(m.b); v.move = { x: v.x, y: v.y, a: v.a, t: -Math.random() * .1, d: m.b.s === 'toad' ? .5 : .55, hop: m.b.s === 'toad' || m.b.s === 'hare' ? 1 : 0, wrap: m.wrap }; }
  for (const b of res.lost) { const v = V.get(b.id); if (v) { for (let i = 0; i < 10; i++) R.add({ x: v.x, y: v.y, z: .2, vx: (Math.random() - .5) * 3, vy: (Math.random() - .5) * 3, vz: 3 + Math.random() * 4, g: -1, drag: 1.4, s: .04 + Math.random() * .06, life: 1.1, type: 3, c: [1, .45, .1], e: Math.random() }); V.delete(b.id); } }
  for (const a of res.ate) if (a.v) setTimeout(() => V.delete(a.v.id), 330);
}
function drawBlots(dt) {
  const S = G.S, out = []; if (!S) { R.blots = out; return; } const t = R.t, live = new Set(S.blots.map(b => b.id)), f = F.on && F.ph > 1.6 ? F.k : null, hot = G.look && F.state === 'drag' ? G.look.burst : null;
  const all = S.blots.slice(); for (const [id, v] of V) if (!live.has(id) && v.ghost) all.push(v.ghost);
  for (const b of all) {
    const v = view(b); v.wt += dt;
    if (v.born < 1) { v.fall += dt * G.speed; const u = v.fall / .3; if (u < 0) continue; if (u < 1) { const z = 11 * (1 - u * u); R.marks.push({ type: 5, x: b.x, y: b.y, z: .02, s: .5 + z * .06, c: [.0, .0, .0], al: .32 * u, e: .3 }, { type: 0, x: b.x, y: b.y, z, s: .3, c: dropColor(b.p) }); continue; } if (v.born === 0) { v.born = .01; v.x = b.x; v.y = b.y; R.splash(b.x, b.y, b.p, 6, .42); if (b.s === 'void') play('void'); else play('drip', v.i || 0); } v.born = Math.min(1, v.born + dt * G.speed * 2.4); }
    if (v.move) { const m = v.move; m.t += dt * G.speed; const u = clamp(m.t / m.d), e = ease.io(u); if (m.wrap) { v.x = b.x; v.y = u < .5 ? mix(m.y, -8, u * 2) : mix(8, b.y, u * 2 - 1); } else { v.x = mix(m.x, b.x, e); v.y = mix(m.y, b.y, e); } let da = ((b.a - m.a + Math.PI * 3) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; v.a = m.a + da * smooth(0, .45, u); v.walk = Math.sin(u * Math.PI); v.hop = m.hop * Math.sin(u * Math.PI); if (u >= 1) { v.move = null; v.walk = 0; v.hop = 0; v.a = b.a; } }
    v.r += (b.r - v.r) * toward(6, dt); v.gold += ((b.g ? 1 : 0) - v.gold) * toward(4, dt); const scared = hot && hot.has(b) ? 1 : 0; v.fear += (scared - v.fear) * toward(12, dt);
    let gx = Math.sin(v.wt * .37 + v.seed * 20) * .8, gy = Math.cos(v.wt * .29 + v.seed * 30) * .8; if (F.state === 'drag') { const dx = F.b[0] - v.x, dy = F.b[1] - v.y, d = Math.hypot(dx, dy) || 1; gx = dx / d; gy = dy / d; } const c = Math.cos(-v.a), s = Math.sin(-v.a), lx = gx * c - gy * s, ly = gx * s + gy * c; v.lx += (lx - v.lx) * toward(8, dt); v.ly += (ly - v.ly) * toward(8, dt);
    const dull = S.law === 'eye' && b.p === S.look ? .75 : 0; v.dull = (v.dull || 0) + (dull - (v.dull || 0)) * toward(5, dt);
    out.push({ x: v.x, y: v.y, a: v.a + Math.sin(t * 1.1 + v.seed * 40) * .035, r: v.r * (1 + (v.hop || 0) * .3) * (v.born < 1 ? .55 + .45 * ease.back(v.born) : 1), k: kindNo(b.s), p: b.s === 'eye' ? 2 : b.p, gold: v.gold, seed: v.seed, born: v.born, walk: v.walk, fear: v.fear, lx: v.lx, ly: v.ly, flat: Math.max(v.flat, v.dull) });
    if (b.s === 'firefly' && v.born >= 1) R.marks.push({ type: 1, x: v.x + Math.sin(v.a) * .2, y: v.y - Math.cos(v.a) * .2, z: .1, s: 1.1 + .15 * Math.sin(t * 3 + v.seed * 9), c: [1, .8, .3], al: .5 });
    if (b.s === 'jelly' || b.g) if (Math.random() < dt * .8 && b.g) R.add({ type: 6, x: v.x + (Math.random() - .5), y: v.y + (Math.random() - .5), z: .2, s: .16, life: .6, c: [1, .8, .4], al: .8, fade: 5 });
  }
  R.blots = out;
}
const dropColor = p => { const h = PIG_CSS[p] || '#222', n = parseInt(h.slice(1), 16); return [(n >> 16) / 255 * .8, (n >> 8 & 255) / 255 * .8, (n & 255) / 255 * .8]; };

// ---------------------------------------------------------------- the fold
export const F = { state: 'idle', on: 0, A: [0, 0], B: [0, 0], b: [0, 0], k: { nx: 1, ny: 0, c: 0 }, ph: 0, R: .4, sag: 0, v: 0, blot: null, tug: 0 };
export function grab(px, py) {
  if (F.state !== 'idle') return false; let [x, y] = R.pick(px, py); if (Math.abs(x) > 6.2 || Math.abs(y) > 8.2) return false; x = clamp(x, -4.95, 4.95); y = clamp(y, -6.95, 6.95); let hit = null, bd = 9; for (const b of G.S.blots) { const d = Math.hypot(b.x - x, b.y - y); if (d < b.r * 1.35 && d < bd) { bd = d; hit = b; } }
  F.blot = hit; F.A = hit ? [hit.x, hit.y] : [x, y]; F.off = [F.A[0] - x, F.A[1] - y]; F.B = F.A.slice(); F.b = F.A.slice(); F.state = 'drag'; F.ph = 0; F.on = 0; F.v = 0; F.last = 0; play('grab'); return true;
}
export function pull(px, py) {
  if (F.state !== 'drag') return; const [x, y] = R.pick(px, py); let bx = clamp(x + F.off[0], -9, 9), by = clamp(y + F.off[1], -11, 11);
  if (F.blot) { let n = null, bd = .46; for (const b of G.S.blots) { if (b === F.blot) continue; const d = Math.hypot(b.x - bx, b.y - by); if (d < bd) { bd = d; n = b; } } if (n) { const t = smooth(.46, .14, bd); bx = mix(bx, n.x, t); by = mix(by, n.y, t); } } F.B = [bx, by];
}
const creaseOf = (A, B) => { let k = Q.crease(A[0], A[1], B[0], B[1]); if (G.S?.law === 'ruler') k = Q.straighten(k, A[0], A[1]); return k; };
export const pulled = () => Math.hypot(F.B[0] - F.A[0], F.B[1] - F.A[1]);
export const finalCrease = () => creaseOf(F.A, F.B);
/** Lets go without folding: the paper falls back. */
export async function letGo() { if (F.state !== 'drag') return; F.state = 'cancel'; G.look = null; chord([]); play('cancel'); const p0 = F.ph, r0 = F.R; await tween(.24, t => { F.ph = p0 * (1 - ease.out(t)); F.R = mix(r0, .5, t); F.sag *= .8; }); F.on = 0; F.state = 'idle'; }
export async function pressDown(k) { F.state = 'press'; F.on = 1; F.k = k; chord([]); rustle(0); const p0 = F.ph, r0 = F.R, s0 = F.sag; await tween(.15, t => { const e = ease.in(t); F.ph = mix(p0, Math.PI, ease.out(t)); F.R = mix(r0, .012, e); F.sag = mix(s0, 0, e); }); R.xray = 0; R.shake = G.calm ? .1 : 1; play('slam'); buzz(26); const E = Q.ends(k); if (E) for (let i = 0; i < 26; i++) { const t = Math.random(), x = mix(E[0][0], E[1][0], t), y = mix(E[0][1], E[1][1], t), s = Math.random() * 3 + 1; R.add({ type: 5, x, y, z: .1, vx: k.nx * s, vy: k.ny * s, vz: Math.random(), drag: 3, s: .25, grow: .9, life: .7, c: [.75, .68, .55], al: .16, e: Math.random() }); } }
export async function openUp() { F.state = 'open'; play('open'); await tween(.52 / Math.min(1.6, G.speed), t => { const e = ease.io(t); F.ph = Math.PI * (1 - e); F.R = mix(.012, .55, smooth(0, .4, t)); F.sag = -.045 * Math.sin(t * Math.PI); F.lift = Math.sin(t * Math.PI); }); F.on = 0; F.lift = 0; F.sag = 0; F.state = 'idle'; G.look = null; }

/** Ink where blots have burst: once where it happened and once mirrored on the other half. */
export function stain(k, f, gone) {
  const a = Math.atan2(k.ny, k.nx), put = (x, y, o) => { const seed = Math.random(); R.stamp({ x, y, a, asp: 1, seed, ...o }); const [mx, my] = Q.mirror(k, x, y); R.stamp({ x: mx, y: my, a, asp: -1, seed, ...o, dens: (o.dens ?? 1) * .93 }); }, done = new Set();
  for (const c of f.contacts) { const o = { p: c.a.p, q: c.b.p, r: 1.75 + (c.a.r + c.b.r) * .42, gold: c.a.g || c.b.g ? 1 : 0, dens: 1, water: 1 }; if (c.a.s === 'eye' && c.b.s === 'eye') continue; if (c.dark === 2) { o.p = o.q = 8; o.r = 3.1; } else if (c.dark) { o.p = c.a.p === BLACK ? c.b.p : c.a.p; o.q = 8; } if (c.a.s === 'jelly' || c.b.s === 'jelly') { o.r = 3.3; o.water = 1.3; } put(c.x, c.y, o); done.add(c.a); done.add(c.b); }
  for (const b of gone) if (!done.has(b) && b.p !== BLACK) put(b.x, b.y, { p: b.p, r: b.s === 'jelly' ? 2.9 : 1.75, gold: b.g ? 1 : 0, dens: .95 });
  for (const s of f.swallowed) put(s.by.x, s.by.y, { p: 8, r: 1.7, dens: .6 });
  for (const b of gone) { const v = V.get(b.id); if (v) V.delete(b.id); }
}

// ---------------------------------------------------------------- frame
let acc = 0, seenN = -1, slow = [], tier = 0;
function dragFrame(dt) {
  const t = toward(30, dt), px = F.b[0], py = F.b[1]; F.b[0] += (F.B[0] - F.b[0]) * t; F.b[1] += (F.B[1] - F.b[1]) * t; const len = Math.hypot(F.b[0] - F.A[0], F.b[1] - F.A[1]), sp = Math.hypot(F.b[0] - px, F.b[1] - py) / Math.max(dt, .004); F.v += (sp - F.v) * toward(10, dt); rustle(len > .2 ? F.v : 0);
  if (len > .12) { F.k = creaseOf(F.A, F.b); F.on = 1; } const want = Math.PI * smooth(.1, 1.7, len), f = len > .9 ? Q.look(G.S, F.k) : null, stuck = f && f.blocked && G.S.pins.length; F.stuck = stuck ? f.blocked : null;
  F.ph += ((stuck ? Math.min(want, .5 + .06 * Math.sin(R.t * 40)) : want) - F.ph) * toward(17, dt); F.R += ((.36 + clamp(F.v * .004, 0, .12)) - F.R) * toward(10, dt); F.sag += ((.01 + clamp(F.v * .0016, 0, .04)) - F.sag) * toward(9, dt); F.lift = .15;
  G.look = f && f.any && F.ph > 1.5 ? f : null; const n = G.look ? G.look.contacts.length * 100 + G.look.soaks.length : 0;
  if (n !== seenN) { if (n > seenN && n) buzz(8); seenN = n; } chord(G.look ? G.look.contacts.map((c, i) => ({ d: [0, 2, 4, 6, 8, 9, 11, 13][Math.min(i, 7)] + (c.tone && c.kin ? 7 : 0), sweet: c.dead })) : []); G.onLook?.(G.look);
}
function marks() {
  const f = G.look; if (f && F.state === 'drag') { const z = F.R * 2 + .05, a = smooth(1.5, 2.8, F.ph), w = .5 + .5 * Math.sin(R.t * 9); for (const c of f.contacts) { const g = c.tone && c.kin; R.marks.push({ type: 1, x: c.x, y: c.y, z, s: 1.7, c: g ? [1, .6, .15] : [1, .5, .3], al: .05 * a }, { type: 2, x: c.x, y: c.y, z, s: (c.dead ? 1.24 : 1.12) + .04 * w, c: c.dead ? [.93, .6, .08] : g ? [.88, .5, .06] : c.tone || c.kin ? [.72, .17, .1] : [.2, .17, .15], al: a, e: c.dead ? .06 : .042 }); if (c.dead) R.marks.push({ type: 6, x: c.x, y: c.y, z, s: .75 + .1 * w, c: [1, .8, .4], al: .5 * a, rot: R.t * .6 }); } for (const s of f.soaks) R.marks.push({ type: 2, x: s.x, y: s.y, z, s: .85 + .05 * w, c: dropColor(s.b.p), al: a * .9, e: .09 }); for (const s of f.swallowed) R.marks.push({ type: 2, x: s.c.x, y: s.c.y, z, s: 1.05 + .1 * w, c: [.02, .02, .02], al: a, e: .2 }); }
  if (G.S) for (const p of G.S.pins) { const hot = F.stuck === p && F.state === 'drag'; R.marks.push({ type: 5, x: p[0] + .16, y: p[1] - .2, z: .02, s: .42, c: [0, 0, 0], al: .55, e: .2 }, { type: 0, x: p[0], y: p[1], z: .22, s: hot ? .3 + .03 * Math.sin(R.t * 50) : .27, c: hot ? [.95, .25, .12] : [.86, .58, .2] }); }
}
export function frame(dt) {
  const d = dt * G.speed; for (let i = waits.length - 1; i >= 0; i--) { const w = waits[i]; w.t -= d; if (w.t <= 0) { waits.splice(i, 1); w.r(); } } for (let i = tweens.length - 1; i >= 0; i--) { const w = tweens[i]; w.t += dt; const u = clamp(w.t / w.d); w.f(u); if (u >= 1) { tweens.splice(i, 1); w.r(); } }
  R.marks.length = 0; if (F.state === 'drag') dragFrame(dt); else if (seenN > 0) seenN = 0; drawBlots(dt); marks();
  R.fold = { on: F.on, nx: F.k.nx, ny: F.k.ny, c: F.k.c, ph: F.ph, R: F.R, sag: F.sag, lift: F.lift || 0 }; R.xray += ((F.state === 'drag' && F.ph > 2 ? 1 : 0) - R.xray) * toward(9, dt);
  for (const f of R.flashes) f.v *= Math.exp(-dt * 5); R.flashes = R.flashes.filter(f => f.v > .02); if (G.S) { R.burn += ((G.S.burn || 0) - R.burn) * toward(2.4, dt); if (G.S.law === 'candle' || G.S.burn) if (R.burn > .05 && Math.random() < dt * 9) { const s = Math.random() < .5, q = (Math.random() - .5) * 2, sx = Math.sign(Math.random() - .5); R.add({ type: 3, x: s ? sx * (5 - R.burn) : q * 5, y: s ? q * 7 : sx * (7 - R.burn), z: .1, vx: Math.random() - .5, vy: Math.random() * .6, vz: 1.6 + Math.random() * 2, drag: .3, s: .03 + Math.random() * .04, life: 1.7, c: [1, .4, .08], e: Math.random() }); } }
  R.flood += ((G.S?.law === 'flood' ? 1 : 0) - R.flood) * toward(2, dt); R.holeGrow = Math.min(1, R.holeGrow + dt * .8);
  if (Math.random() < dt * 1.3) R.add({ type: 1, x: (Math.random() - .5) * 16, y: (Math.random() - .5) * 18, z: 4 + Math.random() * 7, vx: .15, vy: .1, vz: -.12, s: .05 + Math.random() * .05, life: 6, c: [1, .85, .6], al: .4, fade: 4 }); // dust in the lamp light
  R.view.sway = G.calm ? [0, 0] : [0, (G.pt[1] - .5) * .03]; R.frame(dt); quality(dt);
}
/** Steps the resolution down (never up again) when a device cannot keep 45 frames a second. */
function quality(dt) { if (M.opt.fine !== 'auto' || document.hidden) return; slow.push(dt); if (slow.length < 70) return; slow.sort((a, b) => a - b); const m = slow[35]; slow = []; if (m > .0225 && tier < 4) { tier++; R.maxDpr = [2, 1.6, 1.3, 1.05, .85][tier]; R.setLayer([1024, 896, 768, 640, 560][tier]); R.resize(innerWidth, innerHeight); } }
export function setQuality() { const q = M.opt.fine; tier = 0; R.maxDpr = q === 'high' ? 3 : q === 'low' ? 1.1 : 2; R.setLayer(q === 'high' ? 1280 : q === 'low' ? 640 : 1024); R.resize(innerWidth, innerHeight); }
/** Look of a paper and the light of a session. */
export function dress(paper, session = 1) { R.paper = PAPERS.indexOf(paper); R.grade = [[1, 1, 1], [1.04, .98, .9], [1.02, .93, .88], [.92, .97, 1.08], [.86, .95, 1.14], [.98, .93, 1.06], [1.06, .97, .93]][(session - 1) % 7]; }
/** Slides the old sheet away and a fresh one in. */
export async function newSheet(prepare) { play('open'); const s = R.sheet; await tween(.34, t => { s.x = -ease.in(t) * 26; s.z = t * 1.5; s.wave = t; }); R.clearInk(); R.creases = []; R.parts.length = 0; prepare(); await tween(.5, t => { s.x = (1 - ease.out(t)) * 24; s.z = (1 - t) * 1.2; s.wave = 1 - ease.out(t); }); s.x = s.z = s.wave = 0; }
/** Small pictures of all creatures for the menus. */
export function portraits(put) { const keep = [R.blots, R.print, R.paper, R.grade, R.ink]; const jobs = []; for (const k of Object.keys(KIND)) for (const p of k === 'void' ? [8] : k === 'eye' ? [2] : [1, 2, 4, 3, 6]) jobs.push([k, p]); const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); for (let n = 0; n < jobs.length; n += 35) { const part = jobs.slice(n, n + 35); R.blots = part.map(([k, p], i) => ({ x: -4 + (i % 5) * 2, y: 6 - Math.floor(i / 5) * 2, a: 0, r: .66, k: kindNo(k), p, gold: 0, seed: .37, born: 1, walk: 0, fear: 0, lx: 0, ly: -.3, flat: 0 })); R.drawBlots(); const im = R.layerPicture(1000, 1400); part.forEach(([k, p], i) => { x.clearRect(0, 0, 128, 128); x.drawImage(im, (i % 5) * 200, Math.floor(i / 5) * 200, 200, 200, 0, 0, 128, 128); put(k + p, c.toDataURL()); }); } R.blots = keep[0]; }
