import { clamp, lerp, mod, smooth, wrapPi } from './math.ts';

export interface TrackDef {
  id: string; name: string; sub: string; laps: number;
  /** x, z, y, halbe Breite */
  pts: [number, number, number, number][];
  bank?: number;
  /** alle "at"-Werte: Kontrollpunkt-Index mit Nachkommastelle */
  pads: { at: number; d: number }[];
  ramps: { at: number; h: number; len: number; launch?: boolean }[];
  gaps: { from: number; to: number }[];
  items: number[];
  orbs: { from: number; to: number; d0: number; d1: number; n: number }[];
  /** Bereiche ohne Gelände darunter (Brücke/Hochstraße) */
  bridges: { from: number; to: number }[];
  tunnels?: { from: number; to: number }[];
}
export interface Ramp { s: number; len: number; h: number; launch: boolean }
export interface Pad { s: number; d: number }
export interface OrbP { s: number; d: number }
export interface Loc { s: number; d: number; i: number; f: number }

const STEP = 2;
export const SHOULDER = 2.6;

export class Track {
  n = 0; L = 0; step = STEP;
  x!: Float32Array; y!: Float32Array; z!: Float32Array; w!: Float32Array;
  tx!: Float32Array; tz!: Float32Array; yaw!: Float32Array; curv!: Float32Array; bank!: Float32Array; slope!: Float32Array;
  line!: Float32Array;
  pads: Pad[]; ramps: Ramp[]; gaps: { a: number; b: number }[]; boxes: OrbP[] = []; orbs: OrbP[] = [];
  bridge!: Uint8Array; tunnel!: Uint8Array;
  private cpS: number[] = [];

  constructor(public def: TrackDef) {
    this.build();
    this.pads = def.pads.map(p => ({ s: this.at(p.at), d: p.d }));
    this.ramps = def.ramps.map(r => ({ s: this.at(r.at), len: r.len, h: r.h, launch: !!r.launch }));
    this.gaps = def.gaps.map(g => ({ a: this.at(g.from), b: this.at(g.to) }));
    for (const it of def.items) {
      const s = this.at(it), w = this.wAt(s) - 1.4;
      for (let k = 0; k < 5; k++) this.boxes.push({ s, d: lerp(-w, w, k / 4) });
    }
    for (const o of def.orbs) {
      const a = this.at(o.from); let b = this.at(o.to); if (b < a) b += this.L;
      for (let k = 0; k < o.n; k++) { const t = k / Math.max(1, o.n - 1); this.orbs.push({ s: mod(lerp(a, b, t), this.L), d: lerp(o.d0, o.d1, smooth(0, 1, t)) }); }
    }
    this.bridge = new Uint8Array(this.n); this.tunnel = new Uint8Array(this.n);
    const mark = (arr: Uint8Array, list?: { from: number; to: number }[]) => list?.forEach(b => {
      const s0 = this.at(b.from); let s1 = this.at(b.to); if (s1 < s0) s1 += this.L;
      for (let s = s0; s <= s1; s += this.step) arr[Math.floor(mod(s, this.L) / this.step) % this.n] = 1;
    });
    mark(this.bridge, def.bridges); mark(this.tunnel, def.tunnels);
  }

  private build() {
    const P = this.def.pts, m = P.length, fine: number[][] = [], S = 40;
    // zentripetales Catmull-Rom, geschlossen
    for (let i = 0; i < m; i++) {
      const p = [P[mod(i - 1, m)], P[i], P[(i + 1) % m], P[(i + 2) % m]];
      const k = (a: number[], b: number[]) => Math.sqrt(Math.hypot(a[0] - b[0], a[1] - b[1])) || 1e-3;
      const t0 = 0, t1 = k(p[0], p[1]), t2 = t1 + k(p[1], p[2]), t3 = t2 + k(p[2], p[3]);
      for (let j = 0; j < S; j++) {
        const t = lerp(t1, t2, j / S), o: number[] = [];
        for (let c = 0; c < 4; c++) {
          const A1 = lerp(p[0][c], p[1][c], (t - t0) / (t1 - t0)), A2 = lerp(p[1][c], p[2][c], (t - t1) / (t2 - t1)), A3 = lerp(p[2][c], p[3][c], (t - t2) / (t3 - t2));
          const B1 = lerp(A1, A2, (t - t0) / (t2 - t0)), B2 = lerp(A2, A3, (t - t1) / (t3 - t1));
          o.push(lerp(B1, B2, (t - t1) / (t2 - t1)));
        }
        if (j === 0) this.cpS.push(fine.length);
        fine.push(o);
      }
    }
    const cum = [0];
    for (let i = 1; i <= fine.length; i++) { const a = fine[i - 1], b = fine[i % fine.length]; cum.push(cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
    this.L = cum[fine.length]; this.n = Math.round(this.L / STEP); this.step = this.L / this.n;
    this.cpS = this.cpS.map(i => cum[i]);
    const n = this.n, F = () => new Float32Array(n);
    this.x = F(); this.y = F(); this.z = F(); this.w = F(); this.tx = F(); this.tz = F(); this.yaw = F(); this.curv = F(); this.bank = F(); this.slope = F(); this.line = F();
    let j = 0;
    for (let i = 0; i < n; i++) {
      const s = i * this.step; while (cum[j + 1] < s) j++;
      const f = (s - cum[j]) / (cum[j + 1] - cum[j]), a = fine[j], b = fine[(j + 1) % fine.length];
      this.x[i] = lerp(a[0], b[0], f); this.z[i] = lerp(a[1], b[1], f); this.y[i] = lerp(a[2], b[2], f); this.w[i] = lerp(a[3], b[3], f);
    }
    this.blur(this.y, 5); this.blur(this.w, 4);
    for (let i = 0; i < n; i++) {
      const a = mod(i - 1, n), b = (i + 1) % n, dx = this.x[b] - this.x[a], dz = this.z[b] - this.z[a], l = Math.hypot(dx, dz);
      this.tx[i] = dx / l; this.tz[i] = dz / l; this.yaw[i] = Math.atan2(dx, dz); this.slope[i] = (this.y[b] - this.y[a]) / (2 * this.step);
    }
    for (let i = 0; i < n; i++) this.curv[i] = wrapPi(this.yaw[(i + 1) % n] - this.yaw[mod(i - 1, n)]) / (2 * this.step);
    this.blur(this.curv, 4);
    const bk = this.def.bank ?? 5;
    for (let i = 0; i < n; i++) this.bank[i] = clamp(this.curv[i] * bk, -0.22, 0.22);
    this.blur(this.bank, 5);
    // einfache Ideallinie: nach innen in Kurven, stark geglättet
    for (let i = 0; i < n; i++) this.line[i] = clamp(-this.curv[i] * 160, -1, 1) * (this.w[i] - 2.2);
    this.blur(this.line, 9); this.blur(this.line, 9);
  }
  private blur(a: Float32Array, r: number) {
    const n = a.length, o = Float32Array.from(a);
    for (let i = 0; i < n; i++) { let s = 0, w = 0; for (let k = -r; k <= r; k++) { const g = r + 1 - Math.abs(k); s += o[mod(i + k, n)] * g; w += g; } a[i] = s / w; }
  }
  /** Kontrollpunkt-Index -> Bogenlänge */
  at(cp: number) { const m = this.cpS.length, i = Math.floor(cp), f = cp - i, a = this.cpS[mod(i, m)]; let b = this.cpS[mod(i + 1, m)]; if (b <= a) b += this.L; return mod(lerp(a, b, f), this.L); }
  private idx(s: number) { const q = mod(s, this.L) / this.step, i = Math.floor(q) % this.n; return { i, j: (i + 1) % this.n, f: q - Math.floor(q) }; }
  sample(arr: Float32Array, s: number) { const { i, j, f } = this.idx(s); return lerp(arr[i], arr[j], f); }
  wAt(s: number) { return this.sample(this.w, s); }
  yawAt(s: number) { const { i, j, f } = this.idx(s); return this.yaw[i] + wrapPi(this.yaw[j] - this.yaw[i]) * f; }
  curvAt(s: number) { return this.sample(this.curv, s); }
  /** Weltposition zu Strecken-Koordinaten. rechts = +d */
  pos(s: number, d: number, out = { x: 0, y: 0, z: 0 }) {
    const { i, j, f } = this.idx(s), tx = lerp(this.tx[i], this.tx[j], f), tz = lerp(this.tz[i], this.tz[j], f), l = Math.hypot(tx, tz);
    out.x = lerp(this.x[i], this.x[j], f) - (tz / l) * d; out.z = lerp(this.z[i], this.z[j], f) + (tx / l) * d;
    out.y = lerp(this.y[i], this.y[j], f) + this.bankY(i, j, f, d); return out;
  }
  /** Kurveninnenseite liegt tiefer. curv>0 = Linkskurve -> rechts (d>0) höher */
  private bankY(i: number, j: number, f: number, d: number) { return lerp(this.bank[i], this.bank[j], f) * clamp(d, -12, 12); }
  inGap(s: number) { s = mod(s, this.L); for (const g of this.gaps) if (g.a < g.b ? s > g.a && s < g.b : s > g.a || s < g.b) return g; return null; }
  rampAt(s: number) { s = mod(s, this.L); for (const r of this.ramps) { const q = mod(s - r.s, this.L); if (q < r.len) return { r, q }; } return null; }
  /** Bodenhöhe inkl. Rampen; -Infinity über Lücken */
  ground(s: number, d: number) {
    if (this.inGap(s)) return -Infinity;
    const { i, j, f } = this.idx(s); let y = lerp(this.y[i], this.y[j], f) + this.bankY(i, j, f, d);
    const r = this.rampAt(s); if (r && (r.r.launch || Math.abs(d) < 3.4)) { const t = r.q / r.r.len; y += r.r.h * t * t * (1.6 - 0.6 * t); }
    return y;
  }
  /** Nächster Punkt, ausgehend von einem Hinweis (Sample-Index). hint<0 = global suchen */
  locate(x: number, z: number, hint: number): Loc {
    const n = this.n; let best = 1e18, bi = 0; const r = hint < 0 ? n : 14;
    if (hint < 0) { for (let i = 0; i < n; i++) { const q = (this.x[i] - x) ** 2 + (this.z[i] - z) ** 2; if (q < best) { best = q; bi = i; } } }
    else for (let k = -r; k <= r; k++) { const i = mod(hint + k, n), q = (this.x[i] - x) ** 2 + (this.z[i] - z) ** 2; if (q < best) { best = q; bi = i; } }
    const dx = x - this.x[bi], dz = z - this.z[bi]; let along = dx * this.tx[bi] + dz * this.tz[bi];
    let i = bi; if (along < 0) { i = mod(bi - 1, n); }
    const j = (i + 1) % n, ax = this.x[i], az = this.z[i], bx = this.x[j] - ax, bz = this.z[j] - az, ll = bx * bx + bz * bz;
    const f = clamp(((x - ax) * bx + (z - az) * bz) / ll, 0, 1), px = ax + bx * f, pz = az + bz * f, l = Math.sqrt(ll);
    const d = ((x - px) * -bz + (z - pz) * bx) / l;
    return { s: mod((i + f) * this.step, this.L), d, i, f };
  }
}
