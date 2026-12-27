// Lays out tonight's track: a closed loop of plastic road through the room, with the pieces from the toy box clicked into its straights.
// No graphics in here, so the same code runs in the tests.
import { rng, clamp, lerp, smooth, TAU, mod } from './util.js';
export const HALF = 5; // half the width of the road
const C = 40, N = 6, O = -C * (N - 1) / 2; // lattice the loop is drawn on
// Each piece: length on the straight, and optionally a path. path(u) -> along, side, height, up (side, height), half width, gap
const flat = len => ({ len });
export const SHAPES = {
  start: flat(38), boost: flat(26), domino: flat(36), marble: flat(34), xylo: flat(36), jelly: flat(34), sock: flat(34), slime: flat(26), yoyo: flat(28),
  loop: { len: 42, low: 1.6, path(u) { const R = 9, B = 4.4, a0 = 21, arc = TAU * R, L = a0 + arc + a0, q = u * L, w = 3.7;
    if (q < a0) { const t = smooth(0, 13, q); return { a: q, b: -B * t, c: 0, ux: 0, uy: 1, w: lerp(HALF, w, t) }; } if (q > a0 + arc) { const r = q - arc, t = smooth(42, 29, r); return { a: r, b: B * t, c: 0, ux: 0, uy: 1, w: lerp(HALF, w, t) }; }
    const h = (q - a0) / R; return { a: a0 + Math.sin(h) * R, b: lerp(-B, B, smooth(0, 1, h / TAU)), c: R - Math.cos(h) * R, ux: 0, uy: Math.cos(h), ua: -Math.sin(h), w, up: 1 }; }, n: 110 },
  twist: { len: 43, low: 3.2, path(u) { const H = 3.8, t = clamp((u * 43 - 4) / 35), f = TAU * (t * t * (3 - 2 * t) * .6 + t * .4); return { a: u * 43, b: H * Math.sin(f), c: H - H * Math.cos(f), ux: -Math.sin(f), uy: Math.cos(f), w: HALF, up: 1 }; }, n: 70 },
  jump: { len: 43.5, low: 1.6, path(u) { const a = u * 43.5; let c = 0, gap = false; if (a < 17) c = 4.4 * Math.pow(clamp((a - 3) / 14), 1.9); else if (a < 31) { gap = true; const t = (a - 17) / 14, m0 = .59 * 14, m1 = -.38 * 14; c = (2 * t ** 3 - 3 * t * t + 1) * 4.4 + (t ** 3 - 2 * t * t + t) * m0 + (3 * t * t - 2 * t ** 3) * 2.9 + (t ** 3 - t * t) * m1; } else c = 2.9 * Math.pow(clamp((43.5 - a) / 12.5), 1.7); return { a, b: 0, c, ux: 0, uy: 1, w: HALF, gap }; }, n: 56 },
  hump: { len: 34, path(u) { return { a: u * 34, b: 0, c: 3.4 * (.5 - .5 * Math.cos(u * TAU)), ux: 0, uy: 1, w: HALF }; }, n: 40 },
};
function outline(r, n, bad) { // the edge of a random blob of cells is a loop that never crosses itself
  const M = N - 1, on = new Set(), id = (x, y) => y * M + x, has = (x, y) => x >= 0 && y >= 0 && x < M && y < M && on.has(id(x, y)); on.add(id(r.int(M), r.int(M)));
  for (let t = 0; t < 400 && on.size < n; t++) {
    const c = [...on][r.int(on.size)], x = c % M, y = c / M | 0, [dx, dy] = r.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), a = x + dx, b = y + dy; if (a < 0 || b < 0 || a >= M || b >= M || has(a, b)) continue;
    if (r() < .6 && on.size > 1 && !has(x - dx, y - dy)) continue; const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([p, q]) => has(a + p, b + q)).length, dg = [[1, 1], [1, -1], [-1, 1], [-1, -1]].some(([p, q]) => has(a + p, b + q) && !has(a + p, b) && !has(a, b + q)); if (nb > 1 && r() > .12 || nb > 2 || dg) continue;
    if (nb === 2) { const k = [[1, 0], [0, 1]].some(([p, q]) => has(a + p, b + q) && has(a - p, b - q)); if (k || !(has(a + 1, b + 1) || has(a - 1, b - 1) || has(a + 1, b - 1) || has(a - 1, b + 1))) continue; } on.add(id(a, b));
  }
  if (on.size < n) return null; const E = new Map(), add = (a, b) => { if (E.has(a)) return false; E.set(a, b); return true; }, V = (x, y) => y * N + x;
  for (const c of on) { const x = c % M, y = c / M | 0; let ok = true; if (!has(x, y - 1)) ok &&= add(V(x, y), V(x + 1, y)); if (!has(x + 1, y)) ok &&= add(V(x + 1, y), V(x + 1, y + 1)); if (!has(x, y + 1)) ok &&= add(V(x + 1, y + 1), V(x, y + 1)); if (!has(x - 1, y)) ok &&= add(V(x, y + 1), V(x, y)); if (!ok) return null; }
  const s = E.keys().next().value, P = []; let v = s; do { if (bad.has(v)) return null; P.push(v); v = E.get(v); } while (v !== s && P.length < 99); if (P.length !== E.size) return null; return { pts: P.map(q => [q % N, q / N | 0]), cells: on };
}
const blur = (A, sig, keep) => { const n = A.length, w = Math.ceil(sig * 2.6), k = []; let S = 0; for (let i = -w; i <= w; i++) { const g = Math.exp(-i * i / (2 * sig * sig)); k.push(g); S += g; } return A.map((v, i) => { if (keep && keep[i]) return v; let q = 0; for (let j = -w; j <= w; j++) q += A[mod(i + j, n)] * k[j + w]; return q / S; }); };

/** seed, pieces: list of ids; room: { bad: blocked lattice points, low: [x0, z0, x1, z1, height] } */
export function buildTrack(seed, pieces, room = {}) {
  const want = Math.min(pieces.length, 9), bad = new Set((room.bad || []).map(([x, y]) => y * N + x));
  for (let t = 0; t < 9000; t++) { const r = rng(seed + t * 7919), T = attempt(r, pieces, room, bad, Math.max(1, want - (t / 900 | 0))); if (T) { T.seed = seed; T.tries = t + 1; return T; } } throw new Error('no track for seed ' + seed);
}
function attempt(r, pieces, room, bad, want) {
  const o = outline(r, 6 + r.int(5), bad); if (!o) return null; let P = o.pts; if (r() < .5) P = P.slice().reverse(); const n0 = P.length;
  P = P.filter((p, i) => { const a = P[(i + n0 - 1) % n0], b = P[(i + 1) % n0]; return (p[0] - a[0]) * (b[1] - p[1]) !== (p[1] - a[1]) * (b[0] - p[0]); }); const n = P.length;
  const V = P.map(([x, y]) => { const f = q => q === 0 ? r.range(0, 4) : q === N - 1 ? r.range(-4, 0) : r.range(-3.5, 3.5); return [O + x * C + f(x), O + y * C + f(y)]; }); // a little crooked, as if laid by hand
  const E = V.map((a, i) => { const b = V[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return { a, l, dx: (b[0] - a[0]) / l, dz: (b[1] - a[1]) / l }; });
  const R = V.map((_, i) => { const a = E[(i + n - 1) % n].l, b = E[i].l; return a < 52 || b < 52 ? r.range(13.2, 15.4) : a < 100 || b < 100 ? r.range(13.2, 15.6) : r.range(15, 28); }); // radius of the corner at the start of edge i
  // straights that are long enough take a piece; the longest ones first take the demanding pieces
  const free = E.map((e, i) => { const c0 = corner(E[(i + n - 1) % n], e, R[i]), c1 = corner(e, E[(i + 1) % n], R[(i + 1) % n]); return { i, from: c0.cut + 3, len: e.l - c0.cut - c1.cut - 6 }; }); if (free.some(f => f.len < -6.2)) return null;
  const gaps = free.filter(f => f.len > 25).sort((a, b) => b.len - a.len), put = [], need = r.shuffle(pieces).sort((a, b) => SHAPES[b].len - SHAPES[a].len); if (!gaps.length || gaps[0].len < 40) return null;
  const place = (id, choose) => { const L = SHAPES[id].len, g = choose(gaps.filter(g => g.len >= L)); if (!g) return false; put.push({ id, i: g.i, at: g.from, len: L }); g.from += L + 1; g.len -= L + 1; return true; };
  if (!place('start', g => g[r.int(Math.min(2, g.length))])) return null; let miss = 0; for (const id of need) if (!place(id, g => g[g.length - 1 - r.int(Math.min(3, g.length))])) miss++; if (put.length - 1 < want) return null; const spare = gaps.filter(g => g.len > 34 && r() < .7); for (const g of spare) { put.push({ id: 'hump', i: g.i, at: g.from, len: 34 }); g.from += 35; g.len -= 35; }
  for (const g of gaps) { const k = put.filter(p => p.i === g.i); if (k.length) { const s = g.len / 2; for (const p of k) p.at += s; } } // centre what is left
  // height of every straight; the corners climb between them
  const H = E.map((e, i) => { const mx = e.a[0] + e.dx * e.l / 2, mz = e.a[1] + e.dz * e.l / 2; e.max = 13; if (room.low) { const [x0, z0, x1, z1, h] = room.low; for (let q = 0; q <= 1; q += .125) { const x = e.a[0] + e.dx * e.l * q, z = e.a[1] + e.dz * e.l * q; if (x > x0 - 8 && x < x1 + 8 && z > z0 - 8 && z < z1 + 8) e.max = h; } } e.min = Math.max(1.6, ...put.filter(p => p.i === i).map(p => SHAPES[p.id].low || 1.6)); return clamp(r() < .35 ? 1.6 : r.range(2, 13), e.min, e.max); });
  for (let k = 0; k < 60; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, d = H[j] - H[i], m = 4.6; if (Math.abs(d) > m) { const f = (Math.abs(d) - m) / 2 * Math.sign(d); H[i] = clamp(H[i] + f, E[i].min, E[i].max); H[j] = clamp(H[j] - f, E[j].min, E[j].max); } }
  // plan view, one point per unit
  const X = [], Z = [], Y = [], tag = []; const st = put.map(p => ({ ...p }));
  for (let i = 0; i < n; i++) {
    const e = E[i], c0 = corner(E[(i + n - 1) % n], e, R[i]), c1 = corner(e, E[(i + 1) % n], R[(i + 1) % n]), l0 = c0.cut, l1 = e.l - c1.cut, m = Math.max(1, Math.round(l1 - l0)); for (let q = 0; q < m; q++) { const a = lerp(l0, l1, q / m); X.push(e.a[0] + e.dx * a); Z.push(e.a[1] + e.dz * a); Y.push(H[i]); tag.push([i, a]); }
    const k = Math.max(4, Math.round(c1.arc)); for (let q = 0; q < k; q++) { const h = c1.turn * q / k, sx = e.a[0] + e.dx * l1, sz = e.a[1] + e.dz * l1, s = Math.sign(c1.turn), nx = -e.dz * s, nz = e.dx * s, rad = R[(i + 1) % n], ah = Math.abs(h); X.push(sx + e.dx * Math.sin(ah) * rad + nx * (1 - Math.cos(ah)) * rad); Z.push(sz + e.dz * Math.sin(ah) * rad + nz * (1 - Math.cos(ah)) * rad); Y.push(lerp(H[i], H[(i + 1) % n], smooth(0, 1, q / k))); tag.push([-1, 0]); }
  }
  const X1 = blur(X, 3), Z1 = blur(Z, 3), Y1 = blur(Y, 5), raw = [], items = []; let start = null;
  for (let i = 0; i < X.length; i++) {
    const [e, a] = tag[i], p = e >= 0 && st.find(p => p.i === e && !p.done && a >= p.at && a <= p.at + p.len);
    if (p) { // swap the plain straight for the piece
      p.done = true; const S = SHAPES[p.id], g = E[e], y = H[e], k = S.n || Math.round(S.len), i0 = raw.length, x0 = g.a[0] + g.dx * p.at, z0 = g.a[1] + g.dz * p.at; let j = i; while (j < X.length && tag[j][0] === e && tag[j][1] <= p.at + p.len) j++;
      for (let q = 0; q <= k; q++) { const u = q / k, v = S.path ? S.path(u) : { a: u * S.len, b: 0, c: 0, ux: 0, uy: 1, w: HALF }, ua = v.ua || 0, rx = -g.dz, rz = g.dx; raw.push({ x: x0 + g.dx * v.a + rx * v.b, y: y + v.c, z: z0 + g.dz * v.a + rz * v.b, ux: g.dx * ua + rx * v.ux, uy: v.uy, uz: g.dz * ua + rz * v.ux, w: v.w, gap: !!v.gap, own: !!v.up, k: items.length }); } items.push({ id: p.id, i0, i1: raw.length - 1 }); i = j - 1; continue;
    }
    raw.push({ x: X1[i], y: Y1[i], z: Z1[i], w: HALF, k: -1 });
  }
  // even spacing, starting at the gate
  const m = raw.length, D = [0]; for (let i = 0; i < m; i++) { const a = raw[i], b = raw[(i + 1) % m]; D.push(D[i] + Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z)); } const len = D[m], cnt = Math.round(len), ds = len / cnt, S = items.find(q => q.id === 'start'), s0 = lerp(D[S.i0], D[S.i1], .74);
  if (len < 600 || len > 1240) return null; const F = q => new Float32Array(cnt * q), T = { n: cnt, len, ds, P: F(3), T: F(3), U: F(3), R: F(3), K: F(1), W: F(1), G: new Uint8Array(cnt), own: new Uint8Array(cnt), pieces: [], cells: o.cells, V, r };
  for (let i = 0, j = 0; i < cnt; i++) {
    const s = mod(s0 + i * ds, len); if (s < D[j]) j = 0; while (D[j + 1] < s) j++; const a = raw[j], b = raw[(j + 1) % m], t = (s - D[j]) / Math.max(1e-6, D[j + 1] - D[j]); T.P.set([lerp(a.x, b.x, t), lerp(a.y, b.y, t), lerp(a.z, b.z, t)], i * 3); T.W[i] = lerp(a.w, b.w, t); T.G[i] = a.gap && b.gap ? 1 : 0; T.own[i] = a.own && b.own ? 1 : 0; if (T.own[i]) T.U.set([lerp(a.ux, b.ux, t), lerp(a.uy, b.uy, t), lerp(a.uz, b.uz, t)], i * 3);
  }
  const at = (A, i, k) => A[mod(i, cnt) * 3 + k]; for (let i = 0; i < cnt; i++) { let x = at(T.P, i + 1, 0) - at(T.P, i - 1, 0), y = at(T.P, i + 1, 1) - at(T.P, i - 1, 1), z = at(T.P, i + 1, 2) - at(T.P, i - 1, 2); const l = Math.hypot(x, y, z); T.T.set([x / l, y / l, z / l], i * 3); }
  let K = Array.from({ length: cnt }, (_, i) => { if (T.own[i]) return 0; const ax = at(T.T, i - 2, 0), az = at(T.T, i - 2, 2), bx = at(T.T, i + 2, 0), bz = at(T.T, i + 2, 2); return Math.atan2(ax * bz - az * bx, ax * bx + az * bz) / (4 * ds); }); K = blur(K, 2.2); const B = blur(K, 5);
  for (let i = 0; i < cnt; i++) {
    T.K[i] = K[i]; const tx = T.T[i * 3], ty = T.T[i * 3 + 1], tz = T.T[i * 3 + 2]; let ux, uy, uz; if (T.own[i]) [ux, uy, uz] = [T.U[i * 3], T.U[i * 3 + 1], T.U[i * 3 + 2]]; else { const l = Math.hypot(tx, tz), rx = -tz / l, rz = tx / l, b = clamp(B[i] * 6.2, -.42, .42); ux = rx * b; uy = 1; uz = rz * b; }
    const d = ux * tx + uy * ty + uz * tz; ux -= d * tx; uy -= d * ty; uz -= d * tz; const l = Math.hypot(ux, uy, uz); ux /= l; uy /= l; uz /= l; T.U.set([ux, uy, uz], i * 3); T.R.set([ty * uz - tz * uy, tz * ux - tx * uz, tx * uy - ty * ux], i * 3);
  }
  for (const q of items) { const a = mod(D[q.i0] - s0, len), l = D[q.i1] - D[q.i0]; T.pieces.push({ id: q.id, s: a, len: l, mid: mod(a + l / 2, len) }); } T.pieces.sort((a, b) => a.s - b.s);
  if (!clear(T)) return null; return T;
}
function corner(a, b, r) { const t = Math.atan2(a.dx * b.dz - a.dz * b.dx, a.dx * b.dx + a.dz * b.dz), h = Math.abs(t); return { turn: t, cut: r * Math.tan(h / 2), arc: r * h }; }
function clear(T) { // no two bits of road may touch
  const n = T.n, P = T.P; for (let i = 0; i < n; i += 4) for (let j = i + 26; j < n; j += 4) { if (n - j + i < 26) break; const dy = Math.abs(P[i * 3 + 1] - P[j * 3 + 1]); if (dy > 6.5) continue; const dx = P[i * 3] - P[j * 3], dz = P[i * 3 + 2] - P[j * 3 + 2], q = Math.min(T.own[i] || T.own[j] ? 7.4 : 99, T.W[i] + T.W[j] + 1.0 + (T.W[i] + T.W[j] > 9 ? 1.4 : 0)); if (dx * dx + dz * dz < q * q && dy < 5) return false; } return true;
}
/** position and frame at distance s, d to the right, h above the road; o = target object with p, t, u, r arrays */
export function sample(T, s, d, h, o) {
  const f = mod(s, T.len) / T.ds, i = Math.floor(f) % T.n, j = (i + 1) % T.n, t = f - Math.floor(f), a = i * 3, b = j * 3; for (let k = 0; k < 3; k++) { o.t[k] = lerp(T.T[a + k], T.T[b + k], t); o.u[k] = lerp(T.U[a + k], T.U[b + k], t); o.r[k] = lerp(T.R[a + k], T.R[b + k], t); o.p[k] = lerp(T.P[a + k], T.P[b + k], t) + o.r[k] * d + o.u[k] * h; } return o;
}
export const frame = () => ({ p: [0, 0, 0], t: [0, 0, 0], u: [0, 0, 0], r: [0, 0, 0] });
export const near = (T, a, s) => { const q = mod(s, T.len) / T.ds, i = Math.floor(q) % T.n, t = q - Math.floor(q); return a[i] + (a[(i + 1) % T.n] - a[i]) * t; };
export const height = (T, s) => { const q = mod(s, T.len) / T.ds, i = Math.floor(q) % T.n, t = q - Math.floor(q), j = (i + 1) % T.n; return T.P[i * 3 + 1] + (T.P[j * 3 + 1] - T.P[i * 3 + 1]) * t; };
export const gapAt = (T, s) => T.G[Math.floor(mod(s, T.len) / T.ds) % T.n] === 1;
/** signed way along the loop from a to b */
export const ahead = (T, a, b) => mod(b - a + T.len / 2, T.len) - T.len / 2;
