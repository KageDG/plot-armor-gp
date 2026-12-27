// The whole game without a single pixel: run it in Node, run it in the browser, it does not care.
import { TAU, hyp, sin, cos, atan2, abs, min, max, sqrt, clamp, lerp, sgn, wrap, damp, rng, sweep, segDist, cross } from './util.js';
import { FAMS, GIFTS, SPECIES, BIOMES, FOES, BOSSES, TALKS } from './content.js';
import { think, spawnFoe, placeGroup, onDeath, COST } from './foes.js';
import { BOSS } from './bosses.js';

export class Run {
  constructor(o) {
    Object.assign(this, { seed: o.seed >>> 0, night: o.night | 0, perks: o.perks || {}, cabinet: o.cabinet || [], daily: !!o.daily, tutorial: !!o.tutorial });
    this.sp = SPECIES.find(s => s.id === o.species) || SPECIES[0]; this.rand = rng(this.seed); this.fx = rng(this.seed ^ 0x9e3779b9); this.view(o.vw, o.vh);
    this.t = 0; this.biome = o.biome | 0; this.stretch = o.stretch | 0; this.mode = 'fly'; this.ev = []; this.queue = []; this.choice = null; this.wait = 0;
    this.g = {}; this.bonus = { dmg: 0, speed: 0, food: 0, foes: 1 }; this.level = 1; this.xp = 0; this.need = 8; this.kills = 0; this.score = 0; this.silk = 0; this.combo = 0; this.comboT = 0; this.best = 0; this.rerolls = this.perks.reroll | 0; this.revive = this.perks.revive | 0;
    this.stop = 0; this.slow = 1; this.slowT = 0; this.slowTo = 1; this.ult = 0; this.ultT = 0; this.cuts = 0; this.orbits = 0; this.hk = 0; this.seen = {}; this.novas = 0;
    this.stars = []; this.foes = []; this.shots = []; this.webs = []; this.strands = []; this.moons = []; this.wells = []; this.zones = []; this.picks = []; this.windows = []; this.allies = []; this.bolts = []; this.beams = []; this.threads = []; this.boss = null; this.arena = null;
    const hp = max(1, this.sp.hp + (this.perks.hp | 0) - (this.night >= 4 ? 1 : 0));
    this.m = { x: 0, y: 0, px: 0, py: 0, vx: 0, vy: 8, sp: 8, hp, max: hp, inv: 1.5, lunge: 0, darts: this.sp.darts, dmax: this.sp.darts, latch: null, last: null, lastT: 0, R: 0, dir: 1, turn: 0, free: 0, ice: 0, iceT: 0, owlT: 4, stuck: 0, auto: false, enter: 0, tears: [], trail: 0, hang: 0 };
    this.hold = false; this.press = false; this.aim = null; this.hole = { y: -this.vh * .62, mass: 0, calm: 0, gulp: 0 }; this.cam = { x: 0, y: this.vh * .12, shake: 0 };
    this.stat();
    if (this.sp.id === 'sunset') for (const f of this.rand.shuffle(FAMS).slice(0, 2)) { const id = this.rand.pick(Object.keys(GIFTS).filter(k => GIFTS[k].f === f)); this.g[id] = 1; }
    this.stat(); if (this.perks.start) this.queue.push({ kind: 'gift' });
    this.startStretch();
  }
  view(vw, vh) { this.vw = vw; this.vh = vh; this.hw = min(vw / 2 - .55, 10); this.Rh = max(9.5, vw * .86); }
  get B() { return BIOMES[this.biome]; } get idx() { return this.biome * 4 + this.stretch; }
  L(id) { return this.g[id] | 0; } V(id, i = 0) { const l = this.g[id] | 0; return l ? GIFTS[id].v[min(l, GIFTS[id].v.length) - 1][i] : 0; }
  fam(f) { let n = 0; for (const k in this.g) { const q = GIFTS[k]; if (q.f === f) n += this.g[k]; else if (q.duo && q.duo.includes(f)) n += 1; } return n; }
  emit(t, o) { this.ev.push({ t, ...o }); }
  stat() {
    const s = this.sp, S = this.S = {}; S.orbit = 8.4 * s.orbit * (1 + this.V('spindle') / 100) * (1 + this.bonus.speed); S.reach = 5 * s.reach * (1 + this.V('long') / 100); S.rmax = 2.95 * s.reach * (1 + this.V('long') / 130); S.dmg = 14 * s.dmg * (1 + this.bonus.dmg);
    S.moons = (this.L('little') ? this.V('little') : 0) + this.V('halo'); S.exec = max(this.V('eyes') / 100, this.sp.id === 'death' ? .15 : 0);
    while (this.moons.length < S.moons) this.moons.push({ halo: this.moons.length >= (this.V('little') | 0), a: 0, out: 0, dead: 0, x: this.m.x, y: this.m.y, px: this.m.x, py: this.m.y, tm: 0, ice: 0 });
    this.moons.forEach((o, i) => { o.halo = i >= (this.V('little') | 0); }); if (this.L('glass') && !this.hadGlass) { this.hadGlass = 1; this.m.ice = 1; }
  }
  holeTop(x) { const R = this.Rh; return this.hole.y - (R - sqrt(max(0, R * R - x * x))); }
  // ---------------------------------------------------------------- level flow
  startStretch() {
    const m = this.m; this.windows = []; this.stars = this.stars.filter(s => !s.win); this.hunted = this.hunt; this.hunt = 0; this.wave = 9; this.webs = [];
    if (this.stretch === 3) return this.startBoss();
    this.mode = 'fly'; this.arena = null; this.goalY = m.y + (this.idx ? 96 + this.idx * 2 : 84); this.genY = m.y + 2.6; this.lastX = m.x; this.budget = -2.5; this.baseY = m.y; this.genT = 0;
    this.addStar(clamp(m.x + (m.x > 0 ? -1.2 : 1.2), -this.hw + 2, this.hw - 2), this.genY); this.genY += 2.7;
    if (this.stretch === 0) this.emit('biome', { b: this.biome }); this.emit('stretch', { i: this.idx });
  }
  addStar(x, y, o = {}) {
    const r = this.rand, b = this.biome; let kind = o.kind || 'sun'; if (!o.kind && this.idx > 1) kind = r.weighted(['sun', 'dwarf', 'giant', 'drift'], k => ({ sun: 6, dwarf: 1.6, giant: 1.2, drift: b ? 1.5 : .5 })[k]);
    const s = { x, y, x0: x, y0: y, r: { sun: .5, dwarf: .34, giant: .74, drift: .46 }[kind] || .5, need: { dwarf: 1, giant: 3 }[kind] || 2, kind, heat: 0, fuse: 0, seed: r(), c: r.i(3), t: r() * 9, dead: false, born: 0, wrap: 0, ...o }; this.stars.push(s); return s;
  }
  rowGen() {
    const r = this.rand, hw = this.hw, wide = hw > 7, y = this.genY; const lim = hw - 1.75, pts = [];
    if (wide) { const n = r.chance(.55) ? 3 : 2; for (let i = 0; i < n; i++) pts.push(lerp(-lim, lim, (i + r.r(.15, .85)) / n)); } else { let x = this.lastX + r.r(1.9, 4.3) * (r.chance(.5) ? 1 : -1); if (abs(x) > lim) x = this.lastX - sgn(x) * r.r(1.9, 4.2); pts.push(clamp(x, -lim, lim)); if (r.chance(.24)) { const x2 = clamp(pts[0] - sgn(pts[0]) * r.r(3.4, 5), -lim, lim); if (abs(x2 - pts[0]) > 3) pts.push(x2); } }
    this.lastX = pts[0]; const made = pts.map((x, i) => this.addStar(x, y + (i ? r.r(-.8, .8) : r.r(-.25, .25))));
    const dy = r.r(2.6, 3.45); this.genY += dy;
    for (const s of made) { if (r.chance(.2)) { const a0 = r() * TAU, R = r.r(1.7, 2.5); for (let i = 0; i < 6; i++) { const a = a0 + i * .34, x = s.x + cos(a) * R; if (abs(x) < hw - .3) this.picks.push({ k: 'silk', x, y: s.y + sin(a) * R, t: r() * 9 }); } } }
    if (r.chance(.05 + (this.m.hp <= 2 ? .06 : 0)) && y - this.baseY > 12) this.picks.push({ k: 'nectar', x: r.r(-hw + 1, hw - 1), y: y + 1.3, t: 0 });
    // foes
    const prog = (y - this.baseY) / (this.goalY - this.baseY), dens = (.36 + this.idx * .05 + this.night * .03) * (wide ? 1.55 : 1) * this.bonus.foes * (this.hunted ? 1.15 : 1) * (.7 + prog * .6); this.budget += dy * dens;
    const tab = this.B.table.filter(q => q[3] <= this.stretch); let guard = 0;
    while (this.budget > 1.5 && guard++ < 6) { const q = r.weighted(tab, q => q[1]); if (COST[q[0]] > this.budget + 1.5) { if (guard > 4) break; continue; } this.budget -= COST[q[0]]; const el = this.idx > 0 && r.chance((.05 + this.idx * .006) * (this.night >= 3 ? 2 : 1) * (this.hunted ? 4 : 1)); placeGroup(this, q[0], r.pick(made), el); }
  }
  spawnWindows() {
    const r = this.rand, y = this.goalY + 3.6, hw = this.hw, own = FAMS.filter(f => this.fam(f) > 0), kinds = []; const fam = () => own.length && r.chance(.6) ? r.pick(own) : r.pick(FAMS); let f = fam(); kinds.push({ k: 'gift', f });
    const pool = r.shuffle(['nectar', 'silk', 'hunt', 'talk', 'talk', 'gift']); if (this.m.hp <= this.m.max / 2 && !this.stretch) pool.unshift('nectar'); if (this.stretch === 2) pool.splice(pool.indexOf('hunt'), 1);
    for (const k of pool) { if (kinds.length >= 3) break; if (k !== 'gift' && kinds.some(q => q.k === k)) continue; const o = { k }; if (k === 'gift') { do o.f = fam(); while (o.f === f && r.chance(.95)); } kinds.push(o); }
    this.placeWindows(kinds, y);
  }
  placeWindows(kinds, y) { const n = kinds.length, hw = this.hw, w = min(hw - 1.7, 6); kinds = this.rand.shuffle(kinds); this.windows = kinds.map((q, i) => { const x = n === 1 ? 0 : lerp(-w, w, i / (n - 1)), s = this.addStar(x, y + (n === 3 && i === 1 ? 1.5 : 0), { kind: 'window', r: .8, need: 99 }); s.win = q; return s; }); this.emit('windows', {}); }
  startBoss() {
    const m = this.m, id = this.B.boss, D = BOSSES[id]; this.mode = 'boss'; this.arena = { y: m.y + this.vh * .34, t: 0, stars: [] }; this.foes = []; this.shots = []; this.goalY = Infinity; this.genY = Infinity; this.stars = this.stars.filter(s => s.y > m.y + 99);
    const hp = D.hp * (this.night >= 1 ? 1.15 : 1) * (this.night >= 5 ? 1.25 : 1); this.boss = { id, hp, max: hp, x: 0, y: this.arena.y, t: 0, st: 0, sT: 0, ph: 0, parts: [], flash: 0, burn: 0, burnT: 0, seed: this.rand() }; BOSS[id].init(this, this.boss, this.arena); this.emit('boss', { id });
    this.hole.y = max(this.hole.y, this.arena.y - this.vh / 2 - 2);
  }
  arenaStars(list) { this.arena.stars = list.map(([x, y, o]) => { const s = this.addStar(x * (this.hw - 1.6), this.arena.y + y * this.vh / 2, { kind: 'sun', ...o }); s.slot = 1; return s; }); }
  bossDead() {
    const b = this.boss; b.dead = true; b.deadT = 0; this.shots = []; this.beams = []; for (const f of this.foes) if (!f.owner) this.kill(f, 'boss'); this.foes = this.foes.filter(f => !f.owner && !f.dead); this.score += 1500 + this.biome * 800; this.silk += this.gain(12 + this.biome * 6); this.stop = .35; this.slowTo = .25; this.slowT = 1.4; this.cam.shake = 1; this.emit('bossdead', { id: b.id, x: b.x, y: b.y });
    this.webs = []; for (const s of this.stars) s.wrap = 0;
  }
  afterBoss() {
    this.boss = null; if (this.biome === 3) { this.mode = 'won'; this.emit('won', {}); return; }
    this.heal(2); this.queue.push({ kind: 'gift', duo: 1 }); this.mode = 'fly'; const y = this.arena.y + this.vh * .33; this.goalY = y - 3.6; this.bossGone = 1; this.bonus.foes = 1; this.bonus.food = 0; this.placeWindows([{ k: 'nectar' }, { k: 'gift', f: this.rand.pick(FAMS.filter(f => this.fam(f)).concat(FAMS[this.rand.i(6)])) }], y);
  }
  nextStretch() { if (this.stretch === 3) { this.stretch = 0; this.biome++; this.arena = null; } else this.stretch++; this.stars = []; this.foes = []; this.shots = []; this.picks = []; this.zones = []; this.strands = []; this.startStretch(); }
  enterWindow(w) {
    const q = w.win, m = this.m; m.enter = 0; m.latch = null; m.x = w.x; m.y = w.y; m.vx = 0; m.vy = 9; m.sp = 9; m.inv = 1.6; this.score += 250; this.emit('enter', { x: w.x, y: w.y, k: q.k, f: q.f }); if (this.hunted) { this.queue.push({ kind: 'gift', up: 1 }); this.silk += this.gain(10); }
    if (this.night < 7 && q.k !== 'nectar' && m.hp < m.max) this.heal(1); if (q.k === 'gift') this.queue.push({ kind: 'gift', f: q.f }); else if (q.k === 'nectar') this.heal(this.stretch === 3 ? 3 : 2); else if (q.k === 'silk') { const n = this.gain(16); this.silk += n; this.emit('silk', { n, x: m.x, y: m.y }); } else if (q.k === 'hunt') this.hunt = 1; else if (q.k === 'talk') this.queue.push({ kind: 'talk', i: this.rand.i(TALKS.length) });
    this.nextStretch(); this.hold = false; this.m.auto = true;
  }
  gain(n) { return Math.round(n * (1 + .2 * (this.perks.silk | 0)) * (1 + this.night * .1)); }
  // ---------------------------------------------------------------- choices
  offer(q) {
    const r = this.rand, own = f => this.fam(f), n = this.night >= 8 ? 2 : 3, maxed = g => this.L(g.id) >= g.v.length, all = Object.values(GIFTS); const ok = g => !maxed(g) && !(g.id === 'halo' && this.L('halo') >= 3) && (!g.need || this.L(g.need)) && !(g.id === 'nectar' && this.m.hp >= this.m.max);
    const duos = all.filter(g => g.duo && ok(g) && own(g.duo[0]) >= 2 && own(g.duo[1]) >= 2); let pool = all.filter(g => g.f && ok(g) && (!q.f || g.f === q.f)); const out = [];
    if (duos.length && !q.f && (q.duo || r.chance(.4))) out.push(r.pick(duos)); if (q.duo && duos.length > 1 && r.chance(.5)) { const d = r.pick(duos.filter(d => !out.includes(d))); if (d) out.push(d); }
    while (out.length < n && pool.length) { const g = r.weighted(pool, g => (this.L(g.id) ? 2.3 : 1) * (own(g.f) ? 1.6 : 1) * (q.up && this.L(g.id) ? 3 : 1)); pool = pool.filter(p => p !== g); out.push(g); }
    const plain = r.shuffle(all.filter(g => g.plain && ok(g))); while (out.length < n && plain.length) out.push(plain.pop()); if (!q.f && !q.duo && r.chance(.16) && plain.length && out.length === n) out[n - 1] = plain.pop();
    return r.shuffle(out).map(g => ({ id: g.id, lv: this.L(g.id) + 1 }));
  }
  open() { const q = this.queue.shift(); if (q.kind === 'gift') { const o = this.offer(q); if (!o.length) return; this.choice = { kind: 'gift', opts: o, q }; } else this.choice = { kind: 'talk', i: q.i }; this.emit('choice', {}); }
  reroll() { if (this.rerolls > 0 && this.choice?.kind === 'gift') { this.rerolls--; this.choice.opts = this.offer(this.choice.q); return true; } }
  pick(i) {
    const c = this.choice; if (!c) return; this.choice = null; const m = this.m;
    if (c.kind === 'gift') { if (c.opts[i]) this.give(c.opts[i].id); }
    else { const f = TALKS[c.i].o[i].fx; if (f.hp) m.hp = max(1, m.hp + f.hp); if (f.gifts) for (let k = 0; k < f.gifts; k++) this.queue.push({ kind: 'gift' }); if (f.silk) this.silk += this.gain(f.silk); if (f.calm) { this.hole.calm = 26; this.hole.mass += 12; this.hole.y -= 4; } if (f.ult) this.ult = 1; if (f.dmg) this.bonus.dmg += f.dmg; if (f.speed) this.bonus.speed += f.speed; if (f.max) { m.max = max(1, m.max + f.max); m.hp = clamp(m.hp + max(0, f.max), 1, m.max); } if (f.heal) this.heal(f.heal); if (f.darts) { m.dmax++; m.darts++; } if (f.feast) { this.bonus.food = 1; this.bonus.foes = 1.25; } if (f.gift) this.give(f.gift); if (f.rand) { const ids = Object.values(GIFTS).filter(g => g.f && this.L(g.id) + f.rand <= g.v.length); const g = this.rand.pick(ids); for (let k = 0; k < f.rand; k++) this.give(g.id); this.emit('got', { id: g.id }); } if (f.omen) this.omen = 1; }
    this.stat(); m.auto = !!m.latch; this.slowTo = .2; this.slowT = .55; this.slow = .1; m.inv = max(m.inv, .8);
  }
  give(id) { const m = this.m; if (id === 'nectar') return this.heal(2); if (id === 'scales') { m.max++; m.hp++; } if (id === 'beat') { m.dmax++; m.darts++; } this.g[id] = min((this.g[id] | 0) + 1, id === 'halo' ? 3 : GIFTS[id].plain ? 9 : GIFTS[id].v.length); this.last = id; this.stat(); this.emit('gift', { id }); }
  heal(n) { const m = this.m, a = m.hp; n = max(1, n + (this.sp.id === 'maple' ? 1 : 0) - (this.night >= 7 ? 1 : 0)); m.hp = min(m.max, m.hp + n); for (let i = a; i < m.hp; i++) m.tears.pop(); this.emit('heal', { n: m.hp - a, x: m.x, y: m.y }); }
  // ---------------------------------------------------------------- time
  step(real) {
    if (this.choice || this.mode === 'dead' || this.mode === 'won') return; let dt = min(real, .05);
    if (this.stop > 0) { this.stop -= real; dt *= .06; } if (this.slowT > 0) { this.slowT -= real; this.slow = lerp(this.slow, this.slowTo, damp(14, real)); } else this.slow = lerp(this.slow, 1, damp(5, real)); dt *= this.slow;
    this.cam.shake = max(0, this.cam.shake - real * 2.1); const n = Math.ceil(dt / .0115) || 1; for (let i = 0; i < n && !this.choice; i++) this.tick(dt / n);
  }
  tick(dt) {
    this.t += dt; const hawk = this.ultT > 0 && this.sp.id === 'hawk', w = dt * (hawk ? .25 : 1); if (this.ultT > 0) this.ultT -= dt; this.comboT -= dt; if (this.comboT <= 0) this.combo = 0;
    if (this.mode === 'dying') { this.dieT -= dt; const m = this.m; m.vy -= 9 * dt; m.x += m.vx * dt; m.y += m.vy * dt; m.vx *= 1 - dt; this.world(w); if (this.dieT <= 0) { this.mode = 'dead'; this.emit('dead', {}); } return; }
    this.moth(dt); this.cut(dt); this.world(w); this.camera(dt);
    if (this.queue.length) { this.wait += dt; if (this.m.latch && this.m.turn > .4 || this.wait > 1.2) { this.wait = 0; this.open(); } } else if (this.xp >= this.need && !(this.boss && this.boss.dead)) { this.xp -= this.need; this.level++; this.need = Math.round(5 + this.level * 5 + this.level * this.level * .45); this.queue.push({ kind: 'gift', lvl: 1 }); this.wait = 0; this.emit('level', {}); }
  }
  camera(dt) { const m = this.m, c = this.cam; let ty = m.y + this.vh * .13; if (this.arena) ty = this.arena.y; else if (this.windows.length) ty = min(ty, this.goalY + 5.6 - this.vh * .5 + 2.2); c.vy = (ty - c.y) * damp(this.arena ? 2.4 : 5.2, dt); c.y += c.vy; c.x += (clamp(m.x * .06, -.35, .35) - c.x) * damp(3, dt); }
  // ---------------------------------------------------------------- the moth
  findAim() {
    const m = this.m, reach = this.S.reach, v = hyp(m.vx, m.vy) || 1; let best = null, bs = 1e9; for (const s of this.stars) { if (s.dead || s.fuse || s.wrap > 0) continue; const dx = s.x - m.x, dy = s.y - m.y, d = hyp(dx, dy), R = reach * (s.win ? 1.35 : 1) + s.r * .5; if (d > R) continue; let sc = d - 1.3 * (dx * m.vx + dy * m.vy) / (d * v || 1) - clamp(dy, -1, 1) * .6; if (s === m.last && m.free < .5) sc += 6; if (s === this.aim) sc -= .5; if (sc < bs) { bs = sc; best = s; } } return best;
  }
  latch(s) {
    const m = this.m, dx = m.x - s.x, dy = m.y - s.y, d = hyp(dx, dy), L = dx * m.vy - dy * m.vx; m.latch = s; m.R = clamp(d, s.r + .6, this.rmax(s)); m.dir = abs(L) > .6 ? sgn(L) : (dx > 0 ? 1 : -1); m.turn = 0; m.loops = 0; m.darts = m.dmax; m.auto = false;
    if (!(this.sp.id === 'luna' && m.free < 1)) m.sp = min(m.sp, this.S.orbit * 1.25); m.vx0 = m.vx; this.emit('latch', { x: s.x, y: s.y, s, d }); s.pull = 1; if (s.lure) s.lure.bite = .55;
    if (this.L('ground')) { const f = this.near(s.x, s.y, 4.5); if (f) this.bolt(s.x, s.y, f, this.V('ground')); }
    if (s.win) { m.enter = .001; this.emit('window', { x: s.x, y: s.y }); }
  }
  rmax(s) { return max(s.r + .9, min(this.S.rmax, this.hw + .5 - abs(s.x))); }
  release(forced) {
    const m = this.m, s = m.latch; if (!s) return; m.latch = null; m.last = s; m.free = 0; m.auto = false; const long = m.turn > .3; const v = hyp(m.vx, m.vy) || 1; m.sp = max(m.sp, 8) * (forced ? 1 : 1.12); m.vx *= m.sp / v; m.vy *= m.sp / v; if (long) { m.lunge = max(m.lunge, .42 + min(.25, m.loops * .08)); } this.emit('release', { x: m.x, y: m.y, vx: m.vx, vy: m.vy, turn: m.turn });
    if (forced) return; if (this.L('hang') && long) { this.strands.push({ s, x: s.x, y: s.y, ex: m.x, ey: m.y, t: this.V('hang'), T: this.V('hang'), fuse: this.L('fuse') && !s.win ? 1 : 0, mult: .6 }); if (this.strands.length > 6) this.strands.shift(); }
    if (this.L('cinder')) m.trail = .9; if (this.L('crater')) { const o = this.moons.find(o => !o.out && !o.dead), f = this.near(m.x, m.y, 7); if (f) { const q = o || { ghost: 1, x: m.x, y: m.y, px: m.x, py: m.y, a: 0, tm: 0, ice: 0 }; if (!o) this.moons.push(q); q.out = 1.1; q.tgt = f; q.hit = 0; } }
    if (this.L('over') && this.cuts >= this.V('over')) { this.cuts = 0; const l = this.foes.filter(f => this.on(f)).sort((a, b) => hyp(a.x - m.x, a.y - m.y) - hyp(b.x - m.x, b.y - m.y)).slice(0, 5); for (const f of l) this.bolt(f.x + this.fx.r(-1, 1), this.cam.y + this.vh / 2, f, this.V('over', 1)); if (l.length) this.emit('thunder', { x: m.x, y: m.y }); }
    if (!s.win && s.heat >= s.need) s.fuse = .2;
  }
  dart() {
    const m = this.m; if (m.darts <= 0 || m.enter) return; m.darts--; if (this.sp.id === 'hawk' && this.ultT > 0) m.darts++; let best = null, bs = 1e9; for (const s of this.stars) { if (s.dead || s.wrap > 0 || s.fuse) continue; const dx = s.x - m.x, dy = s.y - m.y, d = hyp(dx, dy); if (d > 13 || dy < -2.5) continue; const sc = d - dy * .7 + (s === m.last ? 3 : 0); if (sc < bs) { bs = sc; best = s; } }
    let dx = 0, dy = 1; if (best) { dx = best.x - m.x; dy = best.y - m.y; const d = hyp(dx, dy) || 1; const off = .22 * (dx > 0 ? 1 : -1); dx = dx / d + -dy / d * off; dy = dy / d; } if (this.arena === null && dy < .25) dy = .25; const d = hyp(dx, dy); m.sp = 13; m.vx = dx / d * 13; m.vy = dy / d * 13; m.lunge = max(m.lunge, .3); m.inv = max(m.inv, .22); m.stuck = 0; this.emit('dart', { x: m.x, y: m.y, vx: m.vx, vy: m.vy });
    if (this.L('after')) this.zones.push({ k: 'decoy', x: m.x, y: m.y, r: 1.9, t: .7, T: .7, a: atan2(m.vy, m.vx) });
  }
  moth(dt) {
    const m = this.m, S = this.S; m.px = m.x; m.py = m.y; m.inv = max(0, m.inv - dt); m.lunge = max(0, m.lunge - dt); m.free += dt; m.stuck = max(0, m.stuck - dt); m.trail -= dt; const pressed = this.press; this.press = false;
    if (m.enter) { const s = m.latch; if (!s) { m.enter = 0; } else { m.enter += dt * 1.7; const a = atan2(m.y - s.y, m.x - s.x) + dt * 9 * m.dir, r = lerp(hyp(m.x - s.x, m.y - s.y), 0, damp(3 + m.enter * 6, dt)); const ox = m.x, oy = m.y; m.x = s.x + cos(a) * r; m.y = s.y + sin(a) * r; m.vx = (m.x - ox) / dt; m.vy = (m.y - oy) / dt; if (m.enter >= 1) this.enterWindow(s); return; } }
    this.aim = m.latch ? null : this.findAim();
    if (m.latch) { if (m.latch.dead) this.release(true); else if (m.auto) { if (pressed) m.auto = false; } else if (!this.hold) this.release(); }
    else if (pressed && !this.aim) this.dart(); else if ((this.hold || m.auto) && this.aim && m.free > .05 && !m.stuck) this.latch(this.aim);
    if (m.latch) {
      const s = m.latch; let dx = m.x - s.x, dy = m.y - s.y, r = hyp(dx, dy) || .01; const nx = dx / r, ny = dy / r, RM = this.rmax(s); if (m.R > RM) m.R = max(RM, m.R - 5 * dt); if (m.R < s.r + .75) m.R += dt * 2; if (r > m.R + .4 && r < RM) m.R = lerp(m.R, r, damp(4, dt)); m.sp += (S.orbit * (1 + .12 * min(3, m.turn / TAU)) - m.sp) * damp(3, dt);
      let ux = -ny * m.dir, uy = nx * m.dir; const k = clamp((m.R - r) * 1.9, -1.3, 1.3); ux += nx * k; uy += ny * k; const v = hyp(m.vx, m.vy) || 1, q = damp(17, dt); let hx = lerp(m.vx / v, ux / hyp(ux, uy), q), hy = lerp(m.vy / v, uy / hyp(ux, uy), q); const h = hyp(hx, hy) || 1; m.vx = hx / h * m.sp; m.vy = hy / h * m.sp; const a0 = atan2(dy, dx); m.x += (m.vx + (s.vx || 0)) * dt; m.y += (m.vy + (s.vy || 0)) * dt; dx = m.x - s.x; dy = m.y - s.y; const da = abs(wrap(atan2(dy, dx) - a0)); m.turn += da; if (!s.win) s.heat += da / TAU;
      if (Math.floor(m.turn / TAU) > m.loops) { m.loops++; this.loop(s); } if (!s.win && s.heat > s.need + 1.05) { this.nova(s, true); this.hit(1, 'star'); m.vy = 9; }
    } else {
      const v = hyp(m.vx, m.vy) || 1, slow = m.stuck > 0 ? .25 : 1; let nv = v; if (v > 6.6) nv = lerp(v, 6.6, damp(.95, dt)); m.vx *= nv / v; m.vy *= nv / v; m.vy -= 2.6 * dt; const hd = m.y - this.holeTop(m.x); if (hd < 3) m.vy -= (3 - hd) * 2.2 * dt; m.sp = hyp(m.vx, m.vy);
      if (this.L('lens') && m.free < 1.1) { const f = this.near(m.x, m.y, 4.2, f => (f.x - m.x) * m.vx + (f.y - m.y) * m.vy > 0); if (f) { const a = atan2(m.vy, m.vx), b = wrap(atan2(f.y - m.y, f.x - m.x) - a), c = a + clamp(b, -5.5 * dt, 5.5 * dt); m.vx = cos(c) * m.sp; m.vy = sin(c) * m.sp; m.lunge = max(m.lunge, .1); } }
      m.x += m.vx * dt * slow; m.y += m.vy * dt * slow;
    }
    const hw = this.hw; if (abs(m.x) > hw) { m.x = clamp(m.x, -hw, hw); if (m.vx * m.x > 0) { m.vx *= -.85; if (!m.latch) this.emit('wall', { x: m.x, y: m.y }); } } const top = this.arena ? this.arena.y + this.vh / 2 - .5 : this.windows.length ? this.goalY + 8.5 : this.cam.y + this.vh; if (m.y > top) { m.y = top; if (m.vy > 0) m.vy *= -.5; }
    if (m.trail > 0) { m.tz = (m.tz || 0) - dt; if (m.tz <= 0) { m.tz = .045; this.zones.push({ k: 'fire', x: m.x, y: m.y, r: .5, t: 2, T: 2, d: this.V('cinder') }); } } if (this.L('wake')) { m.cz = (m.cz || 0) - dt; if (m.cz <= 0) { m.cz = .11; this.zones.push({ k: 'cold', x: m.x, y: m.y, r: .62, t: this.V('wake'), T: this.V('wake') }); } }
    if (this.L('glass') && !m.ice) { m.iceT -= dt; if (m.iceT <= 0) { m.ice = 1; this.emit('ice', { x: m.x, y: m.y }); } } if (this.L('owl')) { m.owlT -= dt; if (m.owlT <= 0) { m.owlT = this.V('owl'); let any = 0; for (const f of this.foes) if (this.on(f) && hyp(f.x - m.x, f.y - m.y) < 3.6) { this.stun(f, 1.2); any = 1; } if (any) this.emit('owl', { x: m.x, y: m.y }); else m.owlT = .5; } }
    if (this.ultT > 0 && this.sp.id === 'maple') { m.inv = max(m.inv, .1); m.lunge = max(m.lunge, .05); m.sp = max(m.sp, 11); }
    const h = this.holeTop(m.x) + .18; if (m.y < h) { if (m.inv <= .9 || m.y < h - 1) { this.hit(1, 'hole', true); if (this.mode === 'dying') return; m.latch = null; m.y = h + .1; m.vy = 15.5; m.vx = -m.x * 1.1; m.sp = 15; m.inv = 2; m.lunge = .5; m.free = .3; m.darts = m.dmax; this.emit('spit', { x: m.x, y: m.y }); } }
  }
  loop(s) {
    const m = this.m; this.orbits++; this.emit('loop', { x: s.x, y: s.y, n: m.loops, ripe: s.heat >= s.need }); if (this.L('snare')) { this.emit('snare', { x: s.x, y: s.y, r: m.R }); for (const f of this.within(s.x, s.y, m.R)) { this.push(f, s.x, s.y, -3); this.hurt(f, this.V('snare'), 'snare'); } }
    if (this.L('full') && this.orbits % 3 === 0) { this.emit('full', { x: m.x, y: m.y }); for (const f of this.within(m.x, m.y, 3.2)) this.hurt(f, this.V('full'), 'full'); }
    if (this.L('suns')) for (const o of this.moons) if (!o.halo) { this.emit('flare', { x: o.x, y: o.y }); for (const f of this.within(o.x, o.y, 1.7)) { this.hurt(f, this.V('suns'), 'suns'); this.burn(f, 8); } }
  }
  nova(s, bad, free) {
    const R = (s.kind === 'giant' ? 4.6 : s.kind === 'dwarf' ? 2.9 : 3.6) * (1 + this.V('flash') / 100), d = (s.kind === 'giant' ? 95 : s.kind === 'dwarf' ? 38 : 58) * (1 + this.bonus.dmg) * (1 + this.idx * .06); if (!free) { s.dead = true; if (s.slot) s.back = 3.6; this.xp += 2; this.hole.mass += 1; } this.novas++; this.emit('nova', { x: s.x, y: s.y, r: R, s, bad }); this.cam.shake = max(this.cam.shake, .55); this.stop = max(this.stop, .05);
    for (const f of this.within(s.x, s.y, R)) { const q = hyp(f.x - s.x, f.y - s.y); this.hurt(f, d * (1 - .4 * min(1, q / (R + f.r))), 'nova'); this.push(f, s.x, s.y, 7); if (this.L('flash')) this.burn(f, 8 + this.V('flash') * .1); } for (const b of this.shots) if (hyp(b.x - s.x, b.y - s.y) < R) b.dead = true; for (const w of this.webs) if (segDist(s.x, s.y, w.a.x, w.a.y, w.b.x, w.b.y) < R) w.dead = true;
  }
  useUlt() {
    if (this.ult < 1 || this.choice || this.mode !== 'fly' && this.mode !== 'boss' || this.boss?.dead) return false; this.ult = 0; const m = this.m, id = this.sp.id, vis = q => abs(q.y - this.cam.y) < this.vh / 2 + .5; this.emit('ult', { x: m.x, y: m.y, id }); this.stop = .12; this.cam.shake = .7; m.inv = max(m.inv, .8);
    if (id === 'luna') { for (const s of this.stars) if (!s.dead && !s.win && vis(s)) this.nova(s, false, true); } else if (id === 'maple') { this.ultT = 5; this.heal(1); } else if (id === 'atlas') { for (const f of this.within(m.x, m.y, 6)) { this.hurt(f, 130 * (1 + this.idx * .07), 'ult'); this.push(f, m.x, m.y, 12); this.stun(f, 1); } this.shots = []; this.emit('nova', { x: m.x, y: m.y, r: 6, s: null }); }
    else if (id === 'hawk') { this.ultT = 4; m.darts = m.dmax; } else if (id === 'death') { for (const f of this.within(m.x, m.y, 30)) { if (f.owner) this.hurt(f, 110, 'ult'); else if (f.hp < f.max * .5) this.kill(f, 'ult'); else { this.hurt(f, 40, 'ult'); this.stun(f, 2.5); } } } else if (id === 'sunset') this.ultT = 5; return true;
  }
  // ---------------------------------------------------------------- threads
  cut(dt) {
    const m = this.m, T = this.threads = []; const add = (sx, sy, ox, oy, nx, ny, mult, k, o) => T.push({ sx, sy, ox, oy, nx, ny, mult, k, o });
    if (m.latch && !m.enter) { const s = m.latch, w = 1 + this.V('wick') / 100 * min(m.loops, 4); add(s.x, s.y, m.px, m.py, m.x, m.y, w, 'main', s); const all = this.ultT > 0 && this.sp.id === 'sunset'; if (this.L('second') || all) { const l = this.stars.filter(q => q !== s && !q.dead && !q.win && !q.lure && !q.wrap && hyp(q.x - m.x, q.y - m.y) < this.S.reach * 1.25).sort((a, b) => hyp(a.x - m.x, a.y - m.y) - hyp(b.x - m.x, b.y - m.y)); for (const q of all ? l : l.slice(0, 1)) add(q.x, q.y, m.px, m.py, m.x, m.y, w * (all ? 1 : this.V('second') / 100), 'second', q); } }
    else if (this.ultT > 0 && this.sp.id === 'sunset') for (const q of this.stars) if (!q.dead && !q.win && hyp(q.x - m.x, q.y - m.y) < this.S.reach * 1.25) add(q.x, q.y, m.px, m.py, m.x, m.y, 1, 'second', q);
    for (const s of this.strands) { s.t -= dt; if (s.fuse) { const k = s.t / s.T; s.bx = lerp(s.x, s.ex, k); s.by = lerp(s.y, s.ey, k); add(s.x, s.y, s.bx, s.by, s.bx, s.by, s.mult, 'hang', s); if (s.t < s.T - .8) { s.t = 0; if (!s.s.dead) this.nova(s.s, false); } } else add(s.x, s.y, s.ex, s.ey, s.ex, s.ey, s.mult, 'hang', s); } this.strands = this.strands.filter(s => s.t > 0);
    if (this.L('marion')) for (const o of this.moons) if (!o.dead) add(m.x, m.y, o.px, o.py, o.x, o.y, this.V('marion') / 100, 'marion', o);
    if (!T.length) return; const wire = this.V('wire');
    for (const f of this.foes) { if (f.dead || !this.on(f)) continue; if (f.type === 'eel') { for (const g of f.segs) if (g.cd <= 0) for (const q of T) if (sweep(g.x, g.y, f.r + .05, q.sx, q.sy, q.ox, q.oy, q.nx, q.ny)) { g.cd = .24; this.slice(f, q, g); break; } continue; }
      const h = f.owner || f; if ((h.cd || 0) <= 0) for (const q of T) if (sweep(f.x, f.y, f.r + .06, q.sx, q.sy, q.ox, q.oy, q.nx, q.ny)) { h.cd = f.owner ? .36 : .23; this.slice(f, q); break; }
      if (wire && (f.zap || 0) <= 0) for (const q of T) if (segDist(f.x, f.y, q.sx, q.sy, q.nx, q.ny) < 1.1 + f.r) { f.zap = .45; this.bolt(lerp(q.sx, q.nx, .5), lerp(q.sy, q.ny, .5), f, wire); break; } }
    for (const b of this.shots) if (!b.dead && !b.heavy) for (const q of T) if (sweep(b.x, b.y, b.r + .05, q.sx, q.sy, q.ox, q.oy, q.nx, q.ny)) { b.dead = true; this.score += 1; this.emit('clip', { x: b.x, y: b.y }); break; }
    for (const w of this.webs) if (!w.dead) for (const q of T) if (q.k !== 'hang' && (q.o !== w.a && q.o !== w.b) && cross(q.sx, q.sy, q.nx, q.ny, w.a.x, w.a.y, w.b.x, w.b.y)) { w.dead = true; this.emit('webcut', { x: (w.a.x + w.b.x) / 2, y: (w.a.y + w.b.y) / 2, w }); this.xp += .5; break; }
    for (const s of this.stars) if (s.wrap > 0) for (const q of T) if (q.o !== s && sweep(s.x, s.y, .5, q.sx, q.sy, q.ox, q.oy, q.nx, q.ny) && (s.wcd || 0) <= 0) { s.wcd = .3; s.wrap--; this.emit('cut', { x: s.x, y: s.y, a: 0 }); break; }
  }
  slice(f, q, seg) {
    const m = this.m, at = seg || f; let d = this.S.dmg * q.mult * (.72 + .28 * m.sp / 9); const a = atan2(q.ny - q.sy, q.nx - q.sx);
    if (f.type === 'beetle' && !f.frozen && !f.stun) { this.emit('clank', { x: f.x, y: f.y }); d *= .12; } this.emit('cut', { x: at.x, y: at.y, a, k: q.k, big: f.owner }); this.combo += f.owner ? .34 : .5; this.comboT = 2.8; this.cuts++;
    if (this.V('live') && this.fx() * 100 < this.V('live')) { d *= 2; this.stun(f, .4); this.emit('crit', { x: at.x, y: at.y }); } if (this.sp.id === 'atlas') this.push(f, m.x, m.y, 5);
    if (this.L('kindle')) this.burn(f, this.V('kindle')); if (this.L('hoar')) this.chill(f); if (this.L('cocoon') && !f.owner && !f.cocoon) { f.coc = (f.coc || 0) + 1; if (f.coc >= this.V('cocoon')) { f.coc = 0; f.cocoon = 2.5; this.emit('cocoon', { x: f.x, y: f.y }); } }
    if (this.L('dust')) { const seen = [f]; let from = at; for (let i = 0; i < this.V('dust'); i++) { const n = this.near(from.x, from.y, this.L('copper') ? 4 : 3, z => !seen.includes(z) && (!f.owner || z.owner !== f.owner)); if (!n) break; seen.push(n); this.bolt(from.x, from.y, n, d * this.V('dust', 1) / 100); from = n; } } this.hurt(f, d, 'thread', seg);
  }
  // ---------------------------------------------------------------- hurting things
  on(f) { return !f.dead && abs(f.y - this.cam.y) < this.vh / 2 + 1.4 && !f.ghost; }
  near(x, y, R, ok) { let b = null, bd = R; for (const f of this.foes) { if (!this.on(f) || f.type === 'pin' || ok && !ok(f)) continue; const d = hyp(f.x - x, f.y - y) - f.r; if (d < bd) { bd = d; b = f; } } return b; }
  within(x, y, R) { const o = []; let p = null; for (const f of this.foes) { if (!this.on(f) || f.type === 'pin') continue; if (f.segs) { if (f.segs.some(g => hyp(g.x - x, g.y - y) < R + f.r)) o.push(f); continue; } if (hyp(f.x - x, f.y - y) > R + f.r) continue; if (f.owner) { if (!p || f.mult > p.mult) p = f; } else o.push(f); } if (p) o.push(p); return o; }
  bolt(x, y, f, d) { d *= 1 + this.V('copper') / 100; if (this.L('plasma')) { if ((f.owner || f).burnT > 0) d *= 1 + this.V('plasma') / 100; this.burn(f, 7); } this.bolts.push({ x, y, ex: f.x, ey: f.y, t: .22, seed: this.fx() }); this.emit('bolt', { x: f.x, y: f.y }); this.hurt(f, d, 'bolt'); }
  burn(f, d) { const h = f.owner || f; h.burn = max(h.burnT > 0 ? h.burn : 0, d * (1 + this.idx * .05)); h.burnT = 3; }
  chill(f) { if (f.owner) return; f.ch = (f.ch || 0) + 1; f.slow = 1.5; if (f.ch >= this.V('hoar') && !f.frozen) { f.ch = 0; f.frozen = 1.8; this.emit('freeze', { x: f.x, y: f.y }); if (this.L('shock') && f.burnT > 0) { this.emit('crit', { x: f.x, y: f.y }); this.hurt(f, this.V('shock') + f.max * .12, 'shock'); } } }
  stun(f, t) { if (!f.owner) f.stun = max(f.stun || 0, t); }
  push(f, x, y, k) { if (f.owner || f.type === 'eel') return; const d = hyp(f.x - x, f.y - y) || 1; f.kx = (f.kx || 0) + (f.x - x) / d * k; f.ky = (f.ky || 0) + (f.y - y) / d * k; }
  mult(f) { const m = this.m; let k = 1 + this.V('tothe') / 100 * min(8, m.max - m.hp); if (this.L('adapt')) k *= 1 + this.V('adapt') / 100 * clamp(1 - (m.y - this.hole.y) / (this.vh * .5)); if (f.cocoon > 0) k *= 1.5; return k; }
  hurt(f, d, src, seg) {
    if (f.dead) return; if (f.owner) { const b = f.owner; if (b.dead || b.shield) { this.emit('clank', { x: f.x, y: f.y }); return; } d *= this.mult(f) * (f.mult || 1); b.hp -= d; b.flash = 1; f.flash = 1; this.ult = min(1, this.ult + d * .00042 * (1 + .15 * (this.perks.ult | 0))); this.emit('dmg', { x: f.x, y: f.y, v: d, big: (f.mult || 1) > 1.2 }); BOSS[b.id].hurt?.(this, b, f, d, src); if (b.hp <= 0) this.bossDead(); return; }
    d *= this.mult(f); if (f.type === 'eel') { seg = seg || f.segs.reduce((a, g) => g.hp < a.hp ? g : a, f.segs[0]); if (!seg) return; seg.hp -= d; f.flash = 1; this.emit('dmg', { x: seg.x, y: seg.y, v: d }); if (seg.hp <= 0) this.splitEel(f, seg); return; }
    f.hp -= d; f.flash = 1; this.ult = min(1, this.ult + min(d, f.max) * .00085 * (1 + .15 * (this.perks.ult | 0))); this.emit('dmg', { x: f.x, y: f.y, v: d, src }); const ex = max(this.S.exec, f.frozen > 0 && this.L('zero') ? this.V('zero') / 100 : 0) * (f.elite ? .5 : 1); if (f.hp <= 0 || f.hp < f.max * ex) this.kill(f, src);
  }
  splitEel(f, g) {
    const i = f.segs.indexOf(g); if (i < 0) return; this.gore(g.x, g.y, 1, f, 1); const back = f.segs.slice(i + 1), front = f.segs.slice(0, i); if (back.length > 1) { const e = spawnFoe(this, 'eel', back[0].x, back[0].y, f.elite); e.segs = back; e.ang = f.ang + 2; e.t = f.t; e.split = 1; e.x = back[0].x; e.y = back[0].y; } else if (back.length) this.gore(back[0].x, back[0].y, 1, f); f.segs = front; if (front.length < 2) { if (front.length) this.gore(front[0].x, front[0].y, 1, f); f.dead = true; this.emit('kill', { x: f.x, y: f.y, type: 'eel', r: f.r, f }); }
  }
  gore(x, y, food, f, ev) { this.eat(food); this.kills++; this.score += 6; if (ev) this.emit('chunk', { x, y }); this.harvest(); if (this.L('wildfire') && f.burnT > 0) this.spread(x, y); }
  harvest() { if (this.L('harvest')) { this.hk++; if (this.hk >= this.V('harvest')) { this.hk = 0; if (this.m.hp < this.m.max) this.heal(1); } } }
  spread(x, y) { let n = this.V('wildfire'); for (const f of this.foes) if (n && this.on(f) && !(f.burnT > 0) && hyp(f.x - x, f.y - y) < 3.4) { n--; this.burn(f, 9); this.bolts.push({ x, y, ex: f.x, ey: f.y, t: .25, seed: this.fx(), fire: 1 }); } }
  eat(n) { n *= (1 + this.V('help') / 100) * (1 + this.bonus.food); this.xp += n; this.hole.mass += n * .1; this.hole.gulp = min(1, this.hole.gulp + .12); }
  kill(f, src) {
    if (f.dead) return; f.dead = true; const D = FOES[f.type]; this.kills++; this.combo++; this.comboT = 2.8; this.best = max(this.best, this.combo | 0); this.seen[f.type] = (this.seen[f.type] | 0) + 1; this.score += D.food * 10 * (1 + min(20, this.combo) * .05) * (f.elite ? 4 : 1); this.eat(D.food * (f.mini ? .5 : 1) * (f.elite ? 3 : 1)); this.emit('kill', { x: f.x, y: f.y, type: f.type, r: f.r, elite: f.elite, src, f, n: this.combo | 0 }); this.stop = max(this.stop, f.elite ? .09 : f.r > .4 ? .035 : .012); this.harvest();
    if (f.elite) { this.silk += this.gain(3); this.emit('silk', { n: 3, x: f.x, y: f.y }); if (this.fx.chance(.35)) this.picks.push({ k: 'nectar', x: f.x, y: f.y, t: 0 }); } if (src === 'boss') return;
    if (this.L('wildfire') && f.burnT > 0) this.spread(f.x, f.y); if (this.L('shatter') && f.frozen > 0) { this.emit('shatter', { x: f.x, y: f.y }); for (const g of this.foes) if (g !== f && this.on(g) && hyp(g.x - f.x, g.y - f.y) < 2.2 + g.r) this.hurt(g, this.V('shatter'), 'shatter'); }
    if (this.L('devour') && this.fx() * 100 < this.V('devour') && this.wells.length < 5) this.well(f.x, f.y); onDeath(this, f, src);
  }
  well(x, y) { this.wells.push({ x, y, t: 1.5, T: 1.5, z: .2 }); this.emit('well', { x, y }); }
  hit(n, why, hole) {
    const m = this.m; if (this.mode !== 'fly' && this.mode !== 'boss' || this.boss?.dead || (m.inv > 0 && !hole)) return; if (m.enter) return; if (m.ice && !hole) { m.ice = 0; m.iceT = this.V('glass'); m.inv = 1; this.emit('iced', { x: m.x, y: m.y }); return; }
    m.hp -= n; m.inv = 1.6; m.tears.push(this.fx()); this.combo = 0; this.stop = .11; this.cam.shake = 1; this.why = why; this.emit('hit', { x: m.x, y: m.y, why }); if (m.hp <= 0) { if (this.revive) { this.revive = 0; m.hp = Math.ceil(m.max / 2); m.tears = []; m.inv = 3; this.shots = []; this.emit('revive', { x: m.x, y: m.y }); return; } m.hp = 0; this.mode = 'dying'; this.dieT = 1.5; this.slowTo = .35; this.slowT = 3; m.latch = null; this.emit('die', { x: m.x, y: m.y, why }); }
  }
  shot(x, y, a, v, o) { if (this.shots.length > 160) return; if (this.night >= 6) v *= 1.2; this.shots.push({ x, y, vx: cos(a) * v, vy: sin(a) * v, r: .15, t: 0, life: 7, k: 'orb', ...o }); }
  // ---------------------------------------------------------------- everything else
  world(dt) {
    const m = this.m, cam = this.cam, H = this.vh, h = this.hole, r = this.fx, bot = cam.y - H / 2, dead = this.mode === 'dying';
    // the hole
    h.calm = max(0, h.calm - dt); h.gulp = max(0, h.gulp - dt * .7); const vs = (1 + this.idx * .055 + min(1.1, h.mass * .006)) * (this.night >= 2 ? 1.2 : 1) * (h.calm > 0 ? .25 : 1); if (this.arena) { this.arena.t += dt; const lim = bot - .9 + min(H * .13, this.arena.t * .022); h.y += clamp(lim - h.y, -dt * 1.5, dt * 1.5); if (h.y < bot - 1.6) h.y = bot - 1.6; } else { h.y = max(h.y + vs * dt, bot - 1.15); if (this.windows.length) h.y = min(h.y, max(bot + H * .2, h.y - dt * 2)); }
    if (this.mode === 'fly' && this.genY < Infinity) while (this.genY < min(this.goalY, cam.y + H / 2 + 7)) this.rowGen(); if (this.mode === 'fly' && !this.windows.length && m.y > this.goalY - 5 && this.genY >= this.goalY) this.spawnWindows();
    // lights
    for (const s of this.stars) { s.t += dt; s.born = min(1, s.born + dt * 2.2); s.wcd = (s.wcd || 0) - dt; if (s.wrap > 0) { s.wt = (s.wt || 0) + dt; if (s.wt > 4.5) { s.wrap = 0; s.wt = 0; } } else s.wt = 0; if (s.kind === 'drift' && !s.dead) { const a = s.t * .7, nx = clamp(s.x0 + sin(a) * 1.1, -this.hw + 1.7, this.hw - 1.7); s.vx = dt ? (nx - s.x) / dt : 0; s.x = nx; } if (s.fuse > 0) { s.fuse -= dt; if (s.fuse <= 0) { s.fuse = 0; this.nova(s, false); } } if (m.latch !== s && s.heat > 0) s.heat = max(0, s.heat - dt * .12); if (s.dead && s.back) { s.back -= dt; if (s.back <= 0) { s.dead = false; s.back = 0; s.heat = 0; s.born = 0; this.emit('ignite', { x: s.x, y: s.y }); } } if (!s.slot && !s.win && s.y < this.holeTop(s.x) - .2 && !s.dead) { s.dead = true; this.emit('swallow', { x: s.x, y: s.y, r: s.r }); } }
    this.stars = this.stars.filter(s => s.slot || !s.dead && s.y > bot - 3);
    // foes
    const hs = this.L('winter') && m.latch; for (const f of this.foes) {
      if (f.dead) continue; f.cd -= dt; f.zap = (f.zap || 0) - dt; f.flash = max(0, f.flash - dt * 6); f.mcd = (f.mcd || 0) - dt; if (f.owner) { this.touch(f); continue; } const act = abs(f.y - cam.y) < H / 2 + 1.5; if (f.segs) for (const g of f.segs) g.cd -= dt;
      if (f.burnT > 0) { f.burnT -= dt; f.bt = (f.bt || 0) - dt; if (f.bt <= 0) { f.bt = .33; this.hurt(f, f.burn * .33, 'burn'); if (f.dead) continue; } } f.slow = max(0, (f.slow || 0) - dt); let k = f.slow > 0 ? .55 : 1; if (f.frozen > 0) { f.frozen -= dt; k = 0; } if (f.cocoon > 0) { f.cocoon -= dt; k = 0; } if (f.stun > 0) { f.stun -= dt; k = 0; }
      if (hs && m.latch && hyp(f.x - m.latch.x, f.y - m.latch.y) < 3) { f.slow = .3; f.wt = (f.wt || 0) - dt; if (f.wt <= 0) { f.wt = .4; this.hurt(f, this.V('winter') * .4, 'winter'); if (f.dead) continue; } } if (m.latch && this.L('tide') && act && hyp(f.x - m.latch.x, f.y - m.latch.y) < 5) { const s = m.latch, d = hyp(f.x - s.x, f.y - s.y) || 1, p = this.V('tide') * dt * (d > 1.6 ? 1 : 0); f.x -= (f.x - s.x) / d * p; f.y -= (f.y - s.y) / d * p; }
      if (act && !dead) { f.t += dt * k; if (k > 0) think(this, f, dt * k); f.x += (f.vx * k + (f.kx || 0)) * dt; f.y += (f.vy * k + (f.ky || 0)) * dt; } if (f.kx) { f.kx *= 1 - damp(5, dt); f.ky *= 1 - damp(5, dt); } if (!f.free) f.x = clamp(f.x, -this.hw - .4, this.hw + .4); if (act && k > 0) this.touch(f); if (!f.dead && f.y < this.holeTop(clamp(f.x, -this.hw, this.hw)) - .1 && !f.free) { f.dead = true; this.hole.gulp = min(1, this.hole.gulp + .15); this.emit('swallow', { x: f.x, y: f.y, r: f.r }); } if (f.y < bot - 5) f.dead = true;
    } this.foes = this.foes.filter(f => !f.dead);
    // reinforcements
    if (this.mode === 'fly' && !this.windows.length) { this.wave -= dt; if (this.wave <= 0) { this.wave = max(4.5, 9 - this.idx * .28); const near = this.foes.filter(f => this.on(f)).length; if (near < 4) { const tab = this.B.table.filter(q => q[3] <= this.stretch && q[0] !== 'lure' && q[0] !== 'spinner' && q[0] !== 'bulbs'), q = r.weighted(tab, q => q[1]); placeGroup(this, q[0], { x: r.r(-this.hw + 1, this.hw - 1), y: cam.y + H / 2 + 1 }, false); } } }
    if (this.boss) { const b = this.boss; b.t += dt; b.cd = (b.cd || 0) - dt; b.flash = max(0, b.flash - dt * 6); if (b.dead) { b.deadT += dt; if (b.deadT > 2.4) this.afterBoss(); } else if (!dead) { if (b.burnT > 0) { b.burnT -= dt; b.bt = (b.bt || 0) - dt; if (b.bt <= 0 && b.parts[0]) { b.bt = .33; this.hurt(b.parts[0], b.burn * .33 / (b.parts[0].mult || 1), 'burn'); } } if (!b.dead) BOSS[b.id].step(this, b, dt, this.arena); } }
    // shots
    const still = m.latch ? 1 - this.V('still') / 100 : 1; for (const b of this.shots) { if (b.dead) continue; let k = still; if (b.cold > 0) { b.cold -= dt; k *= .45; } b.t += dt; if (b.wait > 0) { b.wait -= dt; continue; } if (b.acc) { b.vx *= 1 + b.acc * dt; b.vy *= 1 + b.acc * dt; } if (b.spin) { const a = atan2(b.vy, b.vx) + b.spin * dt, v = hyp(b.vx, b.vy); b.vx = cos(a) * v; b.vy = sin(a) * v; } b.x += b.vx * dt * k; b.y += b.vy * dt * k; if (b.t > b.life || abs(b.x) > this.hw + 2.5 || abs(b.y - cam.y) > H / 2 + 3 || b.y < this.holeTop(b.x)) { b.dead = true; continue; } const d = hyp(b.x - m.x, b.y - m.y); if (d < b.r + .15 && !dead) { if (m.inv <= 0) { b.dead = !b.heavy; this.hit(1, b.by || 'shot'); } } else if (d < b.r + .62 && !b.graze) { b.graze = 1; this.ult = min(1, this.ult + .012); this.emit('graze', { x: b.x, y: b.y }); } } this.shots = this.shots.filter(b => !b.dead);
    // moons
    const n = this.moons.length || 1; this.moons.forEach((o, i) => { o.px = o.x; o.py = o.y; o.hcd = (o.hcd || 0) - dt; if (o.dead > 0) { o.dead -= dt; if (o.dead <= 0) this.emit('ice', { x: o.x, y: o.y }); } const a = this.t * 2.7 + i / n * TAU; if (o.out > 0) { o.out -= dt; const f = o.tgt; if (f && !f.dead && !o.hit) { o.x = lerp(o.x, f.x, damp(9, dt)); o.y = lerp(o.y, f.y, damp(9, dt)); if (hyp(o.x - f.x, o.y - f.y) < f.r + .35) { o.hit = 1; this.hurt(f, this.V('crater'), 'moon'); this.emit('crater', { x: o.x, y: o.y }); } } if (o.out <= 0 && o.ghost) o.gone = 1; } else { const R = 1.28 + (i % 2) * .22; o.x = lerp(o.x, m.x + cos(a) * R, damp(16, dt)); o.y = lerp(o.y, m.y + sin(a) * R, damp(16, dt)); }
      if (o.dead > 0 || o.ghost) return; if (o.halo) { for (const b of this.shots) if (!b.dead && !b.heavy && hyp(b.x - o.x, b.y - o.y) < b.r + .38) { b.dead = true; o.dead = this.V('halo', 1); this.emit('clip', { x: o.x, y: o.y }); break; } return; }
      const nm = this.L('newmoon') ? 2 : 1; if (o.hcd <= 0) for (const f of this.foes) if (this.on(f) && hyp(f.x - o.x, f.y - o.y) < f.r + .3) { o.hcd = .32; this.hurt(f, this.V('little', 1) * nm, 'moon'); if (this.L('suns')) this.burn(f, 8); this.push(f, o.x, o.y, 2.5); this.emit('tick', { x: o.x, y: o.y }); break; } if (nm > 1) for (const f of this.foes) { const d = hyp(f.x - o.x, f.y - o.y); if (!f.owner && this.on(f) && d < 2.6 && d > .3) { f.x -= (f.x - o.x) / d * 1.5 * dt; f.y -= (f.y - o.y) / d * 1.5 * dt; } }
      if (this.L('comet')) { o.ice -= dt; if (o.ice <= 0) { const f = this.near(o.x, o.y, 4.5); o.ice = f ? 1.5 : .3; if (f) { this.bolts.push({ x: o.x, y: o.y, ex: f.x, ey: f.y, t: .2, seed: r(), ice: 1 }); this.hurt(f, this.V('comet'), 'comet'); if (this.L('hoar')) this.chill(f); else f.slow = 1; } } } }); this.moons = this.moons.filter(o => !o.gone);
    for (const w of this.wells) { w.t -= dt; w.z -= dt; const p = w.z <= 0; if (p) w.z = .3; for (const f of this.foes) { const d = hyp(f.x - w.x, f.y - w.y); if (this.on(f) && d < 2.7) { if (!f.owner && d > .2) { f.x -= (f.x - w.x) / d * 3 * dt; f.y -= (f.y - w.y) / d * 3 * dt; } if (p) this.hurt(f, 5 + this.L('devour') * 3, 'well'); } } if (p && this.L('thunder')) { const f = this.near(w.x, w.y, 4); if (f) this.bolt(w.x, w.y, f, this.V('thunder') * .5); } } this.wells = this.wells.filter(w => w.t > 0);
    for (const z of this.zones) { z.t -= dt; if (z.k === 'decoy') { if (z.t <= 0) { this.emit('decoy', { x: z.x, y: z.y }); for (const f of this.within(z.x, z.y, z.r)) this.hurt(f, this.V('after'), 'decoy'); } continue; } if (z.k === 'ink') { if (!dead && m.free > 0 && hyp(m.x - z.x, m.y - z.y) < z.r && !m.latch) m.stuck = max(m.stuck, .06); continue; } if (z.k === 'burnspot') continue; for (const f of this.foes) if (this.on(f) && hyp(f.x - z.x, f.y - z.y) < z.r + f.r) { if (z.k === 'fire') { if ((f.zt || 0) < this.t) { f.zt = this.t + .25; this.hurt(f, z.d * .25, 'burn'); if (this.L('kindle')) this.burn(f, this.V('kindle')); } } else f.slow = .3; } if (z.k === 'cold') for (const b of this.shots) if (hyp(b.x - z.x, b.y - z.y) < z.r) b.cold = .2; } this.zones = this.zones.filter(z => z.t > 0);
    for (const b of this.bolts) b.t -= dt; this.bolts = this.bolts.filter(b => b.t > 0);
    // webs and beams
    for (const w of this.webs) { w.t += dt; if (w.a.dead || w.b.dead) w.dead = true; if (!w.dead && w.t > .5 && !dead && !m.latch && m.inv <= 0 && !m.lunge && segDist(m.x, m.y, w.a.x, w.a.y, w.b.x, w.b.y) < .2) { w.dead = true; m.stuck = .7; m.vx *= .3; m.vy *= .3; this.emit('stuck', { x: m.x, y: m.y }); } } this.webs = this.webs.filter(w => !w.dead);
    for (const b of this.beams) { b.t += dt; if (b.t > b.warn && b.t < b.warn + b.on && !dead && segDist(m.x, m.y, b.x, b.y, b.ex, b.ey) < b.w + .16) this.hit(1, b.by || 'beam'); } this.beams = this.beams.filter(b => b.t < b.warn + b.on && !b.dead);
    for (const p of this.picks) { p.t += dt; const d = hyp(p.x - m.x, p.y - m.y); if (d < 1.5 && !dead) { const k = damp(9, dt); p.x = lerp(p.x, m.x, k); p.y = lerp(p.y, m.y, k); } if (d < .45 && !dead) { p.dead = true; if (p.k === 'silk') { this.sm = (this.sm || 0) + 1; if (this.sm % 3 === 0) this.silk += 1; this.score += 5; this.emit('mote', { x: p.x, y: p.y, n: this.sm }); } else this.heal(1); } if (p.y < bot - 1) p.dead = true; } this.picks = this.picks.filter(p => !p.dead);
    for (const a of this.allies) { a.t += dt; const tx = this.boss ? this.boss.x + cos(a.t * a.w + a.a) * a.R : m.x, ty = this.boss ? this.boss.y + sin(a.t * a.w + a.a) * a.R * .8 : m.y + 3; const ox = a.x, oy = a.y; a.x = lerp(a.x, tx, damp(1.8, dt)); a.y = lerp(a.y, ty, damp(1.8, dt)); a.vx = (a.x - ox) / dt; a.vy = (a.y - oy) / dt; a.h = (a.h || r() * 1.5) - dt; if (a.h <= 0 && this.boss && !this.boss.dead && a.t > 1.5) { a.h = 1.3; const p = r.pick(this.boss.parts); if (p) { this.bolts.push({ x: a.x, y: a.y, ex: p.x, ey: p.y, t: .18, seed: r(), silk: 1 }); this.hurt(p, 5 + 40 / this.allies.length, 'ally'); } } }
  }
  touch(f) { // body contact: ram or be hurt
    const m = this.m; if (this.mode === 'dying' || m.enter) return; const go = (x, y, r, g) => { const d = hyp(x - m.x, y - m.y); if (d > r + .5) return; if (m.lunge > 0 && d < r + .45) { const h = f.owner || f; if ((h.rcd || 0) < this.t) { h.rcd = this.t + .28; let dm = 24 * (m.sp / 9) * (1 + this.V('lens') / 100) * (1 + this.idx * .05); this.emit('ram', { x, y, a: atan2(m.vy, m.vx) }); this.hurt(f, dm, 'ram', g); if (f.dead || this.sp.id === 'hawk') { m.darts = min(m.dmax, m.darts + 1); m.lunge = max(m.lunge, .2); m.inv = max(m.inv, .3); } } } else if (d < r + .13 && !f.soft && !(f.frozen > 0) && !(f.cocoon > 0)) this.hit(1, f.owner ? f.owner.id : f.type); };
    if (f.segs) { for (let i = 0; i < f.segs.length; i++) { const g = f.segs[i]; go(g.x, g.y, f.r * (i ? .85 : 1), g); if (f.dead) break; } } else go(f.x, f.y, f.r * .85); if (f.type === 'jelly' && !f.mini && m.lunge <= 0) for (const o of [-.35, 0, .35]) if (segDist(m.x, m.y, f.x + o * f.r, f.y - f.r * .5, f.x + o * 1.6 * f.r + sin(f.t * 1.7 + o * 5) * .25, f.y - f.r * 3) < .2) { this.hit(1, 'jelly'); break; }
  }
}
