export const TAU = Math.PI * 2, hyp = Math.hypot, { sin, cos, atan2, abs, min, max, sqrt, exp, floor, PI } = Math;
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t, sgn = x => x < 0 ? -1 : 1;
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const wrap = a => { a = (a + PI) % TAU; return (a < 0 ? a + TAU : a) - PI; };
export const damp = (k, dt) => 1 - Math.exp(-k * dt);
export const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
export function rng(seed) {
  let s = (seed >>> 0) || 1;
  const f = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  f.r = (a, b) => a + (b - a) * f(); f.i = n => Math.floor(f() * n); f.pick = a => a[f.i(a.length)]; f.chance = p => f() < p;
  f.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = f.i(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  f.weighted = (a, w) => { let t = 0; for (const x of a) t += w(x); let r = f() * t; for (const x of a) if ((r -= w(x)) <= 0) return x; return a[a.length - 1]; };
  return f;
}
// distance from point to segment
export function segDist(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy || 1e-6, t = clamp(((px - ax) * dx + (py - ay) * dy) / l); return hyp(px - ax - dx * t, py - ay - dy * t); }
// does the moving thread (star -> old end, star -> new end) touch the circle?
export function sweep(ex, ey, er, sx, sy, ox, oy, nx, ny) {
  if (segDist(ex, ey, sx, sy, nx, ny) < er) return true;
  const c1 = (ox - sx) * (ey - sy) - (oy - sy) * (ex - sx), c2 = (nx - ox) * (ey - oy) - (ny - oy) * (ex - ox), c3 = (sx - nx) * (ey - ny) - (sy - ny) * (ex - nx);
  return (c1 >= 0 && c2 >= 0 && c3 >= 0) || (c1 <= 0 && c2 <= 0 && c3 <= 0);
}
export const cross = (ax, ay, bx, by, cx, cy, dx, dy) => { const d = (x1, y1, x2, y2, x3, y3) => (x2 - x1) * (y3 - y1) - (y2 - y1) * (x3 - x1); return d(ax, ay, bx, by, cx, cy) * d(ax, ay, bx, by, dx, dy) < 0 && d(cx, cy, dx, dy, ax, ay) * d(cx, cy, dx, dy, bx, by) < 0; };
export const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), lin = h => hex(h).map(v => v ** 2.2);
