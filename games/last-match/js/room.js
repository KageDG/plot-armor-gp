// Builds rooms: a skeleton of solid blocks, something special per floor, then crates and residents.
import { FOES, BOSSES, ELITES, pick } from './data.js';
import { rand, world, strength, isFight } from './run.js';
export const F = { FLOOR: 0, WATER: 1, HOLE: 2, ICE: 3, BR: 4, BL: 5, BU: 6, BD: 7, FUSE: 8, VENT: 9 }, O = { NONE: 0, HARD: 1, SOFT: 2, KEG: 3, WAX: 4 };
const D4 = [[0, 1], [1, 0], [0, -1], [-1, 0]];
const LAY = {
  pillars: (w, h, r, H) => { for (let y = 1; y < h; y += 2) for (let x = 1; x < w; x += 2) H(x, y); },
  loose: (w, h, r, H) => { for (let y = 1; y < h; y += 2) for (let x = 1; x < w / 2; x += 2) if (r() < .62) { H(x, y); H(w - 1 - x, y); } },
  islands: (w, h, r, H) => { for (let y = 2; y < h - 2; y += 4) for (let x = 1; x < w - 1; x += 4) { H(x, y); H(x + 1, y); if (r() < .6) H(x, y + 1); if (r() < .6) H(x + 1, y + 1); } },
  ring: (w, h, r, H) => { const m = w >> 1, a = 2, b = h - 4; for (let x = 2; x < w - 2; x++) if (x !== m) { H(x, a); H(x, b); } for (let y = a; y <= b; y++) if (Math.abs(y - (h >> 1)) > 1) { H(2, y); H(w - 3, y); } H(m, h >> 1); },
  bars: (w, h, r, H) => { for (let y = 2; y < h - 2; y += 3) { const g = 1 + (r() * (w - 2) | 0), g2 = (g + 3) % w; for (let x = 1; x < w - 1; x++) if (x !== g && x !== g2) H(x, y); } },
  halls: (w, h, r, H) => { for (const x of [2, w - 3]) for (let y = 1; y < h - 2; y++) if (y % 4 !== 3) H(x, y); for (let y = 3; y < h - 3; y += 3) H(w >> 1, y); },
  zig: (w, h, r, H) => { let s = r() < .5; for (let y = 2; y < h - 2; y += 3) { for (let x = 0; x < w - 3; x++) if (x % 3 !== 2 || r() < .5) H(s ? x : w - 1 - x, y); s = !s; } },
  diamond: (w, h, r, H) => { const cx = w >> 1, cy = (h >> 1) - 1; for (let y = 0; y < h - 2; y++) for (let x = 0; x < w; x++) { const d = Math.abs(x - cx) + Math.abs(y - cy); if (d === 4 && x !== cx && y !== cy || d === 1 && y === cy) H(x, y); } },
  diag: (w, h, r, H) => { for (let y = 1; y < h - 1; y++) for (let x = 0; x < w; x++) if ((x + y) % 5 === 2 && x % 4 !== 3) H(x, y); },
  corners: (w, h, r, H) => { for (const [a, b] of [[1, 1], [w - 2, 1], [1, h - 4], [w - 2, h - 4]]) { H(a, b); H(a + (a < w / 2 ? 1 : -1), b); H(a, b + (b < h / 2 ? 1 : -1)); } for (let y = 4; y < h - 4; y += 2) { H(w >> 1, y); } },
  open: (w, h, r, H) => { for (let i = 0; i < w * h / 16; i++) { const x = r() * w | 0, y = 1 + (r() * (h - 3) | 0); H(x, y); H(w - 1 - x, y); } },
  comb: (w, h, r, H) => { for (let x = 1; x < w; x += 2) for (let y = 1; y < h - 2; y++) if (y % 5 !== (x >> 1) % 2 * 2 + 1 && y % 5 !== 4) H(x, y); },
};
export function build(R) {
  const W = world(R), r = rand(R, 'room'), type = R.type, boss = type === 'boss', calm = !isFight(type), big = !calm && !boss && R.world >= 2 && r() < .22, w = boss ? 11 : big ? 11 : 9, h = boss ? 13 : calm ? (type === 'vault' ? 11 : 9) : big ? 13 : pick(r, R.world === 1 && R.room === 1 ? [11] : [11, 13, 13, 15]);
  const n = w * h, Q = { w, h, type, floor: new Uint8Array(n), obj: new Uint8Array(n), v: new Uint8Array(n), hp: new Uint8Array(n), foes: [], bombs: [], flames: [], zones: [], picks: [], shots: [], marks: [], over: new Float32Array(n), t: 0, clear: false, W: W.id, dark: 0, props: [], waves: 0 }, at = (x, y) => y * w + x, IN = (x, y) => x >= 0 && y >= 0 && x < w && y < h, mid = w >> 1;
  for (let i = 0; i < n; i++) Q.v[i] = r() * 256; Q.spawn = [mid, h - 1]; const safe = (x, y) => Math.abs(x - mid) + (h - 1 - y) <= 2;
  if (calm && type !== 'vault') { for (const [x, y] of [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]]) { Q.obj[at(x, y)] = O.HARD; } for (const [x, y] of [[1, 0], [w - 2, 0], [0, 1], [w - 1, 1], [0, h - 2], [w - 1, h - 2]]) if (r() < .7) { Q.obj[at(x, y)] = O.SOFT; Q.hp[at(x, y)] = 1; } Q.npc = [mid, 3]; for (const [a, b] of type === 'shop' ? [[-1, 0], [0, 0], [1, 0]] : [[0, 0]]) Q.obj[at(mid + a, 3 + b)] = 9; return Q; }
  if (type === 'vault') { Q.vault = 20; for (let y = 0; y < h - 2; y++) for (let x = 0; x < w; x++) { if (x % 2 && y % 2) Q.obj[at(x, y)] = O.HARD; else if (!safe(x, y) && r() < .62) { Q.obj[at(x, y)] = O.SOFT; Q.hp[at(x, y)] = 1; } } Q.rich = 1; return Q; }
  const H = (x, y) => { if (IN(x, y) && !safe(x, y) && y < h - 1) Q.obj[at(x, y)] = O.HARD; };
  if (boss) { const k = W.boss; if (k === 'millstone') for (const [x, y] of [[2, 3], [8, 3], [5, 6], [2, 9], [8, 9]]) H(x, y); else if (k !== 'dragon') for (const [x, y] of [[1, 2], [9, 2], [1, 6], [9, 6], [1, 10], [9, 10]]) H(x, y); else for (const [x, y] of [[2, 2], [8, 2], [2, 5], [8, 5], [2, 8], [8, 8], [5, 3], [5, 7]]) H(x, y); for (let i = 0; i < n; i++) { const x = i % w, y = i / w | 0; if (!Q.obj[i] && !safe(x, y) && (x < 2 || x > w - 3 || y > h - 4) && r() < .34) { Q.obj[i] = O.SOFT; Q.hp[i] = 1; } } if (k === 'snowman') for (let y = 3; y < 10; y++) for (let x = 3; x < 8; x++) Q.floor[at(x, y)] = F.ICE; return Q; }
  const names = Object.keys(LAY); LAY[R.world === 1 && R.room === 1 ? 'pillars' : pick(r, names)](w, h, r, H);
  // one special thing per room, more often further up
  if (R.world > 1 || R.room > 1) { const feat = W.feat[r() * W.feat.length | 0], ft = (x, y, k) => { if (IN(x, y) && !safe(x, y)) { Q.obj[at(x, y)] = 0; Q.floor[at(x, y)] = k; } };
    if (r() < .8) {
      if (feat === 'belt') { if (r() < .5) { const y = 3 + (r() * (h - 7) | 0), k = r() < .5 ? F.BR : F.BL; for (let x = 0; x < w; x++) ft(x, y, k); if (r() < .6) for (let x = 0; x < w; x++) ft(x, Math.min(h - 4, y + 3), k === F.BR ? F.BL : F.BR); } else { const a = 1, b = w - 2, c = 2, d = h - 5; for (let x = a; x < b; x++) { ft(x, c, F.BR); ft(x + 1, d, F.BL); } for (let y = c; y < d; y++) { ft(b, y, F.BD); ft(a, y + 1, F.BU); } } }
      else if (feat === 'water') { const k = r(); if (k < .5) { const y = 4 + (r() * (h - 8) | 0), b1 = r() * w | 0, b2 = (b1 + 4) % w; for (let x = 0; x < w; x++) if (x !== b1 && x !== b2) { ft(x, y, F.WATER); if (k < .2) ft(x, y + 1, F.WATER); } } else for (let i = 0; i < 3; i++) { const x = 1 + (r() * (w - 3) | 0), y = 1 + (r() * (h - 5) | 0); for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) ft(x + a, y + b, F.WATER); } }
      else if (feat === 'ice') { const x0 = r() * 3 | 0, y0 = 1 + (r() * 4 | 0); for (let y = y0; y < y0 + 5 + r() * 3; y++) for (let x = x0; x < w - x0; x++) if (IN(x, y) && Q.obj[at(x, y)] !== O.HARD) ft(x, y, F.ICE); }
      else if (feat === 'hole') { for (let i = 0; i < 4 + r() * 3; i++) { const x = r() * (w / 2 | 0) | 0, y = 1 + (r() * (h - 4) | 0); ft(x, y, F.HOLE); ft(w - 1 - x, y, F.HOLE); } }
      else if (feat === 'fuse') { let x = r() * w | 0, y = 1; for (let i = 0; i < w + h; i++) { if (IN(x, y) && !Q.obj[at(x, y)] && !safe(x, y)) Q.floor[at(x, y)] = F.FUSE; const d = D4[r() * 4 | 0]; x += d[0]; y += r() < .5 ? 1 : d[1]; x = Math.max(0, Math.min(w - 1, x)); y = Math.max(0, Math.min(h - 2, y)); } }
      else if (feat === 'vent') { for (let i = 0; i < 5; i++) { const x = r() * w | 0, y = 1 + (r() * (h - 4) | 0); if (!Q.obj[at(x, y)]) ft(x, y, F.VENT); } }
    } }
  // everything has to be reachable once the crates are gone
  const wall = i => Q.obj[i] === O.HARD || Q.floor[i] === F.WATER || Q.floor[i] === F.HOLE, gates = [1, 2, mid, w - 3, w - 2]; for (const x of gates) if (wall(x)) { Q.obj[x] = 0; Q.floor[x] = 0; }
  for (let guard = 0; guard < 60; guard++) { const cost = new Float32Array(n).fill(1e9), from = new Int16Array(n).fill(-1), q = [at(mid, h - 1)]; cost[q[0]] = 0; while (q.length) { const i = q.shift(), x = i % w, y = i / w | 0; for (const [a, b] of D4) { const X = x + a, Y = y + b, j = at(X, Y); if (!IN(X, Y)) continue; const c = cost[i] + (wall(j) ? 1 : 0); if (c < cost[j]) { cost[j] = c; from[j] = i; wall(j) ? q.push(j) : q.unshift(j); } } } let far = -1; for (let i = 0; i < n; i++) if (!wall(i) && cost[i] > 0 && (far < 0 || cost[i] < cost[far])) far = i; if (far < 0) break; for (let i = far; i >= 0; i = from[i]) if (wall(i)) { Q.obj[i] = 0; Q.floor[i] = 0; } }
  const dens = .34 + r() * .22; for (let i = 0; i < n; i++) { const x = i % w, y = i / w | 0; if (Q.obj[i] || safe(x, y) || Q.floor[i] === F.WATER || Q.floor[i] === F.HOLE || (Q.floor[i] >= F.BR && Q.floor[i] <= F.BD) || Q.floor[i] === F.VENT) continue; if (r() < dens * (Q.floor[i] ? .4 : 1)) { const keg = r() < (R.world === 2 ? .12 : .05) && (R.world > 1 || R.room > 2); Q.obj[i] = keg ? O.KEG : O.SOFT; Q.hp[i] = 1; } }
  // residents
  const S = strength(R), free = []; for (let i = 0; i < n; i++) { const x = i % w, y = i / w | 0; if (Q.obj[i] !== O.HARD && !Q.floor[i] && Math.abs(x - mid) + (h - 1 - y) >= 5) free.push(i); }
  const spot = () => { if (!free.length) return [mid, 1]; const i = free.splice(r() * free.length | 0, 1)[0], x = i % w, y = i / w | 0; Q.obj[i] = 0; let k = 0; for (const [a, b] of D4) if (IN(x + a, y + b) && !Q.obj[at(x + a, y + b)]) k++; if (!k) for (const [a, b] of D4) if (IN(x + a, y + b) && Q.obj[at(x + a, y + b)] >= O.SOFT) { Q.obj[at(x + a, y + b)] = 0; break; } return [x, y]; };
  const pool = W.foes.slice(0, R.world === 1 && R.room < 3 ? 1 + R.room : 4), prev = R.world > 1 ? WORLD_BEFORE(R) : []; let count = Math.min(9, Math.round((R.world === 1 ? 2.6 : 3.4) + Math.min(R.world, 7) * .62 + R.room * .5)), elites = type === 'elite' ? (R.world > 2 ? 2 : 1) : R.heat >= 2 && r() < .25 ? 1 : 0; if (type === 'elite') count -= 2;
  for (let i = 0; i < count; i++) { const id = i > count - 3 && prev.length && r() < .5 ? pick(r, prev) : pick(r, pool), [x, y] = spot(); if (id === 'cuckoo' && Q.foes.filter(f => f.id === 'cuckoo').length > 1) { Q.foes.push(mk('sweep', x, y, S, r, R)); continue; } Q.foes.push(mk(id, x, y, S, r, R, i < elites ? pick(r, Object.keys(ELITES)) : '')); }
  if (R.dark || (R.world > 1 && r() < .13) || R.heat >= 8) { Q.dark = 1; R.dark = 0; } return Q;
}
import { WORLDS } from './data.js';
const WORLD_BEFORE = R => WORLDS[(R.world - 2) % 5].foes;
let uid = 1;
export function mk(id, x, y, S, r, R, elite = '') { const d = FOES[id], hp = Math.round(d.hp * 10 * S * (elite ? (elite === 'stout' ? 4 : 2.4) : 1) * 10) / 10; return { u: uid++, id, x, y, c: x, r: y, tc: x, tr: y, hp, max: hp, sp: d.sp * (elite === 'swift' ? 1.5 : 1) * (R.heat >= 4 ? 1.12 : 1), dir: r() * 4 | 0, st: '', t: .4 + r(), cd: 1 + r() * 2, elite, shield: elite === 'shielded' ? 1 : 0, an: r() * 4, frz: 0, stun: 0, psn: 0, pt: 0, burn: 0, bt: 0, flash: 0, z: 0, face: 1, fly: d.fly, ghost: d.ghost, swim: d.swim, snuff: d.ai === 'snuff', tail: d.len ? [] : null }; }
export const mkBoss = (id, R) => { const d = BOSSES[id], hp = Math.round(d.hp * strength(R) / world(R).str * (R.world > 5 ? strength(R) / world(R).str : 1)); return { u: uid++, id, boss: 1, x: 5, y: 3, c: 5, r: 3, hp, max: hp, sp: 1, dir: 0, st: 'intro', t: 1.8, cd: 2, elite: '', an: 0, frz: 0, stun: 0, psn: 0, pt: 0, burn: 0, bt: 0, flash: 0, z: 0, face: 1, phase: 1, n: 0, size: d.size }; };
