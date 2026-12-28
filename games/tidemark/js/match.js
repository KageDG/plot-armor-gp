// Runs a match on this device: takes the ticks from the room and keeps the picture smooth.
import { Game } from './sim.js'; import { TPS } from './data.js';
export class Match {
  constructor(m, view, me) { this.g = new Game(m); this.me = me; this.view = view; this.q = new Map(); this.hi = 0; this.acc = 0; this.bad = 0; this.sums = new Map(); this.add(m.t || 0, m.log || []); while (this.hi - this.g.t > 30 && !this.g.over) this.one(); }
  add(t, list, h) { for (const [k, c] of list) this.q.set(k, [...(this.q.get(k) || []), ...c]); this.hi = Math.max(this.hi, t); if (h !== undefined) this.sums.set(t, h); }
  one() { const g = this.g, t = g.t; g.step(this.q.get(t)); this.q.delete(t); if (this.sums.has(g.t)) { if (this.sums.get(g.t) !== g.hash()) this.bad++; this.sums.delete(g.t); } }
  update(dt, online) {
    const g = this.g; if (g.over) { this.acc = Math.min(1, this.acc + dt * TPS); return; } let lag = this.hi - g.t; if (lag > 40) { while (this.hi - g.t > 4 && !g.over) this.one(); lag = this.hi - g.t; } let sp = 1; if (online) sp = lag > 8 ? 1.6 : lag > 5 ? 1.12 : lag < 2 ? .9 : 1; else if (lag > 12) sp = 3; this.acc += dt * TPS * sp; let n = 0;
    while (this.acc >= 1 && g.t < this.hi && !g.over && n++ < 12) { this.one(); this.acc--; this.view.tick(); } if (this.acc > 1) this.acc = 1;
  }
}
