// Der Host leitet Lobby und Rennen: Bots, Items, Treffer, Platzierung, Level-ups.
// Er läuft im Einzelspieler lokal, online auf dem Node-Server oder beim gewählten Raum-Host.
import { clamp, lerp, mod, rng } from './math.ts';
import { BOT_NAMES, CHARS, Item, ITEMS, LEVEL_XP, PERKS, computeMods, power, type Build, type Mods } from './content.ts';
import { St, giveBoost, interact, progress, spawnKart, stepKart, type Kart, type Other } from './kart.ts';
import { botInput, newMind, type BotMind } from './bot.ts';
import type { Track } from './track.ts';
import { TRACKS, getTrack } from './tracks.ts';

export const GRID = 8;
/** Projektil-Arten */ export const enum Pr { Fish, Letter, Heart, Fist }
/** Fallen-Arten */ export const enum Tp { Onigiri, Clone, Soup }

/** Vom Client gesendet – immer absoluter Zustand, darf also verloren gehen. */
export interface ClientMsg { n: string; c: number; b: Build; r: boolean; v: number; q: number; k: number[] | null; iu: number; uu: number; pk: [number, number]; xa: number }
export type HostEv = [number, string, ...number[]];
export interface HostMsg {
  ph: 'lobby' | 'race' | 'end'; t: number; q: number; tr: number; lb: number; code: string;
  /** Name, Figur, Bot?, bereit?, Kampfkraft, Stimme */
  pl: [string, number, number, number, number, number][]; 
  k: number[][]; pr: number[][]; tp: number[][]; mt: number[][]; bx: string; ob: string; ev: HostEv[]; pd: number[][];
  res: number[][];
  /** Spieler-Kennung je Platz ('' = Bot) */ ids: string[];
}
export interface Racer {
  id: number; pid: string | null; name: string; ci: number; build: Build; k: Kart; m: Mods; perks: number[]; lvl: number; xp: number; aura: number;
  item: Item; itemT: number; iu: number; uu: number; xa: number; place: number; fin: number; mind: BotMind; pend: number[] | null; pendT: number;
  safe: number; rev: number; botItemT: number; fists: number; fistT: number; lapSeen: number; topMul: number; seen: boolean; pointsPlace: number; warm: number;
  /** Kennung und Name des Spielers, dessen Platz gerade ein Bot hält */ was?: string; wasName?: string;
}
interface Proj { id: number; type: Pr; s: number; d: number; vd: number; v: number; life: number; by: number; tgt: number; safeT: number }
interface Trap { id: number; type: Tp; s: number; d: number; life: number; by: number; arm: number }
interface Meteor { id: number; s: number; d: number; t: number; by: number; tgt: number }
interface Player { pid: string; msg: ClientMsg; idle: number }

export const packKart = (k: Kart): number[] => [r2(k.x), r2(k.y), r2(k.z), r3(k.yaw), r2(k.v), r3(k.slip), r2(k.steer), k.drift, k.tier, r2(Math.max(0, k.boost)), r2(k.s), r2(k.d), k.lap, k.air ? 1 : 0, k.trick, r2(Math.max(0, k.respawn))];
const r2 = (v: number) => Math.round(v * 100) / 100, r3 = (v: number) => Math.round(v * 1000) / 1000;
const num = (v: unknown, a: number, b: number, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, a, b) : d);

/** Eingaben anderer Spieler nie vertrauen: alles prüfen und begrenzen. */
export function cleanMsg(m: any): ClientMsg {
  const b = Array.isArray(m?.b) ? m.b : [];
  return {
    n: String(m?.n ?? 'Guest').replace(/[^\p{L}\p{N} _.\-!?#]/gu, '').trim().slice(0, 14) || 'Guest', c: num(m?.c, 0, CHARS.length - 1) | 0,
    b: [0, 1, 2, 3, 4].map(i => num(b[i], 0, 8) | 0) as Build, r: !!m?.r, v: num(m?.v, -1, TRACKS.length - 1, -1) | 0, q: num(m?.q, 0, 1e9) | 0,
    k: Array.isArray(m?.k) && m.k.length === 16 && m.k.every((v: unknown) => typeof v === 'number' && Number.isFinite(v)) ? m.k : null,
    iu: num(m?.iu, 0, 1e6) | 0, uu: num(m?.uu, 0, 1e6) | 0, pk: [num(m?.pk?.[0], 0, 99) | 0, num(m?.pk?.[1], 0, 2) | 0], xa: num(m?.xa, 0, 1e6),
  };
}

/** Zustände fremder Hosts prüfen, bevor sie Anzeige oder Spiel erreichen. Ungültiges wird verworfen. */
export function cleanHost(m: any): HostMsg | null {
  const fin = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v), rows = (a: any, max: number, min: number): number[][] | null => (Array.isArray(a) && a.length <= max && a.every((r: any) => Array.isArray(r) && r.length >= min && r.length <= 60 && r.every(fin)) ? a : null);
  if (!m || typeof m !== 'object' || !['lobby', 'race', 'end'].includes(m.ph) || !Array.isArray(m.pl) || m.pl.length > GRID || !Array.isArray(m.ids) || !Array.isArray(m.ev) || !fin(m.t) || !fin(m.q)) return null;
  const race = m.ph !== 'lobby', k = rows(m.k, GRID, race ? KO.fin + 1 : 0), pr = rows(m.pr, 80, 4), tp = rows(m.tp, 40, 5), mt = rows(m.mt, 12, 4), pd = rows(m.pd, GRID, 3), res = rows(m.res, GRID, 4); if (!k || !pr || !tp || !mt || !pd || !res) return null; if (race && (k.length !== GRID || m.pl.length !== GRID)) return null;
  const int = (v: unknown, a: number, b: number) => num(v, a, b, a) | 0; const bits = (v: unknown) => String(v ?? '').replace(/[^01]/g, '').slice(0, 200);
  return { ph: m.ph, t: m.t, q: m.q | 0, tr: int(m.tr, 0, TRACKS.length - 1), lb: num(m.lb, -1, 99, -1), code: String(m.code ?? '').slice(0, 12), pl: m.pl.map((p: any) => [String(p?.[0] ?? '?').slice(0, 24), int(p?.[1], 0, CHARS.length - 1), p?.[2] ? 1 : 0, p?.[3] ? 1 : 0, num(p?.[4], 0, 1e9), int(p?.[5], -1, TRACKS.length - 1)]), k: k.map(r => r.map((v, i) => (i === KO.item ? int(v, 0, ITEMS.length - 1) : i === KO.place ? int(v, 1, GRID) : i === KO.lvl ? int(v, 0, LEVEL_XP.length) : v))), pr: pr.filter(r => r[1] >= 0 && r[1] <= 3), tp: tp.filter(r => r[1] >= 0 && r[1] <= 2), mt, bx: bits(m.bx), ob: bits(m.ob), pd: pd.filter(r => r.slice(2).every(p => Number.isInteger(p) && p >= 0 && p < PERKS.length)), res, ids: m.ids.slice(0, GRID).map((v: unknown) => String(v ?? '').slice(0, 64)),
    ev: m.ev.filter((e: any) => Array.isArray(e) && e.length >= 2 && e.length < 9 && fin(e[0]) && typeof e[1] === 'string' && e.slice(2).every(fin) && okEv(e)).slice(-60) };
}
const okEv = (e: any[]) => { const [, t, a, b, c] = e, id = (v: unknown) => Number.isInteger(v) && (v as number) >= 0 && (v as number) < GRID; if (t === 'x') return true; if (!id(a)) return false; return t === 'h' ? id(c) : t === 'p' ? Number.isInteger(b) && b >= 0 && b < PERKS.length : t === 'u' ? Number.isInteger(b) && b > 0 && b < ITEMS.length : true; };

export interface HostOpts { solo?: boolean; track?: number; diff?: number; code?: string; laps?: number; bots?: { name: string; ci: number }[] }
export class RoomHost {
  ph: 'lobby' | 'race' | 'end' = 'lobby'; t = 0; q = 1; trackIdx = 0; lb = -1;
  players = new Map<string, Player>(); racers: Racer[] = []; tr!: Track;
  projs: Proj[] = []; traps: Trap[] = []; meteors: Meteor[] = []; boxT: number[] = []; orbT: number[] = [];
  ev: { e: HostEv; at: number }[] = []; private seq = 1; private nid = 1; private clock = 0; private rnd: () => number; private endAt = 0; private firstFin = 0; private endT = 0;
  constructor(public opts: HostOpts = {}) { this.rnd = rng((Date.now() ^ (Math.random() * 1e9)) >>> 0); this.q = 1 + Math.floor(this.rnd() * 1e6); }

  // ---------- Spieler ----------
  join(pid: string) { if (this.players.has(pid) || this.players.size >= GRID) return this.players.has(pid); this.players.set(pid, { pid, msg: cleanMsg({}), idle: 0 }); if (this.ph !== 'lobby') for (const r of this.racers) if (!r.pid && r.was === pid) { r.pid = pid; r.name = r.wasName ?? r.name; r.iu = r.uu = r.xa = -1; } return true; }
  leave(pid: string) { this.players.delete(pid); for (const r of this.racers) if (r.pid === pid) { r.was = pid; r.wasName = r.name; r.pid = null; r.mind = newMind(0.6, this.rnd()); r.name = '(Bot) ' + r.name.slice(0, 9); } }
  input(pid: string, raw: unknown) {
    const p = this.players.get(pid); if (!p) return;
    const m = (p.msg = cleanMsg(raw)); p.idle = 0;
    if (this.ph !== 'race' || m.q !== this.q) return;
    const r = this.racers.find(r => r.pid === pid); if (!r) return;
    if (m.k) {
      const a = m.k, k = r.k; r.seen = true;
      k.x = a[0]; k.y = a[1]; k.z = a[2]; k.yaw = a[3]; k.v = clamp(a[4], -10, 70); k.slip = a[5]; k.steer = a[6]; k.drift = Math.sign(a[7]); k.tier = clamp(a[8] | 0, 0, 3); k.boost = clamp(a[9], 0, 8); k.air = !!a[13]; k.trick = a[14] ? 1 : 0; k.respawn = clamp(a[15], 0, 3);
      k.s = mod(a[10], this.tr.L); k.d = clamp(a[11], -14, 14); k.lap = clamp(a[12] | 0, k.lap - 1, k.lap + 1); k.i = Math.floor(k.s / this.tr.step) % this.tr.n;
    }
    if (r.iu < 0) { m.k = null; r.iu = m.iu; r.uu = m.uu; r.xa = m.xa; }
    if (m.xa > r.xa) { this.gain(r, Math.min(60, m.xa - r.xa), 0.55); r.xa = m.xa; }
    if (m.iu > r.iu) { r.iu = m.iu; this.useItem(r); }
    if (m.uu > r.uu) { r.uu = m.uu; this.useUlt(r); }
    if (r.pend && m.pk[0] === r.pend[0]) this.pick(r, m.pk[1]);
  }

  /** Übernimmt ein laufendes Rennen aus dem letzten Zustand, wenn der bisherige Host den Raum verlässt. */
  static adopt(m: HostMsg, code: string) {
    const h = new RoomHost({ code }); h.trackIdx = clamp(m.tr | 0, 0, TRACKS.length - 1); h.tr = getTrack(h.trackIdx); h.ph = m.ph === 'end' ? 'end' : 'race'; h.endAt = 10; h.t = num(m.t, -5, 1e4); h.q = m.q; h.seq = Math.max(0, ...m.ev.map(e => e[0])) + 50; h.boxT = h.tr.boxes.map(() => 0); h.orbT = h.tr.orbs.map(() => 0);
    m.k.forEach((a, i) => { const p = m.pl[i], k = spawnKart(h.tr, i), ci = num(p[1], 0, CHARS.length - 1) | 0, b: Build = [0, 0, 0, 0, 0]; k.x = a[0]; k.y = a[1]; k.z = a[2]; k.yaw = a[3]; k.v = a[4]; k.s = a[10]; k.d = a[11]; k.lap = a[12]; k.air = !!a[13]; k.i = Math.floor(k.s / h.tr.step) % h.tr.n; for (let q = 0; q < St.N; q++) k.st[q] = a[KO.st + q];
      h.racers.push({ id: i, pid: m.ids[i] || null, name: String(p[0]).slice(0, 22), ci, build: b, k, m: computeMods(ci, b, []), perks: [], lvl: a[KO.lvl], xp: a[KO.xp], aura: a[KO.aura], item: a[KO.item], itemT: a[KO.itemT], iu: -1, uu: -1, xa: -1, place: a[KO.place], fin: a[KO.fin], mind: newMind(0.6, i * 1.3), pend: null, pendT: 0, safe: 1, rev: 0, botItemT: 2, fists: 0, fistT: 0, lapSeen: k.lap, topMul: 1, seen: false, pointsPlace: a[KO.place], warm: 1 }); });
    return h;
  }

  // ---------- Rennen aufsetzen ----------
  startRace(track = this.opts.track ?? 0) {
    this.trackIdx = track; this.tr = getTrack(track); this.ph = 'race'; this.q++; this.t = -4.2; this.firstFin = 0; this.endT = 0;
    this.projs = []; this.traps = []; this.meteors = []; this.ev = []; this.boxT = this.tr.boxes.map(() => 0); this.orbT = this.tr.orbs.map(() => 0);
    const humans = [...this.players.values()], diff = this.opts.diff ?? 1, used = new Set(humans.map(h => h.msg.c));
    const free = CHARS.map((_, i) => i).filter(i => !used.has(i)).sort(() => this.rnd() - 0.5), names = [...BOT_NAMES].sort(() => this.rnd() - 0.5);
    this.racers = [];
    const nb = GRID - humans.length; // Bots füllen immer auf 8 auf
    for (let i = 0; i < GRID; i++) {
      const h = i >= nb ? humans[i - nb] : null, ci = h ? h.msg.c : free.length ? free.pop()! : Math.floor(this.rnd() * CHARS.length);
      const fix = !h ? this.opts.bots?.[i] : undefined; const skill = clamp([0.35, 0.65, 0.95][diff] + (this.rnd() - 0.5) * 0.3, 0.1, 1), bl = [0, 3, 6][diff];
      const build: Build = h ? h.msg.b : [bl, bl, bl, bl, Math.floor(this.rnd() * 4)];
      const k = spawnKart(this.tr, i);
      this.racers.push({ id: i, pid: h?.pid ?? null, name: h ? h.msg.n : (fix?.name ?? names.pop()!), ci: fix?.ci ?? ci, build, k, m: computeMods(fix?.ci ?? ci, build, []), perks: [], lvl: 0, xp: 0, aura: 25, item: 0, itemT: 0, iu: h?.msg.iu ?? 0, uu: h?.msg.uu ?? 0, xa: 0, place: i + 1, fin: 0, mind: newMind(skill, this.rnd() * 10), pend: null, pendT: 0, safe: 0, rev: 0, botItemT: 0, fists: 0, fistT: 0, lapSeen: 0, topMul: 1, seen: false, pointsPlace: GRID, warm: this.rnd() });
      if (h) { h.msg.r = false; }
    }
  }
  emit(type: string, ...a: number[]) { this.ev.push({ e: [this.seq++, type, ...a.map(v => r2(v))] as HostEv, at: this.clock }); }

  // ---------- Takt ----------
  tick(dt: number) {
    this.clock += dt;
    for (const p of this.players.values()) p.idle += dt;
    this.ev = this.ev.filter(e => this.clock - e.at < 1.2);
    if (this.ph === 'lobby') return this.lobbyTick(dt);
    if (this.ph === 'end') { this.endAt -= dt; if (!this.opts.solo && this.endAt <= 0) { this.ph = 'lobby'; this.lb = -1; for (const p of this.players.values()) p.msg.r = false; } }
    this.raceTick(dt);
  }
  private lobbyTick(dt: number) {
    const ps = [...this.players.values()], ready = ps.filter(p => p.msg.r).length;
    if (!ps.length || !ready) { this.lb = -1; return; }
    if (this.lb < 0) this.lb = 20;
    if (ready === ps.length) this.lb = Math.min(this.lb, 3.5);
    this.lb -= dt;
    if (this.lb <= 0) { const votes = ps.map(p => p.msg.v).filter(v => v >= 0); this.lb = -1; this.startRace(votes.length ? votes[Math.floor(this.rnd() * votes.length)] : Math.floor(this.rnd() * TRACKS.length)); }
  }
  private raceTick(dt: number) {
    const was = this.t; this.t += dt; const tr = this.tr, frozen = this.t < 0;
    const hum = this.racers.filter(r => r.pid), lead = Math.max(...(hum.length ? hum : this.racers).map(r => progress(r.k, tr)));
    const oth: Other[] = this.racers.map(r => ({ x: r.k.x, y: r.k.y, z: r.k.z, yaw: r.k.yaw, v: r.k.v, giant: r.k.st[St.Giant] > 0, ghost: r.k.st[St.Ghost] > 0 || r.k.respawn > 0, weight: r.m.weight, s: r.k.s }));
    const haz = this.traps.map(h => ({ s: h.s, d: h.d, w: h.type === Tp.Soup ? 3.2 : 1 }));
    for (const r of this.racers) {
      const k = r.k; for (let i = 0; i < k.st.length; i++) k.st[i] = Math.max(0, k.st[i] - dt);
      r.safe = Math.max(0, r.safe - dt);
      if (r.rev > 0) { r.rev -= dt; if (r.rev <= 0) this.boost(r, 1.6, 1.3); }
      const away = !!r.pid && !this.opts.solo && (this.players.get(r.pid)?.idle ?? 9) > 2.5;
      if (!r.pid || away) this.botTick(r, dt, frozen, was, lead, oth, haz);
      else if (!frozen && !this.opts.solo) { k.x += Math.sin(k.yaw) * k.v * dt; k.z += Math.cos(k.yaw) * k.v * dt; k.s = mod(k.s + k.v * dt * 0.98, tr.L); } // kurz weiterrechnen bis zur nächsten Meldung
      if (frozen) continue;
      if (r.itemT > 0) r.itemT = Math.max(0, r.itemT - dt);
      r.aura = Math.min(100, r.aura + dt * 0.7 * r.m.aura);
      if (r.pend) { r.pendT -= dt; if (r.pendT <= 0) this.pick(r, Math.floor(this.rnd() * 3)); }
      if (r.fists > 0) { r.fistT -= dt; if (r.fistT <= 0) { r.fistT = 0.2; r.fists--; this.shoot(r, Pr.Fist, (r.fists % 3 - 1) * 2.2); } }
      if (k.lap > r.lapSeen) {
        r.lapSeen = k.lap;
        if (k.lap > 1) { if (r.m.lapShield) { k.st[St.Shield] = 20; } if (k.lap <= this.laps) this.emit('r', r.id, k.lap); }
        if (k.lap > this.laps && !r.fin) this.finish(r);
      }
      if (!r.fin) this.pickups(r);
    }
    if (frozen) { this.rank(); return; }
    this.world(dt); this.rank();
    if (this.ph === 'race') {
      const open = this.racers.some(r => r.pid && !r.fin);
      if (!open && hum.length) { this.endT += dt; if (this.endT > 2.2) this.finishAll(); }
      else if (this.firstFin && this.t - this.firstFin > 40) this.finishAll();
      if (!hum.length) this.finishAll();
    }
  }
  get laps() { return this.opts.laps ?? this.tr.def.laps; }
  private finish(r: Racer) { r.fin = this.t; r.pend = null; if (r.pid && !this.firstFin) this.firstFin = this.t; r.place = this.racers.filter(q => q.fin && q.fin <= r.fin).length; this.emit('f', r.id, r.place); }
  private finishAll() {
    const rest = this.racers.filter(r => !r.fin).sort((a, b) => progress(b.k, this.tr) - progress(a.k, this.tr)); let last = this.t;
    for (const r of rest) { const left = this.laps * this.tr.L - progress(r.k, this.tr); last = Math.max(last + 0.15, this.t + left / 29); r.fin = last; }
    this.rank(); this.ph = 'end'; this.endAt = 14;
  }
  private rank() {
    const ord = [...this.racers].sort((a, b) => (a.fin && b.fin ? a.fin - b.fin : a.fin ? -1 : b.fin ? 1 : progress(b.k, this.tr) - progress(a.k, this.tr)));
    ord.forEach((r, i) => { const p = i + 1; if (p < r.place && this.t > 6 && !r.fin && p < r.pointsPlace) { this.gain(r, 14, 0.5); r.pointsPlace = p; } if (p > r.pointsPlace + 1) r.pointsPlace = p; r.place = p; });
  }

  // ---------- Bots ----------
  private botTick(r: Racer, dt: number, frozen: boolean, was: number, lead: number, oth: Other[], haz: { s: number; d: number; w: number }[]) {
    const k = r.k, inp = botInput(k, this.tr, r.mind, this.t, haz), diff = this.opts.diff ?? 1;
    const gap = lead - progress(k, this.tr), rb = gap > 0 ? clamp((gap - 15) / 260, 0, 0.085) : clamp((gap + 12) / 170, -0.12, 0);
    r.topMul = [0.9, 0.965, 1.0][diff] * (0.985 + r.mind.skill * 0.025) + (r.fin ? 0 : rb);
    const top = r.m.top; r.m.top = top * r.topMul; stepKart(k, inp, r.m, this.tr, dt, frozen); r.m.top = top;
    interact(k, oth.filter((_, i) => i !== r.id), r.m, dt);
    if (was < 0 && this.t >= 0 && r.warm < r.mind.skill * 0.7) giveBoost(k, 0.9, 1.2);
    for (const e of k.ev) { if (e === 'turbo1') this.gain(r, 8, 0.55); else if (e === 'turbo2') this.gain(r, 14, 0.55); else if (e === 'turbo3') this.gain(r, 22, 0.55); else if (e === 'trick') this.gain(r, 10, 0.55); }
    if (frozen || r.fin) return;
    if (r.pend && r.pendT < 4.5) this.pick(r, Math.floor(this.rnd() * 3));
    if (r.item && r.itemT <= 0) {
      r.botItemT -= dt;
      if (r.botItemT <= 0) {
        const near = (a: number, b: number) => this.racers.some(q => { if (q === r) return false; const ds = mod(q.k.s - k.s + this.tr.L / 2, this.tr.L) - this.tr.L / 2; return ds > a && ds < b; });
        const ok = r.item === Item.Onigiri ? near(-18, -3) : r.item === Item.Fisch ? near(4, 38) : r.item === Item.Brief ? near(5, 90) : r.item === Item.Ramen ? Math.abs(this.tr.curvAt(k.s + 14)) < 0.013 : true;
        if (ok || r.botItemT < -6) this.useItem(r);
      }
    }
    if (r.aura >= 100 && this.rnd() < dt * (0.25 + r.mind.skill * 0.5)) this.useUlt(r);
  }

  // ---------- XP und Perks ----------
  gain(r: Racer, xp: number, auraF = 0.5) {
    if (r.fin) return;
    r.aura = Math.min(100, r.aura + xp * auraF * r.m.aura * (1 + r.place * 0.05)); r.xp += xp * (r.k.st[St.Filler] > 0 ? 0.5 : 1);
    if (!r.pend && r.lvl < LEVEL_XP.length && r.xp >= LEVEL_XP[r.lvl]) {
      const pool = PERKS.map((p, i) => ({ i, p })).filter(({ i, p }) => r.perks.filter(q => q === i).length < p.max), out: number[] = [];
      while (out.length < 3 && pool.length) {
        const w = pool.map(({ p }) => [6, 3, 1][p.rare] + r.lvl * p.rare * 0.4), sum = w.reduce((a, b) => a + b, 0); let x = this.rnd() * sum, j = 0; while ((x -= w[j]) > 0 && j < w.length - 1) j++;
        out.push(pool.splice(j, 1)[0].i);
      }
      r.lvl++; r.pend = [r.lvl, ...out]; r.pendT = 6.5; this.emit('l', r.id, r.lvl);
    }
  }
  private pick(r: Racer, c: number) {
    if (!r.pend) return; const p = r.pend[1 + clamp(c, 0, 2)]; r.pend = null; if (p === undefined) return;
    r.perks.push(p); r.m = computeMods(r.ci, r.build, r.perks); this.emit('p', r.id, p);
    if (PERKS[p].id === 'rundenschild') r.k.st[St.Shield] = 20;
    this.gain(r, 0);
  }

  // ---------- Aufsammeln ----------
  private pickups(r: Racer) {
    const k = r.k, tr = this.tr, rad = 1.75 + r.m.magnet + (k.st[St.Giant] > 0 ? 1.5 : 0), low = k.y < tr.ground(k.s, k.d) + 2.4 || k.air;
    if (!low || k.respawn > 0) return;
    tr.orbs.forEach((o, i) => { if (this.orbT[i] > 0) return; const ds = this.ds(o.s, k.s); if (Math.abs(ds) < rad && Math.abs(o.d - k.d) < rad) { this.orbT[i] = 6.5; this.gain(r, 7, 0.55); this.emit('o', r.id, i); } });
    tr.boxes.forEach((o, i) => {
      if (this.boxT[i] > 0) return; const ds = this.ds(o.s, k.s);
      if (Math.abs(ds) < 1.7 && Math.abs(o.d - k.d) < 1.6) { this.boxT[i] = 2.2; this.emit('c', r.id, i); if (!r.item) { r.item = this.roll(r); r.itemT = 1.15; r.botItemT = 1.4 + this.rnd() * 4; this.emit('i', r.id, r.item); } }
    });
  }
  private roll(r: Racer) {
    const f = clamp((r.place - 1) / (GRID - 1) + r.m.luck * 0.5, 0, 1); let sum = 0;
    const w = ITEMS.map((it, i) => (i ? Math.max(0, lerp(it.w[0], it.w[1], f)) * (i === Item.Meteor && (this.meteors.length || this.t < 20) ? 0 : 1) : 0)); w.forEach(v => (sum += v));
    let x = this.rnd() * sum; for (let i = 1; i < w.length; i++) if ((x -= w[i]) <= 0) return i as Item; return Item.Ramen;
  }
  private ds(a: number, b: number) { const L = this.tr.L; return mod(a - b + L / 2, L) - L / 2; }

  // ---------- Items ----------
  private boost(r: Racer, t: number, p: number) { t *= r.m.boost; if (r.pid) this.emit('b', r.id, t, p); else giveBoost(r.k, t, p); }
  private shoot(r: Racer, type: Pr, off = 0, tgt = -1) {
    const k = r.k, v = type === Pr.Fish ? 25 : type === Pr.Fist ? 34 : 17;
    this.projs.push({ id: this.nid++ % 900, type, s: mod(k.s + 2.6, this.tr.L), d: clamp(k.d + off * 0.5, -8, 8), vd: type === Pr.Fish ? k.steer * -7 + (this.rnd() - 0.5) * 3 : off * 1.4, v: Math.max(24, k.v) + v, life: type === Pr.Fish ? 5 : type === Pr.Fist ? 1.7 : 7, by: r.id, tgt, safeT: 0.5 });
  }
  private ahead(r: Racer, n: number) { return this.racers.filter(q => q.place < r.place && !q.fin).sort((a, b) => b.place - a.place).slice(0, n); }
  useItem(r: Racer) {
    if (!r.item || r.itemT > 0 || r.fin || r.k.st[St.Spin] > 0 || r.k.respawn > 0) return;
    const it = r.item, k = r.k; if (!(this.rnd() < r.m.twin)) r.item = 0; else { r.itemT = 0.8; r.botItemT = 2; }
    this.emit('u', r.id, it);
    switch (it) {
      case Item.Ramen: this.boost(r, 1.9, 1.38); break;
      case Item.Fisch: this.shoot(r, Pr.Fish); break;
      case Item.Brief: this.shoot(r, Pr.Letter, 0, this.ahead(r, 1)[0]?.id ?? -1); break;
      case Item.Onigiri: this.trap(r, Tp.Onigiri, -3.2, 0); break;
      case Item.Schild: k.st[St.Shield] = 14; break;
      case Item.Meteor: { const l = this.racers.find(q => q.place === 1 && !q.fin) ?? this.ahead(r, 1)[0]; if (l) this.meteors.push({ id: this.nid++ % 900, s: l.k.s, d: l.k.d, t: 2.6, by: r.id, tgt: l.id }); break; }
      case Item.Filler: for (const q of this.racers) if (q.place < r.place && !q.fin && q.k.st[St.Inv] <= 0) q.k.st[St.Filler] = 3.2; this.gain(r, 15); break;
      case Item.Kaiju: k.st[St.Giant] = 6; break;
    }
  }
  private trap(r: Racer, type: Tp, back: number, off: number) { const s = r.k.s + back; if (this.tr.inGap(s)) return; this.traps.push({ id: this.nid++ % 900, type, s: mod(s, this.tr.L), d: clamp(r.k.d + off, -7, 7), life: type === Tp.Onigiri ? 60 : 9, by: r.id, arm: 0.5 }); if (this.traps.length > 26) this.traps.shift(); }
  useUlt(r: Racer) {
    if (r.aura < 100 || r.fin || r.k.respawn > 0) return; r.aura = 0; const k = r.k; k.st[St.Spin] = 0; r.safe = Math.max(r.safe, 1); this.emit('U', r.id);
    switch (CHARS[r.ci].id) {
      case 'kenta': k.st[St.Inv] = 4; this.boost(r, 4, 1.32); break;
      case 'mochi': { const t = this.ahead(r, 3); for (let i = 0; i < 3; i++) this.shoot(r, Pr.Heart, i - 1, t[i]?.id ?? t[0]?.id ?? -1); this.boost(r, 1.2, 1.2); break; }
      case 'blech': r.fists = 5; r.fistT = 0.1; break;
      case 'kuro': k.st[St.Ghost] = 4; this.boost(r, 3, 1.28); this.trap(r, Tp.Clone, -4, -2.6); this.trap(r, Tp.Clone, -4, 2.6); this.trap(r, Tp.Clone, -9, 0); break;
      case 'tora': k.st[St.Giant] = 5; this.boost(r, 5, 1.2); break;
      case 'umeko': for (let i = 0; i < 6; i++) this.trap(r, Tp.Soup, -5 - i * 6.5, (i % 2 ? 1 : -1) * 1.8); this.boost(r, 1.6, 1.25); break;
      case 'luna': for (const q of this.racers) if (q !== r && !q.fin && Math.abs(this.ds(q.k.s, k.s)) < 34) this.hit(q, 5, r.id); this.boost(r, 2, 1.25); this.emit('w', r.id); break;
      case 'guenther': for (const q of this.racers) if (q !== r && !q.fin && q.k.st[St.Inv] <= 0) q.k.st[St.Slow] = 3; this.boost(r, 3, 1.12); break;
    }
  }
  /** kind: 0 Falle, 1 Geschoss, 2 Herz, 3 Meteor, 4 Riese, 5 Schallwelle, 6 Suppe */
  hit(r: Racer, kind: number, by: number) {
    const k = r.k; if (r.safe > 0 || r.fin || k.respawn > 0 || k.st[St.Inv] > 0 || k.st[St.Ghost] > 0) return false;
    if (k.st[St.Giant] > 0) { return false; }
    const a = this.racers[by];
    if (k.st[St.Shield] > 0) { k.st[St.Shield] = 0; r.safe = 0.8; this.emit('k', r.id); return true; }
    const t = (kind === 4 ? 1.5 : kind === 3 ? 1.4 : kind === 6 ? 0.8 : 1.1) * r.m.tough; k.st[St.Spin] = t; r.safe = t + 1.3;
    r.aura = Math.min(100, r.aura + 9 * r.m.aura); if (r.m.revenge) r.rev = t + 0.05;
    this.emit('h', r.id, kind, by); if (a && a !== r) this.gain(a, 24, 0.5); return true;
  }

  // ---------- Geschosse, Fallen, Meteore ----------
  private world(dt: number) {
    const tr = this.tr;
    this.orbT = this.orbT.map(t => Math.max(0, t - dt)); this.boxT = this.boxT.map(t => Math.max(0, t - dt));
    for (const p of this.projs) {
      p.life -= dt; p.safeT -= dt; p.s = mod(p.s + p.v * dt, tr.L);
      const w = tr.wAt(p.s) + 1.6;
      if (p.type === Pr.Letter || p.type === Pr.Heart) {
        const g = this.racers[p.tgt]; if (g && !g.fin) { const ds = this.ds(g.k.s, p.s), e = g.k.d - p.d; p.d += clamp(e, -1, 1) * Math.min(Math.abs(e), dt * (Math.abs(ds) < 30 ? 14 : 5)); if (ds < -6 && Math.abs(ds) < 60) p.life = 0; } else p.d = lerp(p.d, tr.sample(tr.line, p.s + 10), dt * 3);
      } else { p.d += p.vd * dt; if (Math.abs(p.d) > w) { p.d = Math.sign(p.d) * w; p.vd *= -1; if (p.type === Pr.Fist) p.life = 0; } }
      for (const r of this.racers) {
        if (r.id === p.by && (p.type !== Pr.Fish || p.safeT > -0.6)) continue;
        if (Math.abs(this.ds(r.k.s, p.s)) < 1.9 && Math.abs(r.k.d - p.d) < 1.45 && r.k.y < tr.ground(r.k.s, r.k.d) + 1.9 && r.k.st[St.Ghost] <= 0) { this.hit(r, p.type === Pr.Heart || p.type === Pr.Letter ? 2 : 1, p.by); this.emit('x', p.s, p.d, p.type); p.life = 0; break; }
      }
      for (const h of this.traps) if (h.type !== Tp.Soup && p.life > 0 && Math.abs(this.ds(h.s, p.s)) < 1.5 && Math.abs(h.d - p.d) < 1.2) { h.life = 0; p.life = 0; this.emit('x', p.s, p.d, p.type); }
    }
    this.projs = this.projs.filter(p => p.life > 0);
    for (const h of this.traps) {
      h.life -= dt; h.arm -= dt; const R = h.type === Tp.Soup ? 3.1 : 1.25;
      for (const r of this.racers) {
        if (r.k.air || (r.id === h.by && (h.arm > -1 || h.type !== Tp.Onigiri))) continue;
        if (Math.abs(this.ds(r.k.s, h.s)) < R && Math.abs(r.k.d - h.d) < R) { if (r.k.st[St.Giant] > 0 && h.type !== Tp.Soup) { h.life = 0; this.emit('x', h.s, h.d, 0); break; } if (this.hit(r, h.type === Tp.Soup ? 6 : 0, h.by) && h.type !== Tp.Soup) { h.life = 0; break; } }
      }
    }
    this.traps = this.traps.filter(h => h.life > 0);
    for (const m of this.meteors) {
      m.t -= dt; const g = this.racers[m.tgt]; if (m.t > 0.75 && g) { m.s = mod(g.k.s + g.k.v * 0.7, tr.L); m.d = g.k.d; }
      if (m.t <= 0) { this.emit('x', m.s, m.d, 9); for (const r of this.racers) if (r.id !== m.by && Math.abs(this.ds(r.k.s, m.s)) < 7.5 && Math.abs(r.k.d - m.d) < 7) this.hit(r, 3, m.by); }
    }
    this.meteors = this.meteors.filter(m => m.t > 0);
    for (const g of this.racers) if (g.k.st[St.Giant] > 0) for (const r of this.racers) if (r !== g && Math.abs(this.ds(r.k.s, g.k.s)) < 3.2 && Math.abs(r.k.d - g.k.d) < 2.9 && Math.abs(r.k.y - g.k.y) < 3) this.hit(r, 4, g.id);
  }

  // ---------- Zustand verschicken ----------
  snapshot(): HostMsg {
    const race = this.ph !== 'lobby';
    const pl: HostMsg['pl'] = race
      ? this.racers.map(r => [r.name, r.ci, r.pid ? 0 : 1, 0, power(r.ci, r.build, r.perks, r.lvl), 0])
      : [...this.players.values()].map(p => [p.msg.n, p.msg.c, 0, p.msg.r ? 1 : 0, power(p.msg.c, p.msg.b, [], 0), p.msg.v]);
    return {
      ph: this.ph, t: r3(this.t), q: this.q, tr: this.trackIdx, lb: r2(this.lb), code: this.opts.code ?? '', pl,
      k: race ? this.racers.map(r => [...packKart(r.k), ...r.k.st.map(r2), r.place, r.lvl, r2(r.xp), Math.round(r.aura), r.item, r2(r.itemT), r2(r.fin)]) : [],
      pr: race ? this.projs.map(p => [p.id, p.type, r2(p.s), r2(p.d)]) : [], tp: race ? this.traps.map(p => [p.id, p.type, r2(p.s), r2(p.d), p.by]) : [], mt: race ? this.meteors.map(m => [m.id, r2(m.s), r2(m.d), r2(m.t)]) : [],
      bx: race ? this.boxT.map(t => (t > 0 ? 1 : 0)).join('') : '', ob: race ? this.orbT.map(t => (t > 0 ? 1 : 0)).join('') : '',
      ev: this.ev.map(e => e.e), pd: race ? this.racers.filter(r => r.pend && r.pid).map(r => [r.id, ...r.pend!]) : [],
      ids: race ? this.racers.map(r => r.pid ?? '') : [...this.players.keys()],
      res: this.ph === 'end' ? this.racers.map(r => [r.id, r.place, r2(r.fin), r.lvl]) : [],
    };
  }
  /** Platz des Spielers im Feld */
  slotOf(pid: string) { return this.ph === 'lobby' ? [...this.players.keys()].indexOf(pid) : this.racers.findIndex(r => r.pid === pid); }
}
/** Offsets im Kart-Array der Snapshots */
export const KO = { st: 16, place: 16 + St.N, lvl: 17 + St.N, xp: 18 + St.N, aura: 19 + St.N, item: 20 + St.N, itemT: 21 + St.N, fin: 22 + St.N };
