// One night: which heat is next, what is on the car, what is in the toy box.
import { CARS, PARTS, PIECES, HEATS, RULES, START, LIVES } from './content.js';
import { rng } from './util.js';
import { save, store } from './save.js';
const seedNow = () => (Date.now() ^ Math.random() * 1e9) >>> 0;
export class Run {
  static start(car, level = 0) { const r = new Run({ car, level, heat: 0, lives: LIVES, beads: 0, parts: {}, deck: [...START], rule: 'plain', seed: seedNow(), n: 0, time: 0, log: [] }); if (car === 'blocko') { const k = r.rng(77).pick(Object.keys(PARTS).filter(p => PARTS[p].r === 1)); r.parts[k] = 1; } save.nights++; r.keep(); return r; }
  static resume() { return save.run ? new Run(save.run) : null; }
  constructor(d) { Object.assign(this, structuredClone(d)); }
  keep() { const { car, level, heat, lives, beads, parts, deck, rule, seed, n, time, log, bought = 0 } = this; save.run = structuredClone({ car, level, heat, lives, beads, parts, deck, rule, seed, n, time, log, bought }); store(); }
  end() { save.run = null; store(); }
  rng(k) { return rng((this.seed ^ Math.imul(k + 1, 0x9E3779B1) ^ this.n * 7919) >>> 0); }
  get H() { return HEATS[this.heat]; } get goal() { return Math.max(1, this.H.goal + (this.H.boss ? 0 : RULES[this.rule].goal || 0)); } get ruleId() { return this.H.boss ? 'plain' : this.rule; }
  /** three blister packs: a part for the car and a piece for the road, take both or neither */
  packs(rare = false, k = 0) {
    const r = this.rng(300 + this.heat * 17 + k), luck = (this.parts.dice ? .14 : 0) + this.heat * .018 + (rare ? .45 : 0), out = [], ids = Object.keys(PARTS), pcs = Object.keys(PIECES), used = new Set(), usedP = new Set(); const mine = new Set(this.deck.map(p => PIECES[p].tag)), tags = new Set(Object.keys(this.parts).flatMap(p => PARTS[p].tags));
    for (let i = 0; i < 3; i++) { const q = r(), tier = q < .05 + luck * .35 ? 2 : q < .27 + luck || rare ? 1 : 0; let pool = ids.filter(p => PARTS[p].r === tier && !used.has(p) && !(PARTS[p].r === 2 && this.parts[p])); if (!pool.length) pool = ids.filter(p => PARTS[p].r <= 1 && !used.has(p)); const fit = pool.filter(p => PARTS[p].tags.some(t => mine.has(t))); const part = fit.length && r() < .45 ? r.pick(fit) : r.pick(pool); used.add(part);
      let pp = pcs.filter(p => !usedP.has(p)); if (tier === 2 || tier === 1 && r() < .4) { const mean = pp.filter(p => PIECES[p].mean); if (mean.length) pp = mean; } const match = pp.filter(p => tags.has(PIECES[p].tag) || PARTS[part].tags.includes(PIECES[p].tag)); const piece = match.length && r() < .4 ? r.pick(match) : r.pick(pp); usedP.add(piece); out.push({ part, piece, tier: PARTS[part].r }); } return out;
  }
  take(p) { this.parts[p.part] = (this.parts[p.part] || 0) + 1; this.deck.push(p.piece); save.parts++; save.seen[p.part] = 1; }
  fits(p) { const has = new Set(this.deck.map(k => PIECES[k].tag)), tags = PARTS[p.part].tags, own = Object.keys(this.parts).filter(k => PARTS[k].tags.includes(PIECES[p.piece].tag)); const a = [...new Set(this.deck.filter(k => tags.includes(PIECES[k].tag)))]; void has; return { part: a, piece: own, self: tags.includes(PIECES[p.piece].tag) }; }
  /** two notes to choose from for the next heat */
  notes() { const r = this.rng(900 + this.heat); return ['plain', ...r.shuffle(Object.keys(RULES).filter(k => k !== 'plain'))].slice(0, 3).filter((k, i) => i < 3); }
  get batteryCost() { return 180 + 110 * (this.bought || 0) + this.level * 25; }
  next() { this.heat++; this.n++; }
}
export const unlocked = id => !CARS[id].unlock || CARS[id].unlock[1](save);
