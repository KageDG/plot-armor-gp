import { clamp, mod, wrapPi, noise2 } from './math.ts';
import type { Track } from './track.ts';
import { St, type Input, type Kart } from './kart.ts';

export interface BotMind { skill: number; seed: number; off: number; hold: boolean }
export const newMind = (skill: number, seed: number): BotMind => ({ skill, seed, off: 0, hold: false });
const P = { x: 0, y: 0, z: 0 };

/** Fahrverhalten der Bots; übernimmt auch das eigene Kart nach dem Zieleinlauf. */
export function botInput(k: Kart, tr: Track, b: BotMind, t: number, hazards: { s: number; d: number; w: number }[] = []): Input {
  const v = Math.max(8, k.v), la = 7 + v * 0.5, s = k.s + la, w = tr.wAt(s) - 1.2;
  let d = tr.sample(tr.line, s) * (0.45 + b.skill * 0.45) + (noise2(t * 0.16 + b.seed * 9.7, b.seed * 3.1) - 0.5) * w * (1.5 - b.skill * 0.6);
  // Kugeln, Boxen und Turbofelder anpeilen
  let best = 1e9, aim: number | null = null;
  const look = (qs: number, qd: number, pref: number) => { const ds = mod(qs - k.s, tr.L); if (ds > 5 && ds < 34) { const c = ds * 0.4 + Math.abs(qd - k.d) * 2.2 - pref; if (c < best && Math.abs(qd - k.d) < ds * 0.35) { best = c; aim = qd; } } };
  for (const p of tr.pads) look(p.s + 1, p.d, 8 * b.skill);
  for (const p of tr.boxes) look(p.s, p.d, 3 + ((b.seed * 7) % 3));
  if (aim !== null) d = aim;
  for (const h of hazards) { const ds = mod(h.s - k.s, tr.L); if (ds > 1 && ds < 24 && Math.abs(h.d - d) < h.w + 0.8 && b.skill > 0.3) d = h.d + (d >= h.d ? 1 : -1) * (h.w + 1.4); }
  d = clamp(d, -w, w);
  tr.pos(s, d, P);
  const err = wrapPi(Math.atan2(P.x - k.x, P.z - k.z) - k.yaw);
  let steer = clamp(-err * 2.6, -1, 1);
  const c = tr.curvAt(k.s + la * 0.8), c2 = tr.curvAt(k.s + la * 0.3), tight = Math.max(Math.abs(c), Math.abs(c2));
  let drift = false;
  if (k.drift) {
    drift = tight > 0.011 && Math.sign(-(Math.abs(c) > Math.abs(c2) ? c : c2)) === k.drift && !(k.tier >= 2 && tight < 0.02) && Math.abs(err) < 0.9;
    steer = clamp((-err * 3.2) , -1, 1);
    if (steer * k.drift < -0.85) drift = false;
  } else if (tight > 0.021 && b.skill > 0.25 && k.v > 20 && Math.abs(steer) > 0.25 && Math.sign(steer) === Math.sign(-c)) drift = true;
  if (k.air && k.airT > 0.2 && k.trick === 0) { const q = ((b.seed * 13.7 + Math.floor(t)) % 1); drift = q < b.skill && !k.prevDrift; }
  if (k.st[St.Spin] > 0) drift = false;
  return { steer, drift, brake: Math.abs(err) > 1.4 && k.v > 12, gas: true, assist: 0 };
}
