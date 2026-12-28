// A very small sculptor for pixel art. Shapes are placed in 3D, every pixel keeps its surface normal,
// colours come from short hand-picked ramps. The game lights the result again with real moving lights.
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';

const hex = s => s.split(',').map(h => parseInt(h, 16));
// dark to light, hue shifts towards violet in the shadows and towards yellow in the light
export const M = Object.fromEntries(Object.entries({
  red: '4a0d2a,8c1a2e,d0302e,f25a3a,ff9a5c,ffd9a0', wood: '5a3426,8f5a38,c98f5a,ecc48a,fbe6b8,fffbe4', kraft: '4a2a2a,7a4a34,a86e40,cf9856,e9bf7c,f8e0ac',
  dark: '17112a,2a2142,41365e,5f5583,8a82ad,c0bbd8', steel: '1c2238,333f5c,566a88,8399b0,b8cbd6,e8f4f2', teal: '0d2a3a,15505c,1f8480,3fbf9c,8fe8b4,dcffd8',
  blue: '141a4a,22388c,2f66d0,4a9cf0,8ad0ff,d8f4ff', ice: '2a3a7a,4a6cb8,78a8e0,a8d8f4,d8f6ff,ffffff', purple: '1c1038,3c1f6a,6a34a0,a054cc,d48ae8,f8ccff',
  pink: '4a1040,8c1c5c,d03a7c,f46a98,ffa8b8,ffe0dc', green: '0f2a2c,1c5040,2f8048,66b04a,b0d860,ecf8a0', yellow: '5a2a10,a05414,e08c1c,fbc02c,ffe66a,fffbd0',
  paper: '5a4660,857086,bba6a8,e4d4c0,f8f0dc,ffffff', soot: '0c0a18,1a1628,2c2540,453a5a,665a7c,9a90b0', brick: '2a1230,4e1f42,7a3350,a64f5c,cf7a68,eeb088',
  snow: '5a6ab0,8ca4dc,bcd4f4,e4f2ff,ffffff,ffffff', orange: '5a1a1a,a0341c,e0601c,fb8c2c,ffc060,fff0b0', skin: '6a3040,a85a50,e0967a,f8c8a0,ffe8cc,ffffff',
  brass: '3a2030,6e3c28,a8682c,dca03c,f8d870,fffbd0', moss: '14282c,24443a,3c6640,628c48,94b458,ccdc80', plum: '1a1230,302048,4c3464,6e4f84,9674a4,c4a4c4',
  gunk: '16302a,2a5a2c,5a9428,9cd034,d8f468,fbffc8', stone: '221e34,3a3650,5a5670,807c92,aaa8b4,d8d8d8', slate: '131a34,212c50,354670,50668e,7890b0,acc0d0', night: '0c0c24,161a3c,222a56,343f74,4c5c94,6c80b4',
  plank: '1a2436,26384a,34505e,456a72,5e8a88,86b0a0', leaf: '102c30,1a4a40,2c6c48,4c9450,86bc58,c8e078', water: '0c1c44,123468,1a5890,2c88b4,5cc4d0,b4f4e8', wax: '6a3a5a,b06a80,e8a8a0,fbdcc4,fff6e4,ffffff',
}).map(([k, v]) => [k, hex(v)]));
const L = (() => { const v = [-.45, -.62, .64], l = Math.hypot(...v); return v.map(a => a / l); })();
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const mix = (a, b, t) => { let o = 0; for (const k of [16, 8, 0]) o |= Math.round((a >> k & 255) * (1 - t) + (b >> k & 255) * t) << k; return o; };

export class S {
  constructor(w, h, ax = w >> 1, ay = h - 3) { const n = w * h; Object.assign(this, { w, h, ax, ay, ox: 0, oy: 0, z: new Float32Array(n).fill(-1e9), nx: new Float32Array(n), ny: new Float32Array(n), mat: new Array(n).fill(null), b: new Float32Array(n), c: new Int32Array(n).fill(-1), e: new Uint8Array(n), ht: new Int16Array(n).fill(-1), noOut: new Uint8Array(n) }); }
  at(x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? -1 : y * this.w + x; }
  put(x, y, z, nx, ny, m, b = 0, e = 0) { const i = this.at(Math.round(x + this.ox), Math.round(y + this.oy)); if (i < 0 || z < this.z[i]) return; this.z[i] = z; this.nx[i] = nx; this.ny[i] = ny; this.mat[i] = m; this.b[i] = b; this.c[i] = -1; this.e[i] = e; }
  /** ellipsoid */
  ell(cx, cy, rx, ry, m, { z = 0, rot = 0, b = 0, e = 0, clip, flat = 0 } = {}) { const R = Math.max(rx, ry) + 1, c = Math.cos(rot), s = Math.sin(rot), rz = Math.min(rx, ry); for (let y = Math.floor(cy - R); y <= cy + R; y++) for (let x = Math.floor(cx - R); x <= cx + R; x++) { const u = x + .5 - cx, v = y + .5 - cy, a = (u * c + v * s) / rx, d = (-u * s + v * c) / ry, q = a * a + d * d; if (q > 1 || clip && !clip(x, y)) continue; const nz = Math.sqrt(1 - q), k = 1 - flat; this.put(x, y, z + nz * rz, (a * c - d * s) * k, (a * s + d * c) * k, m, b, e); } return this; }
  /** limb with two radii */
  cap(x0, y0, r0, x1, y1, r1, m, { z = 0, z1 = z, b = 0, e = 0 } = {}) { const dx = x1 - x0, dy = y1 - y0, l = dx * dx + dy * dy || 1, R = Math.max(r0, r1) + 1; for (let y = Math.floor(Math.min(y0, y1) - R); y <= Math.max(y0, y1) + R; y++) for (let x = Math.floor(Math.min(x0, x1) - R); x <= Math.max(x0, x1) + R; x++) { const u = x + .5, v = y + .5, t = Math.max(0, Math.min(1, ((u - x0) * dx + (v - y0) * dy) / l)), r = r0 + (r1 - r0) * t, a = (u - x0 - dx * t) / r, d = (v - y0 - dy * t) / r, q = a * a + d * d; if (q > 1) continue; this.put(x, y, z + (z1 - z) * t + Math.sqrt(1 - q) * r, a, d, m, b, e); } return this; }
  /** flat polygon with a constant or bent normal */
  poly(p, m, { z = 0, n = [0, 0], b = 0, e = 0, bend = 0 } = {}) { const xs = p.map(q => q[0]), ys = p.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); for (let y = Math.floor(y0); y <= y1; y++) for (let x = Math.floor(x0); x <= x1; x++) { const u = x + .5, v = y + .5; let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > v) !== (p[j][1] > v) && u < (p[j][0] - p[i][0]) * (v - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; if (c) this.put(x, y, z, n[0] + bend * ((u - x0) / (x1 - x0) * 2 - 1), n[1] + bend * .6 * ((v - y0) / (y1 - y0) * 2 - 1), m, b, e); } return this; }
  rect(x, y, w, h, m, o = {}) { const { z = 0, n = [0, 0], b = 0, e = 0 } = o; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.put(x + i, y + j, z, n[0], n[1], m, typeof b === 'function' ? b(i, j) : b, e); return this; }
  /** standing cylinder */
  cyl(x, y, w, h, m, { z = 0, b = 0, e = 0, bow = 0 } = {}) { for (let i = 0; i < w; i++) { const a = (i + .5) / w * 2 - 1, d = Math.round(Math.sqrt(1 - a * a) * bow); for (let j = 0; j < h; j++) this.put(x + i, y + j + d, z + Math.sqrt(1 - a * a) * w / 2, a * .92, 0, m, b, e); } return this; }
  /** crate seen from above and in front: a lid and a front */
  box(x, y, w, d, h, m, { z = 0, m2 = m, bev = 1, b = 0, bf = -1 } = {}) { this.rect(x, y, w, d, m, { z, n: [0, -.35], b }); this.rect(x, y + d, w, h, m2, { z, n: [0, .55], b: b + bf }); if (bev) { for (let i = 0; i < w; i++) { this.put(x + i, y, z + .1, 0, -.8, m, b + 1); this.put(x + i, y + d - 1, z + .1, 0, .2, m, b + 1); } for (let j = 0; j < d; j++) { this.put(x, y + j, z + .1, -.7, -.3, m, b); this.put(x + w - 1, y + j, z + .1, .7, 0, m, b - 1); } } return this; }
  /** paint: exact pixels on top of whatever is there, the surface below keeps its direction */
  px(x, y, col, e = 0, w = 1, h = 1) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = this.at(Math.round(x) + i + this.ox, Math.round(y) + j + this.oy); if (k < 0) continue; if (this.z[k] < -1e8) { this.z[k] = 50; this.mat[k] = M.dark; } this.c[k] = typeof col === 'string' ? parseInt(col, 16) : col; this.e[k] = e; } return this; }
  art(x, y, rows, leg, e = 0) { rows.forEach((r, j) => [...r].forEach((c, i) => { if (leg[c] !== undefined) this.px(x + i, y + j, leg[c], e); })); return this; }
  /** darken or lighten what is there by whole ramp steps */
  tone(x, y, w, h, b) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = this.at(x + i + this.ox, y + j + this.oy); if (k >= 0) this.b[k] += b; } return this; }
  each(f) { for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) { const i = y * this.w + x; if (this.z[i] > -1e8) f(x, y, i); } return this; }
  shade(i, x, y, dith = 0) { if (this.c[i] >= 0) return this.c[i]; const r = this.mat[i], nx = this.nx[i], ny = this.ny[i], nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)), v = nx * L[0] + ny * L[1] + nz * L[2]; let t = (v + .42) / 1.42 * 4.7 + this.b[i]; if (dith) t += (B4[(y & 3) * 4 + (x & 3)] / 15 - .5) * dith; return r[Math.max(0, Math.min(r.length - 1, Math.floor(t)))]; }
  /** colour and direction of every pixel, with tinted outline and creases */
  bake({ out = true, dith = 0, crease = 3.2, height } = {}) {
    const { w, h } = this, n = w * h, C = new Uint8Array(n * 4), D = new Uint8Array(n * 4), col = new Int32Array(n).fill(-1);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (this.z[i] < -1e8) continue; let q = 0; if (crease && this.c[i] < 0) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = this.at(x + a, y + b); if (k >= 0 && this.z[k] > -1e8 && this.z[k] - this.z[i] > crease) q = 1; } if (q) this.b[i] -= 1.25; col[i] = this.shade(i, x, y, dith); }
    const set = (i, c, nx, ny, ht, e) => { C[i * 4] = c >> 16; C[i * 4 + 1] = c >> 8 & 255; C[i * 4 + 2] = c & 255; C[i * 4 + 3] = 255; D[i * 4] = Math.round((nx * .5 + .5) * 255); D[i * 4 + 1] = Math.round((ny * .5 + .5) * 255); D[i * 4 + 2] = Math.max(0, Math.min(31, ht)) * 8 + Math.max(0, Math.min(7, e)); D[i * 4 + 3] = 255; };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, H = height ? height(x, y, i) : this.ht[i] >= 0 ? this.ht[i] : Math.max(0, this.ay - y); if (col[i] >= 0) { set(i, col[i], this.nx[i], this.ny[i], H, this.e[i]); continue; } if (!out) continue; let best = -1, a = 0, b = 0; for (const [p, q] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) { const k = this.at(x + p, y + q); if (k >= 0 && col[k] >= 0 && !this.noOut[k]) { best = k; a -= p; b -= q; } } if (best < 0) continue; const m = this.mat[best] || M.dark, l = Math.hypot(a, b) || 1; set(i, mix(m[0], 0x0c0820, .42), a / l * .8, b / l * .8, H, 0); }
    return { w, h, ax: this.ax, ay: this.ay, C, D };
  }
}
export const lerp = (a, b, t) => a + (b - a) * t, sin = t => Math.sin(t * Math.PI * 2), cos = t => Math.cos(t * Math.PI * 2);

// ---------- PNG and atlas
const CT = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ n >>> 1 : n >>> 1; return n >>> 0; }), crc = b => { let c = ~0; for (const x of b) c = CT[(c ^ x) & 255] ^ c >>> 8; return ~c >>> 0; };
export function png(file, w, h, rgba, ch = 4) { const raw = Buffer.alloc((w * ch + 1) * h); for (let y = 0; y < h; y++) { const o = y * (w * ch + 1); raw[o] = y ? 2 : 0; for (let x = 0; x < w; x++) for (let c = 0; c < ch; c++) raw[o + 1 + x * ch + c] = rgba[(y * w + x) * 4 + c] - (y ? rgba[((y - 1) * w + x) * 4 + c] : 0) & 255; } const chunk = (t, d) => { const l = Buffer.alloc(4), e = Buffer.alloc(4), b = Buffer.concat([Buffer.from(t), d]); l.writeUInt32BE(d.length); e.writeUInt32BE(crc(b)); return Buffer.concat([l, b, e]); }, H = Buffer.alloc(13); H.writeUInt32BE(w, 0); H.writeUInt32BE(h, 4); H[8] = 8; H[9] = ch === 4 ? 6 : 2; writeFileSync(file, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', H), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))])); }
/** cuts away empty borders, then packs everything on shelves */
export function pack(sprites, W) {
  const list = Object.entries(sprites).map(([name, s]) => { let x0 = s.w, y0 = s.h, x1 = -1, y1 = -1; for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) if (s.C[(y * s.w + x) * 4 + 3]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (x1 < 0) { x0 = y0 = x1 = y1 = 0; } return { name, s, x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }; }).sort((a, b) => b.h - a.h || b.w - a.w);
  let x = 1, y = 1, row = 0; for (const f of list) { if (x + f.w + 1 > W) { x = 1; y += row + 1; row = 0; } f.x = x; f.y = y; x += f.w + 1; row = Math.max(row, f.h); }
  const H = Math.ceil((y + row + 1) / 4) * 4, C = new Uint8Array(W * H * 4), D = new Uint8Array(W * H * 4), map = {};
  for (const f of list) { for (let j = 0; j < f.h; j++) for (let i = 0; i < f.w; i++) { const a = ((f.y0 + j) * f.s.w + f.x0 + i) * 4, b = ((f.y + j) * W + f.x + i) * 4; for (let k = 0; k < 4; k++) { C[b + k] = f.s.C[a + k]; D[b + k] = f.s.D[a + k]; } } map[f.name] = [f.x, f.y, f.w, f.h, f.s.ax - f.x0, f.s.ay - f.y0]; }
  for (let i = 3; i < D.length; i += 4) D[i] = 255; return { W, H, C, D, map };
}
