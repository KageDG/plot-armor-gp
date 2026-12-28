// Paints the six maps pixel by pixel: ground, lanes, quay walls and the sea around them. Also the props that stand on them.
import { MAPS, W, H, RULES } from './data.js'; import { lane2, at } from './sim.js'; import { Sculpt, ramp, hex } from './sculpt.js';
export const TILE = 24, MX = 192, MT = 96, MB = 144, BW = W * TILE + MX * 2, BH = H * TILE + MT + MB; // picture size with sea around the board
const PI2 = Math.PI * 2;
const hash = (x, y, s = 0) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const noise = (x, y, s) => { const X = Math.floor(x), Y = Math.floor(y), f = x - X, g = y - Y, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (hash(X, Y, s) * (1 - u) + hash(X + 1, Y, s) * u) * (1 - v) + (hash(X, Y + 1, s) * (1 - u) + hash(X + 1, Y + 1, s) * u) * v; };
const cell = (x, y, s) => { const X = Math.floor(x), Y = Math.floor(y); let a = 9, b = 9, id = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const dx = X + i + .15 + .7 * hash(X + i, Y + j, s) - x, dy = Y + j + .15 + .7 * hash(X + i, Y + j, s + 1) - y, d = Math.sqrt(dx * dx + dy * dy); if (d < a) { b = a; a = d; id = hash(X + i, Y + j, s + 2); } else if (d < b) b = d; } return [b - a, id]; };
// Each texture returns [height 0..1, tone 0..1]
const TEX = {
  cobble: (x, y) => { const [e, id] = cell(x / 6.4, y / 5, 3); const h = Math.min(1, e * 3.4); return [h, .28 + h * .2 + id * .16]; },
  planks: (x, y) => { const r = Math.floor(y / 6), g = y / 6 - r, o = hash(r, 7) * 40, c = Math.floor((x + o) / 30), e = ((x + o) / 30 - c) * 30; const seam = g < .17 || e < 1; return [seam ? 0 : .8, seam ? .14 : .4 + hash(c, r, 5) * .16 + (noise(x / 9, y * 1.2, 4) - .5) * .16]; },
  grass: (x, y) => { const n = noise(x / 11, y / 9, 1), k = hash(x, y, 2); return [n * .6 + (k > .86 ? .4 : 0), .32 + n * .22 + (k > .9 ? .2 : k < .08 ? -.14 : 0)]; },
  sand: (x, y) => { const n = noise(x / 14, y / 10, 1), r = Math.sin(y * .9 + noise(x / 12, y / 12, 6) * 7) * .5 + .5, k = hash(x, y, 2); return [n * .5 + r * .3, .42 + n * .14 + r * .06 + (k > .95 ? .16 : k < .04 ? -.16 : 0)]; },
  snow: (x, y) => { const n = noise(x / 17, y / 13, 1) * .7 + noise(x / 6, y / 5, 2) * .3, k = hash(x, y, 2); return [n, .56 + n * .28 + (k > .985 ? .3 : 0)]; },
  brick: (x, y) => { const r = Math.floor(y / 5), c = Math.floor((x + (r % 2) * 5) / 10), ex = ((x + (r % 2) * 5) / 10 - c) * 10, ey = y - r * 5, seam = ex < 1 || ey < 1; return [seam ? 0 : .8, seam ? .16 : .36 + hash(c, r, 5) * .24]; },
  mud: (x, y) => { const n = noise(x / 8, y / 6, 1), m = noise(x / 3, y / 3, 9); return [n * .7 + m * .2, .24 + n * .3 + m * .08]; },
  marble: (x, y) => { const c = Math.floor(x / 12), r = Math.floor(y / 12), ex = x - c * 12, ey = y - r * 12, v = Math.abs(noise(x / 7, y / 7, 8) - .5), seam = ex < 1 || ey < 1, gone = hash(c, r, 6) > .82; return [seam || gone ? .1 : .8, seam ? .2 : gone ? .26 + noise(x / 3, y / 3, 2) * .1 : .5 + hash(c, r, 5) * .14 - (v < .03 ? .2 : 0)]; },
  ice: (x, y) => { const n = noise(x / 20, y / 14, 1), v = Math.abs(noise(x / 13, y / 10, 8) - .5), k = Math.sin((x + y) * .35 + n * 6); return [n * .4, .48 + n * .22 + (v < .018 ? .3 : 0) + (k > .93 ? .14 : 0)]; },
  slab: (x, y) => { const c = Math.floor(x / 16), r = Math.floor(y / 11), ex = x - c * 16, ey = y - r * 11, seam = ex < 1 || ey < 1; return [seam ? 0 : .7, seam ? .18 : .4 + hash(c, r, 5) * .1 + noise(x / 5, y / 5, 3) * .1]; },
};
const LOOK = {
  harbor: { g: ['cobble', '#7f8aa0'], p: ['planks', '#b07a4c'], wall: '#5f6a86', props: ['crates', 'barrels', 'bollard'], amb: [.36, .42, .72] },
  marsh: { g: ['grass', '#5f9160'], p: ['mud', '#8a6a4e'], wall: '#5a4a40', props: ['reeds', 'rock', 'stump'], amb: [.32, .5, .6], soft: 1 },
  shipyard: { g: ['sand', '#c2a273'], p: ['slab', '#6f7d92'], wall: '#7a5c44', props: ['boat', 'crates', 'anchor'], amb: [.42, .4, .7] },
  chapel: { g: ['sand', '#4f9a94'], p: ['marble', '#bdb6aa'], wall: '#2f6a70', props: ['column', 'coral', 'coral2'], amb: [.3, .5, .72], soft: 1 },
  frost: { g: ['snow', '#aabfd9'], p: ['ice', '#5f9fcc'], wall: '#7fa6cc', props: ['pine', 'rock', 'pine'], amb: [.4, .5, .82] },
  cannery: { g: ['brick', '#a4604e'], p: ['slab', '#77808e'], wall: '#5a3f48', props: ['chimney', 'barrels', 'crates'], amb: [.44, .38, .64] },
};
const cache = {};
export function paintMap(m) {
  if (cache[m]) return cache[m]; const M = MAPS[m], K = LOOK[M.id], lanes = lane2(m), n = BW * BH, c = new Uint8ClampedArray(n * 4), nn = new Uint8Array(n * 4), hgt = new Float32Array(n), wet = new Uint8Array(n), gR = ramp(K.g[1]), pR = ramp(K.p[1]), wR = ramp(K.wall), sea = ramp('#1f5a78', 1.1);
  const pick = (R, v) => { v = Math.max(0, Math.min(4.999, v * 5)); return R[Math.round(v)]; }, laneTile = (x, y) => { for (const L of lanes) for (const s of L.seg) { const k = (x - s.x) * s.dx + (y - s.y) * s.dy; if (k >= -.01 && k <= s.l + .01 && Math.abs((x - s.x) * s.dy) + Math.abs((y - s.y) * s.dx) < .01) return true; } return false; };
  const solid = []; for (let y = -1; y <= H; y++) { solid[y + 1] = []; for (let x = -1; x <= W; x++) solid[y + 1][x + 1] = x >= 0 && y >= 0 && x < W && y < H && (M.t[y][x] !== '~' || (y > 0 && laneTile(x + .5, y + .5))); }
  const [cx, cy] = M.core; for (let y = cy - 1; y <= cy + 1; y++) for (let x = cx - 1; x <= cx + 1; x++) if (y >= 0 && y < H) solid[y + 1][x + 1] = true;
  const land = (px, py) => { const tx = Math.floor(px / TILE), ty = Math.floor(py / TILE); let d = 99; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const X = tx + i, Y = ty + j; if (X < -1 || Y < -1 || X > W || Y > H || !solid[Y + 1][X + 1]) continue; const qx = Math.max(X * TILE + 4 - px, 0, px - (X * TILE + 20)), qy = Math.max(Y * TILE + 4 - py, 0, py - (Y * TILE + 20)); d = Math.min(d, Math.sqrt(qx * qx + qy * qy) - 7); } return d; };
  const path = (px, py) => { let d = 99; for (const L of lanes) for (const s of L.seg) { const x = px / TILE - s.x, y = py / TILE - s.y, k = Math.max(s.s ? 0 : .15, Math.min(s.l, x * s.dx + y * s.dy)), ex = x - s.dx * k, ey = y - s.dy * k; d = Math.min(d, Math.sqrt(ex * ex + ey * ey) * TILE); } return d - 10; };
  const wallH = 9;
  for (let j = 0; j < BH; j++) for (let i = 0; i < BW; i++) {
    const x = i - MX, y = j - MT, q = j * BW + i, wob = (noise(x / 7 + 40, y / 7 + 40, 11) - .5) * (K.soft ? 5 : 2.4), inBoard = x > -30 && y > -30 && x < W * TILE + 30 && y < H * TILE + 34; let d = inBoard ? land(x, y) + wob : 99, col, h = 0, w = 0;
    if (d < 0) {
      const p = path(x, y) + wob * .6, t = p < 0 ? TEX[K.p[0]](x, y) : TEX[K.g[0]](x, y); h = t[0] * .9; let v = t[1];
      if (p < 0) { v += .02; if (p > -2) { v *= .74; h -= .5; } w = K.p[0] === 'planks' ? 10 : 26; } else { if (p < 2.6) { v = Math.min(1, v + .16); h += .6; } h += 1.2; const ex = Math.min(x % TILE, TILE - x % TILE), ey = Math.min(((y % TILE) + TILE) % TILE, TILE - ((y % TILE) + TILE) % TILE); if (ex + ey < 1.6 && p > 5 && d < -4) v -= .16; }
      v += (noise(x / 40, y / 40, 21) - .5) * .16; if (d > -2.2) { v = Math.min(1, v + .14); h -= .3; } col = pick(p < 0 ? pR : gR, v); if (p >= 0 && p < 1) col = col.map(a => a * .78);
    } else {
      let above = 99; if (inBoard) for (let k = 1; k <= wallH; k++) if (land(x, y - k) + (noise(x / 7 + 40, (y - k) / 7 + 40, 11) - .5) * (K.soft ? 5 : 2.4) < 0) { above = k; break; }
      if (above <= (K.soft ? 5 : wallH)) { const r = Math.floor((above + 1) / 3), bx = Math.floor((x + (r % 2) * 4) / 8); const seam = !K.soft && ((above + 1) % 3 === 0 || (x + (r % 2) * 4) % 8 === 0); col = pick(wR, (seam ? .16 : .44 + hash(bx, r, 3) * .14) - above * .028); h = .5; nn[q * 4 + 1] = 200; }
      else { const dep = inBoard ? Math.min(1, Math.max(0, (Math.min(d, above - wallH + 2)) / 34)) : 1, nz = noise(x / 26, y / 18, 31) * .6 + noise(x / 9, y / 6, 32) * .4; const by = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5][(i & 3) + (j & 3) * 4] / 16 - .5; const v = Math.max(0, Math.min(4.99, (.5 - dep * .26 + (nz - .5) * .16) * 5)), lo = Math.floor(v), mix = Math.round((v - lo + by * .34) * 3) / 3; col = sea[lo].map((a, k) => a + (sea[Math.min(5, lo + 1)][k] - a) * Math.max(0, Math.min(1, mix))); w = 255; const f = inBoard ? d : 99; if (f < 2.4 + noise(x / 5, y / 5, 12) * 2.6 && f > 0) col = col.map((a, k) => a * .45 + [190, 232, 236][k] * .55); }
    }
    c[q * 4] = col[0]; c[q * 4 + 1] = col[1]; c[q * 4 + 2] = col[2]; c[q * 4 + 3] = 255; hgt[q] = h; wet[q] = w;
  }
  for (let j = 0; j < BH; j++) for (let i = 0; i < BW; i++) { const q = j * BW + i, w = wet[q]; if (w === 255) { nn[q * 4] = 128; nn[q * 4 + 1] = 128; } else { const gx = (hgt[Math.max(0, q - 1)] - hgt[Math.min(n - 1, q + 1)]) * .42, gy = (hgt[Math.max(0, q - BW)] - hgt[Math.min(n - 1, q + BW)]) * .42; nn[q * 4] = 128 - Math.max(-1, Math.min(1, gx)) * 110; nn[q * 4 + 1] = nn[q * 4 + 1] || 128 - Math.max(-1, Math.min(1, gy)) * 110; } nn[q * 4 + 2] = w; nn[q * 4 + 3] = 255; }
  // props: fixed tiles from the map plus a few things floating around
  const props = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (M.t[y][x] === 'x' && !(Math.abs(x - cx) < 2 && y <= cy && y > cy - 4)) props.push({ id: K.props[Math.floor(hash(x, y, m) * K.props.length)], x: x * TILE + 12, y: y * TILE + 15 });
  const marks = lanes.map(L => RULES.marks.map(k => { const o = { x: 0, y: 0 }, a = { x: 0, y: 0 }; at(L, L.len * k, 0, o); at(L, L.len * k, .56, a); return { x: a.x * TILE, y: a.y * TILE, lx: o.x * TILE, ly: o.y * TILE }; }));
  return cache[m] = { c, n: nn, props, marks, amb: K.amb, gates: lanes.map(L => [L.seg[0].x * TILE, L.seg[0].y * TILE]) };
}
const crate = (S, x, y, k) => { S.box(x, y, k, k * .8, '#b98a55', { d: k * .34 }); S.line(x + 1, y + 1, x + k - 1, y + k * .8 - 1, '#6a4530').line(x + k - 1, y + 1, x + 1, y + k * .8 - 1, '#6a4530'); };
export const PROP = { // [w, h, draw]
  crates: [26, 28, S => { crate(S, 2, 15, 11); crate(S, 13, 16, 11); crate(S, 7, 6, 10); }],
  barrels: [26, 27, S => { S.drum(8, 10, 10, 12, '#a8683a', { top: '#c98a5a' }); S.drum(18, 13, 10, 11, '#9c5f38', { top: '#c98a5a' }); for (const [x, y] of [[8, 13], [8, 20], [18, 16], [18, 22]]) S.line(x - 5, y, x + 5, y, '#5c677c'); }],
  bollard: [22, 24, S => { S.ball(11, 20, 9, 3.4, '#d8c090'); S.ball(11, 19, 5, 2, '#a08050', { flat: 1 }); S.drum(11, 8, 9, 12, '#4a5670', { bot: .8, top: '#6a7893' }); S.tube(4, 12, 18, 12, 1.5, 1.5, '#4a5670'); }],
  reeds: [26, 30, S => { for (let i = 0; i < 11; i++) { const x = 3 + i * 2, h = 12 + hash(i, 3) * 13; S.line(x, 28, x + (hash(i, 5) - .5) * 5, 28 - h, i % 2 ? '#7fae5a' : '#4f7f4a'); if (i % 3 === 0) S.tube(x + (hash(i, 5) - .5) * 5, 28 - h, x + (hash(i, 5) - .5) * 5, 31 - h + 2, 1.3, 1.3, '#8a5a3a'); } }],
  rock: [26, 21, S => { S.ball(10, 14, 9, 6, '#7d7f94'); S.ball(18, 15.6, 6.6, 4.6, '#8d8fa4'); S.ball(9, 9, 5, 4, '#9a9cb0'); }],
  stump: [24, 24, S => { S.tube(6, 20, 2, 22, 2, 1, '#6a4a3a').tube(17, 20, 22, 22, 2, 1, '#6a4a3a'); S.drum(12, 9, 14, 11, '#7a543e', { top: '#c9a878', bot: 1.15 }); S.ball(12, 9, 3, 1.4, '#a07a52', { flat: 1 }); S.ball(18, 14, 2.6, 1.4, '#e8a13c'); }],
  boat: [40, 25, S => { S.poly([[2, 9], [38, 8], [33, 21], [8, 22]], '#c2553f', .5, { gy: -.4 }); S.poly([[4, 9], [36, 8.4], [32, 13], [9, 13.6]], '#7a4a3a', .45); S.line(3, 9, 37, 8, '#f4ead0').line(4, 10, 36, 9, '#f4ead0'); S.tube(14, 8, 14, 13, 1, 1, '#b98a55').tube(25, 8, 25, 13, 1, 1, '#b98a55'); S.tube(6, 5, 30, 12, .8, .8, '#d8c090'); }],
  anchor: [24, 30, S => { S.tube(12, 6, 12, 25, 1.6, 1.6, '#6a7893'); S.ball(12, 4.6, 3, 3, '#8a98b4'); S.px(12, 4, '#1c1a2c'); S.tube(6, 10, 18, 10, 1.3, 1.3, '#6a7893'); S.rope([[4, 18], [6, 24], [12, 27], [18, 24], [20, 18]], 1.4, 1.4, '#6a7893'); }],
  column: [24, 40, S => { S.box(4, 32, 16, 5, '#d8d0c0', { d: 3 }); S.drum(12, 14, 11, 17, '#e4dccb', { top: '#a8a090', lid: .6 }); for (const x of [8, 11, 14]) S.line(x, 16, x, 30, '#b0a898'); S.poly([[6, 13], [9, 8], [13, 11], [17, 7], [18, 14]], '#d0c8b8', .6); S.ball(5, 33, 3.4, 2, '#4f9a7a'); }],
  coral: [26, 27, S => { for (const [x, h, q] of [[7, 13, -3], [12, 19, 0], [17, 15, 3], [21, 9, 2]]) { S.rope([[13, 24], [x, 24 - h * .5], [x + q, 24 - h]], 2.2, 1.2, '#ff7a8a'); S.px(x + q, 23 - h, '#ffe0d0', .5); } S.ball(13, 24, 7, 2.4, '#c2506a'); }],
  coral2: [26, 24, S => { for (const [x, y, r] of [[9, 15, 7], [17, 17, 6], [14, 9, 5]]) { S.ball(x, y, r, r * .86, '#b07ae0'); for (let i = 0; i < 5; i++) S.px(x - r * .6 + i * r * .32, y - r * .2 + (i % 2) * 2, '#f0d0ff', .4); } }],
  pine: [28, 42, S => { S.tube(14, 40, 14, 33, 2.2, 2, '#6a4a3a'); for (let i = 0; i < 4; i++) { const y = 34 - i * 8, r = 12 - i * 2.5; S.poly([[14, y - 13], [14 - r, y], [14 - r * .4, y - 1.6], [14, y + 1.4], [14 + r * .4, y - 1.6], [14 + r, y]], '#3f7a72', .5, { gx: -.4 }); S.poly([[14, y - 13], [14 - r * .5, y - 5.4], [14 - r * .1, y - 7], [14 + r * .34, y - 6]], '#f4faff', .8, { flat: 1 }); } }],
  chimney: [28, 52, S => { S.box(3, 36, 22, 13, '#8a4a44', { d: 6, top: '#5a6478' }); S.drum(14, 8, 11, 32, '#a85a4a', { top: '#3a2430', lid: .3, bot: 1.2 }); for (const y of [12, 14]) S.line(9, y, 19, y, '#f0e0d0'); for (let i = 0; i < 6; i++) S.line(9 + (i % 2) * 3, 18 + i * 3, 12 + (i % 2) * 3, 18 + i * 3, '#7a3a34'); S.box(6, 40, 4, 4, '#ffd98a', { d: 0, glow: .9 }).box(17, 40, 4, 4, '#ffd98a', { d: 0, glow: .9 }); }],
  buoy: [16, 22, S => { S.ball(8, 18, 6.4, 3, '#e8f4f4', { flat: 1 }); S.poly([[3, 17], [6, 6], [10, 6], [13, 17]], '#e8503f', .56, { gx: -.5 }); S.line(4, 12, 12, 12, '#f4f0e6').line(4, 13, 12, 13, '#f4f0e6'); S.ball(8, 4, 2, 2, '#ffe06a', { glow: 1 }); }],
  mark: [12, 26, S => { S.tube(6, 25, 6, 6, 1.4, 1.1, '#7a5a44'); S.line(5, 14, 7, 14, '#e8f4f4').line(5, 18, 7, 18, '#e8f4f4'); S.ball(6, 4.6, 3, 3, '#8fa4b4'); S.ball(6, 4.6, 1.6, 1.6, '#d8f4ff', { glow: .3 }); }],
  markon: [12, 26, S => { S.tube(6, 25, 6, 6, 1.4, 1.1, '#7a5a44'); S.line(5, 14, 7, 14, '#ffb4e8').line(5, 18, 7, 18, '#ffb4e8'); S.ball(6, 4.6, 3, 3, '#ff7ac8', { glow: .7 }); S.ball(6, 4.6, 1.6, 1.6, '#fff', { glow: 1 }); }],
};
export function propSprite(id) { const [w, h, f] = PROP[id], S = new Sculpt(w + 2, h + 2); S.ox = S.oy = 1; f(S); S.ox = S.oy = 0; return S.outline(); }
