/* POSEDRIFT race simulation: 60 Hz, no rendering in here. Emits events through race.ev(type, data). */
'use strict';
const DT = 1 / 60, G = 27, VMAX = 37;
const DIFF = [{ sp: .825, rub: .06, agg: .4, gain: .65 }, { sp: .915, rub: .055, agg: .75, gain: .85 }, { sp: .985, rub: .045, agg: 1.2, gain: 1.05 }];
class Racer {
  constructor(i, def, human) {
    const [sp, tn, wt] = def.st; Object.assign(this, { i, def, human, x: 0, y: 0, z: 0, h: 0, v: 0, vy: 0, lx: 0, lz: 0, air: false, hop: false, idx: 0, frac: 0, lat: 0, gy: 0, rmp: 0, slope: 0, lap: 0, prog: 0, rank: i + 1,
      drift: 0, dq: 0, tier: 0, steerV: 0, boost: 0, spin: 0, inv: 0, nerve: human ? 1 : .6, strike: 0, pose: 0, poseN: 0, airT: 0, poseId: 'a', heavy: 0, giant: 0, rail: null, fin: 0, cool: 0, stun: 0, wall: 0, stopFree: false, draft: 0, launch: 0,
      top: 1 + (sp - 3) * .012, turn: 1 + (tn - 3) * .06, wt: 1 + (wt - 3) * .18, acc: 1 + (3 - wt) * .06, off: (Math.random() - .5) * 5, offT: 0, ultW: 0, mul: 1, scale: 1 });
    this.p = { x: 0, y: 0, z: 0, h: 0 };
  }
  get frozen() { return this.spin > 0; }
}
class Race {
  constructor(track, defs, me, diff, laps, ev) { this.t = track; this.D = DIFF[diff]; this.laps = laps; this.ev = ev || (() => { }); this.time = 0; this.wt = 0; this.count = 3.6; this.stop = null; this.rings = []; this.roses = []; this.over = false; this.k = defs.map((d, i) => new Racer(i, d, i === me)); this.me = me >= 0 ? this.k[me] : null; this.grid(); }
  grid() { const t = this.t; this.k.forEach((k, n) => { const slot = k.human ? 5 : n < this.me?.i ? (n >= 5 ? n + 1 : n) : (n - 1 >= 5 ? n : n - 1), back = 4 + slot * 3.6, i = (t.N - Math.round(back / t.seg)) % t.N, l = slot % 2 ? 3.4 : -3.4; k.idx = i; k.x = t.x[i] + t.rx[i] * l; k.z = t.z[i] + t.rz[i] * l; k.h = t.h[i]; k.lap = -1; t.locate(k); k.y = k.gy; k.prog = k.lap * t.N + k.idx + k.frac; k.p = { x: k.x, y: k.y, z: k.z, h: k.h }; }); this.sort(); }
  sort() { const o = this.order = [...this.k].sort((a, b) => (a.fin && b.fin) ? a.fin - b.fin : a.fin ? -1 : b.fin ? 1 : b.prog - a.prog); o.forEach((k, i) => k.rank = i + 1); }
  gain(k, n) { const back = .8 + k.rank * .07; k.nerve = Math.min(3, k.nerve + n * back * (k.human ? 1 : this.D.gain)); }
  step(input) {
    const dt = DT; this.k.forEach(k => { const p = k.p; p.x = k.x; p.y = k.y; p.z = k.z; p.h = k.h; });
    if (this.count > 0) { const a = Math.ceil(this.count - .6); this.count -= dt; const b = Math.ceil(this.count - .6); if (b !== a) this.ev('count', b); if (this.count <= .6 && !this.go) { this.go = true; this.k.forEach(k => { if (!k.human && Math.random() < this.D.agg * .5) k.boost = .8; }); } if (!this.go) { if (input.pose) this.early = this.count; return; } }
    if (this.go && !this.goDone) { this.goDone = true; if (this.early && this.early < .95 && this.me) { this.me.boost = 1.3; this.ev('launch', this.me); } }
    this.time += dt; const S = this.stop; if (S) { S.t -= dt; if (S.t <= 0) { this.stop = null; this.k.forEach(k => k.stopFree = false); this.ev('unstop'); } } else { this.wt += dt; this.t.hazStep(this.wt, dt); this.fx(dt); }
    for (const k of this.k) {
      if (S && S.by !== k && !k.stopFree) { if ((k.human ? input.strike : k.nerve > 1.4 && Math.random() < .004 * this.D.agg) && k.nerve >= 1) { k.nerve -= 1; k.stopFree = true; this.ev('free', k); if (k.human) input.strike = false; } else continue; }
      this.move(k, k.human && !k.fin ? input : this.brain(k, dt), dt);
    }
    this.collide(); this.sort();
    if (!this.over && this.me && this.me.fin) { this.over = true; this.ev('over'); }
  }
  move(k, I, dt) {
    const t = this.t; for (const n of ['boost', 'inv', 'strike', 'heavy', 'giant', 'cool', 'wall', 'stun', 'launch']) if (k[n] > 0) k[n] -= dt;
    k.scale += ((k.giant > 0 ? 2.3 : 1) - k.scale) * Math.min(1, dt * 7);
    if (k.rail) return this.railMove(k, dt);
    if (k.spin > 0) { k.spin -= dt; if (k.spin <= 0) { k.inv = 1.6; } }
    /* phantom inputs */
    if (I.strike && k.nerve >= 1 && k.strike <= 0 && k.spin <= 0) { k.nerve -= 1; k.strike = .9; this.ev('strike', k); }
    if (I.ult && k.nerve >= 3 && k.spin <= 0 && !this.stop) { k.nerve = 0; this.ult(k); }
    if (k.strike > 0) this.strikeHit(k);
    /* speed */
    const offr = Math.abs(k.lat) > t.d.w + .3 && !k.air, st = k.spin > 0 ? 0 : clamp(I.steer, -1, 1); k.steerV += (st - k.steerV) * Math.min(1, dt * 11);
    let mx = VMAX * k.top * k.mul; if (k.boost > 0) mx *= 1.36; else if (offr) mx *= .6; if (k.heavy > 0) mx *= .58; if (k.giant > 0) mx *= 1.12; if (k.draft > .3) mx *= 1.06; if (k.spin > 0) mx = 6; if (k.stun > 0) mx *= .7; if (I.brake) mx = -6;
    mx -= Math.abs(k.steerV) * (k.drift ? 1.5 : 3); mx *= 1 - clamp(k.slope, -.25, .25) * .22;
    if (k.v < mx) k.v += Math.min(mx - k.v, (k.boost > 0 ? 62 : 21 * k.acc * (1 - .55 * Math.max(0, k.v) / VMAX)) * dt); else k.v -= Math.min(k.v - mx, (offr ? 34 : I.brake ? 42 : k.spin > 0 ? 40 : 15) * dt);
    /* drift + hop */
    if (I.driftDown && !k.air && k.spin <= 0 && k.heavy <= 0) { k.vy = 5.2; k.air = true; k.hop = true; k.airT = 0; this.ev('hop', k); }
    if (I.drift && !k.drift && k.spin <= 0 && (!k.air || k.hop) && Math.abs(k.steerV) > .3 && k.v > 15) { k.drift = Math.sign(k.steerV); k.dq = 0; k.tier = 0; }
    if (k.drift) {
      const release = !I.drift; if (release || k.v < 12 || k.spin > 0 || (offr && k.boost <= 0)) { if (release && k.tier) { k.boost = Math.max(k.boost, [0, .55, 1.05, 1.7][k.tier]); this.gain(k, [0, .1, .2, .34][k.tier]); this.ev('turbo', k); } k.drift = 0; k.dq = 0; k.tier = 0; }
      else if (!k.air) { k.dq += dt * (.75 + .5 * Math.max(0, k.steerV * k.drift)); const T = k.dq > 2.7 ? 3 : k.dq > 1.6 ? 2 : k.dq > .7 ? 1 : 0; if (T !== k.tier) { k.tier = T; this.ev('tier', k); } this.gain(k, dt * .15); }
    }
    let w; if (k.drift) w = k.drift * (1.0 + .82 * k.steerV * k.drift); else w = k.steerV * 1.22; w *= k.turn * clamp(k.v / 14, -.6, 1) * (k.v > VMAX ? VMAX / k.v * .5 + .5 : 1) * (k.air ? .45 : 1); k.h += w * dt;
    const fx = Math.sin(k.h), fz = -Math.cos(k.h), slip = k.drift && !k.air ? -k.drift * k.v * .1 : 0; k.x += (fx * k.v + Math.cos(k.h) * slip + k.lx) * dt; k.z += (fz * k.v + Math.sin(k.h) * slip + k.lz) * dt; const dc = Math.exp(-dt * 4.5); k.lx *= dc; k.lz *= dc;
    /* ground */
    const r0 = k.rmp, i0 = k.idx; t.locate(k); this.lapCheck(k, i0);
    if (!k.air) {
      if (r0 > .55 && k.rmp === 0 && k.v > 12) { k.air = true; k.hop = false; k.airT = 0; k.vy = 9.5 + k.v * .09; k.poseN = 0; this.ev('jump', k); }
      else { const i = k.idx, N = t.N, d2 = (t.slope[(i + 3) % N] - t.slope[(i + N - 1) % N]) / (4 * t.seg); if (d2 * k.v * k.v < -G * 1.5 && k.v > 30) { k.air = true; k.hop = false; k.airT = 0; k.vy = t.slope[i] * k.v + 1.5; k.poseN = 0; } else { k.y = k.gy; k.vy = 0; } }
    }
    if (k.air) {
      k.airT += dt; k.vy -= G * (k.heavy > 0 ? 1.8 : 1) * dt; k.y += k.vy * dt;
      if (I.pose && !k.hop && k.pose <= 0 && k.spin <= 0) { k.pose = .46; k.poseId = 'abcde'[Math.random() * 5 | 0]; this.ev('pose', k); }
      if (k.pose > 0) { k.pose -= dt; if (k.pose <= 0) { k.poseN++; this.gain(k, .34); this.ev('posed', k); } }
      if (k.y <= k.gy) { k.y = k.gy; k.air = false; if (!k.hop) { if (k.pose > .16) { k.pose = 0; k.v *= .72; k.stun = .8; k.poseN = 0; this.ev('stumble', k); } else { if (k.pose > 0) { k.pose = 0; k.poseN++; this.gain(k, .34); } if (k.poseN) { k.boost = Math.max(k.boost, .5 + .5 * k.poseN); this.ev('land', k); } else this.ev('thud', k); } } k.hop = false; k.vy = 0; }
    }
    /* walls */
    const lim = t.lim - 1.05; if (Math.abs(k.lat) > lim) { const s = Math.sign(k.lat), o = Math.abs(k.lat) - lim, i = k.idx; k.x -= t.rx[i] * s * o; k.z -= t.rz[i] * s * o; k.lat = s * lim; const a = angDiff(k.h, t.h[i]); if (a * s > 0 || k.wall <= 0) { k.h -= clamp(a, -1, 1) * Math.min(1, dt * 9); if (k.wall <= 0 && Math.abs(a) > .12) { k.v *= 1 - Math.min(.45, Math.abs(Math.sin(a)) * .75); k.wall = .35; if (k.drift && k.drift === s) { k.drift = 0; k.tier = 0; k.dq = 0; } this.ev('wall', k); } } }
    /* pickups */
    if (!k.air || k.y - k.gy < 2) {
      for (const o of t.drops) if (o.off <= 0) { const dx = o.x - k.x, dz = o.z - k.z; if (dx * dx + dz * dz < 4.6 * k.scale) { o.off = 7; this.gain(k, .13); this.ev('drop', k); } }
      for (const p of t.pads) { const di = (k.idx - p.i + t.N + 2) % t.N; if (di < 4 && Math.abs(k.lat - p.l) < 2.5 && k.boost < .8) { k.boost = 1.0; this.ev('pad', k); } }
      for (const h of t.haz) if (h.dead <= 0) { const dx = h.x - k.x, dz = h.z - k.z; if (dx * dx + dz * dz < (k.strike > 0 ? 30 : 4) * k.scale) { if (k.strike > 0 || k.giant > 0) { h.dead = 6; this.gain(k, .3); k.boost = Math.max(k.boost, .7); this.ev('smash', { k, h }); } else if (k.inv <= 0) { h.dead = 4; this.hit(k, null, 'haz'); } } }
    }
    /* slipstream */
    let dr = 0; for (const o of this.k) if (o !== k) { const dx = o.x - k.x, dz = o.z - k.z, f = dx * fx + dz * fz, s = dx * -fz + dz * fx; if (f > 3 && f < 15 && Math.abs(s) < 1.8 && Math.abs(o.y - k.y) < 3) dr = 1; } k.draft = clamp(k.draft + (dr ? dt * 1.2 : -dt * 3), 0, 1); if (k.draft > .3) this.gain(k, dt * .1);
    if (I.driftDown !== undefined) { I.driftDown = I.pose = I.strike = I.ult = false; }
  }
  lapCheck(k, i0) {
    const N = this.t.N; if (i0 > N * .7 && k.idx < N * .3) { k.lap++; if (k.lap > 0) { k.lapT = this.time - (k.lapS || 0); k.best = Math.min(k.best || 1e9, k.lapT); } k.lapS = this.time; if (k.lap >= this.laps && !k.fin) { k.fin = this.time; this.ev('finish', k); } else if (k.lap > 0) this.ev('lap', k); } else if (i0 < N * .3 && k.idx > N * .7) k.lap--;
    k.prog = k.lap * N + k.idx + k.frac;
  }
  railMove(k, dt) {
    const t = this.t, r = k.rail, N = t.N; r.t -= dt; r.s += 74 * dt; const f = r.s / t.seg, i = Math.floor(f) % N, u = f - Math.floor(f), j = (i + 1) % N; k.lat = lerp(k.lat, r.lat ? r.lat() : 0, dt * 3.5); const i0 = k.idx;
    k.x = lerp(t.x[i], t.x[j], u) + t.rx[i] * k.lat; k.z = lerp(t.z[i], t.z[j], u) + t.rz[i] * k.lat; k.h += angDiff(t.h[i], k.h) * Math.min(1, dt * 12); k.idx = i; const l = k.lat; t.locate(k); k.lat = l; this.lapCheck(k, i0); k.y = lerp(k.y, k.gy + 1.4, dt * 9); k.v = 52; k.air = true; k.hop = true; k.vy = 0; k.drift = 0;
    if (r.to && (k.prog > r.to.prog - 1.5)) { if (r.to.inv <= 0 && r.to.strike <= 0) { r.to.stun = 1.4; r.to.v *= .7; } r.t = 0; } if (r.t <= 0) { k.rail = null; k.boost = 1.5; k.inv = .8; this.ev('whip', k); }
  }
  strikeHit(k) {
    const fx = Math.sin(k.h), fz = -Math.cos(k.h); for (const o of this.k) {
      if (o === k || o.spin > 0 || o.fin) continue; const dx = o.x - k.x, dz = o.z - k.z, f = dx * fx + dz * fz, s = Math.abs(dx * -fz + dz * fx); if (Math.abs(o.y - k.y) > 5) continue;
      if ((f > -1 && f < 15 && s < 2.6 + f * .13) || (f <= -1 && f > -7 && s < 2.8)) {
        if (o.strike > 0) { const q = Math.sign(dx * -fz + dz * fx) || 1; k.strike = o.strike = 0; k.lx += fz * q * 11; k.lz -= fx * q * 11; o.lx -= fz * q * 11; o.lz += fx * q * 11; k.boost = o.boost = Math.max(.7, k.boost); this.gain(k, .4); this.gain(o, .4); this.ev('clash', { a: k, b: o }); return; }
        if (o.inv <= 0 && o.giant <= 0) { this.hit(o, k, 'strike'); k.boost = Math.max(k.boost, .8); this.gain(k, .25); }
      }
    } for (const r of this.roses) if (r.to === k && Math.hypot(r.x - k.x, r.z - k.z) < 9) { r.dead = true; this.gain(k, .3); this.ev('parry', k); }
  }
  hit(o, by, how) { if (o.inv > 0 || o.spin > 0) return false; if (how !== 'haz' && (o.strike > 0 || o.giant > 0)) { this.gain(o, .3); this.ev('parry', o); return false; } o.spin = how === 'haz' ? .8 : 1.05; o.v *= .45; o.drift = 0; o.tier = 0; o.boost = 0; o.pose = 0; if (!o.air) { o.air = true; o.hop = true; o.vy = 6; } o.nerve = Math.max(0, o.nerve - .25); this.ev('hit', { o, by, how }); return true; }
  ahead(k, n = 1) { const a = this.order.filter(o => !o.fin && o.prog > k.prog).reverse(); return a[Math.min(n, a.length) - 1]; }
  ult(k) {
    const N = this.t.N; this.ev('ult', k); switch (k.def.ph) {
      case 'Halftime': this.stop = { by: k, t: k.human ? 3.4 : 1.9 }; k.boost = 1.2; break;
      case 'Loud Parade': this.rings.push({ by: k, x: k.x, y: k.y, z: k.z, r: 2, seen: new Set([k]) }); k.boost = 1; break;
      case 'Long Thread': { const a = this.ahead(k, 2); k.rail = { s: (k.idx + k.frac + N) % N * this.t.seg, t: 2.1, to: a && a.prog - k.prog < 90 ? a : null, lat: a ? () => clamp(a.lat + (a.lat > 0 ? -3 : 3), -7, 7) : null }; break; }
      case 'Heavy Weather': this.k.forEach(o => { if (o !== k && o.prog > k.prog && o.prog - k.prog < 130 && !o.fin) { if (o.strike > 0) this.ev('parry', o); else { o.heavy = 3.8; this.ev('heavy', o); } } }); k.boost = 1.1; break;
      case 'Trading Places': { const o = this.ahead(k, 2); if (o && o.prog - k.prog < 260 && !o.rail) { for (const f of ['x', 'y', 'z', 'h', 'v', 'idx', 'frac', 'lat', 'gy', 'rmp', 'lap', 'prog', 'air', 'vy']) { const q = k[f]; k[f] = o[f]; o[f] = q; } k.p = { x: k.x, y: k.y, z: k.z, h: k.h }; o.p = { x: o.x, y: o.y, z: o.z, h: o.h }; k.inv = 1; o.stun = .6; k.boost = 1.2; k.v = Math.max(k.v, 34); this.ev('swap', { k, o }); } else k.boost = 2.4; break; }
      case 'Big Talk': k.giant = 6; k.boost = .6; break;
      case 'Jump Cut': { const n = Math.round((k.human ? 58 : 46) / this.t.seg), i = (k.idx + n) % N, i0 = k.idx, t = this.t; const o = { x: k.x, y: k.y, z: k.z }; k.lat = clamp(k.lat, -6, 6); k.x = t.x[i] + t.rx[i] * k.lat; k.z = t.z[i] + t.rz[i] * k.lat; k.h = t.h[i]; k.idx = i; t.locate(k); k.y = k.gy; k.air = false; if (i0 > N * .6 && k.idx < N * .4) this.lapCheck(k, N - 1); else this.lapCheck(k, k.idx); k.p = { x: k.x, y: k.y, z: k.z, h: k.h }; k.inv = 1; k.boost = 1; this.ev('cut', { k, o }); break; }
      default: { const L = this.order.filter(o => !o.fin && o.prog > k.prog).reverse(); if (!L.length) L.push(...this.order.filter(o => o !== k && !o.fin)); L.slice(0, 3).forEach((o, i) => this.roses.push({ by: k, to: o, x: k.x + (i - 1) * 2, y: k.y + 2, z: k.z, t: 5, v: 40, d: i * .12 })); k.boost = .8; }
    }
  }
  fx(dt) {
    for (const r of this.rings) { r.r += dt * 62; for (const o of this.k) if (!r.seen.has(o) && Math.hypot(o.x - r.x, o.z - r.z) < r.r && Math.abs(o.y - r.y) < 9) { r.seen.add(o); this.hit(o, r.by, 'ring'); } } this.rings = this.rings.filter(r => r.r < 46);
    for (const r of this.roses) { r.t -= dt; if ((r.d -= dt) > 0) continue; r.v += 26 * dt; const o = r.to, dx = o.x - r.x, dy = o.y + 1 - r.y, dz = o.z - r.z, l = Math.hypot(dx, dy, dz) || 1, m = Math.min(l, r.v * dt); r.x += dx / l * m; r.y += dy / l * m; r.z += dz / l * m; if (l < 2) { r.dead = true; this.hit(o, r.by, 'rose'); } } this.roses = this.roses.filter(r => !r.dead && r.t > 0);
  }
  collide() {
    const K = this.k; for (let i = 0; i < K.length; i++) for (let j = i + 1; j < K.length; j++) {
      const a = K[i], b = K[j]; if (a.rail || b.rail || Math.abs(a.y - b.y) > 2.4) continue; const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || .01, R = 1.12 * (a.scale + b.scale); if (l > R) continue;
      if (a.giant > 0 && b.giant <= 0) this.hit(b, a, 'giant'); else if (b.giant > 0 && a.giant <= 0) this.hit(a, b, 'giant');
      const nx = dx / l, nz = dz / l, o = R - l, wa = b.wt / (a.wt + b.wt), wb = 1 - wa; if (this.stop) continue; a.x -= nx * o * wa; a.z -= nz * o * wa; b.x += nx * o * wb; b.z += nz * o * wb; const p = 5; a.lx -= nx * p * wa; a.lz -= nz * p * wa; b.lx += nx * p * wb; b.lz += nz * p * wb; if ((a.human || b.human) && a.cool <= 0 && b.cool <= 0) { a.cool = b.cool = .4; this.ev('bump', a); }
    }
  }
  brain(k, dt) {
    const t = this.t, N = t.N, D = this.D, look = 5 + k.v * .24 | 0, i = (k.idx + look) % N; let c = 0; for (let q = 4; q < 26; q += 3) c += t.curv[(k.idx + q) % N]; c /= 8;
    k.offT -= dt; if (k.offT <= 0) { k.offT = 1.5 + Math.random() * 2.5; k.off = (Math.random() - .5) * 8; }
    let L = clamp(c * 260, -t.d.w * .62, t.d.w * .62) + k.off * .55;
    for (const h of t.haz) { const d = (h.i - k.idx + N) % N; if (d < 22 && h.dead <= 0 && Math.abs(h.l - L) < 3.4) L = h.l > 0 ? h.l - 5 : h.l + 5; }
    if (k.strike <= 0) for (const o of this.k) if (o !== k) { const d = o.prog - k.prog; if (d > 0 && d < 6 && Math.abs(o.lat - k.lat) < 2.4 && o.v < k.v + 2) L = o.lat + (o.lat > 0 ? -3.4 : 3.4); }
    const m = t.d.w - 1.6; L = clamp(L, -m, m); const tx = t.x[i] + t.rx[i] * L - k.x, tz = t.z[i] + t.rz[i] * L - k.z, want = Math.atan2(tx, -tz), a = angDiff(want, k.h);
    const I = { steer: clamp(a * 3.4, -1, 1), drift: false, driftDown: false, pose: false, strike: false, ult: false, brake: false };
    if (k.drift) { const w = clamp(a * 3.6 * k.drift, -.3, 1.9); I.steer = clamp((w - 1) / .82, -1, 1) * k.drift; I.drift = w > .12 || (k.tier < 1 && k.dq > .4 && a * k.drift > -.12); } else if (Math.abs(c) > .011 && Math.abs(a) > .1 && k.v > 28 && !k.air && Math.abs(k.lat) < t.d.w - 1 && Math.random() < .12) { I.drift = I.driftDown = true; I.steer = Math.sign(c); }
    if (k.air && k.hop && !k.drift && Math.abs(c) > .011) I.drift = true;
    if (k.air && !k.hop && k.airT > .1 && k.airT < .42 && k.pose <= 0 && Math.random() < .06 * D.agg) I.pose = true;
    const lead = this.me ? k.prog - this.me.prog : 0; k.mul = D.sp + clamp(-lead / 160, -1, 1) * D.rub - k.rank * .003 + ((k.i * 37) % 8 - 3.5) * .0025; if (k.fin) k.mul = .8;
    if (k.fin) return I;
    if (k.nerve >= 3) { k.ultW -= dt; if (k.ultW <= 0) { const p = k.def.ph, near = this.k.some(o => o !== k && Math.abs(o.prog - k.prog) < 14), front = k.rank > 1; if ((p === 'Loud Parade' ? near : p === 'Heavy Weather' || p === 'Trading Places' || p === 'Rosewater' ? front : true) && this.time > 8) { I.ult = true; k.ultW = 3 + Math.random() * 5; } } }
    else { k.ultW = 1 + Math.random() * 5; if (k.nerve >= 1 && k.strike <= 0 && this.time > 5) for (const o of this.k) if (o !== k && o.spin <= 0 && o.inv <= 0) { const d = o.prog - k.prog; if (d > 0 && d < 6 && Math.abs(o.lat - k.lat) < 2.6 && Math.random() < .014 * D.agg) I.strike = true; if (o.strike > .5 && Math.abs(d) < 8 && Math.random() < .02 * D.agg) I.strike = true; } for (const r of this.roses) if (r.to === k && r.d <= 0 && Math.hypot(r.x - k.x, r.z - k.z) < 9 && Math.random() < .05 * D.agg) I.strike = true; }
    return I;
  }
}
