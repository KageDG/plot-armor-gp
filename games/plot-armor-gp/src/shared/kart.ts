// Kart-Physik: läuft identisch im Browser (eigener Fahrer) und auf dem Host (Bots).
import { clamp, damp, lerp, mod, wrapPi } from './math.ts';
import { SHOULDER, type Track } from './track.ts';
import type { Mods } from './content.ts';

export interface Input { steer: number; drift: boolean; brake: boolean; gas: boolean; assist: number }
export const noInput = (): Input => ({ steer: 0, drift: false, brake: false, gas: true, assist: 0 });

/** Zeitgeber, die der Host verwaltet (Sekunden Rest) */
export const enum St { Spin, Shield, Inv, Giant, Slow, Ghost, Filler, N }

export interface Kart {
  x: number; y: number; z: number; yaw: number; v: number; vy: number; air: boolean; airT: number;
  slip: number; steer: number; pushD: number;
  drift: number; charge: number; tier: number;
  boost: number; boostP: number;
  s: number; d: number; i: number; lap: number;
  trick: number; slipT: number; off: boolean; respawn: number;
  st: number[]; hopT: number; prevDrift: boolean; surfVy: number; wall: number; slipCd: number;
  /** Ereignisse des letzten Schritts, für Ton/Effekte und XP */
  ev: KEv[];
}
export type KEv = 'pad' | 'turbo1' | 'turbo2' | 'turbo3' | 'land' | 'jump' | 'trick' | 'wall' | 'respawn' | 'slip' | 'hop' | 'tier' | 'bump' | 'launch';

export const TOP = 31;
export const TIER = [0.5, 1.2, 2.15];
/** Gierrate im Drift ohne Lenkeinschlag (rad/s) */
export const DRIFT_BASE = 0.86;

export function spawnKart(track: Track, slot: number): Kart {
  const s = track.L - 7 - slot * 4.2, d = (slot % 2 ? 1 : -1) * 2.6, p = track.pos(s, d);
  return { x: p.x, y: p.y, z: p.z, yaw: track.yawAt(s), v: 0, vy: 0, air: false, airT: 0, slip: 0, steer: 0, pushD: 0, drift: 0, charge: 0, tier: 0, boost: 0, boostP: 0, s, d, i: track.locate(p.x, p.z, -1).i, lap: 0, trick: 0, slipT: 0, off: false, respawn: 0, st: new Array(St.N).fill(0), hopT: 0, prevDrift: false, surfVy: 0, wall: 0, slipCd: 0, ev: [] };
}
export const progress = (k: Kart, t: Track) => (k.lap - 1) * t.L + k.s;
export function giveBoost(k: Kart, t: number, p: number) { if (t > k.boost) k.boost = t; k.boostP = Math.max(k.boost > 0 ? k.boostP : 0, p); }

const P = { x: 0, y: 0, z: 0 };
export function stepKart(k: Kart, inp: Input, m: Mods, track: Track, dt: number, frozen = false) {
  k.ev.length = 0;
  const st = k.st;
  if (k.respawn > 0) {
    k.respawn -= dt; k.v = 0; k.vy = 0; track.pos(k.s, 0, P); k.x = P.x; k.z = P.z; k.y = P.y + Math.max(0, k.respawn) * 3.2; k.yaw = track.yawAt(k.s); k.d = 0;
    if (k.respawn <= 0) { giveBoost(k, 0.7, 1.15); k.air = false; }
    return;
  }
  const spin = st[St.Spin] > 0, giant = st[St.Giant] > 0;
  let steer = clamp(inp.steer, -1, 1);
  if (spin || frozen) steer = 0;
  // Zurücknehmen und Gegenlenken greifen schneller als Einschlagen: ruhig beim Zielen, wach beim Korrigieren
  k.steer = damp(k.steer, steer, steer * k.steer < 0 ? 22 : Math.abs(steer) < Math.abs(k.steer) ? 17 : 12, dt);

  // --- Drift ---
  const wantDrift = inp.drift && !spin && !frozen;
  if (k.air) {
    if (wantDrift && !k.prevDrift && k.airT > 0.12 && k.trick === 0) { k.trick = 1; k.ev.push('trick'); }
  } else if (wantDrift && !k.drift && Math.abs(steer) > 0.18 && k.v > 11) {
    k.drift = Math.sign(steer); k.charge = 0; k.tier = 0; k.hopT = 0.22; k.ev.push('hop');
  }
  if (k.drift && (!wantDrift || k.v < 9 || spin)) {
    if (!spin && k.tier > 0) { giveBoost(k, [0, 0.65, 1.15, 1.9][k.tier] * m.boost, [0, 1.2, 1.26, 1.32][k.tier]); k.ev.push(('turbo' + k.tier) as KEv); }
    k.drift = 0; k.charge = 0; k.tier = 0;
  }
  if (k.drift && !k.air) {
    const into = steer * k.drift; // -1..1
    k.charge += dt * m.drift * (0.82 + 0.4 * Math.max(0, into));
    const nt = k.charge > TIER[2] ? 3 : k.charge > TIER[1] ? 2 : k.charge > TIER[0] ? 1 : 0;
    if (nt > k.tier) { k.tier = nt; k.ev.push('tier'); }
  }
  k.prevDrift = inp.drift; k.hopT = Math.max(0, k.hopT - dt);

  // --- Lenken ---
  const sp = clamp(k.v / 9, 0, 1), hi = lerp(1.75, 1.2, clamp((k.v - 16) / 24, 0, 1));
  let rate: number;
  if (k.drift) { const into = k.steer * k.drift; // Einschwenken: kurzer Extraschub beim Ansetzen, damit der Drift sofort zupackt
    rate = k.drift * (DRIFT_BASE + (into > 0 ? 0.84 : 0.62) * into + k.hopT * 2.6) * m.grip + inp.assist; }
  else rate = k.steer * (0.72 + 0.28 * Math.abs(k.steer)) * hi * m.grip + inp.assist;
  if (k.air) rate *= 0.45;
  if (st[St.Filler] > 0) rate *= 0.85;
  k.yaw = wrapPi(k.yaw - rate * sp * dt);
  const slipT = k.drift ? k.drift * (0.4 + 0.24 * k.steer * k.drift) : k.steer * 0.1 * sp;
  k.slip = damp(k.slip, slipT, k.drift ? 9 : 6.5, dt);

  // --- Tempo ---
  let top = TOP * m.top;
  k.off = !k.air && Math.abs(k.d) > track.wAt(k.s) + 0.3;
  if (k.boost > 0) { k.boost -= dt; top *= k.boostP; if (k.boost <= 0) k.boostP = 0; }
  else if (k.off && !giant && st[St.Inv] <= 0) top *= m.offroad;
  if (k.slipT > 0.6) top *= 1 + 0.055 * m.slip;
  if (giant) top *= 1.12;
  if (st[St.Slow] > 0) top *= 0.45;
  if (st[St.Filler] > 0) top *= 0.62;
  if (spin) top = 5;
  if (frozen) top = 0;
  const gas = inp.gas && !inp.brake;
  if (k.v < top && gas) k.v += (k.boost > 0 ? 46 : 17.5 * m.accel * (1.12 - k.v / Math.max(1, top))) * dt;
  if (k.v > top) k.v = damp(k.v, top, spin ? 4 : k.off ? 3.2 : st[St.Slow] > 0 ? 5 : 1.7, dt);
  if (inp.brake) k.v = Math.max(-7, k.v - 36 * dt); else if (!inp.gas) k.v = damp(k.v, 0, 0.8, dt);
  if (k.drift && k.boost <= 0) k.v -= 1.1 * dt * Math.abs(k.steer);

  // --- Bewegung ---
  const out = k.drift ? 1.5 : 0; // leichtes Rausschieben im Drift
  const fx = Math.sin(k.yaw), fz = Math.cos(k.yaw), rx = -fz, rz = fx;
  k.pushD = damp(k.pushD, 0, 5, dt);
  const lat = k.pushD - k.drift * out;
  k.x += (fx * k.v + rx * lat) * dt; k.z += (fz * k.v + rz * lat) * dt;
  const prevS = k.s, loc = track.locate(k.x, k.z, k.i);
  k.i = loc.i; k.s = loc.s; k.d = loc.d;
  if (prevS > track.L * 0.7 && k.s < track.L * 0.3) k.lap++;
  else if (prevS < track.L * 0.3 && k.s > track.L * 0.7) k.lap--;

  // --- Wand ---
  const lim = track.wAt(k.s) + SHOULDER - (giant ? 1.6 : 0.95);
  k.wall = Math.max(0, k.wall - dt);
  if (Math.abs(k.d) > lim) {
    const sgn = Math.sign(k.d); track.pos(k.s, sgn * lim, P); k.x = P.x; k.z = P.z; k.d = sgn * lim;
    const ty = track.yawAt(k.s), rel = wrapPi(k.yaw - ty), into = -Math.sin(rel) * sgn; // >0: fährt in die Wand
    if (into > 0) {
      if (Math.abs(rel) < Math.PI / 2) k.yaw = wrapPi(ty + sgn * 0.045 + rel * 0.25 * (into > 0.5 ? -0.3 : 0));
      if (k.wall <= 0 && into > 0.12) { k.v *= 1 - clamp(into * 0.75, 0, 0.6); k.ev.push('wall'); k.wall = 0.35; }
      k.v -= Math.min(k.v, 7 * into * dt);
      if (into > 0.4 && k.drift) { k.drift = 0; k.charge = 0; k.tier = 0; }
    }
  }

  // --- Höhe ---
  const g = 27, gy = track.ground(k.s, k.d);
  if (!k.air) {
    const nvy = k.surfVy - g * dt, pred = k.y + nvy * dt;
    if (gy === -Infinity || (pred > gy + 0.12 && k.v > 12)) {
      const r = track.rampAt(k.s - 1.5) ?? track.rampAt(k.s - 4);
      k.air = true; k.airT = 0; k.trick = 0; k.vy = clamp(k.surfVy, -4, 13); k.y = Math.max(k.y, 0);
      if (r?.r.launch) { k.v = Math.max(k.v, 33); k.vy = 11.2; giveBoost(k, 0.9, 1.15); k.ev.push('launch'); }
      k.ev.push('jump'); k.y += k.vy * dt;
    } else { const sv = (gy - k.y) / dt; k.surfVy = damp(k.surfVy, clamp(sv, -14, 14), 26, dt); k.y = gy; k.vy = 0; }
  } else {
    k.airT += dt; k.vy -= g * dt; k.y += k.vy * dt;
    if (gy !== -Infinity && k.y <= gy) {
      if (gy - k.y > 3.5) startRespawn(k, track);
      else {
        k.air = false; k.y = gy; k.surfVy = 0; k.ev.push('land');
        if (k.trick) { giveBoost(k, 0.75 * m.trick * m.boost, 1.22); }
        k.trick = 0; k.vy = 0;
      }
    } else if (gy === -Infinity && k.y < track.sample(track.y, k.s) - 7) startRespawn(k, track);
  }

  // --- Turbo-Felder ---
  if (!k.air) for (const p of track.pads) {
    const ds = mod(k.s - p.s + track.L / 2, track.L) - track.L / 2;
    if (ds > -0.5 && ds < 4.5 && Math.abs(k.d - p.d) < 1.9 && (k.boost < 0.8 || k.boostP < 1.3)) { giveBoost(k, 1.05 * m.boost, 1.3); k.ev.push('pad'); }
  }
}
export function startRespawn(k: Kart, track: Track) {
  const g = track.inGap(k.s); if (g) k.s = mod(g.b + 4, track.L);
  k.respawn = 1.15; k.v = 0; k.vy = 0; k.air = false; k.drift = 0; k.charge = 0; k.tier = 0; k.boost = 0; k.trick = 0; k.i = Math.floor(k.s / track.step) % track.n; k.ev.push('respawn');
}

export interface Other { x: number; y: number; z: number; yaw: number; v: number; giant: boolean; ghost: boolean; weight: number; s: number }
/** Kart-gegen-Kart (schiebt nur k) und Windschatten */
export function interact(k: Kart, others: Other[], m: Mods, dt: number) {
  let slip = false; const fx = Math.sin(k.yaw), fz = Math.cos(k.yaw), giant = k.st[St.Giant] > 0;
  for (const o of others) {
    const dx = o.x - k.x, dz = o.z - k.z, q = dx * dx + dz * dz; if (q > 260 || Math.abs(o.y - k.y) > 2.5) continue;
    const dist = Math.sqrt(q) || 0.01, R = giant || o.giant ? 3.2 : 1.75;
    if (!o.ghost && k.st[St.Ghost] <= 0 && dist < R) {
      const mine = m.weight * (giant ? 6 : 1), his = o.weight * (o.giant ? 6 : 1), share = his / (mine + his), pen = R - dist, nx = dx / dist, nz = dz / dist;
      k.x -= nx * pen * share; k.z -= nz * pen * share;
      const rx = -fz, rz = fx, side = -(nx * rx + nz * rz);
      k.pushD = clamp(k.pushD + side * 9 * share, -7, 7);
      const ahead = nx * fx + nz * fz; if (ahead > 0.6 && k.v > o.v) k.v = lerp(k.v, o.v, 0.35 * share);
      if (k.slipCd <= 0) { k.ev.push('bump'); k.slipCd = 0.4; }
    }
    const f = dx * fx + dz * fz, l = Math.abs(dx * -fz + dz * fx);
    if (f > 2.5 && f < 14 && l < 1.8 && o.v > 18) slip = true;
  }
  k.slipCd = Math.max(0, k.slipCd - dt);
  const was = k.slipT; k.slipT = slip && k.v > 18 ? Math.min(2, k.slipT + dt) : Math.max(0, k.slipT - dt * 2.5);
  if (was <= 0.6 && k.slipT > 0.6) k.ev.push('slip');
}
