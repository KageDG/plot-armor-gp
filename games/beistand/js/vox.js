// Voxel-Baukasten: alles Sichtbare entsteht hier aus Würfeln, ohne Bilddateien.
import * as THREE from '../lib/three.module.min.js';
import { NX, NY, NZ, N, T, I, XYZ, RNG, sculpt, hit, ESS } from './core.js';

const LIN = new Float32Array(256); for (let i = 0; i < 256; i++) { const c = i / 255; LIN[i] = c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }
export const rgb = h => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
export function hsl(h, s, l) { h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l)); const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))))); return (f(0) << 16) | (f(8) << 8) | f(4); }
export const mul = (c, k) => { const [r, g, b] = rgb(c); const q = x => Math.max(0, Math.min(255, Math.round(x * k))); return (q(r) << 16) | (q(g) << 8) | q(b); };
export const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return (Math.round(A[0] + (B[0] - A[0]) * t) << 16) | (Math.round(A[1] + (B[1] - A[1]) * t) << 8) | Math.round(A[2] + (B[2] - A[2]) * t); };
export const css = c => '#' + c.toString(16).padStart(6, '0');


// Flächenbauer: feste Voxel hinter gepolstertem Rand, damit Nachbarn ohne Grenzprüfung gelesen werden.
// f: Normale, dann zwei Kantenrichtungen
const FACES = [[1, 0, 0, 0, 1, 0, 0, 0, 1], [-1, 0, 0, 0, 0, 1, 0, 1, 0], [0, 1, 0, 0, 0, 1, 1, 0, 0], [0, -1, 0, 1, 0, 0, 0, 0, 1], [0, 0, 1, 1, 0, 0, 0, 1, 0], [0, 0, -1, 0, 1, 0, 1, 0, 0]];
const AOK = [.7, .83, .93, 1], AOS = [.84, .91, .96, 1];
class Buf {
  constructor(n = 4096) { this.k = 0; this.n = n; this.p = new Float32Array(n * 12); this.m = new Int8Array(n * 16); this.c = new Uint8Array(n * 16); this.x = new Uint32Array(n * 6); }
  grow() { this.n *= 2; for (const k of ['p', 'm', 'c', 'x']) { const a = new this[k].constructor(this[k].length * 2); a.set(this[k]); this[k] = a; } }
  geo() { const g = new THREE.BufferGeometry(), k = this.k; g.setAttribute('position', new THREE.BufferAttribute(this.p.slice(0, k * 12), 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.m.slice(0, k * 16), 4, true)); g.setAttribute('color', new THREE.BufferAttribute(this.c.slice(0, k * 16), 4, true)); g.setIndex(new THREE.BufferAttribute(this.x.slice(0, k * 6), 1)); g.computeBoundingSphere(); return g; }
}
class Vol {
  constructor(X, Y, Z) { this.X = X; this.Y = Y; this.Z = Z; this.sx = X + 2; this.sy = this.sx * (Y + 2); this.a = new Uint8Array(this.sy * (Z + 2)); }
  at(x, y, z) { return x + 1 + this.sx * (y + 1) + this.sy * (z + 1); }
  // Weiche Normalen aus einer verwischten Belegung: so wirkt Feines rund statt klotzig
  normals(rad = 2) {
    const L = this.a.length, { sx, sy } = this; let f = new Float32Array(L), h = new Float32Array(L); for (let i = 0; i < L; i++) f[i] = this.a[i] ? 1 : 0;
    for (const st of [1, sx, sy]) { for (let r = 0; r < rad; r++) { for (let i = st; i < L - st; i++) h[i] = (f[i - st] + f[i] * 2 + f[i + st]) * .25; [f, h] = [h, f]; } }
    return (i, out) => { const a = (f[i - 1] || 0) - (f[i + 1] || 0), b = (f[i - sx] || 0) - (f[i + sx] || 0), c = (f[i - sy] || 0) - (f[i + sy] || 0), l = Math.sqrt(a * a + b * b + c * c); if (l < .02) return false; out[0] = a / l; out[1] = b / l; out[2] = c / l; return true; };
  }
  // paint(x,y,z) → [Farbe, Leuchten]; bufOf(x,y,z) → {b: Buf, o: Ursprung}; nrm optional; merge: gleiche Flächen in x zusammenfassen
  emit(s, paint, bufOf, nrm, keep, skip = 0) {
    const { X, Y, Z, a, sx, sy } = this, O = FACES.map(f => [f[0] + f[1] * sx + f[2] * sy, f[3] + f[4] * sx + f[5] * sy, f[6] + f[7] * sx + f[8] * sy]), ao = [0, 0, 0, 0], N3 = [0, 0, 0];
    for (let z = 0; z < Z; z++) for (let y = 0; y < Y; y++) { let i = this.at(0, y, z); for (let x = 0; x < X; x++, i++) {
      if (!a[i] || (a[i - 1] && a[i + 1] && a[i - sx] && a[i + sx] && a[i - sy] && a[i + sy])) continue; if (keep && !keep(x, y, z)) continue;
      const c = paint(x, y, z), t = bufOf(x, y, z), B = t.b, o = t.o, r = c[0] >> 16 & 255, g = c[0] >> 8 & 255, b = c[0] & 255, gl = Math.min(255, (c[1] || 0) * 255), sm = nrm && nrm(i, N3);
      for (let f = 0; f < 6; f++) {
        if (skip >> f & 1) continue; const F = FACES[f], P = i + O[f][0]; if (a[P]) continue; if (B.k >= B.n) B.grow(); const u = O[f][1], v = O[f][2], k = B.k++; let p = k * 12, q = k * 16;
        let nx = F[0], ny = F[1], nz = F[2]; if (sm) { nx = nx * .22 + N3[0]; ny = ny * .22 + N3[1]; nz = nz * .22 + N3[2]; const l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1; nx /= l; ny /= l; nz /= l; }
        for (let w = 0; w < 4; w++) { const du = w === 1 || w === 2 ? 1 : 0, dv = w > 1 ? 1 : 0, U = du ? u : -u, W = dv ? v : -v, A1 = a[P + U] ? 1 : 0, B1 = a[P + W] ? 1 : 0; ao[w] = A1 && B1 ? 0 : 3 - A1 - B1 - (a[P + U + W] ? 1 : 0); const K = gl > 100 ? 1 : (sm ? AOS : AOK)[ao[w]]; B.p[p++] = (x + (F[0] > 0) + F[3] * du + F[6] * dv) * s - o[0]; B.p[p++] = (y + (F[1] > 0) + F[4] * du + F[7] * dv) * s - o[1]; B.p[p++] = (z + (F[2] > 0) + F[5] * du + F[8] * dv) * s - o[2]; B.m[q] = nx * 127; B.m[q + 1] = ny * 127; B.m[q + 2] = nz * 127; B.c[q] = r * K; B.c[q + 1] = g * K; B.c[q + 2] = b * K; B.c[q + 3] = gl; q += 4; }
        const e = k * 4, d = k * 6, fl = ao[0] + ao[2] > ao[1] + ao[3] ? 0 : 1; B.x[d] = e + fl; B.x[d + 1] = e + 1 + fl; B.x[d + 2] = e + 2 + fl; B.x[d + 3] = e + fl; B.x[d + 4] = e + 2 + fl; B.x[d + 5] = e + (3 + fl) % 4;
      }
    } }
  }
}
// Formt aus Ellipsoiden, Kapseln und Kästen (Farbe direkt am Teil) einen fein gerasterten Körper.
// cut: schneidet weg, paint: färbt nur ein, fn(x,y,z,farbe): Muster
export function sdfGeo(P, res = 10, o = [0, 0, 0], rad = 2) {
  let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; const bx = p => { const e = p.t === 2 ? Math.max(p.ra, p.rb) * (p.k ? 1.4 : 1) : p.t === 4 ? p.a + p.c : 0, A = p.t === 2 || p.t === 4 ? e : p.a, B = p.t === 2 || p.t === 4 ? e : p.t === 3 ? (p.ax === 'y' ? p.c : p.a) : p.b, C = p.t === 2 ? e * (p.sq || 1) : p.t === 4 ? p.c : p.t === 3 ? (p.ax === 'z' ? p.c : p.a) : p.c, A2 = p.t === 3 && !p.ax ? p.c : A; return [Math.min(p.x, p.X ?? p.x) - A2, Math.min(p.y, p.Y ?? p.y) - B, Math.min(p.z, p.Z ?? p.z) - C, Math.max(p.x, p.X ?? p.x) + A2, Math.max(p.y, p.Y ?? p.y) + B, Math.max(p.z, p.Z ?? p.z) + C]; };
  const bs = P.map(bx); P.forEach((p, i) => { if (!p.cut && !p.paint) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], bs[i][k]); hi[k] = Math.max(hi[k], bs[i][k + 3]); } }); lo = lo.map(v => Math.floor(v * res) / res); const D = hi.map((v, k) => Math.max(1, Math.ceil((v - lo[k]) * res) + 1)), v = new Vol(...D), col = new Int32Array(v.a.length), gl = new Float32Array(v.a.length);
  P.forEach((p, n) => { const b = bs[n], q = b.map((c, k) => k < 3 ? Math.max(0, Math.floor((c - lo[k]) * res)) : Math.min(D[k - 3], Math.ceil((c - lo[k - 3]) * res) + 1)); for (let z = q[2]; z < q[5]; z++) for (let y = q[1]; y < q[4]; y++) for (let x = q[0]; x < q[3]; x++) { const a = lo[0] + (x + .5) / res, c = lo[1] + (y + .5) / res, d = lo[2] + (z + .5) / res; if (!hit(p, a, c, d)) continue; const i = v.at(x, y, z); if (p.cut) v.a[i] = 0; else if (!p.paint || v.a[i]) { v.a[i] = 1; col[i] = p.fn ? p.fn(a, c, d, p.col) : p.col; gl[i] = p.g || 0; } } });
  const B = new Buf(2048), O = [o[0] - lo[0], o[1] - lo[1], o[2] - lo[2]], t = { b: B, o: O }, r = [0, 0]; v.emit(1 / res, (x, y, z) => { const i = v.at(x, y, z); r[0] = col[i]; r[1] = gl[i]; return r; }, () => t, v.normals(rad)); return B.geo();
}
export const EL = (col, x, y, z, a, b = a, c = a, o) => ({ t: 0, col, x, y, z, a, b, c, ...o }), BX = (col, x, y, z, a, b, c, o) => ({ t: 0, e: 8, col, x, y, z, a, b, c, ...o }), CP = (col, x, y, z, X, Y, Z, ra, rb = ra, o) => ({ t: 2, col, x, y, z, X, Y, Z, ra, rb, ...o }), CY = (col, x, y, z, a, c, ax, o) => ({ t: 3, col, x, y, z, a, c, ax, ...o }), RG = (col, x, y, z, a, c, o) => ({ t: 4, col, x, y, z, a, c, ...o });

// Gitter zum Malen für Kulissen. geo() fasst gleichfarbige Flächen zu langen Streifen zusammen.
export class Vox {
  constructor(w, h, d) { this.w = w; this.h = h; this.d = d; this.c = new Int32Array(w * h * d).fill(-1); this.g = new Uint8Array(w * h * d); }
  set(x, y, z, c, g = 0) { x |= 0; y |= 0; z |= 0; if (x < 0 || y < 0 || z < 0 || x >= this.w || y >= this.h || z >= this.d) return this; const i = x + this.w * (y + this.h * z); this.c[i] = c; this.g[i] = g * 255; return this; }
  box(x, y, z, a, b, c, col, g) { x = Math.round(x); y = Math.round(y); z = Math.round(z); for (let k = z; k < z + c; k++) for (let j = y; j < y + b; j++) for (let i = x; i < x + a; i++) this.set(i, j, k, typeof col === 'function' ? col(i, j, k) : col, g); return this; }
  arch(x, y, z, w, h, d, col, g) { const r = w / 2; for (let i = 0; i < w; i++) { const q = i + .5 - r, t = Math.sqrt(Math.max(0, r * r - q * q)); this.box(x + i, y, z, 1, Math.round(h - r + t), d, col, g); } return this; }
  disc(cx, cy, z, r, d, col, g) { for (let x = Math.floor(cx - r); x <= cx + r; x++) for (let y = Math.floor(cy - r); y <= cy + r; y++) if ((x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 < r * r) this.box(x, y, z, 1, 1, d, col, g); return this; }
  geo(s = 1, o = [this.w / 2, 0, this.d / 2]) {
    const { w, h, d, c, g } = this, B = new Buf(1024), at = (x, y, z) => x < 0 || y < 0 || z < 0 || x >= w || y >= h || z >= d ? -1 : c[x + w * (y + h * z)], dim = [w, h, d];
    for (let f = 0; f < 6; f++) { if (f === 5) continue; const F = FACES[f], ax = f >> 1, run = ax === 0 ? 1 : 0, oth = 3 - ax - run, q = [0, 0, 0]; for (q[ax] = 0; q[ax] < dim[ax]; q[ax]++) for (q[oth] = 0; q[oth] < dim[oth]; q[oth]++) { let st = -1, C = 0, G = 0; for (let e = 0; e <= dim[run]; e++) { q[run] = e; let v = -1, gg = 0; if (e < dim[run]) { v = at(q[0], q[1], q[2]); if (v >= 0 && at(q[0] + F[0], q[1] + F[1], q[2] + F[2]) >= 0) v = -1; if (v >= 0) gg = g[q[0] + w * (q[1] + h * q[2])]; } if (st >= 0 && (v !== C || gg !== G)) { const p0 = q.slice(), len = e - st; p0[run] = st; if (B.k >= B.n) B.grow(); const k = B.k++; let p = k * 12, m = k * 16; for (let t = 0; t < 4; t++) { const du = t === 1 || t === 2 ? 1 : 0, dv = t > 1 ? 1 : 0; for (let a = 0; a < 3; a++) { const ext = a === run ? len : 1; B.p[p++] = (p0[a] + (F[a] > 0 ? 1 : 0) + F[3 + a] * du * ext + F[6 + a] * dv * ext - o[a]) * s; B.m[m + a] = F[a] * 127; } B.c[m] = C >> 16 & 255; B.c[m + 1] = C >> 8 & 255; B.c[m + 2] = C & 255; B.c[m + 3] = G; m += 4; } const i = k * 4; B.x.set([i, i + 1, i + 2, i, i + 2, i + 3], k * 6); st = -1; } if (v >= 0 && st < 0) { st = e; C = v; G = gg; } } } }
    return B.geo();
  }
}
// Ein Material für alles: Farbe pro Voxel, Leuchten pro Voxel, weißer Treffer-Blitz pro Figur
export function voxMat() {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true }); m.userData.u = { flash: { value: 0 }, tint: { value: new THREE.Color(1, 1, 1) } };
  m.onBeforeCompile = s => { s.uniforms.uFlash = m.userData.u.flash; s.uniforms.uTint = m.userData.u.tint; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vG;').replace('#include <color_vertex>', '#include <color_vertex>\nvColor.rgb = pow(vColor.rgb, vec3(2.2));').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG = color.a;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vG; uniform float uFlash; uniform vec3 uTint;').replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, diffuseColor.rgb * 1.35, clamp(vG, 0., 1.)); outgoingLight = mix(outgoingLight * uTint, vec3(1.), uFlash);\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'vox'; return m;
}
export const SHARED = voxMat();

// ───────────────────────── Begleiter-Oberfläche: 8 feine Voxel pro Zelle und Achse
export const SLOT = [0xff3b5c, 0x22c7f2, 0xffc81f, 0x46d86a];
const Q = 10, HQ = Q / 8, FX = NX * Q, FY = NY * Q, FZ = NZ * Q;
export function palette(G) {
  const st = G.stoff, s = G.sat, l = G.li, h = G.hue; let b = [hsl(h, s, l), hsl(h + 28, s * .85, l * .55), hsl(G.hue2, .82, .6), hsl(h, .5, .1), hsl(G.hue2, 1, .68)];
  if (st === 'knochen') b[0] = hsl(h, .28, .82); if (st === 'metall') b[0] = hsl(h, .3, .56); if (st === 'messing') { b[0] = hsl(41, .62, .5); b[1] = hsl(h, .5, .3); } if (st === 'samt') b[0] = hsl(h, .8, .38); if (st === 'glas') b[0] = hsl(h, .75, .66); if (st === 'perl') b[0] = hsl(h, .4, .78); if (st === 'leder') b[0] = hsl(h, .5, .36); if (st === 'chitin') b[0] = hsl(h, .7, .3);
  return b;
}
const h3 = (x, y, z, s) => { let n = (x * 374761393 + y * 668265263 + z * 2147483647 + s * 1274126177) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
function pattern(G, k, P, x, y, z) {
  const c = P[k]; let v = 1 + (h3(x, y, z, 3) - .5) * .05, o = c; const X = x - 36, r = Math.abs(X);
  if (k < 2) switch (G.stoff) {
    case 'knochen': if ((y + (r >> 2)) % 11 < 1) v *= .72; break;
    case 'metall': if (y % 16 === 0) v *= .6; else if (y % 16 === 15) v *= 1.25; break;
    case 'samt': v *= .72 + (y / 88) * .65; if ((x + y) % 14 === 0 && (x - y + 160) % 14 === 0) o = P[2]; break;
    case 'lack': if ((r + y * 2) % 26 < 3) o = P[2]; break;
    case 'gefieder': { const a = (y + ((x >> 3) % 2) * 4) % 8, b = Math.abs((x % 8) - 3.5); if (a === Math.floor(b)) v *= .6; else if (a === Math.floor(b) + 1) v *= 1.2; break; }
    case 'perl': { const q = Math.sin(x * .17 + y * .11) + Math.cos(z * .2 - y * .16); o = mix(c, P[2], q > 1.05 ? .6 : q > .4 ? .2 : 0); break; }
    case 'chitin': if (y % 10 === 0) o = mix(c, P[4], .55); else if (y % 10 === 9) v *= .7; break;
    case 'glas': if ((x + y * 2 + z) % 23 === 0 || (x * 2 - y + z + 200) % 29 === 0) v *= 1.5; break;
    case 'karo': if (((x + y) >> 3) + ((x - y + 160) >> 3) & 1) o = P[1]; break;
    case 'messing': if (x % 12 === 2 && y % 12 === 2) o = P[2]; else if (y % 24 === 0) v *= .55; break;
    case 'leder': if ((X + y + 200) % 22 === 0 && (x - y + 200) % 4 < 2) o = P[2]; break;
    default: if (G.ess === 'echo' && y % 8 < 2) v *= 1.25; if (G.ess === 'riss' && ((x * 3 + y) % 31 === 0 || (x - y * 2 + 300) % 27 === 0)) v *= 1.5; if (G.ess === 'glut') o = mix(c, 0xffd84a, Math.max(0, .8 - y / 58)); if (G.ess === 'naht' && ((x + y) % 9 === 0 || (x - y + 200) % 9 === 0)) v *= .66; if (G.ess === 'kehr') { const a = Math.atan2(y - 29, X) * 3 + Math.hypot(X, y - 29) * .28; if (Math.sin(a) > .55) o = P[1]; } if (G.ess === 'schwere') v *= .62 + y / 74;
  }
  if (G.g.adern && k < 2 && Math.abs(Math.sin(x * .24 + Math.sin(y * .2 + G.seed % 7) * 1.7)) < .03 + G.g.adern * .02) return [P[4], .85];
  return [mul(o, v), 0];
}
export function pivots(G) { if (!G.wach) return { 0: [4.5, 3, 2.5], 1: [4.5, 5.5, 2.5], 2: [3, 3.6, 2.5], 3: [6, 3.6, 2.5], 4: [4.5, 1, 2.5], 7: [4.5, 4, 2.5] }; const wi = 1.35 + (1 + (G.bulk ?? .4) + G.g.brust * .13) * .5 + .2; return { 0: [4.5, 4.4, 2.5], 1: [4.5, 8.1, 2.5], 2: [4.5 - wi, 7.2, 2.5], 3: [4.5 + wi, 7.2, 2.5], 4: [4.5, 4.4, 2.5], 5: [2.7, 5.8, 2.2], 6: [6.3, 5.8, 2.2], 7: [4.5, 6.5, 1.5] }; }
const fcache = new Map();
function fine(G) {
  const S = sculpt(G), key = JSON.stringify([G.seed, G.ess, G.wach, G.kopf, G.unten, G.pose, G.bulk, G.g, G.wuchs, G.panzer, G.fix]); let F = fcache.get(key); if (F) return F;
  const v = new Vol(FX, FY, FZ), L = v.a.length, col = new Int8Array(L).fill(-1), own = new Int16Array(L).fill(-1);
  for (const p of S.P) { const e = p.t === 2 ? Math.max(p.ra, p.rb) * (p.k ? 1.5 : 1.02) : Math.max(p.a || 0, p.b || 0, p.c || 0) * 1.02 + (p.t === 4 ? p.c : 0), lo = (a, b) => Math.max(0, Math.floor((Math.min(a, b ?? a) - e) * Q)), hi = (a, b, m) => Math.min(m, Math.ceil((Math.max(a, b ?? a) + e) * Q)), x0 = lo(p.x, p.X), x1 = hi(p.x, p.X, FX), y0 = lo(p.y, p.Y), y1 = hi(p.y, p.Y, FY), z0 = lo(p.z, p.Z), z1 = hi(p.z, p.Z, FZ); for (let z = z0; z < z1; z++) for (let y = y0; y < y1; y++) { let i = v.at(x0, y, z); for (let x = x0; x < x1; x++, i++) if (hit(p, (x + .5) / Q, (y + .5) / Q, (z + .5) / Q)) col[i] = p.col; } }
  // Pflichtzellen füllen, dann jedem Voxel seine Zelle geben (Überstehendes gehört zum nächsten Stück)
  for (let i = 0; i < N; i++) if (S.typ[i]) { const [X, Y, Z] = XYZ(i); let n = 0; for (let a = 0; a < Q; a++) for (let b = 0; b < Q; b++) for (let c = 0; c < Q; c++) if (col[v.at(X * Q + a, Y * Q + b, Z * Q + c)] >= 0) n++; n /= Q ** 3; const kn = S.typ[i] >= 3 && S.typ[i] < 5; if (n < (kn ? .3 : .12)) for (let a = 0; a < Q; a++) for (let b = 0; b < Q; b++) for (let c = 0; c < Q; c++) { const h = (Q - 1) / 2, d = ((a - h) ** 2 + (b - h) ** 2 + (c - h) ** 2) / HQ / HQ, j = v.at(X * Q + a, Y * Q + b, Z * Q + c); if (col[j] < 0 && d < (kn ? 15 : 12)) col[j] = 0; } }
  let q = []; for (let z = 0; z < FZ; z++) for (let y = 0; y < FY; y++) for (let x = 0; x < FX; x++) { const j = v.at(x, y, z); if (col[j] >= 0) { const i = I(x / Q | 0, y / Q | 0, z / Q | 0); if (S.typ[i]) { own[j] = i; q.push(j); } } }
  const st = [1, -1, v.sx, -v.sx, v.sy, -v.sy]; while (q.length) { const nx = []; for (const j of q) for (const s of st) if (col[j + s] >= 0 && own[j + s] < 0) { own[j + s] = own[j]; nx.push(j + s); } q = nx; }
  for (let j = 0; j < L; j++) if (own[j] >= 0) v.a[j] = 1; else col[j] = -1;
  const surf = new Uint8Array(L); for (let j = v.sy; j < L - v.sy; j++) if (v.a[j]) for (const s of st) if (!v.a[j + s]) { surf[j] = 1; break; }
  const nrm = v.normals(2), nn = new Int8Array(L * 3), o = [0, 0, 0]; for (let j = 0; j < L; j++) if (surf[j] && nrm(j, o)) { nn[j * 3] = o[0] * 127; nn[j * 3 + 1] = o[1] * 127; nn[j * 3 + 2] = o[2] * 127; }
  // Augen: vorderster Voxel je Bildpunkt
  const eye = new Map(), P = palette(G); if (S.A.auge) {
    const [ex, ey, n, kind] = S.A.auge, W = 0xfffbe8, K = 0x0d0713, C = ex * Q - .5, V = ey * Q, put = (x, y, c, g) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= FX || y >= FY) return; for (let z = FZ - 1; z >= 0; z--) if (own[v.at(x, y, z)] >= 0) { eye.set(v.at(x, y, z), [c, g]); return; } }, disc = (cx, cy, r, f, ry = r) => { r *= HQ; ry *= HQ; cx = C + (cx - C) * HQ; cy = V + (cy - V) * HQ; for (let a = -Math.ceil(r); a <= r; a++) for (let b = -Math.ceil(ry); b <= ry; b++) { const d = (a / r) ** 2 + (b / ry) ** 2; if (d <= 1) { const c = f(a, b, d); if (c) put(cx + a, cy + b, ...c); } } };
    const put0 = put, pt = (x, y, c, g) => { for (let a = 0; a < 1.99; a += .8) for (let b = 0; b < 1.99; b += .8) put0(C + (x - C + a / 2) * HQ, V + (y - V + b / 2) * HQ, c, g); };
    if (kind === 'schlitz') for (const s of [-1, 1]) for (let k = 1; k < 7; k++) { pt(C + s * k, V + (k >> 1), W, 1); pt(C + s * k, V + 1 + (k >> 1), W, 1); if (k > 2) pt(C + s * k, V + 2 + (k >> 1), P[4], 1); if (k > 1) pt(C + s * k, V - 1 + (k >> 1), K, 0); }
    else if (kind === 'schirm') { for (let a = -7; a < 8; a++) for (let b = -5; b < 6; b++) pt(C + a, V + b, (b & 1) ? 0x1a1030 : K, 0); for (const s of [-1, 1]) for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) pt(C + s * (3 + a), V + b - (a === 2 ? 1 : 0), P[4], 1); for (let a = -4; a < 5; a++) pt(C + a, V - 4 + (Math.abs(a) > 2 ? 1 : 0), P[4], 1); }
    else if (kind === 'zeiger') { for (let k = 0; k < 12; k++) { const a = k * .5236; pt(C + Math.cos(a) * 7, V + Math.sin(a) * 7, k % 3 ? P[1] : P[4], k % 3 ? 0 : 1); if (k % 3 === 0) pt(C + Math.cos(a) * 6, V + Math.sin(a) * 6, P[4], 1); } for (let k = 0; k < 6; k++) pt(C, V + k, K, 0); for (let k = 0; k < 5; k++) pt(C + k, V - (k >> 1), K, 0); disc(C, V, 1.5, () => [P[4], 1]); for (const s of [-1, 1]) disc(C + s * 3.6, V + 2.6, 1.6, (a, b, d) => [d > .5 ? W : K, d > .5 ? 1 : 0]); }
    else if (kind === 'hohl') for (const s of [-1, 1]) disc(C + s * 3.8, V, 2.7, (a, b, d) => d < .16 ? [P[4], 1] : [K, 0], 2.9);
    else for (let k = 0; k < n; k++) { const a = n < 3 ? (k - (n - 1) / 2) * (G.wach ? 7 : 9) : ((k % 3) - 1) * 6.6, b = n < 3 ? 0 : k < 3 ? 3.2 : -3.2, R = n < 3 ? (G.wach ? 2.5 : 3.4) : 2.3; disc(C + a, V + b, R, (x, y, d) => y > R * HQ * .55 ? [P[1], 0] : (x - .5) ** 2 + y * y < R * R * HQ * HQ * .2 ? [K, 0] : [W, 1]); }
  }
  F = { S, v, col, own, surf, nn, eye, P }; if (fcache.size > 22) fcache.delete(fcache.keys().next().value); fcache.set(key, F); return F;
}
const INNER = [T.KERN, T.KNOTEN];
function painter(G, F, b, foe, hot) {
  const { S, v, col, own, surf, eye, P } = F, fl = mix(hsl(G.hue + 200, .6, .26), P[1], .3), fl2 = mul(fl, 1.7), out = [0, 0], set = (c, g) => { out[0] = c; out[1] = g; return out; };
  return (x, y, z) => {
    const j = v.at(x, y, z), i = own[j], t = b ? b.T0[i] : S.typ[i], lx = (x % Q) / HQ, ly = (y % Q) / HQ, lz = (z % Q) / HQ, sf = surf[j], e = sf && eye.get(j), D = (lx - 3.6) ** 2 + (ly - 3.6) ** 2 + (lz - 3.6) ** 2, own8 = I(x / Q | 0, y / Q | 0, z / Q | 0) === i, H = (Q - 1) / 2 / HQ; let c, g = 0;
    if (e) { c = e[0]; g = e[1]; }
    else if (t === T.KERN && own8) { c = D < 9 ? 0xffd0e0 : D < 15 ? 0xff2d6b : 0x9c0f3a; g = 1; }
    else if (t === T.KNOTEN && own8 && D < 26) { const q = S.node[i], C = foe ? 0xff3b3b : SLOT[q], on = !hot || hot.has(q), r = sf ? Math.min((lx - 3.6) ** 2 + (ly - 3.6) ** 2, (lz - 3.6) ** 2 + (ly - 3.6) ** 2) : D * .7; c = r < 3 ? (on ? 0xffffff : mul(C, .8)) : r < 9 ? (on ? C : mul(C, .5)) : (x + y + z) % 3 ? 0xffd45a : 0xb87a1e; g = r < 9 ? (on ? 1 : .2) : 0; if (b && b.ph[i] < b.H0[i] && (x + y * 2 + z) % 5 === 0) { c = 0x14101c; g = 0; } }
    else if (!sf) { const n = Math.sin(x * .7) * Math.sin(y * .6 + z * .4) + (h3(x, y, z, 5) - .5) * .5; c = n > .62 ? P[4] : n > .1 ? fl2 : fl; g = n > .62 ? .7 : 0; }
    else if (t === T.GAS) { c = D < 14 ? 0xffb02e : D < 21 ? 0xff6a00 : 0x5a2400; g = D < 21 ? .8 : 0; }
    else if (t === T.DORN) { c = (x + y) % 5 === 0 || (x - y + 300) % 5 === 0 ? 0xff2a55 : 0x4a0318; g = c === 0xff2a55 ? .35 : 0; }
    else if (t === T.PANZER) { const X = x / Q | 0, Y = y / Q | 0, Z = z / Q | 0, pz = (a, d, e) => a >= 0 && d >= 0 && e >= 0 && a < NX && d < NY && e < NZ && S.typ[I(a, d, e)] === T.PANZER, dx = x % Q, dy = y % Q, lit = (d, n, f) => f ? 9 : Math.min(d, n), ea = Math.min(pz(X - 1, Y, Z) || !S.typ[I(Math.max(0, X - 1), Y, Z)] ? 9 : dx, pz(X + 1, Y, Z) || !S.typ[I(Math.min(NX - 1, X + 1), Y, Z)] ? 9 : Q - 1 - dx, pz(X, Y - 1, Z) || !S.typ[I(X, Math.max(0, Y - 1), Z)] ? 9 : dy, pz(X, Y + 1, Z) || !S.typ[I(X, Math.min(NY - 1, Y + 1), Z)] ? 9 : Q - 1 - dy), base = mix(P[2], 0xb4bace, .5); c = ea === 0 ? mul(base, .34) : ea === 1 ? mul(base, 1.45) : (dx === (Q >> 1) || dx === (Q >> 1) - 1) && (dy === (Q >> 1) || dy === (Q >> 1) - 1) ? mul(base, .5) : mul(base, .84 + (y % (Q * 2)) / Q * .16); if (b && b.ph[i] < b.H0[i] && (x - y + z + 160) % 7 < 2) c = 0x14101c; }
    else { const k = col[j]; if (k === 4) { c = P[4]; g = 1; } else { const q = pattern(G, k < 0 ? 1 : k, P, x / HQ | 0, y / HQ | 0, z / HQ | 0); c = q[0]; g = q[1]; } }
    if (b) { if (b.crack[i] && ((x + y * 2 + z) % 11 === 0 || (x * 2 - y + z + 160) % 13 === 0)) { c = 0xd8fff0; g = 1; } if (b.burn[i]) { const n = Math.sin(x * .8 + y) + Math.sin(z * .9 - y * .5); if (n > .2) { c = n > 1 ? 0xffe23a : 0xff7a14; g = 1; } else { c = mul(c, .3); g = 0; } } }
    return set(c, g);
  };
}
const PN = (F, sm) => (i, o) => { if (!F.surf[i]) return false; o[0] = F.nn[i * 3] / 127; o[1] = F.nn[i * 3 + 1] / 127; o[2] = F.nn[i * 3 + 2] / 127; return true; };
// b: Kampfzustand (oder null = unversehrt), only: nur diese Zellen (abgetrennte Stücke), prev: unveränderte Teile weiterverwenden
export function bodyGeo(G, b, { only = null, foe = 0, hot = null, prev = null } = {}) {
  const F = fine(G), { S, v, own } = F, pv = pivots(G), paint = painter(G, F, b, foe, hot), w = new Vol(FX, FY, FZ);
  if (only) { const set = new Uint8Array(N); let a = [0, 0, 0]; for (const i of only) { set[i] = 1; const q = XYZ(i); for (let k = 0; k < 3; k++) a[k] += (q[k] + .5) / only.length; } for (let j = 0; j < own.length; j++) if (own[j] >= 0 && set[own[j]]) w.a[j] = 1; const B = new Buf(1024), t = { b: B, o: a }; w.emit(1 / Q, paint, () => t, PN(F)); return { g: B.geo(), c: a }; }
  const typ = b ? b.typ : S.typ, part = i => pv[S.cp[i]] ? S.cp[i] : 0; for (let j = 0; j < own.length; j++) if (own[j] >= 0 && typ[own[j]]) w.a[j] = 1;
  // Nur Körperteile neu bauen, an denen sich etwas geändert hat
  const sig = {}, hk = hot ? [...hot].join() : ''; for (let i = 0; i < N; i++) if (S.typ[i]) { const p = part(i), s = typ[i] ? 1 + (b ? b.ph[i] + b.crack[i] * 7 + (b.burn[i] ? 13 : 0) + b.T0[i] * 31 : 0) : 0; const [x, y, z] = XYZ(i); for (const q of new Set([p, ...[[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(d => { const X = x + d[0], Y = y + d[1], Z = z + d[2]; if (X < 0 || Y < 0 || Z < 0 || X >= NX || Y >= NY || Z >= NZ) return p; const n = I(X, Y, Z); return S.typ[n] ? part(n) : p; })])) sig[q] = Math.imul((sig[q] || 7) ^ (s + i * 977), 16777619); }
  const res = {}, bufs = {}, old = prev?.F === F ? prev : null; for (const p in sig) { sig[p] += hk + foe; if (old && old.sig[p] === sig[p] && old.geo[p]) res[p] = old.geo[p]; else bufs[p] = { b: new Buf(4096), o: pv[p] }; }
  w.emit(1 / Q, paint, (x, y, z) => bufs[part(own[v.at(x, y, z)])], PN(F), (x, y, z) => !!bufs[part(own[v.at(x, y, z)])]); for (const p in bufs) if (bufs[p].b.k) res[p] = bufs[p].b.geo(); return { geo: res, sig, F };
}

// ───────────────────────── Menschen: große Posen, laute Kleidung
export function humanGeo(look, acc = []) {
  const r = RNG(look), H = r.int(0, 359), H2 = (H + r.pick([150, 180, 60, 210])) % 360, skin = r.pick([0xf2c9a0, 0xd9a06f, 0xa86b42, 0x6e4229, 0xf7d9bf]), sh = mul(skin, .72), coat = hsl(H, .72, .43), dk = hsl(H, .7, .24), shirt = hsl(H2, .75, .58), gold = 0xffcf3a, pants = r.ch(.5) ? hsl(H2, .4, .24) : hsl(H, .25, .84), hair = r.pick([0x241833, 0xe8c24a, 0x7a2d1a, 0xf0f0f0, hsl(H2, .7, .5), 0x3b2417]), h2 = mul(hair, .72), sty = r.int(0, 5), pat = r.int(0, 4), long = r.ch(.6), g = {}, RS = 13;
  const C = (x, y, z, c) => { const n = (v, m) => ((v % m) + m) % m; return pat === 1 && n(y, .5) < .1 ? gold : pat === 2 && (n(x + y, .6) < .09 || n(x - y, .6) < .09) ? shirt : pat === 3 && n(x, .36) < .1 ? dk : pat === 4 && Math.hypot(n(x + (Math.floor(y / .5) % 2) * .25, .5) - .25, n(y, .5) - .25) < .11 ? gold : c; }, K = { fn: C }, HR = { fn: (x, y, z, c) => Math.sin(x * 22 + y * 9) > .55 ? h2 : c };
  // Rumpf: V-Form, offene Jacke
  let p = [CP(coat, 0, .1, 0, 0, .9, 0, .74, .82, { ...K, sq: .72 }), EL(coat, 0, 1.75, 0, 1.22, .82, .66, K), EL(coat, -1, 2.05, 0, .5, .42, .5, K), EL(coat, 1, 2.05, 0, .5, .42, .5, K), EL(skin, 0, 1.75, .3, .52, .75, .5), EL(skin, -.26, 1.7, .56, .33, .27, .2), EL(skin, .26, 1.7, .56, .33, .27, .2), EL(sh, 0, 1.55, .72, .05, .3, .1), BX(shirt, 0, .85, .42, .5, .55, .24), CP(skin, 0, 2.3, 0, 0, 2.75, .04, .3, .27)];
  for (const s of [-1, 1]) p.push(CP(gold, s * .62, 2.35, .36, s * .42, .55, .62, .07), CP(dk, s * .7, 2.5, .1, s * .5, 1.4, .68, .17, .1), EL(gold, s * .68, 1.05, .56, .07), EL(gold, s * .66, .72, .56, .07), CP(coat, s * .42, 2.35, -.25, s * .58, 2.72, -.2, .2, .14)); p.push(CY(0x1a1420, 0, .02, 0, .8, .13, 'y'), BX(gold, 0, .02, .72, .2, .16, .1));
  if (acc.includes('kette')) for (let i = 0; i < 9; i++) { const a = Math.PI * (i / 8); p.push(EL(gold, Math.cos(a) * .42, 2.28 - Math.sin(a) * .75, .55 + Math.sin(a) * .2, .09)); } if (acc.includes('rose')) p.push(EL(0xff2350, .78, 1.75, .66, .24, .24, .18), EL(0xa80d36, .78, 1.77, .8, .11, .11, .08), CP(0x2f8f46, .78, 1.6, .62, .84, 1.2, .6, .05)); if (acc.includes('brosche')) p.push(RG(gold, -.75, 1.75, .66, .17, .07), EL(0x4af2ff, -.75, 1.75, .7, .12, .12, .08, { g: 1 }));
  g.rumpf = sdfGeo(p, RS);
  // Kopf: Gesicht mit harten Schatten
  p = [EL(skin, 0, .62, 0, .46, .56, .5), CP(skin, 0, .3, .12, 0, .16, .24, .34, .2), EL(sh, -.33, .36, .3, .1, .16, .13), EL(sh, .33, .36, .3, .1, .16, .13), CP(skin, 0, .68, .46, 0, .5, .58, .06, .09), EL(sh, 0, .43, .54, .1, .04, .06), CP(0x9c3a44, -.12, .31, .45, .12, .31, .45, .05, .05), EL(skin, -.47, .56, 0, .09, .14, .1), EL(skin, .47, .56, 0, .09, .14, .1)];
  for (const s of [-1, 1]) p.push(EL(0xffffff, s * .2, .62, .41, .13, .07, .09), EL(hsl(H2, .8, .35), s * .19, .62, .48, .055, .07, .05), CP(hair, s * .08, .73, .47, s * .34, .8, .36, .05, .035), CP(sh, s * .34, .66, .4, s * .3, .54, .44, .03, .02));
  if (sty === 0) p.push(EL(hair, 0, .92, -.06, .52, .3, .54, HR), EL(hair, 0, 1.08, .42, .36, .27, .34, HR), CP(hair, -.42, .8, 0, -.42, .5, -.12, .14, .1, HR), CP(hair, .42, .8, 0, .42, .5, -.12, .14, .1, HR), EL(hair, 0, .6, -.3, .47, .5, .3, HR));
  if (sty === 1) { p.push(EL(hair, 0, .85, -.12, .52, .36, .5, HR), EL(hair, 0, .6, -.28, .47, .45, .3, HR)); for (let i = 0; i < 13; i++) { const a = i / 13 * 6.28, b = i % 2 ? .5 : .8; p.push(CP(hair, Math.cos(a) * .3, .95, Math.sin(a) * .3 - .1, Math.cos(a) * .72, .95 + b, Math.sin(a) * .7 - .12, .15, .03, HR)); } }
  if (sty === 2) { p.push(EL(hair, 0, .88, -.05, .52, .32, .55, HR), EL(hair, 0, .6, -.3, .5, .5, .3, HR)); for (let i = 0; i < 7; i++) { const x = (i - 3) * .16; p.push(CP(hair, x, .7, -.36, x * 1.7, -.8 - (i % 2) * .3, -.62, .16, .07, HR)); } for (const s of [-1, 1]) p.push(CP(hair, s * .4, .9, .2, s * .52, .1, .22, .12, .05, HR)); }
  if (sty === 3) { p.push(EL(hair, 0, .78, -.14, .49, .38, .46, HR)); for (let i = 0; i < 6; i++) p.push(EL(hair, 0, 1.12 - i * .05 - (i > 3 ? (i - 3) * .12 : 0), .34 - i * .18, .13, .3, .17, HR)); }
  if (sty === 4) for (let i = 0; i < 26; i++) { const a = i * 2.4, y = i / 26; p.push(EL(i % 3 ? hair : h2, Math.cos(a) * .42 * Math.sqrt(1 - y * y * .7), .68 + y * .58, Math.sin(a) * .42 * Math.sqrt(1 - y * y * .7) - .12, .19)); }
  if (sty === 5) p.push(EL(hair, 0, .9, -.06, .5, .3, .52, HR), EL(hair, 0, .62, -.28, .48, .5, .3, HR), CP(hair, .3, 1, .4, -.42, .82, .44, .14, .1, HR), EL(hair, 0, 1.1, -.62, .28, .28, .26, HR), RG(gold, 0, 1.02, -.42, .16, .08));
  if (acc.includes('hut') || r.ch(.16)) p.push(CY(dk, 0, .98, 0, .92, .05, 'y'), CY(coat, 0, 1.28, 0, .5, .3, 'y', K), CY(gold, 0, 1.08, 0, .52, .06, 'y'), CP(shirt, .5, 1.1, 0, .85, 1.75, -.2, .1, .05)); if (acc.includes('ohrring') || r.ch(.35)) for (const s of [-1, 1]) p.push(EL(gold, s * .5, .38, .02, .08), CP(gold, s * .5, .3, .02, s * .5, .12, .02, .05, .08)); if (acc.includes('schal')) { p.push(CY(0xff3050, 0, .02, .04, .5, .16, 'y')); p.push(CP(0xff3050, .25, 0, .4, .4, -1.1, .72, .15, .2)); }
  g.kopf = sdfGeo(p, RS + 5);
  const gl = acc.includes('handschuh') ? 0xffffff : skin, bt = acc.includes('stiefel') ? 0xff8a1e : 0x241733;
  for (const s of ['L', 'R']) {
    const q = s === 'L' ? -1 : 1; g['arm' + s] = sdfGeo([CP(coat, 0, 0, 0, 0, -1.5, 0, .4, .3, K), EL(coat, q * .06, -.55, .04, .42, .5, .4, K), EL(coat, q * .08, -.02, 0, .46, .36, .44, K)], RS);
    p = [CP(coat, 0, 0, 0, 0, -1.05, 0, .32, .27, K), EL(coat, 0, -.4, .02, .35, .45, .34, K), CY(gold, 0, -1.12, 0, .33, .1, 'y'), CP(gl, 0, -1.2, 0, 0, -1.4, 0, .18, .2), EL(gl, 0, -1.58, .02, .15, .24, .24)]; for (let i = 0; i < 4; i++) p.push(CP(gl, 0, -1.72, -.16 + i * .115, -q * .05, -2.02 + Math.abs(i - 1.5) * .05, -.19 + i * .14, .065, .045)); p.push(CP(gl, 0, -1.5, .18, -q * .06, -1.78, .34, .075, .05)); g['hand' + s] = sdfGeo(p, RS + 1);
    g['bein' + s] = sdfGeo([CP(pants, 0, 0, 0, q * .04, -1.5, .06, .5, .34), EL(pants, q * .06, -.7, .05, .47, .75, .46), CP(pants, q * .04, -1.5, .06, 0, -2.9, -.06, .33, .22), EL(pants, 0, -2, -.1, .33, .5, .33), CP(bt, 0, -2.45, -.04, 0, -3.25, -.04, .3, .26), CY(gold, 0, -2.42, -.04, .33, .06, 'y'), CP(bt, 0, -3.32, -.06, 0, -3.36, .5, .24, .17), BX(0x120a1c, 0, -3.52, .2, .25, .06, .56), EL(gold, 0, -3.3, .6, .13, .1, .12)], RS);
  }
  if (long || acc.includes('mantel')) { p = []; for (let i = 0; i < 7; i++) { const x = (i - 3) * .3; p.push(CP(i % 2 ? coat : mul(coat, .85), x * .72, 0, 0, x * 1.35, -2.5, -.1, .2, .25, { fn: i % 2 ? C : null, sq: .5 })); } p.push(BX(gold, 0, -2.6, -.1, 1.35, .06, .16)); g.mantel = sdfGeo(p, RS); } return g;
}

// ───────────────────────── Gegenstände (3 Einheiten hoch)
export function itemGeo(k) {
  const G = 0xffcf3a, P = [], A = (...q) => P.push(...q), PI = Math.PI;
  if (k === 'knochen') { A(CP(0xf3e9cf, .6, .7, 1.5, 2.2, 2.4, 1.5, .26, .24)); for (const [x, y] of [[.35, .7], [.62, .42], [2.45, 2.42], [2.2, 2.7]]) A(EL(0xfff7e0, x, y, 1.5, .34)); A(EL(0x8a6a4a, 1.2, 1.35, 1.75, .06, .2, .06), EL(0x8a6a4a, 1.7, 1.9, 1.75, .05, .16, .06)); }
  if (k === 'zahnrad') { for (let i = 0; i < 10; i++) { const a = i * PI / 5; A(CP(0xc9d6e2, 1.5 + Math.cos(a) * .9, 1.5 + Math.sin(a) * .9, 1.5, 1.5 + Math.cos(a) * 1.28, 1.5 + Math.sin(a) * 1.28, 1.5, .19, .15)); } A(CY(0x8fa3b8, 1.5, 1.5, 1.5, 1.02, .22, 'z'), CY(0x5a6d82, 1.5, 1.5, 1.5, .76, .28, 'z'), CY(G, 1.5, 1.5, 1.5, .4, .36, 'z'), CY(0, 1.5, 1.5, 1.5, .2, 1, 'z', { cut: 1 })); for (let i = 0; i < 5; i++) { const a = i * PI * .4 + .3; A(CY(0, 1.5 + Math.cos(a) * .57, 1.5 + Math.sin(a) * .57, 1.5, .13, 1, 'z', { cut: 1 })); } }
  if (k === 'rose') { A(CP(0x2f8f46, 1.5, 0, 1.5, 1.45, 1.9, 1.5, .08), CP(0x2f8f46, 1.5, .6, 1.5, 1.75, .8, 1.55, .05), EL(0x46b85f, 2, .95, 1.6, .36, .13, .2), EL(0x46b85f, 1, 1.25, 1.55, .33, .12, .2)); for (let i = 0; i < 16; i++) { const a = i * 2.4, q = i / 16, R = .62 * (1 - q * .75); A(EL(i % 2 ? 0xff2350 : 0xc91241, 1.5 + Math.cos(a) * R, 2.05 + q * .6, 1.5 + Math.sin(a) * R, .4 - q * .18, .36 - q * .1, .4 - q * .18)); } A(EL(0xff7a96, 1.5, 2.72, 1.5, .15)); }
  if (k === 'maske') { A(EL(0xf7f2ff, 1.5, 1.6, 1.3, 1, 1.35, .7, { fn: (x) => x < 1.5 ? 0xf7f2ff : 0x8a3df0 }), EL(0, 1.5, 1.6, .75, 1.2, 1.5, .55, { cut: 1 }), CP(0xe4d8f5, 1.5, 1.8, 1.95, 1.5, 1.4, 2.08, .1, .16), EL(0xff2350, 1.5, .85, 1.88, .3, .1, .1)); for (const s of [-1, 1]) A(EL(0x120a1c, 1.5 + s * .42, 1.85, 1.85, .26, .13, .2), CP(G, 1.5 + s * .2, 2.12, 1.92, 1.5 + s * .7, 2.3, 1.68, .07, .04), CP(0xff2350, 1.5 + s * .42, 1.65, 1.88, 1.5 + s * .42, 1.1, 1.75, .06, .03)); }
  if (k === 'feder') { for (let i = 0; i < 18; i++) { const y = .5 + i * .135, w = Math.sin((i + 1) / 19 * PI) * .75, x = 1.2 + i * .035; for (const s of [-1, 1]) A(CP(i % 4 ? 0x2fd9d0 : 0xeafffb, x, y, 1.5, x + s * w, y + w * .55, 1.5, .085, .05)); } A(CP(0xffffff, 1.1, 0, 1.5, 1.85, 2.9, 1.55, .07, .03)); }
  if (k === 'muschel') { for (let i = 0; i < 9; i++) { const a = (i - 4) * .3; A(CP(i % 2 ? 0xffb3d1 : 0xfff0f6, 1.5, .45, 1.5, 1.5 + Math.sin(a) * 1.45, .55 + Math.cos(a) * 1.75, 1.45 + Math.cos(a) * .15, .1, .3)); } A(BX(0xffd2e4, 1.5, .38, 1.5, .5, .2, .2), EL(0xffffff, 1.5, .9, 1.85, .24, .24, .22, { g: .6 })); }
  if (k === 'spinne') { A(EL(0x2a1440, 1.5, 1.45, 1.1, .72, .66, .85), EL(0x46246a, 1.5, 1.4, 2, .42, .38, .42), EL(0xff3050, 1.5, 2, .95, .2, .1, .3, { g: .8 })); for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) { const z = 1.1 + i * .3, a = (i - 1.5) * .5; A(CP(0x6a3a96, 1.5 + s * .3, 1.4, z, 1.5 + s * 1.05, 2.05, z + a * .6, .09, .08), CP(0x9dff4a, 1.5 + s * 1.05, 2.05, z + a * .6, 1.5 + s * 1.5, .1, z + a * 1.4, .08, .04)); } for (let i = 0; i < 3; i++) A(EL(0xfff36a, 1.5 + s * (.1 + i * .09), 1.5 + i * .06, 2.36 - i * .06, .06, .06, .06, { g: 1 })); } }
  if (k === 'laterne') { A(EL(0xffe27a, 1.5, 1.35, 1.5, .5, .75, .5, { g: 1 }), CY(0x35284a, 1.5, .4, 1.5, .8, .13, 'y'), CY(G, 1.5, .58, 1.5, .7, .06, 'y'), CY(0x35284a, 1.5, 2.2, 1.5, .8, .1, 'y'), CP(0x35284a, 1.5, 2.2, 1.5, 1.5, 2.6, 1.5, .6, .12), RG(G, 1.5, 2.85, 1.5, .2, .06)); for (let i = 0; i < 6; i++) { const a = i * PI / 3; A(CP(0x35284a, 1.5 + Math.cos(a) * .68, .5, 1.5 + Math.sin(a) * .68, 1.5 + Math.cos(a) * .68, 2.2, 1.5 + Math.sin(a) * .68, .065)); } }
  if (k === 'wuerfel') { A(EL(0xffffff, 1.5, 1.5, 1.5, 1.05, 1.05, 1.05, { e: 7 })); const dot = (x, y, z, c) => A(EL(c, x, y, z, .2, .2, .2, { paint: 1 })); dot(1.5, 1.5, 2.5, 0xe01840); for (const [a, b] of [[-.5, -.5], [.5, .5], [-.5, .5], [.5, -.5]]) { dot(2.5, 1.5 + a, 1.5 + b, 0x1a1420); dot(1.5 + a, 2.5, 1.5 + b, 0x1a1420); dot(.5, 1.5 + a, 1.5 + b, 0x1a1420); } }
  if (k === 'helm') { A(EL(0x8fa3b8, 1.5, 1.45, 1.5, .95, 1.2, 1.05), CY(0xc9d6e2, 1.5, .4, 1.5, 1.02, .14, 'y'), EL(0x120a1c, 1.5, 1.6, 2.2, .72, .13, .45), CP(G, 1.5, 2.1, 2.45, 1.5, .55, 2.5, .1, .14)); for (let i = 0; i < 9; i++) { const a = -.4 + i * .28; A(CP(i % 2 ? 0xff2350 : 0xc91241, 1.5, 1.6 + Math.cos(a) * 1.05, 1.5 - Math.sin(a) * 1.05, 1.5, 1.6 + Math.cos(a) * 1.6, 1.5 - Math.sin(a) * 1.5, .13, .1)); } for (const s of [-1, 1]) for (let i = 0; i < 4; i++) A(EL(0x3a4658, 1.5 + s * .4, 1.15 - i * .17, 2.38, .16, .035, .16, { paint: 1 })); }
  if (k === 'uhr') { A(CY(G, 1.5, 1.35, 1.5, 1.2, .26, 'z'), CY(0xfff6da, 1.5, 1.35, 1.62, .98, .24, 'z'), CY(G, 1.5, 2.65, 1.5, .16, .16, 'y'), RG(G, 1.5, 2.95, 1.5, .24, .07), CP(0x1a1420, 1.5, 1.35, 1.88, 1.5, 2.05, 1.88, .05), CP(0x1a1420, 1.5, 1.35, 1.88, 1.95, 1.1, 1.88, .06), EL(0xff2350, 1.5, 1.35, 1.9, .1)); for (let i = 0; i < 12; i++) { const a = i * PI / 6; A(EL(0x1a1420, 1.5 + Math.cos(a) * .8, 1.35 + Math.sin(a) * .8, 1.85, i % 3 ? .045 : .08)); } }
  if (k === 'faust') { const c = 0xe01838; A(EL(c, 1.5, 1.95, 1.5, .85, .9, .85), EL(c, 1.5, 1.75, 1.95, .75, .65, .6), CP(0xff4a62, .75, 1.5, 1.9, 1.1, 2.1, 2.3, .28, .22), CY(0xffffff, 1.5, .6, 1.5, .62, .5, 'y'), CY(0x9c0f28, 1.5, 1.05, 1.5, .66, .09, 'y')); for (let i = 0; i < 4; i++) A(CP(0xffcf3a, 1.2, .3 + i * .2, 2.08, 1.8, .4 + i * .2, 2.08, .04)); A(EL(0xff8a9a, 1.75, 2.45, 2.05, .2, .1, .14)); }
  if (k === 'dolch') { A(CP(0x9fe8d8, 1.5, 1, 1.5, 1.5, 2.9, 1.5, .27, .03, { sq: .4 }), CP(0xe2fff6, 1.5, 1.1, 1.56, 1.5, 2.6, 1.55, .06, .02, { g: .5 }), CP(G, .85, 1.05, 1.5, 2.15, 1.05, 1.5, .13, .13), EL(0xff2350, 1.5, 1.05, 1.66, .13, .13, .1, { g: .7 }), CP(0x6a1f3a, 1.5, .25, 1.5, 1.5, .95, 1.5, .14), EL(G, 1.5, .15, 1.5, .2)); for (let i = 0; i < 3; i++) A(CY(G, 1.5, .4 + i * .2, 1.5, .165, .03, 'y')); }
  return sdfGeo(P, 13, [1.5, 0, 1.5]);
}
const GLY = { go: ['######.#.#', '######.#.#', '....##....', '....##....', '....##....', '######....', '######....'], do: ['.##..#.#', '.##..#.#', '.##.....', '.#####..', '.##..##.', '.##.....', '.##.....'] };
export function glyphGeo(k, c = 0xffffff) { const g = GLY[k], n = g[0].length, h = g.length, P = [], on = (x, y) => g[y]?.[x] === '#'; for (let y = 0; y < h; y++) for (let x = 0; x < n; x++) if (on(x, y)) { const X = x - n / 2 + (h / 2 - y) * .16, Y = h / 2 - y, q = [[1, 0], [0, 1]].filter(d => on(x + d[0], y + d[1])); if (!q.length) q.push([0, 0]); for (const d of q) P.push(CP(c, X, Y, 0, X + d[0] - d[1] * .16, Y - d[1], 0, .5, .5, { g: 1 })); } const G = sdfGeo(P, 5, [0, 0, 0], 1); G.scale(.24, .24, .24); return G; }
// Geschosse passend zur Attacke: jede hat ihre eigene Form und wächst mit
export function shotGeo(a, P, big = 1) {
  const r = RNG(a.sd), c0 = a.e.length ? parseInt(ESS[a.e[0]].c.slice(1), 16) : P[0], w = .8 + Math.min(6, a.w) * .07, A = [];
  if (a.st === 'faust') { A.push(EL(P[0], 0, 0, 0, .42, .4, .4), CP(P[1], 0, 0, -.2, 0, 0, -1.6, .3, .36), CY(P[2], 0, 0, -.55, .4, .1, 'z'), CY(P[4], 0, 0, -.85, .4, .04, 'z', { g: 1 })); for (let i = 0; i < 4; i++) A.push(EL(P[0], (i - 1.5) * .2, .08, .32, .115, .2, .18), EL(P[2], (i - 1.5) * .2, .2, .42, .07, .07, .07)); A.push(CP(P[0], -.38, -.12, .1, .05, -.2, .42, .12, .1)); }
  if (a.st === 'stich') { A.push(CP(c0, 0, 0, -1.8, 0, 0, .9, .3, .02, { g: .35 }), CP(0xffffff, 0, 0, -.4, 0, 0, .95, .1, .02, { g: 1 })); for (let i = 0; i < 12; i++) { const t = i * .75, R = .34 * (1 - i / 15); A.push(EL(P[2], Math.cos(t) * R, Math.sin(t) * R, -1.6 + i * .19, .1)); } }
  if (a.st === 'klinge') for (let i = -14; i < 15; i++) { const x = i * .1, z = .5 - i * i * .0052, q = 1 - Math.abs(i) / 16; A.push(CP(i % 5 ? c0 : P[2], x, 0, z - q * .7, x, 0, z, .05 + q * .05, .03 + q * .05, { g: .8 })); }
  if (a.st === 'wurf') { const q = r.int(0, 2); if (q === 0) { A.push(EL(c0, 0, 0, 0, .5, .5, .5, { g: .6 }), RG(P[2], 0, 0, 0, .68, .09), EL(0xffffff, .14, .16, .4, .13, .13, .1, { g: 1 })); } if (q === 1) for (let i = 0; i < 8; i++) { const t = i * .785; A.push(CP(i % 2 ? P[2] : c0, 0, 0, 0, Math.cos(t) * (i % 2 ? .45 : .8), Math.sin(t) * (i % 2 ? .45 : .8), 0, .2, .04, { g: .6 })); } if (q === 2) { A.push(RG(c0, 0, 0, 0, .56, .15, { g: .7 })); for (let i = 0; i < 6; i++) { const t = i * 1.047; A.push(CP(P[2], Math.cos(t) * .6, Math.sin(t) * .6, 0, Math.cos(t + .5) * .95, Math.sin(t + .5) * .95, 0, .12, .03)); } } }
  if (a.st === 'schwarm') { A.push(EL(c0, 0, 0, 0, .27, .24, .42, { g: .6 }), CP(c0, 0, 0, -.3, 0, 0, -1.3, .16, .02, { g: .8 }), EL(0xffffff, 0, .05, .3, .1, .1, .1, { g: 1 })); for (const s of [-1, 1]) A.push(EL(P[2], s * .34, .12, -.1, .24, .05, .2)); }
  const g = sdfGeo(A, 11); g.scale(w * big, w * big, w * big); return g;
}
