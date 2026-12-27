// Körper werden als Distanzfeld beschrieben (weich verschmolzene Grundformen) und hier in ein
// Dreiecksnetz mit Knochen-Gewichten übersetzt. So können Konturen stufenlos umgeformt werden.
//
// Grundform: {t:'cone',a,b,ra,rb} | {t:'ell',c,r,rot} | {t:'box',c,r,rot,rd} | {t:'disc',c,n,r,h}
// dazu: bone (Index), reg (Farbregion 0-3), k (Weichheit der Verschmelzung), hard (starr am Knochen)

function rotM(e) { // euler xyz -> inverse Matrix (Zeilen)
  const [x, y, z] = e, cx = Math.cos(x), sx = Math.sin(x), cy = Math.cos(y), sy = Math.sin(y), cz = Math.cos(z), sz = Math.sin(z);
  return [cy * cz, cx * sz + sx * cz * sy, sx * sz - cx * cz * sy, -cy * sz, cx * cz - sx * sz * sy, sx * cz + cx * sz * sy, sy, -sx * cy, cx * cy];
}
function compile(p) {
  const o = { t: p.t, bone: p.bone | 0, reg: p.reg | 0, k: p.k ?? .05, hard: !!p.hard };
  if (p.t === 'cone') {
    o.a = p.a; o.d = [p.b[0] - p.a[0], p.b[1] - p.a[1], p.b[2] - p.a[2]]; o.ra = p.ra; o.rb = p.rb;
    o.il = 1 / Math.max(1e-6, o.d[0] ** 2 + o.d[1] ** 2 + o.d[2] ** 2);
    const L = Math.sqrt(1 / o.il) / 2, R = Math.max(p.ra, p.rb); o.c = [0, 1, 2].map(i => p.a[i] + o.d[i] / 2); o.R = L + R;
  } else if (p.t === 'disc') {
    const l = Math.hypot(...p.n) || 1; o.n = p.n.map(v => v / l); o.c = p.c; o.r = p.r; o.h = p.h; o.R = Math.hypot(p.r, p.h);
  } else { o.c = p.c; o.r = p.r; o.m = p.rot ? rotM(p.rot) : null; o.rd = p.rd ?? .01; o.R = p.t === 'box' ? Math.hypot(...p.r) : Math.max(...p.r); }
  return o;
}
function dist(o, x, y, z) {
  if (o.t === 'cone') {
    const px = x - o.a[0], py = y - o.a[1], pz = z - o.a[2];
    let t = (px * o.d[0] + py * o.d[1] + pz * o.d[2]) * o.il; t = t < 0 ? 0 : t > 1 ? 1 : t;
    const qx = px - o.d[0] * t, qy = py - o.d[1] * t, qz = pz - o.d[2] * t;
    return Math.sqrt(qx * qx + qy * qy + qz * qz) - (o.ra + (o.rb - o.ra) * t);
  }
  let px = x - o.c[0], py = y - o.c[1], pz = z - o.c[2];
  if (o.t === 'disc') {
    const h = px * o.n[0] + py * o.n[1] + pz * o.n[2];
    const q = Math.sqrt(Math.max(0, px * px + py * py + pz * pz - h * h)) - o.r + .008, w = Math.abs(h) - o.h + .008;
    return Math.min(Math.max(q, w), 0) + Math.hypot(Math.max(q, 0), Math.max(w, 0)) - .008;
  }
  if (o.m) { const m = o.m, a = m[0] * px + m[1] * py + m[2] * pz, b = m[3] * px + m[4] * py + m[5] * pz; pz = m[6] * px + m[7] * py + m[8] * pz; px = a; py = b; }
  const r = o.r;
  if (o.t === 'box') {
    const a = Math.abs(px) - r[0] + o.rd, b = Math.abs(py) - r[1] + o.rd, c = Math.abs(pz) - r[2] + o.rd;
    return Math.min(Math.max(a, b, c), 0) + Math.sqrt(Math.max(a, 0) ** 2 + Math.max(b, 0) ** 2 + Math.max(c, 0) ** 2) - o.rd;
  }
  const ax = px / r[0], ay = py / r[1], az = pz / r[2], k0 = Math.sqrt(ax * ax + ay * ay + az * az);
  if (k0 < 1e-4) return -Math.min(r[0], r[1], r[2]);
  const bx = ax / r[0], by = ay / r[1], bz = az / r[2];
  return k0 * (k0 - 1) / Math.sqrt(bx * bx + by * by + bz * bz);
}
function field(list, x, y, z) {
  let d = 1;
  for (let i = 0; i < list.length; i++) {
    const o = list[i], e = dist(o, x, y, z), k = o.k, h = k - Math.abs(d - e);
    d = (d < e ? d : e) - (h > 0 ? h * h / (4 * k) : 0);
  }
  return d;
}

const B = 6; // Blockgröße in Zellen
function meshSoft(prims, cell) {
  const P = prims.map(compile);
  const lo = [9, 9, 9], hi = [-9, -9, -9];
  for (const o of P) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], o.c[i] - o.R - .05); hi[i] = Math.max(hi[i], o.c[i] + o.R + .05); }
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / cell / B) * B + 1), [nx, ny, nz] = n;
  const F = new Float32Array(nx * ny * nz).fill(1), I = (x, y, z) => x + nx * (y + ny * z);
  const bx = (nx - 1) / B, by = (ny - 1) / B, bz = (nz - 1) / B, lists = new Array(bx * by * bz);
  const half = B * cell / 2, rad = half * 1.7321;
  for (let k = 0; k < bz; k++) for (let j = 0; j < by; j++) for (let i = 0; i < bx; i++) {
    const cx = lo[0] + (i + .5) * B * cell, cy = lo[1] + (j + .5) * B * cell, cz = lo[2] + (k + .5) * B * cell;
    const L = [];
    for (const o of P) { if (Math.hypot(cx - o.c[0], cy - o.c[1], cz - o.c[2]) - o.R > rad + .14) continue; if (dist(o, cx, cy, cz) < rad * 1.5 + .12) L.push(o); }
    if (!L.length) continue;
    lists[i + bx * (j + by * k)] = L;
    const ex = i === bx - 1 ? B : B - 1, ey = j === by - 1 ? B : B - 1, ez = k === bz - 1 ? B : B - 1;
    for (let c = 0; c <= ez; c++) for (let b = 0; b <= ey; b++) for (let a = 0; a <= ex; a++) {
      const X = i * B + a, Y = j * B + b, Z = k * B + c;
      F[I(X, Y, Z)] = field(L, lo[0] + X * cell, lo[1] + Y * cell, lo[2] + Z * cell);
    }
  }
  // Surface Nets
  const vid = new Int32Array(nx * ny * nz).fill(-1), V = [], idx = [];
  const E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
  const c8 = new Float32Array(8);
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    let m = 0;
    for (let q = 0; q < 8; q++) { const v = F[I(x + (q & 1), y + (q >> 1 & 1), z + (q >> 2))]; c8[q] = v; if (v < 0) m |= 1 << q; }
    if (m === 0 || m === 255) continue;
    let sx = 0, sy = 0, sz = 0, c = 0;
    for (const [a, b] of E) {
      const va = c8[a], vb = c8[b]; if ((va < 0) === (vb < 0)) continue;
      const t = va / (va - vb);
      sx += (a & 1) + ((b & 1) - (a & 1)) * t; sy += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; sz += (a >> 2) + ((b >> 2) - (a >> 2)) * t; c++;
    }
    vid[I(x, y, z)] = V.length / 3;
    V.push(lo[0] + (x + sx / c) * cell, lo[1] + (y + sy / c) * cell, lo[2] + (z + sz / c) * cell);
  }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? idx.push(a, c, b, a, d, c) : idx.push(a, b, c, a, c, d); };
  for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
    const s = F[I(x, y, z)] < 0;
    if (s !== F[I(x + 1, y, z)] < 0) quad(vid[I(x, y - 1, z - 1)], vid[I(x, y, z - 1)], vid[I(x, y, z)], vid[I(x, y - 1, z)], !s);
    if (s !== F[I(x, y + 1, z)] < 0) quad(vid[I(x - 1, y, z - 1)], vid[I(x - 1, y, z)], vid[I(x, y, z)], vid[I(x, y, z - 1)], !s);
    if (s !== F[I(x, y, z + 1)] < 0) quad(vid[I(x - 1, y - 1, z)], vid[I(x, y - 1, z)], vid[I(x, y, z)], vid[I(x - 1, y, z)], !s);
  }
  // Normalen, Regionen, Falten, Gewichte
  const N = V.length / 3, pos = new Float32Array(V), nor = new Float32Array(N * 3), reg = new Float32Array(N * 4), ao = new Float32Array(N), si = new Uint16Array(N * 4), sw = new Float32Array(N * 4);
  const near = (x, y, z) => { const i = Math.min(bx - 1, Math.max(0, ((x - lo[0]) / cell / B) | 0)), j = Math.min(by - 1, Math.max(0, ((y - lo[1]) / cell / B) | 0)), k = Math.min(bz - 1, Math.max(0, ((z - lo[2]) / cell / B) | 0)); return lists[i + bx * (j + by * k)] || P; };
  const e = cell * .6;
  for (let v = 0; v < N; v++) {
    let x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2]; const L = near(x, y, z);
    let gx = 0, gy = 0, gz = 0;
    for (let it = 0; it < 2; it++) {
      gx = field(L, x + e, y, z) - field(L, x - e, y, z); gy = field(L, x, y + e, z) - field(L, x, y - e, z); gz = field(L, x, y, z + e) - field(L, x, y, z - e);
      const l = Math.hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l;
      if (!it) { const d = Math.max(-cell * .5, Math.min(cell * .5, field(L, x, y, z))); x -= gx * d; y -= gy * d; z -= gz * d; }
    }
    pos[v * 3] = x; pos[v * 3 + 1] = y; pos[v * 3 + 2] = z; nor[v * 3] = gx; nor[v * 3 + 1] = gy; nor[v * 3 + 2] = gz;
    ao[v] = Math.min(1, field(L, x + gx * .026, y + gy * .026, z + gz * .026) / .026);
    const R = [.5, .5, .5, .5], W = new Map(); let best = 9, bp = null;
    for (const o of L) {
      const d = dist(o, x, y, z); if (d < R[o.reg]) R[o.reg] = d; if (d < best) { best = d; bp = o; }
      if (!o.hard) { const w = Math.exp(-Math.max(d, -.02) / .022); W.set(o.bone, Math.max(W.get(o.bone) || 0, w)); }
    }
    reg.set(R, v * 4);
    if (bp && bp.hard) { si[v * 4] = bp.bone; sw[v * 4] = 1; } else {
      const T = [...W].sort((a, b) => b[1] - a[1]).slice(0, 4), s = T.reduce((a, b) => a + b[1], 0) || 1;
      if (!T.length) { si[v * 4] = bp ? bp.bone : 0; sw[v * 4] = 1; } else T.forEach(([b, w], i) => { si[v * 4 + i] = b; sw[v * 4 + i] = w / s; });
    }
  }
  return { pos, nor, reg, ao, si, sw, idx: N > 65535 ? new Uint32Array(idx) : new Uint16Array(idx), count: N };
}

// Starre Teile (Hörner, Platten, Scheiben, Splitter) werden als saubere Kanten-Geometrie angesetzt.
const nrm = v => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function hardMesh(list) {
  const V = [], N = [], S = [], M = [], I = [];
  const put = (p, n, s, o) => { V.push(...p); N.push(...n); S.push(...s); M.push(o); return M.length - 1; };
  const tube = (rings, o, sides, capA, capB) => { // rings: [{c, r, n}]
    let u0 = null; const rows = [];
    for (const { c, r, n } of rings) {
      if (!u0) u0 = nrm(crs(n, Math.abs(n[1]) > .9 ? [1, 0, 0] : [0, 1, 0])); const v = nrm(crs(n, u0)); u0 = nrm(crs(v, n)); const row = [];
      for (let i = 0; i <= sides; i++) { const a = i / sides * 6.28318, d = [0, 1, 2].map(k => u0[k] * Math.cos(a) + v[k] * Math.sin(a)); row.push(put([0, 1, 2].map(k => c[k] + d[k] * r), d, d, o)); } rows.push(row);
    }
    for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < sides; i++) { const a = rows[j][i], b = rows[j][i + 1], c = rows[j + 1][i], d = rows[j + 1][i + 1]; I.push(a, b, d, a, d, c); }
    const cap = (R, sg, row) => { const n = R.n.map(x => x * sg), m = put(R.c, n, n, o), base = []; for (let i = 0; i <= sides; i++) { const q = row[i] * 3; base.push(put([V[q], V[q + 1], V[q + 2]], n, nrm([N[q] + n[0], N[q + 1] + n[1], N[q + 2] + n[2]]), o)); } for (let i = 0; i < sides; i++) sg > 0 ? I.push(m, base[i], base[i + 1]) : I.push(m, base[i + 1], base[i]); };
    if (capA) cap(rings[0], -1, rows[0]); if (capB) cap(rings[rings.length - 1], 1, rows[rows.length - 1]);
  };
  for (const o of list) {
    if (o.t === 'cone') { const n = nrm([0, 1, 2].map(k => o.b[k] - o.a[k])); tube([{ c: o.a, r: o.ra, n }, { c: o.b, r: o.rb, n }], o, 9, true, true); }
    else if (o.t === 'disc') { const n = nrm(o.n), q = (h, r) => ({ c: [0, 1, 2].map(k => o.c[k] + n[k] * h), r, n }); tube([q(-o.h, o.r), q(o.h, o.r)], o, 20, true, true); }
    else if (o.t === 'spike') {
      const R = [], m = 7; let p = o.a, d = nrm(o.d);
      for (let i = 0; i <= m; i++) { const t = i / m; R.push({ c: p, r: o.ra * (1 - t) * (1 + .25 * Math.sin(t * 3.14)) + .0015, n: d }); p = p.map((x, k) => x + d[k] * o.len / m); d = nrm(d.map((x, k) => x + o.curve[k] / m)); }
      tube(R, o, 8, true, false);
    } else if (o.t === 'box') {
      const m = o.rot ? rotM(o.rot) : [1, 0, 0, 0, 1, 0, 0, 0, 1], w = (x, y, z) => [m[0] * x + m[3] * y + m[6] * z, m[1] * x + m[4] * y + m[7] * z, m[2] * x + m[5] * y + m[8] * z];
      for (let ax = 0; ax < 3; ax++) for (const sg of [1, -1]) { const u = (ax + 1) % 3, v = (ax + 2) % 3, id = []; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const q = [0, 0, 0], tp = o.taper && o.taper; q[ax] = sg; q[u] = a; q[v] = b; const sc = tp && q[1] > 0 ? tp : 1; const l = w(q[0] * o.r[0] * sc, q[1] * o.r[1], q[2] * o.r[2] * sc), n = [0, 0, 0]; n[ax] = sg; id.push(put([0, 1, 2].map(k => o.c[k] + l[k]), w(...n), nrm(w(...q)), o)); } sg > 0 ? I.push(id[0], id[1], id[2], id[0], id[2], id[3]) : I.push(id[0], id[2], id[1], id[0], id[3], id[2]); }
    } else { // Kugel
      const A = 6, B2 = 9, rows = []; for (let i = 0; i <= A; i++) { const th = i / A * 3.14159, row = []; for (let j = 0; j <= B2; j++) { const ph = j / B2 * 6.28318, d = [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)], n = nrm(d.map((x, k) => x / o.r[k])); row.push(put(d.map((x, k) => o.c[k] + x * o.r[k]), n, n, o)); } rows.push(row); }
      for (let i = 0; i < A; i++) for (let j = 0; j < B2; j++) { const a = rows[i][j], b = rows[i][j + 1], c = rows[i + 1][j], d = rows[i + 1][j + 1]; I.push(a, b, d, a, d, c); }
    }
  }
  return { V, N, S, M, I };
}
export function meshSDF(prims, cell = .019) {
  const s = meshSoft(prims.filter(p => !p.hard), cell), h = hardMesh(prims.filter(p => p.hard)), n = s.count, H = h.M.length, T = n + H;
  const j = (a, b, k, C = Float32Array) => { const o = new C(T * k); o.set(a); if (b) o.set(b, n * k); return o; };
  const reg = new Float32Array(H * 4).fill(.5), si = new Uint16Array(H * 4), sw = new Float32Array(H * 4); h.M.forEach((o, i) => { reg[i * 4 + (o.reg | 0)] = 0; si[i * 4] = o.bone | 0; sw[i * 4] = 1; });
  const idx = new (T > 65535 ? Uint32Array : Uint16Array)(s.idx.length + h.I.length); idx.set(s.idx); for (let i = 0; i < h.I.length; i++) idx[s.idx.length + i] = h.I[i] + n;
  return { pos: j(s.pos, h.V, 3), nor: j(s.nor, h.N, 3), sn: j(s.nor, h.S, 3), reg: j(s.reg, reg, 4), ao: j(s.ao, new Float32Array(H).fill(1), 1), si: j(s.si, si, 4, Uint16Array), sw: j(s.sw, sw, 4), idx, count: T };
}
