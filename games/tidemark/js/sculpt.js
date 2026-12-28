// A tiny sculpting tool for pixel art: round shapes, tubes, boxes and plates are shaded pixel by pixel.
// Every sprite has three layers: colour, surface direction (so lamps can light it) and glow.
const lin = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, gam = v => 255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055);
export const hex = h => h.length < 5 ? [1, 2, 3].map(i => parseInt(h[i] + h[i], 16)) : [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function toLab([r, g, b]) { r = lin(r); g = lin(g); b = lin(b); const l = Math.cbrt(.4122 * r + .5363 * g + .0515 * b), m = Math.cbrt(.2119 * r + .6807 * g + .1074 * b), s = Math.cbrt(.0883 * r + .2817 * g + .63 * b); return [.2105 * l + .7936 * m - .0041 * s, 1.978 * l - 2.4286 * m + .4506 * s, .026 * l + .7828 * m - .8087 * s]; }
function toRgb([L, a, b]) { const l = (L + .3963 * a + .2158 * b) ** 3, m = (L - .1056 * a - .0639 * b) ** 3, s = (L - .0895 * a - 1.2915 * b) ** 3; return [4.0767 * l - 3.3077 * m + .231 * s, -1.2685 * l + 2.6097 * m - .3413 * s, -.0042 * l - .7034 * m + 1.7076 * s].map(v => Math.max(0, Math.min(255, Math.round(gam(Math.max(0, v)))))); }
const memo = {};
/** Six tones around a colour. Shadows lean to violet, lights lean to yellow. */
export function ramp(h, spread = 1) {
  if (Array.isArray(h)) return h; const key = h + spread; if (memo[key]) return memo[key]; const [L, a, b] = toLab(hex(h)), out = [];
  for (let i = 0; i < 6; i++) { const t = (i - 3) / 3, k = t < 0 ? -t : t, nl = t < 0 ? L * (1 - .62 * k * spread) : L + (1 - L) * .62 * k * spread, c = 1 - .28 * k; out.push(toRgb([nl, a * c + (t < 0 ? .018 : -.004) * k, b * c + (t < 0 ? -.045 : .035) * k])); }
  return memo[key] = out;
}
const LX = -.46, LY = -.68, LZ = .57;
export class Sculpt {
  constructor(w, h) { this.w = w; this.h = h; const n = w * h; this.c = new Uint8ClampedArray(n * 4); this.nx = new Float32Array(n); this.ny = new Float32Array(n); this.e = new Uint8ClampedArray(n * 3); this.m = new Uint8Array(n); this.ox = 0; this.oy = 0; this.glow = 0; }
  /** Runs f(x, y) for each pixel in a box. f returns [nx, ny, tone 0..1] or null. Soft contact shadow around the shape. */
  draw(x0, y0, x1, y1, r, f, o = {}) {
    const R = ramp(r, o.spread), w = this.w, h = this.h, ox = this.ox, oy = this.oy, hit = []; x0 = Math.max(0, Math.floor(x0 + ox)); y0 = Math.max(0, Math.floor(y0 + oy)); x1 = Math.min(w - 1, Math.ceil(x1 + ox)); y1 = Math.min(h - 1, Math.ceil(y1 + oy)); this.m.fill(0);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const q = f(x + .5 - ox, y + .5 - oy); if (!q || (o.in && !this.c[(y * w + x) * 4 + 3])) continue; const i = y * w + x; this.m[i] = 1; hit.push(i, q); }
    if (!o.flat && !o.in) for (let k = 0; k < hit.length; k += 2) { const i = hit[k], x = i % w; for (const j of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < w * h && !this.m[j] && this.c[j * 4 + 3]) { this.m[j] = 2; for (let q = 0; q < 3; q++) this.c[j * 4 + q] *= q === 2 ? .62 : .5; this.e[j * 3] *= .4; this.e[j * 3 + 1] *= .4; this.e[j * 3 + 2] *= .4; } }
    for (let k = 0; k < hit.length; k += 2) { const i = hit[k], [nx, ny, v] = hit[k + 1], t = Math.max(0, Math.min(5, Math.round(v * 5 + (o.k || 0)))), c = R[t], g = o.glow ?? this.glow; this.c[i * 4] = c[0]; this.c[i * 4 + 1] = c[1]; this.c[i * 4 + 2] = c[2]; this.c[i * 4 + 3] = 255; this.nx[i] = nx; this.ny[i] = ny; for (let q = 0; q < 3; q++) this.e[i * 3 + q] = c[q] * g; }
    return this;
  }
  tone(nx, ny) { const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)); return .5 + .56 * (nx * LX + ny * LY + nz * LZ) - .06; }
  ball(cx, cy, rx, ry, r, o = {}) { const a = o.rot || 0, ca = Math.cos(a), sa = Math.sin(a), R = Math.max(rx, ry) + 1; return this.draw(cx - R, cy - R, cx + R, cy + R, r, (x, y) => { const dx = x - cx, dy = y - cy, u = (dx * ca + dy * sa) / rx, v = (-dx * sa + dy * ca) / ry, d = u * u + v * v; if (d > 1 || (o.cut && !o.cut(x, y))) return null; const nx = u * ca - v * sa, ny = u * sa + v * ca; return [nx, ny, this.tone(nx, ny) - (o.rim ? d * d * o.rim : 0)]; }, o); }
  /** Tube from a to b, may get thinner. */
  tube(x0, y0, x1, y1, r0, r1, r, o = {}) { const dx = x1 - x0, dy = y1 - y0, l2 = dx * dx + dy * dy || 1, l = Math.sqrt(l2), R = Math.max(r0, r1) + 1; return this.draw(Math.min(x0, x1) - R, Math.min(y0, y1) - R, Math.max(x0, x1) + R, Math.max(y0, y1) + R, r, (x, y) => { let t = ((x - x0) * dx + (y - y0) * dy) / l2; if (o.butt && (t < 0 || t > 1)) return null; t = Math.max(0, Math.min(1, t)); const q = r0 + (r1 - r0) * t, ex = x - x0 - dx * t, ey = y - y0 - dy * t, d = Math.sqrt(ex * ex + ey * ey); if (d > q) return null; const nx = ex / q * .95, ny = ey / q * .95; return [nx, ny, this.tone(nx, ny)]; }, o); }
  /** Bent tube through points. */
  rope(p, r0, r1, r, o) { for (let i = 1; i < p.length; i++) { const a = (i - 1) / (p.length - 1), b = i / (p.length - 1); this.tube(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], r0 + (r1 - r0) * a, r0 + (r1 - r0) * b, r, { ...o, flat: i > 1 || (o && o.flat) }); } return this; }
  /** Standing cylinder: front with round shading, flat lid on top. */
  drum(cx, top, w, h, r, o = {}) { const rx = w / 2, ry = o.ry ?? w * .2, r2 = o.top || r, bw = o.bot ?? 1; this.draw(cx - rx * Math.max(1, bw), top, cx + rx * Math.max(1, bw), top + h + ry, r, (x, y) => { const t = Math.max(0, Math.min(1, (y - top) / h)), q = rx * (1 + (bw - 1) * t), u = (x - cx) / q; if (Math.abs(u) > 1 || y < top || y > top + h + ry * Math.sqrt(1 - u * u)) return null; return [u, .15, this.tone(u * .9, .12)]; }, o); return this.draw(cx - rx, top - ry, cx + rx, top + ry, r2, (x, y) => { const u = (x - cx) / rx, v = (y - top) / ry; return u * u + v * v > 1 ? null : [0, -.5, o.lid ?? .74 - .12 * u]; }, { ...o, flat: 1 }); }
  /** Box seen from the front and slightly above. */
  box(x, y, w, h, r, o = {}) { const d = o.d ?? 3, g = o.v ?? .52; this.draw(x, y, x + w, y + h, r, (px, py) => px < x || px > x + w || py < y || py > y + h ? null : [px < x + 1 ? -.6 : px > x + w - 1 ? .6 : 0, .3, g + (px < x + 1.1 ? .16 : px > x + w - 1.1 ? -.2 : 0) - (py - y) / h * .14], o); return d ? this.draw(x, y - d, x + w, y, o.top || r, (px, py) => py < y - d || py > y || px < x || px > x + w ? null : [0, -.6, .84 - (py - y + d) / d * .08], { ...o, flat: 1 }) : this; }
  /** Flat plate from corner points. */
  poly(p, r, v = .55, o = {}) { let x0 = 99, y0 = 99, x1 = -99, y1 = -99; for (const [x, y] of p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } const n = o.n || [0, 0]; return this.draw(x0, y0, x1, y1, r, (x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [ax, ay] = p[i], [bx, by] = p[j]; if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) c = !c; } return c ? [n[0], n[1], v + (o.gx || 0) * ((x - x0) / (x1 - x0 + .01) - .5) + (o.gy || 0) * ((y - y0) / (y1 - y0 + .01) - .5)] : null; }, o); }
  px(x, y, h, g = 0) { x = Math.floor(x + this.ox); y = Math.floor(y + this.oy); if (x < 0 || y < 0 || x >= this.w || y >= this.h) return this; const c = typeof h === 'string' ? hex(h) : h, i = y * this.w + x; for (let q = 0; q < 3; q++) { this.c[i * 4 + q] = c[q]; this.e[i * 3 + q] = c[q] * g; } this.c[i * 4 + 3] = 255; return this; }
  dots(list, h, g) { for (const [x, y] of list) this.px(x, y, h, g); return this; }
  line(x0, y0, x1, y1, h, g) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) || 1; for (let i = 0; i <= n; i++) this.px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, h, g); return this; }
  /** Dark contour that takes on the colour next to it. */
  outline(k = .3) {
    const { w, h, c } = this, add = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (c[i * 4 + 3]) continue; let r = 0, g = 0, b = 0, n = 0; for (const [a, d] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const X = x + a, Y = y + d; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = (Y * w + X) * 4; if (c[j + 3]) { r += c[j]; g += c[j + 1]; b += c[j + 2]; n++; } } if (n) add.push(i, r / n, g / n, b / n); }
    for (let q = 0; q < add.length; q += 4) { const i = add[q] * 4; c[i] = add[q + 1] * k * .8 + 6; c[i + 1] = add[q + 2] * k * .8 + 5; c[i + 2] = add[q + 3] * k + 16; c[i + 3] = 255; } return this;
  }
}
