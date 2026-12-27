import { clamp, wrapPi } from './math.ts';
import { DRIFT_BASE, type Input, type Kart } from './kart.ts';
import type { Track } from './track.ts';

/**
 * Lenkhilfe des Spielers, als Zusatz zur Gierrate (rad/s, positiv = rechts).
 * Geradeaus: zieht sanft in Streckenrichtung und lässt sofort los, wenn man selbst lenkt.
 * Im Drift: passt den neutralen Radius an die Kurve an. Wer nichts tut, folgt ihr; Lenken macht enger oder weiter.
 */
export function assist(k: Kart, tr: Track, inp: Input): number {
  const own = Math.abs(inp.steer), w = tr.wAt(k.s);
  const edge = clamp((Math.abs(k.d) - w + 2.4) / 2.6, 0, 1) * Math.sign(k.d);
  if (k.drift) {
    const c = -(tr.curvAt(k.s + k.v * 0.18) + tr.curvAt(k.s + k.v * 0.42)) / 2; // >0: Rechtskurve
    const need = clamp(c * k.drift * k.v, 0.3, 1.25), e = wrapPi(tr.yawAt(k.s + k.v * 0.3) - k.yaw);
    const fix = clamp(-e * 1.7, -0.55, 0.55) - edge * 0.9;
    return (k.drift * (need - DRIFT_BASE) * 0.85 + fix) * (1 - own * 0.55);
  }
  const e = wrapPi(tr.yawAt(k.s + 4 + k.v * 0.2) - k.yaw);
  const pull = clamp(-e * 1.8 - edge * 0.5, -0.9, 0.9);
  // Gegen den Spieler wird kaum gezogen, mit ihm etwas mehr
  const against = pull * inp.steer < 0;
  return pull * Math.max(0, 1 - own * (against ? 1.5 : 0.75));
}
