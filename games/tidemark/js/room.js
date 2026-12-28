// One table: who sits where, class pick, map roll, draft, match, rematch. The same code runs in the page (bot games) and on the server (online).
import { TPS, CLASSES, SIDES, MAPS, CARD } from './data.js'; import { Game } from './sim.js'; import { botBans } from './bot.js';
const NAMES = ['Old Marta', 'Fenn', 'Captain Odd', 'Brine', 'Miss Halyard', 'Skerry', 'Jon Dory', 'Wrack', 'Pilot Ina', 'Cuttlejack', 'Salty Ruth', 'Morrow'];
const TIME = { pick: 25, map: 4.6, draft: 30, reveal: 4.2 };
export class Room {
  /** size: 1 or 2 per side. draft: bans on or off. auto: start on its own once somebody waits (quick match). sim: run the match here as referee. */
  constructor({ size = 1, draft = false, level = 2, auto = 0, sim = false, send, rnd = Math.random, times = TIME }) { Object.assign(this, { size, draft, level, auto, sim, send, rnd, times }); this.seats = Array.from({ length: size * 2 }, (_, i) => ({ i, side: i % 2, who: null, name: '', cls: null, ready: false, bans: [], bot: 0, again: false })); this.phase = 'lobby'; this.end = 0; this.host = null; this.now = 0; this.pause = 0; this.game = null; this.mapPick = null; }
  get people() { return this.seats.filter(s => s.who !== null); }
  seat(who) { return this.seats.find(s => s.who === who); }
  join(who, name, side) { if (this.seat(who)) return true; let s; const free = this.phase === 'lobby' || this.phase === 'end' ? this.seats.filter(s => s.who === null) : this.seats.filter(s => s.who === null && s.left === name); s = free.find(s => s.side === side) || free[0]; if (!s) return false; Object.assign(s, { who, name: String(name || 'Player').slice(0, 14), left: null, bot: 0, again: false }); if (this.host === null) this.host = who; if (this.phase === 'play') { this.cmd({ k: 'bot', p: s.i, v: 0 }); this.replay(s); } else this.push(); return true; }
  leave(who) { const s = this.seat(who); if (!s) return; s.left = s.name; s.who = null; if (this.host === who) this.host = this.people[0] ? this.people[0].who : null; if (this.phase === 'play') { s.bot = this.level || 2; this.cmd({ k: 'bot', p: s.i, v: s.bot }); } if (this.phase === 'lobby' || this.phase === 'end') s.ready = false; else { s.bot = this.level || 2; s.name = NAMES[s.i]; if (!s.cls) s.cls = this.any(s.side); s.ready = true; } this.push(); }
  any(side) { return SIDES[side][Math.floor(this.rnd() * 3)]; }
  foes(s) { return this.seats.filter(q => q.side !== s.side); }
  quota(s) { return this.size > 1 ? 1 : 2; } // bans against each opponent
  /** What one player may know right now. */
  view(s) { const open = !['lobby', 'pick'].includes(this.phase), after = !['lobby', 'pick', 'map', 'draft'].includes(this.phase); return { k: 'room', phase: this.phase, size: this.size, draft: this.draft, level: this.level, code: this.code, auto: this.auto, me: s.i, host: s.who === this.host, left: Math.max(0, (this.end - this.now) / 1000), map: open ? this.map : null, seats: this.seats.map(q => ({ i: q.i, side: q.side, name: q.name, here: q.who !== null || q.bot > 0, bot: q.bot, ready: q.ready, again: q.again, cls: open || q.side === s.side ? q.cls : null, bans: after ? q.bans : q.side === s.side || !this.draft ? q.bans : [], mine: q.side === s.side ? null : (q.votes || {})[s.i] || [], ally: after ? null : Object.entries(q.votes || {}).filter(([k]) => +k !== s.i && this.seats[k].side === s.side).flatMap(e => e[1]) })) }; }
  push() { for (const s of this.people) this.send(s.who, this.view(s)); }
  go(phase, sec) { this.phase = phase; this.end = this.now + sec * 1000; this.push(); }
  act(who, m) {
    const s = this.seat(who); if (!s || !m) return;
    if (this.phase === 'lobby') { if (m.k === 'side') { const to = this.seats.find(q => q.side === (m.v ? 1 : 0) && q.who === null); if (to && s.side !== to.side) { to.who = s.who; to.name = s.name; s.who = null; s.name = ''; this.push(); } } if (m.k === 'set' && who === this.host) { if (m.draft !== undefined) this.draft = !!m.draft; if (m.level) this.level = Math.max(1, Math.min(3, m.level | 0)); this.push(); } if (m.k === 'start' && who === this.host) this.begin(); return; }
    if (this.phase === 'pick') { if (m.k === 'cls' && SIDES[s.side].includes(m.v) && !s.ready) { s.cls = m.v; this.push(); } if (m.k === 'ready' && s.cls) { s.ready = true; this.push(); this.check(); } return; }
    if (this.phase === 'draft') { if (m.k === 'ban' && !s.ready) { const f = this.seats[m.p | 0], c = CARD[m.v]; if (!f || f.side === s.side || !c || c.cls !== f.cls) return; f.votes = f.votes || {}; const v = f.votes[s.i] = f.votes[s.i] || [], i = v.indexOf(m.v); if (i >= 0) v.splice(i, 1); else if (!Object.values(f.votes).flat().includes(m.v)) { v.push(m.v); if (v.length > this.quota(s)) v.shift(); } this.push(); } if (m.k === 'ready') { s.ready = true; this.push(); this.check(); } return; }
    if (this.phase === 'play') { if (m.k === 'c' && m.c && typeof m.c === 'object' && m.c.k !== 'bot') { const c = {}; for (const k of ['k', 'c', 'x', 'y', 'id', 'l', 'v']) if (m.c[k] !== undefined) c[k] = k === 'k' ? String(m.c[k]) : Math.max(-20, Math.min(1e7, +m.c[k] || 0)); c.p = s.i; this.cmd(c); } return; }
    if (this.phase === 'end') { if (m.k === 'again') { s.again = true; if (m.swap && this.people.length === 1) this.swapNext = true; this.push(); if (this.people.every(q => q.again)) this.rematch(); } }
  }
  begin() { const names = NAMES.map(n => [this.rnd(), n]).sort((a, b) => a[0] - b[0]).map(n => n[1]); for (const s of this.seats) { if (s.who === null) { s.bot = this.level; s.name = names.pop(); s.cls = this.any(s.side); s.ready = true; } else { s.bot = 0; s.ready = false; if (s.cls && CLASSES[s.cls].side !== s.side) s.cls = null; } s.bans = []; s.votes = {}; s.again = false; } this.go('pick', this.times.pick); }
  rematch() { if (this.swapNext) { this.swapNext = false; for (let i = 0; i < this.seats.length; i += 2) { const a = this.seats[i], b = this.seats[i + 1]; [a.who, b.who] = [b.who, a.who];[a.name, b.name] = [b.name, a.name];[a.cls, b.cls] = [null, null]; } } this.game = null; this.begin(); }
  check() { if (this.seats.every(s => s.ready)) this.end = Math.min(this.end, this.now + 500); }
  cmd(c) { this.queue.push(c); if (!this.sim) return; this.flush(); }
  flush() { const t = this.t; if (this.queue.length) { this.log.push([t, this.queue]); this.out.push([t, this.queue]); this.byTick.set(t, [...(this.byTick.get(t) || []), ...this.queue]); this.queue = []; } }
  replay(s) { this.send(s.who, this.view(s)); this.send(s.who, { ...this.first, me: s.i, log: this.log, t: this.t }); }
  start() { this.seed = Math.floor(this.rnd() * 2 ** 31); this.queue = []; this.out = []; this.log = []; this.byTick = new Map(); this.t = 0; this.t0 = this.now + 600; this.phase = 'play'; const players = this.seats.map(s => ({ side: s.side, cls: s.cls, name: s.name, bot: s.who === null ? s.bot || this.level : 0, bans: s.bans })); this.first = { k: 'start', seed: this.seed, map: this.map, players }; if (this.sim) this.game = new Game({ seed: this.seed, map: this.map, players }); this.push(); for (const s of this.people) this.send(s.who, { ...this.first, me: s.i, log: [], t: 0 }); }
  finish(w, g) { if (this.phase !== 'play') return; this.phase = 'end'; this.won = w; for (const s of this.seats) { s.ready = false; s.again = false; } this.push(); }
  /** Call often with the current time in ms. */
  tick(now) {
    if (this.pause) { const d = now - this.now; this.end += d; if (this.t0) this.t0 += d; this.now = now; return; } this.now = now;
    if (this.phase === 'lobby') { if (this.auto && this.people.length) { if (!this.wait) this.wait = now + this.auto * 1000; if (this.people.length === this.seats.length || now > this.wait) { this.wait = 0; this.begin(); } } return; }
    if (this.phase === 'play') { const to = Math.floor((now - this.t0) / (1000 / TPS)); if (to > this.t) { if (this.sim) { this.flush(); while (this.t < to) { this.game.step(this.byTick.get(this.t)); this.t++; if (this.game.over) break; } } else { this.flush(); this.t = to; } if (this.out.length || this.t % 2 === 0 || !this.sim || (this.game && this.game.over)) { const m = { k: 't', t: this.t, c: this.out }; if (this.sim && this.t % 100 === 0) m.h = this.game.hash(); this.out = []; for (const s of this.people) this.send(s.who, m); } if (this.sim && this.game.over) this.finish(this.game.over); } return; }
    if (this.phase === 'end' || now < this.end) return;
    if (this.phase === 'pick') { for (const s of this.seats) { if (!s.cls) s.cls = this.any(s.side); s.ready = false; } this.map = this.mapPick ?? Math.floor(this.rnd() * MAPS.length); this.go('map', this.times.map); }
    else if (this.phase === 'map') { if (!this.draft) return this.start(); for (const s of this.seats) if (s.who === null) { const taken = []; for (const f of this.foes(s)) { f.votes = f.votes || {}; const all = Object.values(f.votes).flat(); f.votes[s.i] = botBans(CLASSES[f.cls], this.quota(s), this.rnd, all); } s.ready = true; } this.go('draft', this.times.draft); }
    else if (this.phase === 'draft') { for (const s of this.seats) s.bans = [...new Set(Object.values(s.votes || {}).flat())]; this.go('reveal', this.times.reveal); }
    else if (this.phase === 'reveal') this.start();
  }
}
