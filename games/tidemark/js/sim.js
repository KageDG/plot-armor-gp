// The match itself. Deterministic: same seed + same commands = same match on every device and on the server.
// Only + - * / and Math.sqrt/floor/min/max/abs are used on purpose, because sin/pow may differ between browsers.
import { TPS, RULES as R, CLASSES, CARD, MAPS, W, H } from './data.js';
import { think } from './bot.js';
const T = s => Math.max(1, Math.round(s * TPS));
export const lane2 = m => MAPS[m].lanes.map(pts => { // turns corner points into segments
  const seg = []; let len = 0;
  for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], l = Math.abs(bx - ax) + Math.abs(by - ay); seg.push({ x: ax + .5, y: ay + .5, dx: (bx - ax) / l, dy: (by - ay) / l, l, s: len }); len += l; }
  return { seg, len };
});
const raw = (L, d, o) => { const S = L.seg; let i = 0; while (i < S.length - 1 && d > S[i].s + S[i].l) i++; const s = S[i], k = d - s.s; o[0] = s.x + s.dx * k; o[1] = s.y + s.dy * k; o[2] = s.dx; o[3] = s.dy; };
const A = [0, 0, 0, 0], B = [0, 0, 0, 0];
/** Point on a lane with rounded corners. off = sideways offset. */
export function at(L, d, off, out) { raw(L, Math.max(-1, d - .3), A); raw(L, Math.min(L.len, d + .3), B); const nx = -(A[3] + B[3]) / 2, ny = (A[2] + B[2]) / 2; out.x = (A[0] + B[0]) / 2 + nx * off; out.y = (A[1] + B[1]) / 2 + ny * off; return out; }

export class Game {
  /** players: [{side, cls, name, bot: 0 = human | 1..3, bans: [card ids]}] */
  constructor({ seed = 1, map = 0, players }) {
    this.seed = seed; this.r = seed | 0 || 1; this.map = map; this.M = MAPS[map]; this.L = lane2(map); this.t = 0; this.over = 0; this.id = 1; this.ev = [];
    this.team = [players.filter(p => !p.side).length, players.filter(p => p.side).length]; this.maxLight = this.light = R.light[Math.max(...this.team) > 1 ? 1 : 0];
    this.p = players.map((p, i) => ({ i, side: p.side, cls: p.cls, C: CLASSES[p.cls], name: p.name, bot: p.bot | 0, bans: p.bans || [], money: R.purse[p.side], power: 0, cd: Array(15).fill(0), rank: Array(15).fill(0), shift: 0, frenzy: 0, st: { made: 0, spent: 0, kills: 0, dmg: 0, built: 0, far: 0, light: 0, use: Array(15).fill(0) }, ai: {} }));
    this.u = []; this.tw = []; this.tr = []; this.sh = []; this.z = []; this.q = this.L.map(() => []); this.gate = this.L.map(() => 0); this.dead = []; this.grid = new Int16Array(W * H).fill(0); this.dirty = 1;
    this.lane = new Uint8Array(W * H); for (const L of this.L) for (let d = 0; d <= L.len; d++) { raw(L, d, A); this.lane[Math.floor(A[1]) * W + Math.floor(A[0])] = 1; }
  }
  rnd() { let t = this.r = this.r + 0x6D2B79F5 | 0; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  get sec() { return this.t / TPS; }
  tier() { const s = this.sec; return s >= R.tiers[2] ? 3 : s >= R.tiers[1] ? 2 : 1; }
  income(p) { const [a, b] = R.income[p.side]; return (a + b * this.sec) * (!p.side && this.team[0] > 1 ? R.duo : 1) * (p.bot === 3 ? 1.12 : p.bot === 1 ? .8 : 1); }
  // ---------------------------------------------------------------- what is allowed
  ground(x, y) { return x >= 0 && y >= 0 && x < W && y < H && this.M.t[y][x] === '.' && !this.lane[y * W + x]; }
  spot(c, x, y) { if (x < 0 || y < 0 || x >= W || y >= H || this.grid[y * W + x]) return false; if (c.kind === 'tower') return this.ground(x, y); if (!this.lane[y * W + x] || y === 0) return false; const [cx, cy] = this.M.core; return Math.abs(cx - x) + Math.abs(cy - y) > 1; }
  can(p, i) { const c = p.C.cards[i]; if (!c || p.bans.includes(c.id)) return 'banned'; if (c.t > this.tier()) return 'locked'; if (p.cd[i] > this.t) return 'cooldown'; if (p.money < c.cost) return 'money'; if (c.max && this.tw.filter(t => t.o === p.i && t.c === c).length >= c.max) return 'max'; return ''; }
  upCost(p, t) { return t.rank > 2 ? 0 : Math.round(t.c.cost * R.up[t.rank - 1] * (p.cls === 'riggers' ? .85 : 1)); }
  rankCost(p, i) { if (p.rank[i] > 1) return 0; const [a, b] = R.rank[p.rank[i]]; return Math.round(a + b * p.C.cards[i].cost); }
  pay(p, v) { p.money -= v; p.st.spent += v; }
  gain(p, v) { p.money += v; p.st.made += v; }
  // ---------------------------------------------------------------- commands
  cmd(k) {
    const p = this.p[k.p]; if (!p || this.over) return false;
    if (k.k === 'bot') { p.bot = k.v | 0; p.ai = {}; return true; }
    if (k.k === 'power') { if (p.power > this.t || (p.side && this.sec < R.dusk)) return false; p.power = this.t + T(p.C.power.cd); this.power(p, k.x, k.y); return true; }
    const i = k.c | 0, c = p.C.cards[i];
    if (k.k === 'build') { const x = k.x | 0, y = k.y | 0; if (p.side || c.kind === 'spell' || this.can(p, i) || !this.spot(c, x, y)) return false; this.pay(p, c.cost); this.build(p, c, x, y); return true; }
    if (k.k === 'send') { if (!p.side || c.kind === 'spell' || this.can(p, i) || this.u.length > R.maxUnits) return false; const l = this.q[k.l | 0] ? k.l | 0 : 0; this.pay(p, c.cost); p.st.use[i]++; p.st.built++; for (let n = 0; n < c.n; n++) this.q[l].push([c, p.i, p.rank[i]]); return true; }
    if (k.k === 'cast') { if (c.kind !== 'spell' || this.can(p, i)) return false; this.pay(p, c.cost); p.cd[i] = this.t + T(c.cd); p.st.use[i]++; this.cast(p, c, +k.x, +k.y); return true; }
    if (k.k === 'rank') { const v = this.rankCost(p, i); if (!p.side || !v || c.kind === 'spell' || p.money < v || c.t > this.tier() || p.bans.includes(c.id)) return false; this.pay(p, v); p.rank[i]++; this.ev.push(['rank', p.i, i]); return true; }
    const t = this.tw.find(t => t.id === k.id) || this.tr.find(t => t.id === k.id); if (!t || t.o !== p.i) return false;
    if (k.k === 'aim') { t.mode = ((k.v | 0) % 3 + 3) % 3; return true; }
    if (k.k === 'up') { const v = this.upCost(p, t); if (!v || p.money < v || t.kind === 'trap') return false; this.pay(p, v); t.spent += v; t.rank++; if (t.kind === 'wall') { t.max = t.c.hp * R.upDmg[t.rank - 1]; t.hp = t.max; } this.dirty = 1; this.ev.push(['up', t.x, t.y, t.rank]); return true; }
    if (k.k === 'sell') { p.money += Math.round(t.spent * (p.cls === 'riggers' ? 1 : R.sell) * (t.kind === 'wall' ? t.hp / t.max : 1)); this.remove(t); this.ev.push(['sell', t.x, t.y]); return true; }
    return false;
  }
  build(p, c, gx, gy) {
    const t = { id: this.id++, c, o: p.i, kind: c.kind, gx, gy, x: gx + .5, y: gy + .5, rank: 1, spent: c.cost, next: this.t + (c.earn ? T(c.every) : 6), off: 0, imm: 0, mode: c.mode | 0, tgt: [], heat: 0, dir: 0, dx: 0, dy: -1, burst: 0, rate: 1, dmg: 1, rng: 1, dealt: 0 };
    if (c.kind === 'trap') { t.ch = c.charges || 0; t.ready = this.t + 10; t.seen = []; } if (c.kind === 'wall') t.hp = t.max = c.hp;
    (c.kind === 'tower' ? this.tw : this.tr).push(t); this.grid[gy * W + gx] = t.id; this.dirty = 1; p.st.built++; p.st.use[c.i]++; this.ev.push(['build', t.x, t.y, c.id, t.id]);
  }
  remove(t) { this.grid[t.gy * W + t.gx] = 0; const a = t.kind === 'tower' ? this.tw : this.tr, i = a.indexOf(t); if (i >= 0) a.splice(i, 1); this.dirty = 1; }
  cast(p, c, x, y) {
    this.ev.push(['cast', x, y, c.id]);
    if (c.zone) this.z.push({ k: c.zone[0], x, y, r: c.r, end: this.t + T(c.zone[1]), o: p.i });
    if (c.stunAll) for (const u of this.near(x, y, c.r)) this.stun(u, c.stunAll);
    if (c.soakAll) for (const t of this.tw) if (d2(t, x, y) < c.r * c.r) this.soak(t, c.soakAll);
    if (c.shift) { p.shift = this.t + T(c.shift); for (const t of this.tr) if (t.o === p.i && t.kind === 'trap') { t.ready = 0; t.ch = t.c.charges || 0; } }
  }
  power(p, x, y) {
    const w = p.C.power, k = 1 + this.sec / 110; this.ev.push(['power', p.cls, x, y]);
    if (p.cls === 'battery') for (let i = 0; i < 6; i++) this.sh.push({ k: 'lob', x: this.M.core[0] + .5, y: this.M.core[1] - 1, tx: x + (this.rnd() - .5) * w.r * 1.5, ty: y + (this.rnd() - .5) * w.r * 1.5, t0: this.t + i * 4, t1: this.t + i * 4 + 16, dmg: 60 * k, c: { splash: 1.05, type: 'shot', pierce: 1, id: 'broadside' }, o: p.i, tw: null });
    if (p.cls === 'lamps') { for (const u of this.u.slice()) { u.seen = this.t + 80; this.burn(u, 9 * k, 3, p.i); this.hurt(u, 48 * k, 'light', p.i, null, 0); } }
    if (p.cls === 'riggers') for (const u of this.near(x, y, w.r)) this.drag(u, 3);
    if (p.cls === 'shoal') p.frenzy = this.t + T(5);
    if (p.cls === 'drowned') { let n = 0; for (let i = this.dead.length - 1; i >= 0 && n < 8; i--) { const q = this.dead[i]; if (q.o !== p.i || q.c.token || this.t - q.t > T(12)) continue; this.dead.splice(i, 1); n++; const u = this.spawn(q.c, q.o, q.rk, q.l, q.d); u.hp *= .45; u.again = 1; this.ev.push(['raise', u.x, u.y]); } }
    if (p.cls === 'abyss') for (const t of this.tw) if (d2(t, x, y) < w.r * w.r) this.soak(t, 4);
  }
  // ---------------------------------------------------------------- creatures
  near(x, y, r) { return this.u.filter(u => u.hp > 0 && d2(u, x, y) < r * r); }
  spawn(c, o, rk, l, d) {
    const L = this.L[l], tide = 1 + R.tide * this.sec, hp = c.hp * R.hp * R.rankHp[rk] * tide, u = { id: this.id++, c, o, l, d, off: (this.rnd() - .5) * (c.n > 1 || c.token ? .62 : .24), x: 0, y: 0, hp, max: hp, sh: (c.shield || 0) * R.hp * R.rankHp[rk] * tide, rk, slow: 1, slowT: 0, stunT: 0, burnD: 0, burnT: 0, burnO: 0, markT: 0, seen: 0, vis: !c.stealth, hasteT: 0, hasteV: 0, gloomT: 0, gloomV: 0, stripT: 0, cloakT: 0, next: this.t + T((c.act ? c.act.cd : 1) * .6), m: 0, root: 0, wall: 0, dir: 0, val: c.cost / c.n, far: d };
    while (u.m < 4 && d > L.len * R.marks[u.m]) u.m++; at(L, d, u.off, u); u.px = u.x; u.py = u.y; this.u.push(u); return u;
  }
  stun(u, s) { if (u.c.heavy) return; u.stunT = Math.max(u.stunT, this.t + T(u.c.cost / u.c.n > 200 ? s * .5 : s)); }
  slow(u, v, s) { if (u.c.heavy) return; const f = 1 - v; if (f <= u.slow || u.slowT < this.t) { u.slow = f; } u.slowT = Math.max(u.slowT, this.t + T(s)); }
  burn(u, dps, s, o) { const v = dps * (1 - this.gloom(u)); if (v >= u.burnD || u.burnT < this.t) { u.burnD = v; u.burnO = o; } u.burnT = Math.max(u.burnT, this.t + T(s)); }
  drag(u, n) { if (u.c.heavy || u.root) return; if (u.c.cost / u.c.n > 200) n *= .5; if (u.drag > this.t) n *= .35; u.drag = this.t + T(3); u.d = Math.max(0, u.d - n); this.ev.push(['drag', u.x, u.y, u.id]); }
  soak(t, s) { if (t.imm > this.t) return false; t.off = this.t + T(s); t.imm = t.off + T(1.8); t.tgt = []; t.heat = 0; this.ev.push(['soak', t.x, t.y, s]); return true; }
  gloom(u) { return u.stripT > this.t ? 0 : Math.min(.75, Math.max(u.c.gloom || 0, u.gloomT > this.t ? u.gloomV : 0)); }
  hurt(u, v, type, o, tw, pierce) {
    if (u.hp <= 0) return; const c = u.c;
    if (type === 'shot' && !pierce && c.shell) v = Math.max(v * .34, v - c.shell); if (type === 'light') v *= 1 - this.gloom(u);
    if (u.markT > this.t) v *= u.markV; if (u.flag) v *= .55; if (u.root) v *= .8;
    if (tw) tw.dealt += Math.min(v, u.hp + u.sh); this.p[o].st.dmg += Math.min(v, u.hp + u.sh); u.hit = this.t;
    if (u.sh > 0) { const a = Math.min(u.sh, v); u.sh -= a; v -= a; if (u.sh <= 0) this.ev.push(['shield', u.x, u.y]); } u.hp -= v; if (u.hp <= 0) this.die(u, o);
  }
  die(u, o) {
    u.hp = 0; const c = u.c, me = this.p[u.o], k = this.p[o]; this.ev.push(['die', u.x, u.y, c.id, u.dir]);
    if (k && !k.side) { k.st.kills++; const v = u.val * R.bounty * (k.cls === 'battery' ? 1.35 : 1) * (u.again ? .3 : 1); for (const q of this.p) if (!q.side) this.gain(q, q === k ? v * (this.team[0] > 1 ? .7 : 1) : v * .3); }
    if (c.death) {
      if (c.death.spawn) for (let i = 0; i < c.death.spawn[1]; i++) { const n = this.spawn(CARD[c.death.spawn[0]], u.o, u.rk, u.l, Math.max(0, u.d - .35 + this.rnd() * .7)); n.val *= .5; }
      if (c.death.soak) for (const t of this.tw) if (d2(t, u.x, u.y) < c.death.soak[0] * c.death.soak[0]) this.soak(t, c.death.soak[1]);
      if (c.death.ink) { let b, bd = 9; for (const t of this.tw) { const d = d2(t, u.x, u.y); if (d < bd && t.imm <= this.t) { bd = d; b = t; } } if (b) { this.soak(b, c.death.ink); this.ev.push(['ink', u.x, u.y, b.x, b.y]); } }
    }
    if (me.cls === 'drowned' && !c.token && !u.again && this.rnd() < .2) { const n = this.spawn(c, u.o, u.rk, u.l, u.d); n.hp *= .34; n.again = 1; n.stunT = this.t + 10; this.ev.push(['raise', n.x, n.y]); }
    else if (!c.token && !u.again) { this.dead.push({ c, o: u.o, rk: u.rk, l: u.l, d: u.d, t: this.t }); if (this.dead.length > 40) this.dead.shift(); }
  }
  units() {
    const t = this.t, dt = 1 / TPS, pace = this.M.pace, U = this.u;
    if (t % 4 === 0) { // what can be seen, and all the auras
      for (const u of U) { u.flag = 0; u.tide = 0; if (u.c.stealth || u.cloakT > t) { u.vis = u.seen > t || u.wall > 0; if (!u.vis) for (const w of this.tw) { const see = w.off > t ? 0 : w.c.reveal ? w.c.r : this.p[w.o].cls === 'lamps' ? Math.max(1.2, w.c.r) * w.rng : 1.15; if (d2(w, u.x, u.y) < see * see) { u.vis = true; break; } } } else u.vis = true; }
      for (const z of this.z) { const r2 = z.r * z.r; for (const u of U) if (d2(u, z.x, z.y) < r2) { if (z.k === 'mark') { if (u.markT < t + 6 || u.markV < 1.45) { u.markT = t + 6; u.markV = 1.45; } } else if (z.k === 'flag') u.flag = 1; else if (z.k === 'tide') { u.tide = 1; u.hp = Math.min(u.max, u.hp + u.max * .014); } else if (z.k === 'fire') { this.burn(u, z.v, .5, z.o); } } }
      for (const s of U) { const a = s.c.aura; if (!a || s.hp <= 0 || s.stunT > t) continue; const r2 = a.r * a.r, v = a.v * (1 + s.rk * .25); if (a.k === 'jam') continue; for (const u of U) if (u !== s && d2(u, s.x, s.y) < r2) { if (a.k === 'heal') u.hp = Math.min(u.max, u.hp + v * .2); else if (a.k === 'haste') { u.hasteT = t + 6; u.hasteV = a.v; } else if (a.k === 'gloom') { u.gloomT = t + 6; u.gloomV = a.v; } else if (a.k === 'cloak' && !u.c.aura) u.cloakT = t + 6; } }
    }
    for (let i = 0, n = U.length; i < n; i++) {
      const u = U[i], c = u.c, p = this.p[u.o]; if (u.hp <= 0) continue; const L = this.L[u.l];
      if (u.burnT > t) { this.hurt(u, u.burnD * dt, 'true', u.burnO); if (u.hp <= 0) continue; } if (c.regen) u.hp = Math.min(u.max, u.hp + c.regen * dt * (1 + u.rk * .3));
      const held = u.stunT > t;
      if (c.act && !held && t >= u.next && (!c.act.rooted || u.root)) this.act(u, c.act);
      u.wall = 0; if (held || u.root) continue;
      let v = c.spd * pace; if (u.slowT > t) v *= u.slow; if (u.hasteT > t) v *= 1 + u.hasteV; if (u.tide) v *= 1.35; if (p.frenzy > t) v *= 1.7; if (c.wake) v *= 1 + c.wake * (1 - u.hp / u.max);
      let d = u.d + v * dt;
      if (!c.float) for (const w of this.tr) if (w.kind === 'wall' && w.hp > 0) { const q = this.onLane(w, u.l); if (q < 0) continue; if (u.d < q - .45 && d >= q - .5 || Math.abs(u.d - q + .5) < .14) { d = Math.min(d, Math.max(u.d, q - .5)); u.wall = w.id; const bite = (6 + c.bite * 5) * (c.breaker || 1) * dt / Math.max(1, Math.sqrt(c.n)); w.hp -= bite; if (w.c.dmg) { w.acc = (w.acc || 0) + 1; if (t % 10 === 0) this.hurt(u, w.c.dmg * R.upDmg[w.rank - 1] * .5, 'shot', w.o, w); } if (w.hp <= 0) { this.remove(w); this.ev.push(['break', w.x, w.y, w.c.id]); } break; } }
      if (u.hp <= 0) continue; const ox = u.x; u.d = d; at(L, d, u.off, u); if (Math.abs(u.x - ox) > .004) u.dir = u.x < ox ? 1 : 0;
      if (d > u.far) u.far = d;
      while (u.m < 4 && d > L.len * R.marks[u.m]) { // tidemarks: ground gained is money
        const k = u.m++, v = u.val * R.toll[k] * (p.cls === 'shoal' ? 1.2 : 1) * (u.again ? .3 : 1); this.gain(p, v); this.ev.push(['toll', u.x, u.y, v, k, u.o]);
        if (p.cls === 'abyss') u.hp = Math.min(u.max, u.hp + u.max * .12); if (c.thief) { for (const q of this.p) if (!q.side) q.money = Math.max(0, q.money - c.thief / this.team[0]); this.ev.push(['steal', u.x, u.y, c.thief]); }
        if (c.root === k && !u.done) { u.root = 1; u.done = 1; this.ev.push(['root', u.x, u.y]); break; }
      }
      if (d >= L.len - .15) { const b = c.bite * R.bt * R.rankBite[u.rk]; u.hp = 0; u.gone = 1; this.light = Math.max(0, this.light - b); p.st.light += b; this.gain(p, u.val * R.bite); this.ev.push(['bite', u.x, u.y, b, c.id]); if (this.light <= 0) return this.end(1); }
    }
    this.u = U.filter(u => u.hp > 0);
  }
  onLane(w, l) { w.pos = w.pos || []; if (w.pos[l] === undefined) { const L = this.L[l]; w.pos[l] = -1; for (const s of L.seg) { const k = (w.x - s.x) * s.dx + (w.y - s.y) * s.dy, o = Math.abs((w.x - s.x) * s.dy) + Math.abs((w.y - s.y) * s.dx); if (o < .1 && k >= 0 && k <= s.l) { w.pos[l] = s.s + k; break; } } } return w.pos[l]; }
  act(u, a) {
    u.next = this.t + T(a.cd);
    if (a.k === 'spawn') for (let i = 0; i < a.n; i++) { const n = this.spawn(CARD[a.u], u.o, u.rk, u.l, Math.max(0, u.d - .2 - this.rnd() * .5)); n.val *= .4; }
    if (a.k === 'soak') { const near = this.tw.filter(t => t.imm <= this.t && d2(t, u.x, u.y) < a.r * a.r).sort((p, q) => d2(p, u.x, u.y) - d2(q, u.x, u.y) || p.id - q.id).slice(0, a.n); if (!near.length) { u.next = this.t + 6; return; } for (const t of near) { this.soak(t, a.t); this.ev.push(['grab', u.x, u.y, t.x, t.y, u.c.id]); } }
    if (a.k === 'blink') { u.d = Math.min(this.L[u.l].len - .5, u.d + a.v); this.ev.push(['blink', u.x, u.y]); }
    if (a.k === 'ward') { for (const w of this.u) if (d2(w, u.x, u.y) < a.r * a.r) w.sh = Math.max(w.sh, a.v * (1 + u.rk * .3) * (w.c.n > 3 ? .4 : 1)); this.ev.push(['toll2', u.x, u.y, a.r]); }
    if (a.k === 'raise') { for (let i = this.dead.length - 1; i >= 0; i--) { const q = this.dead[i]; if (q.o !== u.o || q.c === u.c || q.l !== u.l || Math.abs(q.d - u.d) > a.r * 1.6 || this.t - q.t > T(10)) continue; this.dead.splice(i, 1); const n = this.spawn(q.c, q.o, q.rk, q.l, q.d); n.hp *= .5; n.again = 1; this.ev.push(['raise', n.x, n.y]); return; } u.next = this.t + 8; }
  }
  // ---------------------------------------------------------------- towers and traps
  pick(t, r, n, skip) {
    const r2 = r * r, m2 = (t.c.min || 0) * (t.c.min || 0), best = [];
    for (const u of this.u) { if (u.hp <= 0 || !u.vis || (t.c.ground && u.c.float) || (skip && skip.includes(u))) continue; const d = d2(u, t.x, t.y); if (d > r2 || d < m2) continue; let v = t.mode === 1 ? u.hp + u.sh : t.mode === 2 ? -d : u.d - this.L[u.l].len; if (u.c.taunt) v += 1e5; if (t.tgt[0] === u && t.c.atk === 'beam') v += t.mode === 1 ? u.max : 1; best.push([v, u]); }
    if (!best.length) return []; if (n === 1) { let b = best[0]; for (const q of best) if (q[0] > b[0] || (q[0] === b[0] && q[1].id < b[1].id)) b = q; return [b[1]]; }
    return best.sort((a, b) => b[0] - a[0] || a[1].id - b[1].id).slice(0, n).map(b => b[1]);
  }
  buffs() { this.dirty = 0; for (const t of this.tw) { let rate = 1, dmg = 1, rng = 1; for (const s of this.tw) { const a = s.c.aura; if (!a || s === t) continue; const r = s.c.r * R.upRange[s.rank - 1]; if (d2(s, t.x, t.y) > r * r) continue; const k = 1 + (s.rank - 1) * .5; rate += (a.rate || 0) * k; dmg += (a.dmg || 0) * k; rng += (a.range || 0) * k; } t.rate = Math.min(2.2, rate); t.dmg = Math.min(2.4, dmg); t.rng = Math.min(1.5, rng); } }
  towers() {
    if (this.dirty) this.buffs(); const now = this.t, jam = this.u.filter(u => u.c.aura && u.c.aura.k === 'jam' && u.stunT <= now);
    for (const t of this.tw) {
      const c = t.c, p = this.p[t.o]; if (t.off > now) { t.tgt = []; continue; }
      if (c.earn) { if (now >= t.next) { t.next = now + T(c.every); const v = c.earn * (1 + (t.rank - 1) * .7); this.gain(p, v); this.ev.push(['earn', t.x, t.y, v]); } continue; }
      const r = c.r * t.rng * R.upRange[t.rank - 1], k = t.dmg * R.upDmg[t.rank - 1];
      if (c.chill) { if (now % 5 === 0) for (const u of this.near(t.x, t.y, r)) { this.slow(u, c.chill * (1 + (t.rank - 1) * .3), .4); if (c.strip) u.stripT = now + 8; } continue; }
      if (!c.atk) continue; let rate = t.rate * (p.shift > now ? 1.5 : 1); for (const j of jam) if (d2(j, t.x, t.y) < j.c.aura.r * j.c.aura.r) { rate *= 1 - j.c.aura.v; t.jam = now; break; }
      if (c.atk === 'beam') { if (now % 2) continue; const old = t.tgt[0], g = this.pick(t, r, c.multi || 1); t.tgt = g; if (!g.length) { t.heat = Math.max(0, t.heat - .1); continue; } if (old === g[0]) t.heat = Math.min(3, t.heat + .1); else t.heat = c.multi ? t.heat : 0; const v = c.dmg * k * (1 + c.ramp * t.heat) * rate * .1; for (const u of g) { this.face(t, u); this.hurt(u, v, c.type, t.o, t); } this.face(t, g[0]); continue; }
      if (t.burst > 0 && now % 2 === 0) { const g = this.pick(t, r, 6); if (g.length) this.shoot(t, g[t.burst % g.length], k); t.burst--; continue; }
      if (now < t.next) continue;
      if (c.atk === 'pulse') { const g = this.near(t.x, t.y, r); if (!g.length) continue; t.next = now + T(c.cd / rate); for (const u of g) { this.hurt(u, c.dmg * k, c.type, t.o, t, c.pierce); if (u.hp > 0 && c.slow) this.slow(u, ...c.slow); } this.ev.push(['pulse', t.x, t.y, r, c.id, t.id]); continue; }
      const g = this.pick(t, r, 1)[0]; if (!g) continue; t.next = now + T(c.cd / rate); this.face(t, g); t.fired = now;
      if (c.atk === 'bolt') { if (c.burst) t.burst = c.burst; else this.shoot(t, g, k); }
      else if (c.atk === 'lob') { const f = 12 + Math.floor(Math.sqrt(d2(t, g.x, g.y)) * 4), q = { x: 0, y: 0 }, sp = g.stunT > now || g.root || g.wall ? 0 : g.c.spd * this.M.pace * (g.slowT > now ? g.slow : 1); at(this.L[g.l], Math.min(this.L[g.l].len, g.d + sp * f / TPS), g.off, q); this.sh.push({ k: 'lob', x: t.x, y: t.y - .5, tx: q.x, ty: q.y, t0: now, t1: now + f, dmg: c.dmg * k, c, o: t.o, tw: t }); this.ev.push(['fire', t.x, t.y, t.dx, t.dy, c.id, t.id]); }
      else if (c.atk === 'hook') { this.hurt(g, c.dmg * k, c.type, t.o, t, 1); this.ev.push(['hook', t.x, t.y, g.x, g.y, c.id]); if (g.hp > 0) this.drag(g, c.drag * (1 + (t.rank - 1) * .3)); }
      else if (c.atk === 'line') { this.ev.push(['line', t.x, t.y, t.x + t.dx * r, t.y + t.dy * r, c.id, t.id]); for (const u of this.u.slice()) { if (u.hp <= 0) continue; const ax = u.x - t.x, ay = u.y - t.y, f = ax * t.dx + ay * t.dy; if (f < 0 || f > r + .2 || Math.abs(ax * t.dy - ay * t.dx) > c.w) continue; this.hurt(u, c.dmg * k, c.type, t.o, t, c.pierce); if (u.hp > 0 && c.slow) this.slow(u, ...c.slow); } }
      else if (c.atk === 'cone') { this.ev.push(['cone', t.x, t.y, t.dx, t.dy, r, c.id, t.id]); for (const u of this.near(t.x, t.y, r + .15)) { const ax = u.x - t.x, ay = u.y - t.y, l = Math.sqrt(ax * ax + ay * ay) || 1; if ((ax * t.dx + ay * t.dy) / l < c.arc) continue; this.hurt(u, c.dmg * k, c.type, t.o, t, 0); if (u.hp > 0) { if (c.slow) this.slow(u, ...c.slow); if (c.burn) this.burn(u, c.burn[0] * k, c.burn[1], t.o); } } }
      else if (c.atk === 'chain') { const hit = [g]; let a = g, v = c.dmg * k; const pts = [[t.x, t.y - .6], [g.x, g.y]]; for (let j = 0; j < c.jumps; j++) { let b, bd = 3.3; for (const u of this.u) { if (u.hp <= 0 || !u.vis || hit.includes(u)) continue; const d = d2(u, a.x, a.y); if (d < bd) { bd = d; b = u; } } if (!b) break; hit.push(b); pts.push([b.x, b.y]); a = b; } this.ev.push(['chain', pts, c.id, t.id]); for (const u of hit) { this.hurt(u, v, c.type, t.o, t); if (u.hp > 0 && c.stun) this.stun(u, c.stun); v *= .85; } }
    }
  }
  face(t, u) { const x = u.x - t.x, y = u.y - t.y, l = Math.sqrt(x * x + y * y) || 1; t.dx = x / l; t.dy = y / l; }
  shoot(t, u, k) { const c = t.c; this.face(t, u); this.sh.push({ k: 'bolt', x: t.x + t.dx * .3, y: t.y - .25 + t.dy * .3, u, tx: u.x, ty: u.y, v: c.ps / TPS, dmg: c.dmg * k, c, o: t.o, tw: t, b: c.bounce || 0, n: this.id++ }); this.ev.push(['fire', t.x, t.y, t.dx, t.dy, c.id, t.id]); }
  boom(s, x, y, main) { const c = s.c; for (const u of this.near(x, y, c.splash)) { if (c.ground && u.c.float) continue; const f = u === main ? 1 : 1 - .45 * Math.sqrt(d2(u, x, y)) / c.splash; this.hurt(u, s.dmg * f, c.type, s.o, s.tw, c.pierce); if (u.hp > 0) this.extra(u, s); } this.ev.push(['boom', x, y, c.splash, c.id]); if (c.pool) this.z.push({ k: c.pool[0], x, y, r: c.splash, end: this.t + T(c.pool[1]), o: s.o, v: c.pool[2] * s.dmg / c.dmg }); }
  extra(u, s) { const c = s.c; if (c.slow) this.slow(u, ...c.slow); if (c.burn) this.burn(u, c.burn[0], c.burn[1], s.o); if (c.stun) this.stun(u, c.stun); if (c.mark && (u.markT < this.t || u.markV <= 1.2)) { u.markT = this.t + T(c.mark); u.markV = 1.2; } }
  shots() {
    const keep = [], now = this.t;
    for (const s of this.sh) {
      if (s.k === 'lob') { if (now < s.t1) keep.push(s); else this.boom(s, s.tx, s.ty); continue; }
      if (s.u.hp > 0) { s.tx = s.u.x; s.ty = s.u.y; } const x = s.tx - s.x, y = s.ty - s.y, l = Math.sqrt(x * x + y * y);
      if (l > s.v) { s.x += x / l * s.v; s.y += y / l * s.v; keep.push(s); continue; }
      const u = s.u, c = s.c; if (c.splash) { this.boom(s, s.tx, s.ty, u); continue; } if (u.hp <= 0) continue;
      this.ev.push(['hit', u.x, u.y, c.id]); this.hurt(u, s.dmg, c.type, s.o, s.tw, c.pierce); if (u.hp > 0) this.extra(u, s);
      if (s.b) { let b, bd = 4; for (const q of this.u) if (q !== u && q.hp > 0 && q.vis) { const d = d2(q, u.x, u.y); if (d < bd) { bd = d; b = q; } } if (b) { s.b--; s.x = u.x; s.y = u.y; s.u = b; s.dmg *= .75; keep.push(s); } }
    } this.sh = keep;
  }
  traps() {
    const now = this.t;
    for (const t of this.tr.slice()) {
      const c = t.c; if (t.kind === 'wall') { if (c.regen && t.hp < t.max) t.hp = Math.min(t.max, t.hp + c.regen * t.rank / TPS); continue; } if (t.ready > now) continue;
      const on = this.u.filter(u => u.hp > 0 && !u.c.float && Math.abs(u.x - t.x) < .52 && Math.abs(u.y - t.y) < .52); if (!on.length) { t.seen.length = 0; continue; }
      const eat = on.find(u => u.c.eat); if (eat && now % 10 === 0) { this.remove(t); eat.hp = Math.min(eat.max, eat.hp + 60); this.ev.push(['eat', t.x, t.y, c.id]); continue; }
      const k = u => u.c.trapRes ? 1 - u.c.trapRes : 1;
      if (c.dot) { if (now % 5 === 0) for (const u of on) { this.hurt(u, c.dmg * .25 * k(u) * 4 * .5, 'light', t.o, t); if (u.hp > 0) this.burn(u, c.burn[0] * (1 + this.sec / 90), c.burn[1], t.o); } continue; }
      if (c.step) { t.seen = t.seen.filter(i => on.some(u => u.id === i)); for (const u of on) if (!t.seen.includes(u.id) && t.ch > 0) { t.seen.push(u.id); t.ch--; this.hurt(u, c.dmg * (1 + this.sec / 120) * k(u), c.type, t.o, t); this.ev.push(['hit', u.x, u.y, c.id]); } if (t.ch <= 0) this.remove(t); continue; }
      if (c.splash) { for (const u of this.near(t.x, t.y, c.splash)) { if (u.c.float) continue; this.hurt(u, c.dmg * k(u), c.type, t.o, t); if (u.hp > 0) { if (c.stun) this.stun(u, c.stun); if (c.drag) this.drag(u, c.drag * k(u)); } } this.ev.push([c.drag ? 'whirl' : 'boom', t.x, t.y, c.splash, c.id]); }
      else { const u = on.sort((a, b) => b.hp - a.hp || a.id - b.id)[0]; this.hurt(u, c.dmg * k(u), c.type, t.o, t); this.ev.push(['snap', t.x, t.y]); }
      if (c.charges) { if (--t.ch <= 0) this.remove(t); else t.ready = now + 9; } else t.ready = now + T(c.rearm);
    }
  }
  // ---------------------------------------------------------------- one tick
  end(side) { if (this.over) return; this.over = side + 1; this.ev.push(['end', side]); } // over: 1 keepers, 2 deep
  step(cmds) {
    if (this.over) return; this.ev.length = 0; for (const u of this.u) { u.px = u.x; u.py = u.y; }
    if (cmds) for (const k of cmds) this.cmd(k); for (const p of this.p) if (p.bot) for (const k of think(this, p)) this.cmd({ ...k, p: p.i });
    for (const p of this.p) this.gain(p, this.income(p) / TPS);
    if (this.sec >= R.dusk) this.q.forEach((q, l) => { if (!q.length || this.gate[l] > this.t) return; const [c, o, rk] = q.shift(); this.gate[l] = this.t + T(c.n > 5 ? .16 : c.n > 2 ? .26 : R.gap); const g = this.u.find(u => u.root && u.c.gate && u.o === o && u.l === l && c !== u.c); const u = this.spawn(c, o, rk, l, g ? g.d : 0); this.ev.push(['spawn', u.x, u.y, c.id, g ? 1 : 0]); });
    this.units(); if (this.over) return; this.towers(); this.shots(); this.traps(); if (this.z.length) this.z = this.z.filter(z => z.end > this.t); this.u = this.u.filter(u => u.hp > 0);
    for (const u of this.u) { const p = this.p[u.o]; const f = u.d / this.L[u.l].len; if (f > p.st.far) p.st.far = f; }
    this.t++; if (this.sec >= R.dawn) this.end(0);
  }
  /** Short fingerprint, so devices can notice when they disagree. */
  hash() { let h = this.r ^ this.t; for (const u of this.u) h = Math.imul(h ^ Math.floor(u.hp * 16) ^ u.id, 16777619); for (const p of this.p) h = Math.imul(h ^ Math.floor(p.money * 16), 16777619); return h ^ Math.floor(this.light * 64); }
}
const d2 = (a, x, y) => (a.x - x) * (a.x - x) + (a.y - y) * (a.y - y);
