// The rules. Knows nothing about screens: everything visible or audible goes through fx.
import { POWDERS, FOES, CHARS, DIRS, pattern } from './data.js';
import { has, maxShells, fuseTime, speed, damage, recipe, heal, strength, isFight } from './run.js';
import { build, mk, mkBoss, F, O } from './room.js';
import { think, bossThink, contact } from './foes.js';
export { F, O };
const D4 = DIRS, rnd = Math.random, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export class Sim {
  constructor(R, fx) { this.R = R; this.fx = fx; this.time = 0; this.slow = 0; }
  // ---------- Rooms
  enter() {
    const R = this.R, Q = this.Q = build(R), c = CHARS[R.char]; this.S = strength(R); this.P = { x: Q.spawn[0], y: Q.spawn[1] + 1.2, dir: 2, mv: 0, inv: 0, stun: 0, hist: [], cd: 0, an: 0, ash: 1, brolly: 1, phx: 1, hop: null, cloak: 0, place: 0, enter: .45, hurt: 0, step: 0, tape: 0 }; this.placed = this.placed || 0; this.chainN = 0; this.dead = 0; this.over = 0; this.hitsRoom = 0; this.dist = null; this.distT = 0; this.ooh = [];
    if (has(R, 'piggy')) { const n = Math.min(8, Math.floor(R.coins / 10)); if (n) { R.coins += n; this.fx.text(this.P.x, this.P.y - 2, '+' + n, '#ffd84a'); } }
    if (Q.type === 'boss') { this.boss = mkBoss(({ w1: 'carton', w2: 'millstone', w3: 'dragon', w4: 'snowman', w5: 'snuffer' })[Q.W], R); Q.foes.push(this.boss); this.fx.event('boss', this.boss); } else this.boss = null;
    if (has(R, 'globe')) for (const e of Q.foes) if (!e.boss) e.frz = 3.4;
    if (!isFight(Q.type) && Q.type !== 'vault') { Q.clear = true; Q.open = 1; } else Q.open = 0; Q.ordinary = isFight(Q.type); this.danger(); return Q;
  }
  i(x, y) { return y * this.Q.w + x; }
  in(x, y) { return x >= 0 && y >= 0 && x < this.Q.w && y < this.Q.h; }
  bombAt(x, y) { return this.Q.bombs.find(b => !b.fly && !b.held && Math.round(b.x) === x && Math.round(b.y) === y); }
  /** may a figure step on this tile? */
  free(x, y, e) { const Q = this.Q; if (!this.in(x, y)) return false; const i = this.i(x, y), o = Q.obj[i], f = Q.floor[i]; if (e && e.fly) return o !== O.WAX && o !== 9; if (o && !(e && e.ghost && o === O.SOFT)) return false; if (f === F.WATER && !(e && e.swim) || f === F.HOLE) return false; if (this.bombAt(x, y) && !(e && (e.snuff || e.ghost))) return false; return true; }
  freeP(x, y) { const Q = this.Q, P = this.P; if (y === -1 && Q.open && Q.doors) return Q.doors.some(d => d.x === x); if (!this.in(x, y)) return false; const i = this.i(x, y), o = Q.obj[i], f = Q.floor[i]; if (o && !(has(this.R, 'ghost') && o === O.SOFT)) return false; if ((f === F.WATER || f === F.HOLE) && !has(this.R, 'feather')) return false; const b = this.bombAt(x, y); return !b || b.pass; }

  // ---------- Shells
  place(free = false, x = Math.round(this.P.x), y = Math.round(this.P.y), o = {}) {
    const R = this.R, Q = this.Q, P = this.P; if (!this.in(x, y)) return null; const cur = this.bombAt(x, y);
    if (cur && !free) { if (has(R, 'glove') && cur.pass) { this.toss(cur, P.dir, 3); return cur; } return null; }
    if (cur || (Q.obj[this.i(x, y)] && !(Q.obj[this.i(x, y)] === O.SOFT && has(R, 'ghost')))) return null; if (!free && Q.bombs.filter(b => !b.free && !b.foe).length >= maxShells(R)) { this.fx.sfx('empty'); return null; }
    const f = Q.floor[this.i(x, y)]; if (f === F.HOLE || f === F.WATER) return null;
    const mega = has(R, 'dud') && rnd() < .125, ks = Object.keys(R.powders), b = { x, y, t: fuseTime(R), full: fuseTime(R), dir: P.dir, free: free ? 1 : 0, mega, col: ks.length ? ks[this.placed % ks.length] : 'base', pass: !o.far, kicked: 0, sx: 0, sy: 0, fly: null, an: 0, zap: .3, ...o }; b.cells = pattern(R, P.dir, mega ? { comet: 1 } : {}); Q.bombs.push(b); this.fx.sfx('place'); if (!free) { P.place = .16; this.placed++; R.blasts++; if (has(R, 'echo') && this.placed % 3 === 0) b.echo = 1; if (has(R, 'twin') && this.placed % 3 === 0) { const [dx, dy] = D4[P.dir]; for (const [a, c] of [[-dx, -dy], [dy, dx], [-dy, -dx]]) if (this.free(x + a, y + c)) { this.place(true, x + a, y + c, { far: 1 }); break; } } } this.danger(); return b;
  }
  toss(b, dir, n) { const [dx, dy] = D4[dir]; let k = n; while (k > 0) { const x = Math.round(b.x) + dx * k, y = Math.round(b.y) + dy * k; if (this.in(x, y) && !this.Q.obj[this.i(x, y)] && !this.bombAt(x, y)) break; k--; } if (!k) return; const x = Math.round(b.x) + dx * k, y = Math.round(b.y) + dy * k; b.fly = { x0: b.x, y0: b.y, x1: x, y1: y, t: 0, d: .16 + k * .07 }; b.kicked = 1; b.pass = false; this.fx.sfx('toss'); }
  /** which tiles does it reach from here? Walls cast shadows, crates stop what is behind them */
  reach(cx, cy, cells, needle, drill) {
    const Q = this.Q, out = []; for (const [dx, dy] of cells) { const x = cx + dx, y = cy + dy; if (!this.in(x, y)) continue; const n = Math.max(Math.abs(dx), Math.abs(dy)), t = Q.obj[this.i(x, y)]; let ok = !n; for (const s of [1e-4, -1e-4]) { if (ok) break; let pass = drill ? 1 : 0, good = true; for (let i = 1; i < n; i++) { const o = Q.obj[this.i(cx + Math.round(dx * i / n + s), cy + Math.round(dy * i / n + s))]; if (o === O.HARD || o === 9) { if (pass-- > 0) continue; good = false; break; } if (o && !needle && !drill) { good = false; break; } } ok = good; if (dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy)) break; } if (ok && t !== O.HARD && t !== 9) out.push([x, y, Math.max(Math.abs(dx), Math.abs(dy))]); }
    return out;
  }
  opts() { return [has(this.R, 'needle'), has(this.R, 'drill')]; }
  /** tiles that are about to burn, with the time left */
  danger() {
    const Q = this.Q, m = this.dng = new Float32Array(Q.w * Q.h).fill(99), [a, b] = this.opts(), L = Q.bombs.filter(s => !s.fly && !s.held); for (const s of L) { s.live = this.reach(Math.round(s.x), Math.round(s.y), s.cells, !s.foe && a, !s.foe && b); s.te = s.t; }
    for (let k = 0, go = 1; go && k < 12; k++) { go = 0; for (const s of L) for (const o of L) if (o !== s && s.te + .08 < o.te && s.live.some(c => c[0] === Math.round(o.x) && c[1] === Math.round(o.y))) { o.te = s.te + .08; go = 1; } }
    for (const s of L) for (const [x, y] of s.live) { const i = this.i(x, y); m[i] = Math.min(m[i], s.te); } this.dngAt = this.time;
  }
  explode(b, chain = 1) {
    const Q = this.Q, R = this.R, k = Q.bombs.indexOf(b); if (k < 0 || b.held) return; Q.bombs.splice(k, 1); const cx = Math.round(b.x), cy = Math.round(b.y); if (!this.in(cx, cy)) return; b.x = cx; b.y = cy; const own = !b.foe, [ne, dr] = this.opts(), cells = this.reach(cx, cy, b.cells, own && ne, own && dr);
    if (own) { this.group = this.group && this.time - this.group.at < .5 && chain > 1 ? this.group : { n: 0, kills: 0, x: cx, y: cy }; this.group.n++; this.group.at = this.time; R.maxChain = Math.max(R.maxChain, this.group.n); this.fx.event('chain', this.group.n); }
    const mult = own ? (1 + (chain - 1) * (has(R, 'daisy') ? .3 : .15)) * (b.mega ? 2 : 1) * (b.kicked && has(R, 'marble') ? 1.6 : 1) * (b.k || 1) : 1, ex = { hit: new Set(), dmg: own ? damage(R) * mult : b.dmg || 1, own, x: cx, y: cy, col: b.col, chain, group: own ? this.group : null, noself: b.safe, widow: b.safe };
    this.burst(cells, ex, { life: own && has(R, 'sun') ? 1 : .34 }); this.fx.blast(cx, cy, cells.length, b.col, b.mega, chain, own); this.dirty = 1;
    if (own) {
      const pw = R.powders; if (pw.confetti) { const n = 2 + pw.confetti * 2, o = rnd() * 6.28; for (let i = 0; i < n; i++) { const a = o + i / n * 6.283; this.shot(cx, cy, Math.cos(a) * 8, Math.sin(a) * 8, 'confetti', { dmg: ex.dmg * .4, own: 1, life: .7, pierce: pw.confetti > 2, thru: 1, hot: recipe(R, 'ember', 'confetti'), ex }); } }
      for (let i = 0; i < (R.stars.fish || 0) * 2; i++) { const a = rnd() * 6.283; this.shot(cx, cy, Math.cos(a) * 5, Math.sin(a) * 5, 'star', { dmg: ex.dmg * .5, own: 1, life: 1.6, home: 1, thru: 1, ex }); }
      if (R.stars.egg) { const tips = cells.filter(c => c[2] >= 2 && !cells.some(q => q[0] === c[0] + Math.sign(c[0] - cx) && q[1] === c[1] + Math.sign(c[1] - cy))); for (let n = 1; n <= R.stars.egg; n++) this.burst(tips, { ...ex, hit: new Set(), dmg: ex.dmg * .6 }, { delay: .25 + n * .3 }); }
      if (has(R, 'after')) this.burst(this.reach(cx, cy, [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]], ne, dr), { ...ex, hit: new Set(), dmg: ex.dmg * .5 }, { delay: .55 });
      if (b.echo) Q.later.push({ t: .5, f: () => { const e = { ...b, echo: 0, fly: null, held: 0, k: .8, free: 1 }; Q.bombs.push(e); this.explode(e, chain); } });
      if (pw.ember) for (const [x, y, d] of cells) if (rnd() < .55 + pw.ember * .15) this.zone(x, y, 'fire', 1 + pw.ember * .7, damage(R) * (.12 + pw.ember * .06), .25 + d * .03);
      if (recipe(R, 'toxic', 'hush')) for (const [x, y] of cells) if (rnd() < .6) this.zone(x, y, 'gas', 3, damage(R) * .1, .3);
      if (has(R, 'finale') && this.group.n === 4) { this.fx.event('finale'); const g = this.group; for (const e of [...Q.foes]) this.hit(e, damage(R) * 3, { kind: 'blast', ex: { group: g, chain: 1 } }); for (let i = 0; i < Q.obj.length; i++) if (Q.obj[i] === O.SOFT) this.crate(i % Q.w, i / Q.w | 0, rnd() * .4); }
    }
  }
  burst(cells, ex, { delay = 0, life = .34 } = {}) { for (const [x, y, d] of cells) this.Q.flames.push({ x, y, t: -delay - d * .028, d, life, ex, col: ex.col, done: 0 }); }
  zone(x, y, kind, t, dmg, delay = 0) { const z = this.Q.zones.find(z => z.x === x && z.y === y && z.kind === kind); if (z) { z.t = Math.max(z.t, t); z.dmg = Math.max(z.dmg, dmg); return; } this.Q.zones.push({ x, y, kind, t, dmg, delay, tick: 0, an: rnd() * 6 }); }
  shot(x, y, vx, vy, kind, o = {}) { const s = { x, y, vx, vy, kind, r: .28, life: 4, dmg: 1, an: rnd() * 4, ...o }; this.Q.shots.push(s); return s; }
  /** a marked place where something will hurt in a moment */
  mark(x, y, t, f, o = {}) { if (this.in(x, y)) this.Q.marks.push({ x, y, t, full: t, f, ...o }); }
  /** hostile blast on tiles right now */
  strike(cells, col = 'foe', dmg = 1) { this.burst(cells.filter(([x, y]) => this.in(x, y) && this.Q.obj[this.i(x, y)] !== O.HARD).map(([x, y]) => [x, y, 0]), { hit: new Set(), dmg, own: false, x: cells[0][0], y: cells[0][1], col, chain: 1, group: null }); }
  later(t, f) { this.Q.later.push({ t, f }); }
  crate(x, y, delay = 0) {
    const Q = this.Q, i = this.i(x, y), o = Q.obj[i]; if (o !== O.SOFT && o !== O.KEG && o !== O.WAX) return; if (delay) { this.later(delay, () => this.crate(x, y)); return; } Q.obj[i] = O.NONE; this.dirty = 1; this.fx.crate(x, y, o);
    if (o === O.KEG) { this.later(.08, () => { Q.bombs.push({ x, y, t: 0, full: 1, free: 1, foe: 1, dmg: 1, keg: 1, col: 'ember', cells: [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1], [2, 0], [0, 2], [-2, 0], [0, -2]] }); this.explode(Q.bombs[Q.bombs.length - 1]); }); return; }
    if (o === O.WAX) return; const R = this.R, p = rnd(), c = (Q.rich ? .75 : .17) * (has(R, 'scissors') ? 1.8 : 1); if (p < c) this.drop(x, y, 'coin', Q.rich && rnd() < .3 ? 2 : 1); else if (p < c + .012 * (R.heat >= 7 ? .5 : 1) * (R.hp < R.maxHp ? 1.8 : .5)) this.drop(x, y, 'heart'); else if (!Q.rich && !Q.clear && p < c + .085) this.drop(x, y, ['up.shell', 'up.star', 'up.boot'][rnd() * 3 | 0]);
    if (has(R, 'nail') && !Q.clear) for (const [a, b] of D4) this.shot(x, y, a * 9, b * 9, 'nail', { own: 1, dmg: damage(R) * .35, life: .16, thru: 1 });
  }
  drop(x, y, kind, n = 1) { for (let i = 0; i < n; i++) { const a = rnd() * 6.283, v = kind === 'coin' ? 1 + rnd() * 1.6 : .4; this.Q.picks.push({ x: x + (rnd() - .5) * .3, y: y + (rnd() - .5) * .3, vx: Math.cos(a) * v, vy: Math.sin(a) * v, z: .3, vz: 3 + rnd() * 2, kind, t: 0, an: rnd() * 4 }); } }

  // ---------- Damage
  hit(e, dmg, { kind = 'blast', ex = null, d = 1, dir = null } = {}) {
    if (e.hp <= 0 || e.gone) return 0; if (e.link) { e.flash = .12; if (ex && ex.hit) { if (ex.hit.has(e.link.u)) return 0; ex.hit.add(e.link.u); } return this.hit(e.link, dmg * .6, { kind, ex, d }); } const R = this.R, Q = this.Q, pw = R.powders; if (e.st === 'closed' && kind === 'blast') { e.st = 'open'; e.inv = 0; e.t = 2.6; e.shots = 1; this.fx.text(e.x, e.y - 1.2, 'KNOCK', '#ffe66a'); this.fx.sfx('cuckoo'); return 0; } if (e.inv > 0 || e.st === 'intro') { this.fx.sfx('tink'); this.fx.text(e.x, e.y - 1, 'NO', '#8a82ad'); return 0; } if (e.shield && kind === 'blast') { e.shield = 0; this.fx.text(e.x, e.y - 1.2, 'CLINK', '#ffe66a'); this.fx.sfx('tink'); e.flash = .15; return 0; }
    if (kind === 'blast' && ex && !ex.foe) { if (d <= 1) dmg *= (has(R, 'salt') ? 1.45 : 1) * (1 + .4 * (R.stars.core || 0)); if (d >= 3 && has(R, 'lens')) dmg *= 1.45; if (e.weak) dmg *= e.weak; }
    if (e.frz > 0) { dmg *= 1.3; if (kind === 'blast' && recipe(R, 'ember', 'frost')) { dmg *= 2; e.frz = 0; this.fx.shatter(e.x, e.y); } if (kind === 'spark' && recipe(R, 'frost', 'spark')) dmg *= 3; }
    e.hp -= dmg; e.flash = .12; R.dealt = (R.dealt || 0) + dmg; this.fx.hurtFoe(e, dmg, kind); if (e.boss) this.fx.event('bosshp', e);
    if (kind === 'blast' || kind === 'dart') { if (pw.toxic) { e.psn = Math.min(12, e.psn + pw.toxic); e.pt = 4; } if (pw.frost && e.frzImm !== 1) this.freeze(e, (.7 + pw.frost * .5) * (kind === 'dart' ? .4 : 1)); if (pw.ember) { e.burn = 2.5; } }
    if (kind === 'blast' && pw.spark && ex) this.arc(e, dmg * (.3 + pw.spark * .1), 1 + pw.spark, ex);
    if (kind === 'blast' && has(R, 'drum') && !e.boss && ex) { e.stun = Math.max(e.stun, .6); this.push(e, Math.sign(e.x - ex.x) * (Math.abs(e.x - ex.x) >= Math.abs(e.y - ex.y) ? 1 : 0), Math.sign(e.y - ex.y) * (Math.abs(e.y - ex.y) > Math.abs(e.x - ex.x) ? 1 : 0), 2); }
    if (e.hp <= 0) this.kill(e, kind, ex); return dmg;
  }
  freeze(e, t) { if (e.boss) { if (e.chillT > this.time) return; e.chillT = this.time + 5; t *= .5; } if (e.frz <= 0) this.fx.sfx('freeze'); e.frz = Math.max(e.frz, t); }
  arc(from, dmg, n, ex) { const Q = this.Q, seen = new Set([from]); let a = from; for (let i = 0; i < n; i++) { let best = null, bd = 4.5; for (const e of Q.foes) { if (seen.has(e) || e.hp <= 0 || e.inv > 0) continue; const d = Math.hypot(e.x - a.x, e.y - a.y); if (d < bd) { bd = d; best = e; } } if (!best) break; seen.add(best); this.fx.arc(a.x, a.y, best.x, best.y); this.hit(best, dmg, { kind: 'spark', ex }); a = best; } }
  push(e, dx, dy, n) { if (!dx && !dy) return; let x = Math.round(e.x), y = Math.round(e.y), k = 0; while (k < n && this.free(x + dx, y + dy, e)) { x += dx; y += dy; k++; } if (k) { e.slide = { x0: e.x, y0: e.y, x1: x, y1: y, t: 0, d: .08 + k * .06 }; } }
  kill(e, kind, ex) {
    const Q = this.Q, R = this.R; if (e.gone) return; e.gone = 1; e.hp = 0; const k = Q.foes.indexOf(e); if (k >= 0) Q.foes.splice(k, 1); this.fx.die(e, kind); if (e.held) { e.held.held = 0; e.held = null; this.dirty = 1; } if (e.dummy) return;
    R.kills++; if (ex && ex.group) { ex.group.kills++; this.ooh.push({ g: ex.group, t: .32 }); }
    const d = FOES[e.id]; let c = d ? d.coin : 12 + R.world * 3; if (e.elite) c = c * 2 + 4; if (rnd() < .35 && !e.boss && !e.elite) c = Math.max(0, c - 1); if (R.powders.gold && kind === 'blast') c += R.powders.gold; if (kind === 'spark' && recipe(R, 'gold', 'spark')) c = c * 2 + 1; if (e.cheap) c = 0; this.drop(e.x, e.y, 'coin', c); if (!e.boss && rnd() < .012 * (R.heat >= 7 ? .5 : 1) * (R.hp < R.maxHp ? 1.6 : .4)) this.drop(e.x, e.y, 'heart');
    if (has(R, 'waxheart') && ++R.waxk >= 30) { R.waxk = 0; if (heal(R, 1)) this.fx.heal(this.P.x, this.P.y); }
    const x = clamp(Math.round(e.x), 0, Q.w - 1), y = clamp(Math.round(e.y), 0, Q.h - 1); if (d && d.boom || e.elite === 'volatile') { Q.bombs.push({ x, y, t: .55, full: .55, free: 1, foe: 1, dmg: 1, col: 'foe', cells: [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1], [2, 0], [0, 2], [-2, 0], [0, -2]] }); this.dirty = 1; }
    if (d && d.split && !e.mini) for (const [a, b] of [[1, 0], [-1, 0]]) { const m = mk('roller', x, y, this.S * .4, rnd, R); m.mini = 1; m.cheap = 1; m.sp = 2.4; m.inv = .5; Q.foes.push(m); this.push(m, a, b, 1); }
    if (has(R, 'widow') && !e.boss && rnd() < .2 && !this.bombAt(x, y)) this.place(true, x, y, { far: 1, safe: 1, t: .9 }); if (e.psn > 0 && recipe(R, 'ember', 'toxic')) this.later(.12, () => this.burst(this.reach(x, y, [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]), { hit: new Set(), dmg: damage(R) * .7, own: true, x, y, col: 'toxic', chain: 1, group: ex && ex.group, noself: 1 }));
    if (has(R, 'shooting') && R.kills % 3 === 0) this.shot(e.x, e.y, 0, -6, 'star', { own: 1, dmg: damage(R) * .8, life: 2.5, home: 1, thru: 1 });
    if (e.boss) { this.bossDown(e); return; } if (!Q.foes.length && Q.ordinary) this.done();
  }
  bossDown(e) { const Q = this.Q, R = this.R; R.bosses.push(e.id); for (const f of [...Q.foes]) { f.cheap = 1; this.kill(f, 'over'); } this.slow = 1.2; Q.bombs = Q.bombs.filter(b => !b.foe); this.fx.event('bossdown', e); if (!this.hitsRoom) this.fx.event('feat', 'clean'); this.done(); }
  done() { const Q = this.Q, R = this.R; if (Q.clear) return; Q.clear = true; Q.shots = Q.shots.filter(s => s.own); Q.marks = []; Q.zones = Q.zones.filter(z => z.kind !== 'efire' && z.kind !== 'tape'); R.rooms++; if (!this.hitsRoom) R.clean++; for (let i = 0; i < Q.obj.length; i++) if (Q.obj[i] === O.SOFT || Q.obj[i] === O.KEG) { const x = i % Q.w, y = i / Q.w | 0; if (Q.obj[i] === O.KEG) Q.obj[i] = O.SOFT; this.crate(x, y, .5 + Math.hypot(x - this.P.x, y - this.P.y) * .07); } this.fx.event('clear', Q); }
  openDoors(types) { const Q = this.Q, n = types.length, xs = n === 1 ? [Q.w >> 1] : n === 2 ? [2, Q.w - 3] : [1, Q.w >> 1, Q.w - 2]; Q.doors = types.map((type, i) => ({ x: xs[i], type })); Q.open = 1; for (const d of Q.doors) { const i = this.i(d.x, 0); if (Q.floor[i] === F.WATER || Q.floor[i] === F.HOLE) Q.floor[i] = 0; if (Q.obj[i]) Q.obj[i] = 0; } this.fx.sfx('door'); this.dirty = 1; }
  hurt(n = 1, src = '') {
    const P = this.P, R = this.R, Q = this.Q; if (P.inv > 0 || this.dead || P.hop || Q.clear && src !== 'own') return false; if (this.god) return false;
    if (src === 'own') { if (CHARS[R.char].own) return false; if (has(R, 'phoenix')) { if (P.phx) { P.phx = 0; if (heal(R, 1)) this.fx.heal(P.x, P.y); } return false; } if (has(R, 'ash') && P.ash) { P.ash = 0; P.inv = 1; this.fx.text(P.x, P.y - 1.6, 'ASH COAT', '#c0bbd8'); return false; } }
    if (has(R, 'brolly') && P.brolly) { P.brolly = 0; P.inv = 1.2; this.fx.text(P.x, P.y - 1.6, 'BLOCKED', '#ff9a8a'); this.fx.sfx('tink'); return false; }
    R.hp -= n; R.clean = 0; R.hits++; this.hitsRoom++; P.inv = 1.8; P.hurt = .4; if (has(R, 'smoke')) P.cloak = 3; this.fx.playerHurt(P.x, P.y);
    if (R.hp <= 0) { const cake = has(R, 'birthday'); if (cake || R.revive) { if (cake) R.relics.splice(R.relics.indexOf('birthday'), 1); else R.revive--; R.hp = Math.min(2, R.maxHp); P.inv = 3; this.fx.event('revive'); return true; } R.hp = 0; this.dead = .01; this.killer = src; this.fx.event('dead', src); } return true;
  }

  // ---------- The skill
  useSkill() {
    const P = this.P, R = this.R, Q = this.Q, id = R.skill; if (P.cd > 0 || this.dead || P.stun > 0 || P.enter > 0) { if (P.cd > 0) this.fx.sfx('empty'); return false; } const [dx, dy] = D4[P.dir], px = Math.round(P.x), py = Math.round(P.y); let ok = true;
    if (id === 'skip') { let k = 0; for (const n of [2, 1, 3]) if (this.freeP(px + dx * n, py + dy * n) && py + dy * n >= 0) { k = n; break; } if (!k) ok = false; else { P.hop = { x0: P.x, y0: P.y, x1: px + dx * k, y1: py + dy * k, t: 0, d: .26, h: .8 }; this.fx.sfx('hop'); } }
    else if (id === 'snap') { const own = Q.bombs.filter(b => !b.foe && !b.held); if (!own.length) ok = false; else { own.forEach((b, i) => { b.t = Math.min(b.t, .02 + i * .07); b.fly = null; }); this.fx.sfx('snap'); } }
    else if (id === 'toss') { let k = 3; while (k > 0 && (!this.in(px + dx * k, py + dy * k) || Q.obj[this.i(px + dx * k, py + dy * k)] || this.bombAt(px + dx * k, py + dy * k))) k--; if (!k) ok = false; else { const b = this.place(true, px + dx * k, py + dy * k, { far: 1, kicked: 1 }); if (!b) ok = false; else b.fly = { x0: P.x, y0: P.y, x1: b.x, y1: b.y, t: 0, d: .3 }; this.fx.sfx('toss'); } }
    else if (id === 'flare') { for (const e of Q.foes) { e.stun = Math.max(e.stun, e.boss ? .8 : 2); } this.fx.event('flare'); }
    else if (id === 'wall') { const x = px + dx, y = py + dy; if (!this.in(x, y) || !this.free(x, y) || Q.foes.some(e => !e.boss && Math.abs(e.x - x) < .7 && Math.abs(e.y - y) < .7)) ok = false; else { Q.obj[this.i(x, y)] = O.WAX; this.later(9, () => { if (Q.obj[this.i(x, y)] === O.WAX) this.crate(x, y); }); this.dirty = 1; this.fx.sfx('wax'); } }
    else if (id === 'swap') { const b = [...Q.bombs].reverse().find(b => !b.foe && !b.fly && !b.held); if (!b) ok = false; else { const x = Math.round(b.x), y = Math.round(b.y); this.fx.puff(P.x, P.y, '#b87aff', 10); this.fx.puff(x, y, '#b87aff', 10); b.x = px; b.y = py; b.pass = false; b.sx = b.sy = 0; P.x = x; P.y = y; P.inv = Math.max(P.inv, .4); this.dirty = 1; this.fx.sfx('swap'); } }
    else if (id === 'drum') { for (const e of Q.foes) { const d = Math.hypot(e.x - P.x, e.y - P.y); if (d < 4.2 && !e.boss) { const ax = Math.abs(e.x - P.x) >= Math.abs(e.y - P.y); this.push(e, ax ? Math.sign(e.x - P.x) : 0, ax ? 0 : Math.sign(e.y - P.y), 3); e.stun = Math.max(e.stun, 1); this.hit(e, damage(R) * .4, { kind: 'push' }); } } for (const b of Q.bombs) if (!b.held && !b.fly) { const ax = Math.abs(b.x - P.x) >= Math.abs(b.y - P.y), d = Math.hypot(b.x - P.x, b.y - P.y); if (d > .4 && d < 4) { b.sx = ax ? Math.sign(b.x - P.x) : 0; b.sy = ax ? 0 : Math.sign(b.y - P.y); b.kicked = 1; b.pass = false; } } Q.shots = Q.shots.filter(s => s.own || Math.hypot(s.x - P.x, s.y - P.y) > 4); this.fx.event('drum', P); }
    else if (id === 'candle') for (let i = 0; i < 5; i++) this.later(i * .11, () => { const [a, b] = D4[P.dir]; this.shot(P.x, P.y, a * 11 + (rnd() - .5) * b, b * 11 + (rnd() - .5) * a, 'fire', { own: 1, dmg: damage(R) * .6, life: .9, crates: 1 }); this.fx.sfx('candle'); });
    else if (id === 'cloak') { P.cloak = 3; this.fx.puff(P.x, P.y, '#9674a4', 26); this.fx.sfx('cloak'); }
    else if (id === 'again') { const h = P.hist[0]; if (!h) ok = false; else { this.fx.puff(P.x, P.y, '#7ad8ff', 14); if (this.freeP(Math.round(h.x), Math.round(h.y))) { P.x = h.x; P.y = h.y; } if (h.hp > R.hp) { R.hp = h.hp; this.fx.heal(P.x, P.y); } P.inv = Math.max(P.inv, .8); P.hist = []; this.fx.puff(P.x, P.y, '#7ad8ff', 14); this.fx.sfx('again'); } }
    if (!ok) { this.fx.sfx('empty'); return false; } P.cd = P.cdMax = this.skillCd(); if (has(R, 'pepper') && id !== 'snap') this.place(true); this.fx.vib(12); return true;
  }
  skillCd() { return ({ skip: 4, snap: 2.5, toss: 4.5, flare: 11, wall: 5, swap: 4, drum: 7, candle: 8, cloak: 11, again: 18 })[this.R.skill] * (has(this.R, 'tea') ? .7 : 1); }

  // ---------- One step in time. input: x, y (-1..1), bomb, skill (pressed just now)
  update(dt, inp) {
    const Q = this.Q, P = this.P, R = this.R; if (!Q) return; Q.later = Q.later || []; if (this.slow > 0) { this.slow -= dt; dt *= .3; } this.time += dt; Q.t += dt; if (!this.dead) R.time += dt;
    for (let i = Q.later.length - 1; i >= 0; i--) if ((Q.later[i].t -= dt) <= 0) { const l = Q.later.splice(i, 1)[0]; l.f(); if (this.Q !== Q) return; }
    if (Q.vault && !Q.clear) { const o = Q.vault; Q.vault -= dt; if (Math.ceil(o) !== Math.ceil(Q.vault) && Q.vault < 5) this.fx.sfx('tick'); if (Q.vault <= 0) { Q.vault = 0; this.done(); } }
    this.player(dt, inp); if (this.Q !== Q) return; this.shells(dt); this.fires(dt); this.shotsStep(dt); this.picks(dt);
    for (const m of Q.marks) if ((m.t -= dt) <= 0 && !m.done) { m.done = 1; m.f && m.f(m); } Q.marks = Q.marks.filter(m => !m.done);
    if (P.cloak > 0) P.cloak -= dt; this.hidden = P.cloak > 0 || this.dead;
    for (const e of [...Q.foes]) { if (e.gone) continue; if (e.link) { if (e.flash > 0) e.flash -= dt; contact(this, e, dt); continue; } this.status(e, dt); if (e.gone) continue; e.an += dt * (e.frz > 0 ? 0 : 1); if (e.inv > 0 && e.st !== 'closed') e.inv -= dt; if (e.slide) { const s = e.slide; s.t += dt; const k = Math.min(1, s.t / s.d); e.x = s.x0 + (s.x1 - s.x0) * k; e.y = s.y0 + (s.y1 - s.y0) * k; e.c = e.tc = s.x1; e.r = e.tr = s.y1; if (k === 1) e.slide = null; } else if (e.frz <= 0 && e.stun <= 0) (e.boss ? bossThink : think)(this, e, dt); if (!e.gone) contact(this, e, dt); if (this.Q !== Q) return; }
    for (const o of this.ooh) if ((o.t -= dt) <= 0) { const n = o.g.kills; if (n > 1 && !o.g.said) { o.g.said = 1; this.fx.ooh(n, o.g.x, o.g.y); R.best = Math.max(R.best, n); if (n > 2) this.drop(o.g.x, o.g.y, 'coin', n - 1); } } this.ooh = this.ooh.filter(o => o.t > 0);
    for (let i = 0; i < Q.over.length; i++) if (Q.over[i] > 0) Q.over[i] -= dt; if (this.dirty) { this.dirty = 0; this.danger(); }
  }
  player(dt, inp) {
    const P = this.P, R = this.R, Q = this.Q; P.an += dt; if (P.inv > 0) P.inv -= dt; if (P.hurt > 0) P.hurt -= dt; if (P.place > 0) P.place -= dt; if (P.cd > 0 && (P.cd -= dt) <= 0) this.fx.sfx('ready'); if (P.tape > 0) P.tape -= dt; if (this.dead) { this.dead += dt; P.mv = 0; return; }
    if (P.enter > 0) { P.enter -= dt; P.y = Q.spawn[1] + Math.max(0, P.enter) / .45 * 1.2; P.mv = 1; return; }
    if (P.hop) { const h = P.hop; h.t += dt; const k = Math.min(1, h.t / h.d); P.x = h.x0 + (h.x1 - h.x0) * k; P.y = h.y0 + (h.y1 - h.y0) * k; P.z = Math.sin(k * Math.PI) * (h.h || .8); if (k === 1) { P.hop = null; P.z = 0; P.inv = Math.max(P.inv, .15); this.fx.dust(P.x, P.y); } return; }
    if (P.stun > 0) { P.stun -= dt; P.mv = 0; return; } if (inp.bomb && !Q.clear) this.place(); if (inp.skill) this.useSkill(); if (P.hop) return;
    const cx = Math.round(P.x), cy = Math.round(P.y), i = this.in(cx, cy) ? this.i(cx, cy) : -1, fl = i < 0 || has(R, 'feather') ? 0 : Q.floor[i]; let v = speed(R) * (P.cloak > 0 ? 1.25 : 1) * (Q.clear ? 1.25 : 1); if (i >= 0 && Q.over[i] > 0) { v *= .45; P.tape = .1; } const ax = Math.abs(inp.x), ay = Math.abs(inp.y); let want = ax > .3 || ay > .3, moved = 0;
    const act = d => { const b = this.move(P, D4[d][0], D4[d][1], v * dt); if (b > 1e-5) { P.dir = d; } return b; };
    if (P.ice && (Q.clear || fl !== F.ICE && Math.abs(P.x - cx) < .2 && Math.abs(P.y - cy) < .2)) P.ice = null;
    if (P.ice) { // sliding: you cannot stop, but you can turn off at every tile
      if (want && Math.abs(P.x - cx) < .22 && Math.abs(P.y - cy) < .22) { const h = inp.x > 0 ? 1 : 3, u = inp.y > 0 ? 0 : 2, w = ax >= ay ? h : u; if (w !== P.ice.d && this.freeP(cx + D4[w][0], cy + D4[w][1])) { P.ice.d = w; P.dir = w; } }
      moved = this.move(P, D4[P.ice.d][0], D4[P.ice.d][1], Math.max(v * 1.25, 4.6) * dt); if (moved < 1e-5) P.ice = null; }
    else if (want) { const h = inp.x > 0 ? 1 : 3, u = inp.y > 0 ? 0 : 2, first = ax >= ay ? h : u, second = ax >= ay ? u : h; P.dir = first; moved = act(first); if (moved < 1e-5 && Math.min(ax, ay) > .35) moved = act(second); if (moved < 1e-5) { P.dir = first; this.bump(first); } else if (fl === F.ICE && !Q.clear && Math.abs(P.x - cx) < .25 && Math.abs(P.y - cy) < .25) P.ice = { d: P.dir }; }
    if (fl >= F.BR && fl <= F.BD) { const [a, b] = [[1, 0], [-1, 0], [0, -1], [0, 1]][fl - F.BR]; this.move(P, a, b, 1.7 * dt); }
    P.mv = moved > 1e-5 ? 1 : 0; if (P.mv) { P.step += dt * v; if (P.step > 1.1) { P.step = 0; this.fx.step(P.x, P.y, Q.W); if (has(R, 'embers') && this.in(cx, cy)) this.zone(cx, cy, 'fire', .9, damage(R) * .14); } }
    for (const b of Q.bombs) if (b.pass && (Math.abs(b.x - P.x) > .72 || Math.abs(b.y - P.y) > .72)) b.pass = false; P.ht = (P.ht || 0) - dt; if (P.ht <= 0) { P.ht = .1; P.hist.push({ x: P.x, y: P.y, hp: R.hp }); if (P.hist.length > 30) P.hist.shift(); }
    if (has(R, 'satellite')) { const a = this.time * 3.4; P.sat = [P.x + Math.cos(a) * 1.5, P.y + Math.sin(a) * 1.5]; for (const e of Q.foes) if ((e.satT || 0) < this.time && Math.hypot(e.x - P.sat[0], e.y - P.sat[1]) < .6 + (e.boss ? e.size * .7 : 0)) { e.satT = this.time + .7; this.hit(e, damage(R) * .4, { kind: 'dart' }); } }
    if (P.y < -.62 && Q.doors) { const d = Q.doors.find(d => d.x === Math.round(P.x)); if (d && !this.left) { this.left = 1; this.fx.event('leave', d.type); } }
  }
  /** grid walking with rounded corners. Returns how far it got */
  move(P, dx, dy, s) {
    const hor = dx !== 0, a = hor ? P.x : P.y, o = hor ? P.y : P.x, lane = Math.round(o), d = hor ? dx : dy, c = Math.round(a), ahead = (a - c) * d, f = (l, k) => hor ? this.freeP(k, l) : this.freeP(l, k); let na = a, no = o; const off = o - lane;
    if (ahead < -1e-6 || f(lane, c + d)) { na = a + d * s; if (!f(lane, c + d) && (na - c) * d > 0) na = c; no = o - clamp(off, -s * 1.2, s * 1.2); }
    else { const side = Math.sign(off); if (Math.abs(off) > .08 && f(lane + side, c) && f(lane + side, c + d)) no = o + side * s; else { no = o - clamp(off, -s, s); na = c; } }
    const m = Math.abs(na - a) + Math.abs(no - o); if (hor) { P.x = na; P.y = no; } else { P.y = na; P.x = no; } return m;
  }
  bump(d) { const [dx, dy] = D4[d], P = this.P, b = this.bombAt(Math.round(P.x) + dx, Math.round(P.y) + dy); if (b && !b.pass && !b.sx && !b.sy && (has(this.R, 'toes') || has(this.R, 'marble'))) { b.sx = dx; b.sy = dy; b.kicked = 1; this.fx.sfx('kick'); this.fx.dust(b.x, b.y); } }
  shells(dt) {
    const Q = this.Q, R = this.R; let re = 0; for (const b of [...Q.bombs]) {
      b.an += dt; if (b.held) { b.t = Math.max(.7, b.t - dt * .5); continue; } if (b.fly) { const f = b.fly; f.t += dt; const k = Math.min(1, f.t / f.d); b.x = f.x0 + (f.x1 - f.x0) * k; b.y = f.y0 + (f.y1 - f.y0) * k; b.z = Math.sin(k * Math.PI) * 1.1; if (k === 1) { b.fly = null; b.z = 0; re = 1; this.fx.dust(b.x, b.y); } continue; }
      const cx = Math.round(b.x), cy = Math.round(b.y), fl = this.in(cx, cy) ? Q.floor[this.i(cx, cy)] : 0; if (fl === F.HOLE || fl === F.WATER) { Q.bombs.splice(Q.bombs.indexOf(b), 1); this.fx.fizzle(cx, cy, fl); re = 1; continue; }
      if (!b.sx && !b.sy && fl >= F.BR && fl <= F.BD) { const [a, c] = [[1, 0], [-1, 0], [0, -1], [0, 1]][fl - F.BR]; if (this.roll(cx + a, cy + c, b)) { b.x += a * 1.7 * dt; b.y += c * 1.7 * dt; if (a) b.y += clamp(cy - b.y, -dt, dt); else b.x += clamp(cx - b.x, -dt, dt); if (Math.round(b.x) !== cx || Math.round(b.y) !== cy) re = 1; } else { b.x += clamp(cx - b.x, -dt * 2, dt * 2); b.y += clamp(cy - b.y, -dt * 2, dt * 2); } }
      if (b.sx || b.sy) { const ahead = (b.x - cx) * b.sx + (b.y - cy) * b.sy; if (ahead >= 0 && !this.roll(cx + b.sx, cy + b.sy, b)) { b.x = cx; b.y = cy; b.sx = b.sy = 0; this.fx.sfx('thud'); const e = Q.foes.find(e => Math.abs(e.x - cx) < 1.3 && Math.abs(e.y - cy) < 1.3); if (e && has(R, 'marble')) e.stun = Math.max(e.stun, e.boss ? .4 : 1.2); } else { b.x += b.sx * 8 * dt; b.y += b.sy * 8 * dt; } if (Math.round(b.x) !== cx || Math.round(b.y) !== cy) re = 1; }
      if (!b.foe) { const L = R.powders.hush || 0; if (L && b.t < .8) { const rad = 1.8 + L * .8; for (const e of Q.foes) { const dx = b.x - e.x, dy = b.y - e.y, d = Math.hypot(dx, dy); if (d < rad && d > .3 && !e.boss) { const s = Math.min(d, dt * 3.4); const nx = e.x + dx / d * s, ny = e.y + dy / d * s, X = Math.round(nx), Y = Math.round(ny); if (this.in(X, Y) && (e.fly || !Q.obj[this.i(X, Y)] || e.ghost)) { e.x = nx; e.y = ny; e.c = e.tc = X; e.r = e.tr = Y; } if (recipe(R, 'frost', 'hush')) this.freeze(e, .9); } } }
        if (recipe(R, 'spark', 'hush') && (b.zap -= dt) <= 0) { b.zap = .5; let best = null, bd = 3; for (const e of Q.foes) { const d = Math.hypot(e.x - b.x, e.y - b.y); if (d < bd && !(e.inv > 0)) { bd = d; best = e; } } if (best) { this.fx.arc(b.x, b.y, best.x, best.y); this.hit(best, damage(R) * .25, { kind: 'spark' }); } }
        if (has(R, 'snapcap') && b.t > .08 && Q.foes.some(e => !(e.inv > 0) && Math.hypot(e.x - b.x, e.y - b.y) < .75 + (e.boss ? e.size * .6 : 0))) b.t = .08; }
      b.t -= dt; if (b.t <= 0) { this.explode(b, b.chain || 1); re = 0; this.dirty = 1; }
    } if (re) this.dirty = 1;
  }
  roll(x, y, b) { if (!this.in(x, y) || this.Q.obj[this.i(x, y)]) return false; const o = this.bombAt(x, y); if (o && o !== b) return false; if (Math.round(this.P.x) === x && Math.round(this.P.y) === y) return false; return !this.Q.foes.some(e => !e.fly && Math.abs(e.x - x) < .6 && Math.abs(e.y - y) < .6); }
  fires(dt) {
    const Q = this.Q, R = this.R, P = this.P; for (const f of Q.flames) {
      const was = f.t; f.t += dt; if (f.t < 0) continue; if (was < 0 || !f.on) { f.on = 1; const i = this.i(f.x, f.y); if (Q.obj[i] >= O.SOFT && Q.obj[i] <= O.WAX) { this.crate(f.x, f.y); f.stop = 1; } if (Q.floor[i] === F.FUSE) { Q.floor[i] = 0; this.later(.05, () => { for (const [a, b] of D4) if (this.in(f.x + a, f.y + b) && Q.floor[this.i(f.x + a, f.y + b)] === F.FUSE) this.burst([[f.x + a, f.y + b, 0]], { ...f.ex, hit: new Set(), own: f.ex.own, x: f.x, y: f.y }); }); } const b = this.bombAt(f.x, f.y); if (b && !b.lit) { b.lit = 1; b.t = Math.min(b.t, .07); b.chain = f.ex.own ? f.ex.chain + 1 : 1; } if (Q.over[i] > 0) Q.over[i] = 0; this.fx.flame(f); }
      if (f.t < f.life * .85) { for (const e of [...Q.foes]) { if (f.ex.hit.has(e.u) || e.gone) continue; const R0 = e.boss ? e.size + .35 : .62; if (Math.abs(e.x - f.x) < R0 && Math.abs(e.y - (e.hy || 0) - f.y) < R0 && (e.z || 0) < 1.4) { f.ex.hit.add(e.u); if (f.ex.own) this.hit(e, f.ex.dmg, { kind: 'blast', ex: f.ex, d: f.d }); else if (f.ex.col !== 'foe' || e.boss !== 1) this.hit(e, this.S * 8, { kind: 'blast', ex: { ...f.ex, foe: 1, group: null } }); } } }
      if (f.t < Math.max(.22, f.life * .8) && !f.ex.noself && Math.abs(P.x - f.x) < .56 && Math.abs(P.y - f.y) < .56) this.hurt(1, f.ex.own ? 'own' : 'blast');
    } Q.flames = Q.flames.filter(f => f.t < f.life);
    for (const z of Q.zones) { if ((z.delay -= dt) > 0) continue; z.t -= dt; z.tick -= dt; if (z.kind === 'fire' || z.kind === 'gas') { if (z.tick <= 0) { z.tick = .4; for (const e of [...Q.foes]) if (Math.abs(e.x - z.x) < .6 + (e.boss ? e.size * .6 : 0) && Math.abs(e.y - z.y) < .6 + (e.boss ? e.size * .6 : 0) && !(e.inv > 0) && (e.zoneT || 0) < this.time) { e.zoneT = this.time + .35; this.hit(e, z.dmg, { kind: z.kind === 'gas' ? 'poison' : 'burn' }); } } } else if (z.kind === 'efire' && z.t > .15 && Math.abs(P.x - z.x) < .42 && Math.abs(P.y - z.y) < .42) this.hurt(1, 'fire'); } Q.zones = Q.zones.filter(z => z.t > 0);
    for (let i = 0; i < Q.floor.length; i++) if (Q.floor[i] === F.VENT) { const p = (Q.t + (i * 7 % 5) * .9) % 4.5; if (p > 3.5 && p - dt <= 3.5) { const x = i % Q.w, y = i / Q.w | 0; if (!Q.clear) this.strike([[x, y]], 'ember'); } }
  }
  status(e, dt) { if (e.flash > 0) e.flash -= dt; if (e.frz > 0) { e.frz -= dt; } if (e.stun > 0) e.stun -= dt; const R = this.R; if (e.psn > 0) { e.pt -= dt; e.bt2 = (e.bt2 || 0) - dt; if (e.bt2 <= 0) { e.bt2 = .5; this.hit(e, damage(R) * .055 * Math.min(12, e.psn), { kind: 'poison' }); } if (e.pt <= 0) e.psn = 0; } if (e.burn > 0 && !e.gone) { e.burn -= dt; e.bt -= dt; if (e.bt <= 0) { e.bt = .5; this.hit(e, damage(R) * (.05 + .04 * (R.powders.ember || 0)), { kind: 'burn' }); } } if (e.elite === 'mending' && !e.gone && e.hp < e.max) e.hp = Math.min(e.max, e.hp + e.max * .035 * dt); }
  shotsStep(dt) {
    const Q = this.Q, P = this.P, R = this.R; for (const s of Q.shots) {
      s.an += dt * 8; s.life -= dt; if (s.home) { let best = null, bd = 9; for (const e of Q.foes) { const d = Math.hypot(e.x - s.x, e.y - s.y); if (d < bd && !(e.inv > 0) && !(s.seen && s.seen.has(e.u))) { bd = d; best = e; } } if (best) { const a = Math.atan2(best.y - s.y, best.x - s.x), v = 7.5; s.vx += (Math.cos(a) * v - s.vx) * Math.min(1, dt * 6); s.vy += (Math.sin(a) * v - s.vy) * Math.min(1, dt * 6); } }
      s.x += s.vx * dt; s.y += s.vy * dt; const x = Math.round(s.x), y = Math.round(s.y); if (!this.in(x, y)) { s.life = 0; continue; } const o = Q.obj[this.i(x, y)]; if (o && !s.thru) { if (s.crates && (o === O.SOFT || o === O.KEG)) this.crate(x, y); s.life = 0; this.fx.spark(s.x, s.y, s.kind); continue; }
      if (s.own) { for (const e of Q.foes) if (Math.hypot(e.x - s.x, e.y - s.y) < s.r + .4 + (e.boss ? e.size * .7 : 0) && !(e.inv > 0) && !(s.seen && s.seen.has(e.u))) { (s.seen ||= new Set()).add(e.u); this.hit(e, s.dmg, { kind: 'dart', ex: s.ex }); if (s.kind === 'confetti' && recipe(R, 'gold', 'confetti') && (R.tick = (R.tick || 0) + 1) % 4 === 0) this.drop(s.x, s.y, 'coin'); if (s.hot && !o) this.zone(x, y, 'fire', 1.6, damage(R) * .16); if (!s.pierce) { s.life = 0; break; } } }
      else if (Math.hypot(P.x - s.x, P.y - s.y) < s.r + .24 && !P.hop) { if (has(R, 'mirror') && !s.mir && rnd() < .5) { s.own = 1; s.vx *= -1.3; s.vy *= -1.3; s.dmg = damage(R); s.life = 2; this.fx.sfx('tink'); } else { s.mir = 1; if (P.inv <= 0) { if (s.sticky) { P.tape = 1; Q.over[this.i(x, y)] = 5; } this.hurt(1, s.kind); } s.life = 0; } }
      if (s.life <= 0 && s.onEnd) s.onEnd(s);
    } Q.shots = Q.shots.filter(s => s.life > 0);
  }
  picks(dt) {
    const Q = this.Q, P = this.P, R = this.R; for (const p of Q.picks) { p.t += dt; p.an += dt * 8; if (p.z > 0 || p.vz > 0) { p.vz -= 14 * dt; p.z = Math.max(0, p.z + p.vz * dt); if (p.z <= 0) { p.vz = p.vz < -2 ? -p.vz * .4 : 0; } } p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= Math.pow(.05, dt); p.vy *= Math.pow(.05, dt); p.x = clamp(p.x, -.2, Q.w - .8); p.y = clamp(p.y, -.2, Q.h - .8); const d = Math.hypot(P.x - p.x, P.y - p.y), m = Q.clear && p.t > .7 || has(R, 'horseshoe') && d < 5 || d < 1.1 && p.kind === 'coin'; if (m && p.t > .25 && !this.dead) { const v = Math.min(16, 5 + p.t * 5) * dt; p.x += (P.x - p.x) / Math.max(d, .01) * Math.min(v, d); p.y += (P.y - p.y) / Math.max(d, .01) * Math.min(v, d); }
      if (d < .55 && p.t > .2 && !this.dead) { p.got = 1; if (p.kind === 'coin') { R.coins++; R.got = (R.got || 0) + 1; this.fx.coin(p.x, p.y); if (R.coins >= 150) this.fx.event('feat', 'rich'); } else if (p.kind === 'heart') { if (heal(R, 1)) this.fx.heal(P.x, P.y); else R.coins += 3; } else { if (p.kind === 'up.shell') R.tmpShell = (R.tmpShell || 0) + 1; else if (p.kind === 'up.star') { R.tmpArm = (R.tmpArm || 0) + 1; } else R.tmpSpd = (R.tmpSpd || 0) + 1; this.fx.boost(p.kind, P.x, P.y); } } } Q.picks = Q.picks.filter(p => !p.got);
  }
}
