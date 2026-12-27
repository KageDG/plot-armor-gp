// Kulissen: aus Grundkörpern zusammengesetzt, in einem Netz verschmolzen, pro Kampf anders gefärbt.
import * as T from '../lib/three.js';
import { stageMat, stageLine, U, INKF } from './ink.js';
import { RNG, hex, mix3 } from './util.js';

// sky oben/unten, Boden 2x, Gebäude 3x, Akzent, Schattenton
export const PALETTES = [
  { sky: [0xffd21f, 0xff8a3d], g: [0x7a4bd1, 0x6a3cc0], b: [0xff6f91, 0x2ec4b6, 0xfff3d6], a: 0x1b9aaa, sh: 0x5a1a8c },
  { sky: [0x3fd6c6, 0xf7f0a0], g: [0xe8517a, 0xd43d68], b: [0xffb84d, 0x4f6bed, 0xffe9ef], a: 0xff3d6e, sh: 0x24348f },
  { sky: [0xff7ab8, 0xffd56b], g: [0x2f8f9d, 0x247a88], b: [0xf4e04d, 0x8a5bd6, 0xffffff], a: 0x22c1a1, sh: 0x5b1c6e },
  { sky: [0x8fd14f, 0xfff27a], g: [0xb0467e, 0x9c3a6e], b: [0x4aa3df, 0xffa15c, 0xf6e8ff], a: 0xef3e5b, sh: 0x1f3d7a },
  { sky: [0x4a35c9, 0xff6ba9], g: [0x1f9e8f, 0x17887b], b: [0xf5b700, 0xe94f64, 0x9be7ff], a: 0xfff05a, sh: 0x180f5c },
  { sky: [0xff5a4f, 0xffb35c], g: [0x3a2e7e, 0x31266e], b: [0x25b8a6, 0xf7d154, 0xffdfe8], a: 0x63e0ff, sh: 0x4a0d4f },
  { sky: [0x16b7d9, 0xb7f0d0], g: [0xf0a13a, 0xe08f26], b: [0xe64a8b, 0xfff6d9, 0x6c55c9], a: 0xf5e04a, sh: 0x0f4a80 },
  { sky: [0x2c1b6b, 0x7e3bb5], g: [0xc7406b, 0xb2345d], b: [0x2fae9e, 0xf08c3a, 0xf2e6ff], a: 0xffe14d, sh: 0x0d0838 },
  { sky: [0xf6f3ea, 0xffd1dc], g: [0xe7e1ff, 0xd6cdf7], b: [0xff5d73, 0x3aa7e0, 0xffffff], a: 0xffc21a, sh: 0x6a5acd },
];

export class Build { // sammelt Körper
  constructor() { this.p = []; this.n = []; this.s = []; this.c = []; this.i = []; this.M = new T.Matrix4(); this.stack = []; }
  add(geo, col, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
    const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(sx, sy, sz)); m.premultiply(this.M);
    const nm = new T.Matrix4().copy(m).invert().transpose(), P = geo.attributes.position, N = geo.attributes.normal, base = this.p.length / 3, v = new T.Vector3(), w = new T.Vector3(), acc = new Map(), keys = [];
    const c = typeof col === 'number' ? hex(col) : col, flip = m.determinant() < 0;
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const k = `${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`; keys.push(k); w.fromBufferAttribute(N, i).transformDirection(nm); if (flip) w.negate(); const a = acc.get(k) || acc.set(k, new T.Vector3()).get(k); a.add(w); v.applyMatrix4(m); this.p.push(v.x, v.y, v.z); this.n.push(w.x, w.y, w.z); this.c.push(...c); }
    for (const k of keys) { v.copy(acc.get(k)).normalize(); this.s.push(v.x, v.y, v.z); }
    const I = geo.index; if (I) for (let i = 0; i < I.count; i++) this.i.push(base + I.getX(i)); else for (let i = 0; i < P.count; i++) this.i.push(base + i); return this;
  }
  box(c, x, y, z, w, h, d, ry = 0, rz = 0, rx = 0) { return this.add(G.box, c, x, y, z, w, h, d, rx, ry, rz); }
  cyl(c, x, y, z, r, h, rx = 0, rz = 0) { return this.add(G.cyl, c, x, y, z, r, h, r, rx, 0, rz); }
  cone(c, x, y, z, r, h) { return this.add(G.cone, c, x, y, z, r, h, r); }
  ball(c, x, y, z, r, ry = r, rz = r) { return this.add(G.ball, c, x, y, z, r, ry, rz); }
  ring(c, x, y, z, r, rx = 0, ry = 0) { return this.add(G.ring, c, x, y, z, r, r, r, rx, ry); }
  mesh(line = .012) { const g = this.geo(), o = new T.Group(); o.add(new T.Mesh(g, stageMat()), new T.Mesh(g, stageLine(line))); o.children.forEach(m => m.frustumCulled = false); return o; }
  geo() { const g = new T.BufferGeometry(), A = (n, a) => g.setAttribute(n, new T.BufferAttribute(new Float32Array(a), 3)); A('position', this.p); A('normal', this.n); A('sn', this.s); A('col', this.c); g.setIndex(this.i); return g; }
}
export const G = { box: new T.BoxGeometry(1, 1, 1), cyl: new T.CylinderGeometry(1, 1, 1, 14), cone: new T.ConeGeometry(1, 1, 14), ball: new T.SphereGeometry(1, 14, 10), ring: new T.TorusGeometry(1, .08, 8, 28), hexa: new T.CylinderGeometry(1, 1, 1, 6), arch: new T.TorusGeometry(1, .16, 6, 16, Math.PI) };

const floor = (B, p, n, w, d, y = 0, z0 = -5) => { B.box(p.g[1], 0, y - .12, 8.5, w * 1.6, .2, 9); for (let i = 0; i < n; i++) for (let j = 0; j < Math.round(n * d / w); j++) { const s = w / n; B.box((i + j) % 2 ? p.g[0] : p.g[1], -w / 2 + (i + .5) * s, y - .1, z0 - d / 2 + 5 + (j + .5) * s, s, .2, s); } };
const planks = (B, p, w, d) => { for (let i = 0; i < 12; i++) B.box(i % 2 ? p.g[0] : p.g[1], 0, -.1, 1.6 + (i + .5) * .6, w, .2, .6); for (let i = 0; i < 16; i++) B.box(i % 2 ? p.g[0] : p.g[1], 0, -.1, -d / 2 + 1.6 + (i + .5) * d / 16, w, .2, d / 16); };
function house(B, p, r, x, z, w, h, d, ry = 0) {
  const c = p.b[r.int(3)], c2 = p.b[(r.int(2) + p.b.indexOf(c) + 1) % 3], M0 = B.M.clone(); B.M = new T.Matrix4().makeRotationY(ry).setPosition(x, 0, z).premultiply(M0);
  B.box(c, 0, h / 2, 0, w, h, d); B.box(c2, 0, h + .08, 0, w + .22, .16, d + .22); const nx = Math.max(1, Math.round(w / 1.1)), ny = Math.max(1, Math.floor((h - 1.2) / 1.25));
  for (let i = 0; i < nx; i++) { const wx = (i - (nx - 1) / 2) * (w / nx); B.box(p.a, wx, .62, d / 2 + .02, .55, 1.2, .08); if (r.chance(.5)) B.box(c2, wx, 1.35, d / 2 + .25, .9, .07, .55, 0, 0, .3); for (let j = 0; j < ny; j++) { const wy = 1.95 + j * 1.25; B.box(mix3(hex(p.sh), [0, 0, 0], .3), wx, wy, d / 2 + .01, .46, .72, .06); B.box(c2, wx, wy - .42, d / 2 + .05, .62, .07, .16); if (r.chance(.6)) for (const s of [-1, 1]) B.box(p.a, wx + s * .34, wy, d / 2 + .04, .2, .74, .05); } }
  B.M = M0;
}
const lampPost = (B, p, x, z) => { B.cyl(p.sh, x, 1.4, z, .05, 2.8).cyl(p.sh, x, .12, z, .16, .24).ball(p.a, x, 2.95, z, .2).cone(p.sh, x, 3.2, z, .26, .22); };
const column = (B, c, c2, x, z, h, r = .28) => { B.cyl(c, x, h / 2, z, r, h).cyl(c2, x, .12, z, r * 1.45, .24).cyl(c2, x, h - .1, z, r * 1.45, .22); for (let i = 0; i < 6; i++) B.cyl(c2, x + Math.cos(i * 1.05) * r, h / 2, z + Math.sin(i * 1.05) * r, r * .12, h - .4); };
const palm = (B, p, x, z, h) => { for (let i = 0; i < 6; i++) B.cyl(p.b[2], x + Math.sin(i * .25) * .25, (i + .5) * h / 6, z, .12 - i * .008, h / 6 * 1.05, 0, -.08); for (let i = 0; i < 7; i++) { const a = i * .9; B.add(G.cone, p.a, x + .35 + Math.cos(a) * .6, h + .02, z + Math.sin(a) * .6, .18, 1.5, .05, Math.sin(a) * 1.9, 0, -Math.cos(a) * 1.9); } };

export const ARENAS = {
  hafen(B, p, r) { planks(B, p, 26, 7); B.box(mix3(hex(p.sky[1]), hex(p.a), .6), 0, -.5, -14, 60, .1, 18); for (let i = 0; i < 9; i++) B.box([1, 1, 1], r.range(-14, 14), -.42, r.range(-14, -7), r.range(.8, 2.4), .02, .07); for (const x of [-7, -2.4, 3.2, 8]) { const c = p.b[r.int(3)], z = -7.5 - r.f() * 2; B.box(c, x, .1, z, 2.6, .8, 1.1).box(p.b[2], x - .4, .75, z, 1, .6, .8).cyl(p.sh, x + .5, 2, z, .05, 3.4).add(G.cone, p.a, x + .5, 2.5, z, .9, 2.2, .04); } for (const x of [-9, 9.5]) { for (const s of [-.6, .6]) B.box(p.sh, x + s, 2.6, -11, .16, 5.2, .16); B.box(p.a, x + 1, 5.3, -11, 5, .3, .3).cyl(p.sh, x + 2.8, 4.2, -11, .03, 2.2); } for (let i = 0; i < 8; i++) B.cyl(p.sh, -10 + i * 2.8, .3, -4.4, .13, .8); for (let i = 0; i < 6; i++) B.box(p.b[i % 3], r.pick([-6, -5.2, 5.6, 6.4]) + r.range(-.3, .3), .4 + (i > 3 ? .8 : 0), -3 + r.range(-.4, .4), .8, .8, .8, r.f()); lampPost(B, p, -4.2, -3.9); lampPost(B, p, 4.4, -3.9); B.ball(mix3(hex(p.sky[0]), [1, 1, 1], .6), 5, 9, -26, 3); },
  gasse(B, p, r) { floor(B, p, 12, 20, 9); for (let i = 0; i < 5; i++) house(B, p, r, -8 + i * 4, -5.4 - (i % 2) * .5, 3.8, 5 + r.f() * 3.5, 2.4); house(B, p, r, -8.6, -1.5, 4, 7, 2.4, 1.35); house(B, p, r, 8.6, -1.5, 4, 6.4, 2.4, -1.35); for (let i = 0; i < 9; i++) { const x = -5 + i * 1.25; B.box(p.b[i % 3], x, 4.4 + Math.sin(i) * .1, -2.8, .6, .8, .02, 0, r.range(-.1, .1)); } B.cyl(p.sh, 0, 4.85, -2.8, .015, 14, 0, 1.5708); lampPost(B, p, -4.4, -3.4); B.cyl(p.b[0], 3.6, .35, -3.6, .3, .7).ball(p.a, 3.6, 1, -3.6, .5, .45); },
  markt(B, p, r) { floor(B, p, 14, 24, 12); for (let i = 0; i < 5; i++) { const x = -7.2 + i * 3.6, z = -4.4 - (i % 2) * .7; B.box(p.b[2], x, .45, z, 2.2, .9, 1); for (const s of [-1, 1]) B.cyl(p.sh, x + s, 1.1, z + .4, .04, 2.2); for (let k = 0; k < 6; k++) B.box(k % 2 ? p.a : p.b[i % 3], x - 1 + k * .4 + .02, 2.25, z + .2, .4, .06, 1.5, 0, 0, .25); for (let k = 0; k < 10; k++) B.ball(p.b[(k + i) % 3], x - .9 + (k % 5) * .45, .98 + (k > 4 ? .13 : 0), z + (k > 4 ? 0 : .28), .15); } B.box(p.b[1], 0, 4, -12, 3, 8, 3).add(G.cone, p.a, 0, 9.4, -12, 2.4, 3, 2.4).box(p.sh, 0, 6, -10.4, 1, 1.6, .1); for (const x of [-9, 9]) house(B, p, r, x, -9, 5, 6, 3); palm(B, p, -5.4, -3, 3.4); palm(B, p, 5.6, -3, 3.8); },
  bahnhof(B, p, r) { floor(B, p, 12, 24, 7); B.box(p.a, 0, .01, -2.75, 24, .05, .16); for (let i = 0; i < 3; i++) { const x = -9 + i * 9; B.box(p.b[0], x, 1.6, -5.2, 8.6, 2.7, 1.8).box(p.b[2], x, 1.2, -4.27, 8.6, .18, .06).box(p.sh, x, 3, -5.2, 8.7, .15, 1.9); for (let k = 0; k < 5; k++) B.box(mix3(hex(p.sky[0]), [1, 1, 1], .3), x - 3.2 + k * 1.6, 2.1, -4.27, 1, .8, .06); } for (let i = 0; i < 6; i++) { const x = -10 + i * 4; column(B, p.b[1], p.a, x, -3.4, 4.4, .18); B.add(G.arch, p.b[1], x + 2, 4.3, -3.4, 2, 1.2, .7); } B.box(p.b[1], 0, 5.7, -4, 26, .25, 4); B.cyl(p.b[2], 0, 3.9, -3.2, .55, .12, 1.5708).ring(p.sh, 0, 3.9, -3.13, .55).box(p.sh, 0, 4.05, -3.1, .05, .36, .03).box(p.sh, .12, 3.9, -3.1, .3, .05, .03); for (const x of [-5.6, 5.8]) B.box(p.a, x, .45, -2.6, 1.8, .1, .5).box(p.a, x, .8, -2.82, 1.8, .5, .08); },
  zug(B, p, r) { B.box(p.g[1], 0, -.12, 6, 24, .2, 9); for (let i = 0; i < 14; i++) B.box(i % 2 ? p.g[0] : p.g[1], -9 + i * 1.4, -.1, -.6, 1.4, .2, 5.2); B.box(p.b[0], 0, .75, -3.1, 22, 1.5, .2).box(p.b[0], 0, 3.45, -3.1, 22, .9, .2); for (let i = 0; i < 9; i++) { const x = -10 + i * 2.5; B.box(p.a, x, 2.2, -3.05, .35, 1.6, .24); B.box(p.b[1], x, .5, -2.4, 1.1, .45, .8).box(p.b[1], x, 1.05, -2.75, 1.1, 1, .22).ball(p.a, x, 1.62, -2.72, .5, .18, .16); B.cyl(p.b[2], x + 1.25, 3.45, -2.2, .16, .3).ball([1, 1, .85], x + 1.25, 3.25, -2.2, .18); } B.box(p.b[2], 0, 3.98, -1, 22, .16, 5); B.cyl(p.a, 0, 3.55, -2.3, .03, 22, 0, 1.5708); for (let i = 0; i < 12; i++) B.box(p.sh, -14 + i * 3 + r.f(), 1.2, -11, r.range(1, 2.4), r.range(2, 5), 1); },
  bruecke(B, p, r) { planks(B, p, 30, 5); for (const z of [-3.2]) { B.box(p.b[0], 0, 1, z, 30, .1, .12).box(p.b[0], 0, .55, z, 30, .07, .08); for (let i = 0; i < 24; i++) B.box(p.b[0], -14 + i * 1.2, .5, z, .08, 1, .08); } for (const x of [-7, 7]) { B.box(p.b[1], x, 5, -3.6, .9, 11, .9).box(p.b[1], x, 8, -3.6, 1.4, .5, 1.3).box(p.a, x, 10.8, -3.6, 1.2, .5, 1.2); for (let i = 1; i < 9; i++) for (const s of [-1, 1]) { const L = Math.hypot(i * 1.5, 9 - i * .2); B.box(p.b[2], x + s * i * .75, 1 + (10 - 1) / 2 + .4 - i * .1, -3.4, .05, L, .05, 0, s * Math.atan2(i * 1.5, 9)); } } for (let i = 0; i < 16; i++) B.box(p.b[i % 3], -20 + i * 2.7, r.range(-1, 1.5), -20, 2, r.range(4, 9), 2); B.ball(mix3(hex(p.a), [1, 1, 1], .5), -4, 9.5, -30, 4); },
  museum(B, p, r) { floor(B, p, 16, 20, 9); B.box(p.b[0], 0, 3.2, -5, 24, 6.4, .3).box(p.b[2], 0, .3, -4.8, 24, .6, .2).box(p.b[2], 0, 5.6, -4.8, 24, .3, .3); for (let i = 0; i < 5; i++) { const x = -8 + i * 4, w = r.range(1.4, 2.2), h = r.range(1.5, 2.3); B.box(p.a, x, 3, -4.75, w + .3, h + .3, .14).box(p.b[1], x, 3, -4.68, w, h, .1).ball(p.b[2], x + r.range(-.2, .2), 3 + r.range(-.2, .2), -4.66, w * .28, h * .25, .06).box(p.sh, x, 2.55, -4.64, w * .7, .12, .05, 0, r.range(-.5, .5)); } for (let i = 0; i < 6; i++) column(B, p.b[2], p.a, -10 + i * 4, -3.9, 5.4, .24); for (const x of [-5.2, 5.4]) { B.box(p.b[2], x, .5, -2.8, .8, 1, .8).ball(p.b[1], x, 1.5, -2.8, .3, .4).cyl(p.b[1], x, 1.1, -2.8, .12, .3).ball(p.b[1], x, 1.15, -2.8, .42, .14, .25); } B.cyl(p.sh, 0, 5.6, -2, .02, 1.4).ring(p.a, 0, 4.9, -2, .8, 1.5708); for (let i = 0; i < 8; i++) B.ball([1, 1, .8], Math.cos(i * .785) * .8, 5.02, -2 + Math.sin(i * .785) * .8, .1); },
  theater(B, p, r) { planks(B, p, 20, 7); for (let i = 0; i < 26; i++) B.cyl(i % 2 ? p.b[0] : mix3(hex(p.b[0]), hex(p.sh), .35), -9 + i * .72, 3, -4.6 - Math.sin(i * .9) * .16, .42, 6.4); for (let i = 0; i < 12; i++) B.add(G.ball, p.a, -8.8 + i * 1.6, 5.8, -4, .95, .55, .3); for (const x of [-8, 8]) for (let i = 0; i < 4; i++) B.cyl(p.b[0], x + (i - 1.5) * .5, 3, -2.8, .32, 6.4); for (let i = 0; i < 9; i++) B.ball([1, 1, .75], -6 + i * 1.5, .12, 1.8, .13); B.cyl(p.b[1], -4.8, .8, -3.4, .06, 1.6).ring(p.b[1], -4.8, 1.9, -3.4, .4).add(G.cone, p.b[2], 4.6, 1.2, -3.4, .9, 2.4, .9).ball(p.a, 4.6, 2.5, -3.4, .22); B.add(G.cone, mix3(hex(p.sky[1]), [1, 1, 1], .5), 5, 6.2, -5.2, 1.1, .01, 1.1); },
  dach(B, p, r) { floor(B, p, 10, 20, 7); B.box(p.b[2], 0, .35, -4.2, 20, .7, .3); for (let i = 0; i < 18; i++) { const w = r.range(1.4, 3), h = r.range(3, 10); B.box(p.b[i % 3], -22 + i * 2.6, h / 2 - 5, -13 - r.f() * 8, w, h, w); B.box(p.sh, -22 + i * 2.6, h - 4.9, -13 - r.f() * 3, .3, .9, .3); } for (const x of [-6, 6.4]) { for (const [a, b] of [[-.6, -.6], [.6, -.6], [-.6, .6], [.6, .6]]) B.cyl(p.sh, x + a, 1, -3 + b, .05, 2); B.cyl(p.b[0], x, 2.8, -3, .95, 1.6).cone(p.a, x, 4, -3, 1.1, .8); } B.box(p.b[1], 0, .8, -3.4, 1.3, 1.6, 1).box(p.a, 0, 1.68, -3.4, 1.5, .14, 1.2); for (let i = 0; i < 10; i++) B.box([1, 1, 1], r.range(-7, 7), r.range(1.6, 6), r.range(-7, -4), .5, .66, .01, r.f() * 3, r.f() * 3, r.f()); B.ball([1, 1, 1], 6, 8.5, -30, 4.5); },
};

// Umgebungsobjekte und Ereignis-Requisiten
export const PROPMODELS = {
  hydrant: (B, p) => B.cyl(p.b[0], 0, .35, 0, .18, .7).ball(p.b[0], 0, .72, 0, .19).cyl(p.a, 0, .5, 0, .08, .56, 0, 1.5708).cyl(p.sh, 0, .05, 0, .26, .1),
  lamp: (B, p) => lampPost(B, p, 0, 0), steam: (B, p) => { B.cyl(p.b[1], 0, .8, 0, .14, 1.6).cyl(p.b[1], .3, 1.6, 0, .14, .7, 0, 1.5708).ring(p.a, 0, .9, .2, .22).cyl(p.sh, .68, 1.6, 0, .19, .1, 0, 1.5708); },
  mirror: (B, p) => B.box(p.a, 0, 1, 0, 1, 2, .12, 0, .06).box([.85, .97, 1], 0, 1, .06, .8, 1.8, .06, 0, .06), power: (B, p) => B.box(p.b[2], 0, .65, 0, .8, 1.3, .5).box(p.a, 0, .75, .26, .5, .6, .04).add(G.cone, p.sh, 0, .75, .3, .14, .36, .02),
  fruit: (B, p) => { B.box(p.b[2], 0, .35, 0, 1.2, .7, .7); for (let i = 0; i < 9; i++) B.ball(p.b[i % 2], -.4 + (i % 3) * .4, .8 + Math.floor(i / 6) * .12, -.2 + Math.floor(i / 3) * .2, .16); }, crate: (B, p) => B.box(p.b[1], 0, .4, 0, .8, .8, .8).box(p.b[0], .1, 1.1, 0, .6, .6, .6, .4).box(p.a, 0, .4, .41, .8, .12, .03, 0, .78),
  news: (B, p) => { for (let i = 0; i < 7; i++) B.box(i % 2 ? [1, 1, 1] : p.b[2], (i % 3) * .02, .06 + i * .11, 0, .7, .1, .5, i * .12); },
  glas: (B, p) => { B.box(p.a, 0, 1.3, 0, 1.7, 2.6, .16); for (let i = 0; i < 6; i++) B.box(p.b[i % 3], -.5 + (i % 3) * .5, .75 + Math.floor(i / 3) * 1.1, .06, .42, .98, .1); }, faden: (B, p) => { B.box(p.b[2], 0, .45, 0, 1.4, .08, .8).box(p.sh, -.55, .2, 0, .08, .5, .6).box(p.sh, .55, .2, 0, .08, .5, .6).box(p.b[0], .3, .85, 0, .2, .7, .2).box(p.b[0], 0, 1.15, 0, .8, .2, .2).cyl(p.sh, -.32, .8, 0, .02, .6).cyl(p.a, .3, 1.38, 0, .1, .26).ring(p.a, .55, .95, 0, .22, 0, 1.57); },
  uhr: (B, p) => { B.box(p.b[1], 0, 1.2, 0, .7, 2.4, .4).box(p.a, 0, 2.5, 0, .9, .2, .5).cyl([1, 1, 1], 0, 2, .2, .27, .06, 1.5708).box(p.sh, 0, 2.09, .25, .03, .2, .02).box(p.sh, .06, 2, .25, .14, .03, .02).box(p.sh, 0, .95, .19, .4, 1.1, .05).cyl(p.a, 0, 1.05, .24, .02, .7).cyl(p.a, 0, .7, .25, .11, .04, 1.5708); }, muenze: (B, p) => { B.box(p.b[0], 0, .9, 0, 1, 1.8, .6).box([1, 1, 1], 0, 1.2, .3, .76, .36, .05).cyl(p.a, 0, 1.9, 0, .5, .5, 1.5708).cyl(p.sh, .6, 1.2, 0, .03, .7).ball(p.b[1], .6, 1.6, 0, .11); for (let i = 0; i < 3; i++) B.ball(p.b[i], -.25 + i * .25, 1.2, .32, .09); },
  motte: (B, p) => { B.cyl(p.sh, 0, 1, 0, .05, 2).cyl(p.b[1], 0, .06, 0, .4, .12).add(G.cone, p.a, 0, 2.15, 0, .55, .6, .55).ball([1, 1, .8], 0, 1.88, 0, .16); }, rost: (B, p) => { B.cyl(p.b[1], 0, 1.1, 0, .09, 1.9).ring(p.b[1], 0, 2.2, 0, .2).box(p.b[1], 0, 1.75, 0, .9, .12, .12).add(G.arch, p.b[1], 0, .75, 0, .72, -.62, .7); },
  papier: (B, p) => { B.box(p.b[1], 0, 1, 0, 1.4, 2, .9).box(p.a, 0, 2.1, .1, 1.7, .16, 1.2).box(p.sh, 0, 1.3, .44, 1.1, .8, .06); for (let i = 0; i < 6; i++) B.box([1, 1, 1], -.4 + (i % 3) * .4, .4 + Math.floor(i / 3) * .4, .48, .32, .34, .04); }, radio: (B, p) => { B.box(p.b[0], 0, .8, 0, 1.1, 1.6, .55).cyl(p.a, 0, 1.6, 0, .55, .55, 1.5708).cyl(p.sh, -.0, .55, .28, .36, .05, 1.5708).cyl(p.b[2], 0, .55, .3, .16, .06, 1.5708).box([1, 1, .8], 0, 1.25, .28, .7, .2, .05); },
  bluete: (B, p) => { B.cyl(p.b[1], 0, .3, 0, .4, .6); for (let i = 0; i < 7; i++) { const a = i * .9; B.add(G.cone, 0x2aa35a, Math.cos(a) * .35, 1, Math.sin(a) * .35, .1, 1.3, .1, Math.sin(a) * .4, 0, -Math.cos(a) * .4); } for (let i = 0; i < 6; i++) { const a = i * 1.047; B.ball(p.b[0], Math.cos(a) * .28, 1.9 + Math.sin(a) * .28, .05, .2, .2, .07); } B.ball(p.a, 0, 1.9, .1, .17); }, knochen: (B, p) => { for (let i = 0; i < 6; i++) B.add(G.arch, 0xf5eddc, 0, .1, -.9 + i * .36, .9 - Math.abs(i - 2) * .1, 1.2 - Math.abs(i - 2) * .12, .5); B.cyl(0xf5eddc, 0, 1.35, 0, .09, 2.2, 1.5708); },
};

const SKYF = INKF + `
varying vec2 vU; uniform vec3 uA,uB,uC; uniform float uMode,uSeedS; uniform vec2 uCen;
float h1(float n){ return fract(sin(n*91.7)*43758.5); }
void main(){ vec3 o;
 if(uMode<.5){ float y=vU.y+sin(vU.x*5.+uSeedS)*.03; float t=clamp(y*1.35-.25,0.,1.); o=mix(uB,uA,dots(.75*(1.-t))); float cl=0.; for(int i=0;i<4;i++){ float f=float(i); vec2 c=vec2(fract(h1(f+uSeedS)+uTime*.004*(1.+f)),.55+.12*f); vec2 d=(vU-c)*vec2(2.2,7.); cl=max(cl,step(length(d+vec2(sin(d.x*9.)*.06,abs(sin(d.x*7.+f))*-.25)),.42)); } o=mix(o,mix(uA,vec3(1.),.55),cl); }
 else { vec2 d=vU-uCen; float a=atan(d.y,d.x)*(uMode>1.5?0.:1.), r=length(d); float k; if(uMode>1.5){ float row=floor(vU.y*70.); k=step(.45,h1(row+uSeedS))*step(fract(vU.x*.7+h1(row)*3.-uTime*(3.+h1(row+3.)*4.)),.55+.3*h1(row+9.)); k*=step(.13,abs(vU.y-.5)*.9+h1(row+5.)*.12); }
  else { float s=floor(a*32.+uSeedS+floor(uTime*14.)*7.); float w=h1(s); k=step(.35+.5*w,r*1.25+.12*sin(uTime*30.+s))*step(.3,w)*step(abs(fract(a*32.+uSeedS)-.5),.12+.5*r); }
  o=mix(mix(uC,uA,dots(.6*clamp(r*1.6-.3,0.,1.))),uInk,k); }
 gl_FragColor=vec4(mono(o),1.); }`;
export class World {
  constructor(scene) {
    this.scene = scene; this.group = new T.Group(); scene.add(this.group);
    this.sky = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { ...U, uA: { value: new T.Vector3() }, uB: { value: new T.Vector3() }, uC: { value: new T.Vector3(1, 1, 1) }, uMode: { value: 0 }, uSeedS: { value: 1 }, uCen: { value: new T.Vector2(.5, .5) } }, vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,1.,1.); }', fragmentShader: SKYF }));
    this.sky.renderOrder = -100; this.sky.frustumCulled = false; scene.add(this.sky); this.prop = null;
  }
  set(arena, pal, seed) {
    for (const c of [...this.group.children]) { this.group.remove(c); c.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); }
    const p = this.pal = PALETTES[pal % PALETTES.length], B = new Build(), r = RNG(seed); if (ARENAS[arena]) ARENAS[arena](B, p, r); else floor(B, p, 10, 16, 9);
    this.set3D = B.mesh(.014); this.group.add(this.set3D); this.prop = null;
    const s = this.sky.material.uniforms; s.uA.value.set(...hex(p.sky[0])); s.uB.value.set(...hex(p.sky[1])); s.uSeedS.value = seed % 50; U.uShade.value.set(...hex(p.sh)); U.uFogC.value.set(...hex(p.sky[1])); this.mode(0);
  }
  addProp(id, x, z, s = 1, ry = 0) { if (this.prop) { this.group.remove(this.prop); this.prop = null; } if (!PROPMODELS[id]) return; const B = new Build(); PROPMODELS[id](B, this.pal); const m = B.mesh(.012); m.position.set(x, 0, z); m.scale.setScalar(s); m.rotation.y = ry; this.group.add(m); this.prop = m; return m; }
  // 0 = Kulisse, 1 = Fokuslinien, 2 = Tempolinien
  mode(m, col) { this.sky.material.uniforms.uMode.value = m; if (this.set3D) this.set3D.visible = m === 0; if (this.prop) this.prop.visible = m === 0; if (col) this.sky.material.uniforms.uC.value.set(...col); }
}
