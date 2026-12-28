// Bots. They run inside the simulation, use the same commands as people and see nothing a person could not see.
import { TPS, RULES as R, W, H } from './data.js';
// How much a bot likes a card, before it looks at the board.
const LIKE = {
  deckgun: 1.1, swivel: .8, harpoon: 1.1, keg: .35, watch: .5, mortar: 1.1, grape: 1, nest: .35, chainshot: .9, mines: .6, longtom: 1, ironclad: 1.3, rockets: 1.2, magazine: .5,
  wick: 1, spark: 1.1, brazier: .9, candles: .5, moths: .8, fresnel: 1, oil: .9, prism: 1.1, fogl: .4, signal: .5, mirror: 1.2, stormrod: 1.3, kiln: 1.2, aurora: 1,
  buoy: 1.1, net: .8, crates: .4, stall: .9, urchins: .7, winch: .7, saw: 1.1, ballast: 1.1, shed: .45, drain: .7, maw: .8, crane: .8, ballista: 1.3, gate: .7,
  crabs: 1, shrimp: .6, hermit: .9, puffer: .8, jelly: .8, eels: 1, brood: 1.1, remora: .5, cuttle: .9, emperor: 1.3, manowar: 1.2, piranha: 1.1, sawfish: 1, reef: .9,
  deckhand: 1, rats: .7, barnacle: 1, lantern: .5, gulls: .8, bosun: .6, cannoneer: 1, anchor: 1.1, surgeon: .6, coffin: 1.1, captain: 1.2, galleon: 1.2, siren: .8, bell: .8,
  lurker: 1, angler: .7, worms: .9, squid: .8, isopod: 1, gulper: 1, ray: 1, nautilus: 1, leech: .8, leviathan: 1.3, kraken: 1.2, rift: .8, dread: .5, twin: 1.1,
};
const SPEED = [0, 34, 16, 8]; // ticks between two thoughts
const d2 = (ax, ay, bx, by) => (ax - bx) * (ax - bx) + (ay - by) * (ay - by);
/** For each free tile: how much lane lies within reach. */
function cover(g, r) {
  const key = 'c' + r; if (g[key]) return g[key]; const out = new Float32Array(W * H), p = { x: 0, y: 0 };
  for (const L of g.L) for (let d = 1.5; d < L.len; d += .5) { let k = 0; while (k < L.seg.length - 1 && d > L.seg[k].s + L.seg[k].l) k++; const s = L.seg[k]; p.x = s.x + s.dx * (d - s.s); p.y = s.y + s.dy * (d - s.s); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d2(x + .5, y + .5, p.x, p.y) < r * r) out[y * W + x] += 1 / g.L.length; }
  return g[key] = out;
}
function choose(g, list) { let s = 0; for (const q of list) s += q[0]; let v = g.rnd() * s; for (const q of list) if ((v -= q[0]) <= 0) return q[1]; return list.length ? list[list.length - 1][1] : null; }
/** Densest spot of creatures (or towers) for a circle of radius r. */
function cluster(list, r, val) { let best = null, bv = 0; for (const a of list) { let v = 0; for (const b of list) if (d2(a.x, a.y, b.x, b.y) < r * r) v += val(b); if (v > bv) { bv = v; best = a; } } return [best, bv]; }

function keeper(g, p, ai, out) {
  const smart = p.bot, foes = g.u.filter(u => u.o !== p.i), mine = g.tw.filter(t => t.o === p.i), tier = g.tier();
  const threat = foes.reduce((s, u) => s + u.hp + u.sh, 0);
  if (smart > 1 && p.power <= g.t && threat > 150 + g.sec * 2.2) {
    const w = p.C.power; if (w.aim) { const [b, v] = cluster(foes.filter(u => !u.c.heavy || p.cls === 'battery'), w.r, u => u.hp); const late = b && b.d / g.L[b.l].len > (p.cls === 'riggers' ? .55 : .2); if (b && late && v > 110 + g.sec * 1.6) out.push({ k: 'power', x: b.x, y: b.y }); } else if (foes.length > 4 || threat > 500) out.push({ k: 'power' });
  }
  const spell = p.C.cards[14]; if (smart > 1 && !g.can(p, 14) && !(ai.want && ai.want.card && ai.want.card.t === 3) && p.money > spell.cost + 40) { if (spell.shift) { if (threat > 3000 && mine.length > 5) out.push({ k: 'cast', c: 14, x: 4, y: 6 }); } else { const [b, v] = cluster(foes, spell.r, u => u.hp); if (b && v > 1500) out.push({ k: 'cast', c: 14, x: b.x, y: b.y }); } }
  if (!ai.want || (ai.want.card && g.can(p, ai.want.card.i) === 'banned') || g.t > ai.until) {
    // upgrade something good, or build something new?
    const ups = mine.filter(t => t.rank < 3 && t.c.atk && (t.rank < 2 || tier > 1)); const free = mine.length; ai.until = g.t + 45 * TPS;
    if (ups.length && free > 3 && g.rnd() < (smart === 1 ? .15 : Math.min(.62, .16 + free * .035))) { ups.sort((a, b) => b.dealt / b.spent - a.dealt / a.spent); ai.want = { up: ups[Math.floor(g.rnd() * Math.min(smart === 3 ? 2 : 4, ups.length))].id }; }
    else {
      const shell = foes.reduce((s, u) => s + (u.c.shell || 0) * u.hp, 0) / (threat || 1), many = foes.length > 12, fl = foes.filter(u => u.c.float).length / (foes.length || 1), hid = foes.some(u => u.c.stealth);
      const list = []; for (const c of p.C.cards) {
        if (c.kind === 'spell' || c.t > tier || p.bans.includes(c.id) || c.max && mine.filter(t => t.c === c).length >= c.max) continue; let v = LIKE[c.id]; const have = g.tw.filter(t => t.c === c).length + g.tr.filter(t => t.c === c).length;
        if (c.aura || c.chill) v = mine.length > 4 && !have ? 1 : .08; if (c.earn) v = g.sec < 110 ? 1.4 : 0; if (c.kind !== 'tower') { if (mine.length < 3) v *= .3; v /= 1 + have * .9; }
        if (smart > 1) { if (c.type === 'shot' && !c.pierce && c.atk) v *= shell > 3 ? .7 : 1; if (c.pierce && shell > 3) v *= 1.5; if (many && (c.splash || c.atk === 'pulse' || c.atk === 'cone' || c.atk === 'chain')) v *= 1.5; if (c.ground || c.kind !== 'tower') v *= 1 - fl * .7; if (c.reveal && hid) v *= 3; v *= c.t === tier ? 1.5 : c.t === tier - 1 ? .8 : .4; }
        v /= 1 + have * .22; list.push([v * v, c]);
      } const c = choose(g, list); ai.want = c ? { card: c } : null;
    }
  }
  const w = ai.want; if (!w) return;
  if (w.up) { const t = g.tw.find(t => t.id === w.up); if (!t || t.rank > 2) ai.want = null; else if (p.money >= g.upCost(p, t)) { out.push({ k: 'up', id: t.id }); ai.want = null; } return; }
  const c = w.card; if (g.can(p, c.i)) return; let best = -1, bx = 0, by = 0; const map = cover(g, c.r > 0 ? Math.min(4, Math.round(c.r * 2) / 2) : 2);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!g.spot(c, x, y)) continue; let v;
    if (c.kind === 'tower') {
      v = c.earn ? 6 - map[y * W + x] : map[y * W + x]; if (c.aura) { v = 0; for (const t of mine) if (t.c.atk && d2(t.x, t.y, x + .5, y + .5) < c.r * c.r) v += t.spent / 50; } else if (!c.earn) { for (const t of g.tw) if (t.c.aura && t.o === p.i && d2(t.x, t.y, x + .5, y + .5) < t.c.r * t.c.r) v += 1.2; }
      if (c.min || c.r > 3) v += g.rnd(); v += .35 * (y / H);
    } else { const m = cover(g, 2); v = 0; for (const t of g.tw) if (d2(t.x, t.y, x + .5, y + .5) < 5) v++; v += m[y * W + x] * .1; if (c.kind === 'trap' && y < 3) v -= 1; }
    v += g.rnd() * (smart === 1 ? 6 : smart === 2 ? 2.2 : 1); if (v > best) { best = v; bx = x; by = y; }
  }
  if (best > -1) { out.push({ k: 'build', c: c.i, x: bx, y: by }); if (c.atk && !ai.first) ai.first = 1; } ai.want = null;
}

function deep(g, p, ai, out) {
  const smart = p.bot, tier = g.tier(), mine = g.u.filter(u => u.o === p.i), late = g.sec > R.dawn - 45;
  if (smart > 1 && p.power <= g.t && mine.length) {
    const near = mine.filter(u => u.d / g.L[u.l].len > .3);
    if (p.cls === 'shoal' && near.length > 6) out.push({ k: 'power' });
    if (p.cls === 'drowned' && g.dead.filter(d => d.o === p.i && !d.c.token && g.t - d.t < 11 * TPS).reduce((s, d) => s + d.c.cost / d.c.n, 0) > 90 + g.sec * .8) out.push({ k: 'power' });
    if (p.cls === 'abyss' && near.reduce((s, u) => s + u.val, 0) > 60 + g.sec * .5) { const inr = g.tw.filter(t => t.c.atk && near.some(u => d2(u.x, u.y, t.x, t.y) < t.c.r * t.c.r)); const [b] = cluster(inr, 2.2, t => t.spent); if (b) out.push({ k: 'power', x: b.x, y: b.y }); }
  }
  for (const i of [9, 14]) { const c = p.C.cards[i]; if (smart < 2 || c.kind !== 'spell' || g.can(p, i) || p.money < c.cost + 40) continue; if (c.soakAll) { const inr = g.tw.filter(t => t.c.atk && mine.some(u => d2(u.x, u.y, t.x, t.y) < t.c.r * t.c.r)); const [b, v] = cluster(inr, c.r, t => t.spent); if (b && v > 260 && mine.reduce((s, u) => s + u.val, 0) > 120) out.push({ k: 'cast', c: i, x: b.x, y: b.y }); } else { const [b, v] = cluster(mine.filter(u => u.d > 4), c.r, u => u.val); if (b && v > 100 + g.sec * .5) { const f = Math.min(1, .8); out.push({ k: 'cast', c: i, x: b.x + (b.x - b.px) * 12 * f, y: b.y + (b.y - b.py) * 12 * f }); } } }
  if (!ai.plan || g.t > ai.until) { // save up for a push: something sturdy in front, the crowd behind it
    const have = p.C.cards.filter(c => !c.kind.startsWith('sp') && c.t <= tier && !p.bans.includes(c.id)), traps = g.tr.length, stop = g.tw.filter(t => t.c.splash || t.c.atk === 'pulse' || t.c.atk === 'cone' || t.c.atk === 'chain').length / (g.tw.length || 1), light = g.tw.filter(t => t.c.type === 'light').length / (g.tw.length || 1);
    const val = c => { let v = LIKE[c.id]; if (smart > 1) { v *= c.t === tier ? 1.7 : c.t === tier - 1 ? .9 : .4; if (c.n > 3) v *= 1.5 - stop; if (c.float) v *= 1 + Math.min(.8, traps * .12); if (c.shell) v *= 1.25 - light * .5; if (c.gloom) v *= .8 + light * .9; } return v * v; };
    ai.until = g.t + 34 * TPS; ai.plan = []; let left = (smart === 1 ? 50 : 70) + g.sec * (g.rnd() < .5 ? .5 : 1.15); left = Math.min(left, late ? 220 : 520);
    const spend = p.C.cards.map(c => p.st.use[c.i] * c.cost); const r = have.filter(c => p.rank[c.i] < 2 && p.st.use[c.i] > 1);
    if (smart > 1 && r.length && g.sec > 40 && !late && g.rnd() < .33) { r.sort((a, b) => spend[b.i] - spend[a.i]); ai.plan.push({ rank: r[0].i }); }
    while (left > 25 && ai.plan.length < 9) { const c = choose(g, have.filter(c => c.cost <= left + 60).map(c => [val(c) * (ai.plan.length && c.aura ? 1.6 : 1), c])); if (!c) break; ai.plan.push({ c }); left -= c.cost; }
    ai.plan.sort((a, b) => (a.rank !== undefined ? -1 : 0) - (b.rank !== undefined ? -1 : 0) || (a.c && b.c ? (b.c.hp / b.c.n > a.c.hp / a.c.n && b.c.spd <= a.c.spd ? 1 : -1) : 0)); ai.need = ai.plan.reduce((s, q) => s + (q.c ? q.c.cost : 0), 0) * (smart === 1 ? .3 : .8); ai.go = 0;
    if (g.L.length > 1) { const pow = g.L.map((L, l) => { let s = 0; for (const t of g.tw) for (const q of L.seg) if (d2(q.x + q.dx * q.l / 2, q.y + q.dy * q.l / 2, t.x, t.y) < 7) s += t.spent; return s; }); ai.lane = smart > 1 && g.rnd() < .75 ? pow.indexOf(Math.min(...pow)) : Math.floor(g.rnd() * g.L.length); } else ai.lane = 0;
  }
  if (!ai.go && p.money < ai.need && !late) return; ai.go = 1;
  while (ai.plan.length) { const q = ai.plan[0]; if (q.rank !== undefined) { const v = g.rankCost(p, q.rank); if (v && p.money >= v) out.push({ k: 'rank', c: q.rank }); else if (v && p.money > v * .5) return; ai.plan.shift(); if (v) return; continue; } if (g.can(p, q.c.i)) return; out.push({ k: 'send', c: q.c.i, l: ai.lane }); ai.plan.shift(); if (smart < 3) return; p.ai.hold = 0; return; } ai.plan = null;
}

export function think(g, p) {
  if ((g.t + p.i * 5) % SPEED[p.bot]) return []; const out = [], ai = p.ai; if (p.side) deep(g, p, ai, out); else keeper(g, p, ai, out); return out;
}
/** Which two cards a bot bans: the ones it would like to play itself, with some luck. */
export function botBans(cls, n, rnd, taken = []) { const a = cls.cards.filter(c => !taken.includes(c.id)).map(c => [(LIKE[c.id] || .8) * (c.t === 3 ? 1.3 : c.t === 2 ? 1.1 : .8) * (.5 + rnd()), c.id]).sort((x, y) => y[0] - x[0]); return a.slice(0, n).map(x => x[1]); }
