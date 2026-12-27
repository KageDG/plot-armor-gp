// Kampf-Logik. Eine Seite = 3 Panels, beide Seiten handeln gleichzeitig.
import { TYPES } from './genome.js';
import { RULES, ENEMY_RULES, suspects, PENALTY, PROPS } from './rules.js';
import { clamp } from './util.js';

export const BASIC = {
  G: { id: 'G', name: 'Guard', basic: true, cost: 0, step: 0, take: .35, will: 1, txt: 'You take only 35% damage and gain 1 Will.' },
  F: { id: 'F', name: 'Advance', basic: true, cost: 0, step: -1, take: .7, will: 0, txt: 'One step closer. 30% less damage.' },
  B: { id: 'B', name: 'Fall back', basic: true, cost: 0, step: 1, take: .7, will: 0, txt: 'One step further away. 30% less damage.' },
};
const STAT_OF = { W: 'kraft', H: 'tempo', L: 'blick' };
export const statBonus = (g, t) => Math.max(0, g.stats[STAT_OF[t]] - 1);
export const maxHpOf = (g, relics = []) => 48 + g.stats.zaeh * 7 + (relics.includes('herz') ? 12 : 0);
export const maxWillOf = (g, relics = []) => 4 + (g.stats.zaeh >= 3 ? 1 : 0) + (g.stats.zaeh >= 5 ? 1 : 0) + (relics.includes('tinte') ? 1 : 0);

export function newFight({ player, foe, r }) {
  const st = () => ({ bleed: 0, mark: 0, bind: 0, stun: 0, shield: 0 });
  const R = player.relics || [];
  const F = {
    r, page: 0, dist: R.includes('kompass') ? (foe.startDist ?? 2) : foe.startDist ?? 2, over: null, last: [null, null, null], evidence: [], plan: [null, null, null], marks: {},
    p: { hp: player.hp, max: maxHpOf(player.spirit, R), will: 2 + (R.includes('kaffee') ? 1 : 0), maxWill: maxWillOf(player.spirit, R), press: R.includes('narbe') ? 30 : 0, st: st(), g: player.spirit, relics: R, power: player.spirit.rule, store: 0, lastWord: true, steam: 0, reveal: false, dodge: false },
    e: { hp: foe.hp, max: foe.hp, st: st(), g: foe.spirit, dmgK: foe.dmgK, rule: foe.rule, pen: foe.pen, penN: foe.penN, susp: suspects(foe.rule, r, foe.nSusp || 3), wrong: [], exposed: false, hidden: foe.hidden ?? 1, gimmick: foe.gimmick || null, phase2: foe.phase2 || null, phase: 1, sigCd: 1, plan: [], known: [], name: foe.name },
    prop: { id: foe.prop, used: false, up: R.includes('werkzeug') ? 2 : 1 }, guessed: 0, stats: { dealt: 0, taken: 0, wins: 0 },
  };
  if (R.includes('mantel')) F.p.st.shield = 8;
  if (player.next) { if (player.next.shield) F.p.st.shield += player.next.shield; if (player.next.will) F.p.will += player.next.will; if (player.next.press) F.p.press += player.next.press; }
  beginPage(F); return F;
}

export function beginPage(F) {
  const { r, e, p } = F; F.page++; F.i = 0; F.splash = -1;
  if (F.page > 1) p.will = Math.min(p.maxWill, p.will + 2);
  // Gegner plant
  let d = F.dist; const used = new Set(), plan = [];
  for (let i = 0; i < 3; i++) {
    const c = e.g.moves.map((m, k) => ({ m, k })).filter(x => !used.has(x.k) && !(x.k === 3 && e.sigCd > 0));
    let pick = r.weighted([...c, 'G', 'F', 'B'], x => {
      if (x === 'G') return .35 + (e.hp < e.max * .35 ? .5 : 0); if (x === 'F') return d === 3 ? .8 : .15; if (x === 'B') return d === 1 ? .35 : .05;
      const nd = clamp(d + (x.m.step || 0), 1, 3); return (nd >= x.m.min && nd <= x.m.max ? 3 : .35) * (x.k === 3 ? 1.6 : 1);
    });
    if (typeof pick === 'string') { if (plan.some(q => q.basic)) { i--; continue; } plan.push(BASIC[pick]); d = clamp(d + BASIC[pick].step, 1, 3); } else { used.add(pick.k); plan.push(pick.m); d = clamp(d + (pick.m.step || 0), 1, 3); if (pick.k === 3) e.sigCd = 3; }
  }
  e.sigCd--; e.plan = plan;
  const hid = e.exposed || p.reveal ? 0 : e.hidden, H = r.some([0, 1, 2], hid); p.reveal = false;
  e.known = [0, 1, 2].map(i => !H.includes(i) || plan[i] === e.g.moves[3] || r.chance((p.g.stats.blick - 1) * .13 + (p.relics.includes('brille') ? .25 : 0)));
  // Eigenheiten der Bosse
  F.marks = {}; const gm = [e.gimmick, e.phase === 2 ? e.phase2 : null].filter(Boolean);
  if (gm.includes('swap') && F.page > 1) F.marks.swap = r.some([0, 1, 2], 2).sort();
  if (gm.includes('tear')) F.marks.tear = r.int(3);
  if (gm.includes('erase') && F.lastBest !== undefined) F.marks.erase = F.lastBest;
  if (F.marks.erase !== undefined && F.marks.tear === F.marks.erase) delete F.marks.tear;
  F.plan = [null, null, null]; F.pageDealt = [0, 0, 0];
}

export const moveOf = (F, id) => id === null ? null : typeof id === 'number' ? F.p.g.moves[id] : id === 'X' ? { id: 'X', name: PROPS[F.prop.id].name, basic: true, cost: 0, step: 0, prop: F.prop.id, take: 1 } : BASIC[id];
export const costOf = (F, id) => typeof id === 'number' ? F.p.g.moves[id].cost : 0;
export function canPlace(F, slot, id) {
  if (F.marks.tear === slot && typeof id === 'number') return 'This panel is torn: no attack possible.';
  const rest = F.plan.reduce((a, x, i) => a + (i === slot || x === null ? 0 : costOf(F, x)), 0);
  if (typeof id === 'number' && F.plan.some((x, i) => i !== slot && x === id)) return 'Each attack only once per page.';
  if (id === 'X' && (F.prop.used || F.plan.some((x, i) => i !== slot && x === 'X'))) return 'Already used.';
  if (rest + costOf(F, id) > F.p.will) return 'Not enough Will.';
  return null;
}
// Reihenfolge, in der die Panels wirklich laufen (Boss kann tauschen)
export const orderOf = F => { const o = [0, 1, 2]; if (F.marks.swap) { const [a, b] = F.marks.swap; [o[a], o[b]] = [o[b], o[a]]; } return o; };

// Vorschau: voraussichtliche Distanz und Duell-Ausgang, soweit bekannt
export function forecast(F) {
  let d = F.dist; const o = orderOf(F), out = [];
  for (let i = 0; i < 3; i++) {
    const id = F.plan[o[i]], pm = moveOf(F, id), em = F.e.plan[i], k = F.e.known[i];
    const ps = F.p.st.bind > i ? 0 : pm?.step || 0; d = clamp(d + ps + (k && !(F.e.st.bind > i) ? em.step || 0 : 0), 1, 3);
    const hit = pm && !pm.basic ? d >= pm.min && d <= pm.max : null, eh = k && !em.basic ? d >= em.min && d <= em.max : null;
    let duel = null; if (pm && !pm.basic && k && !em.basic && hit && eh) duel = duelOf(pm, em, F.splash === o[i]);
    out.push({ dist: d, hit, eh, duel, sure: k, erased: F.marks.erase === o[i] });
  }
  return out;
}
export const duelOf = (a, b, splash) => splash ? 'win' : a.type === b.type ? 'tie' : TYPES[a.type].beats === b.type ? 'win' : 'lose';

export function startPage(F) { // Wille bezahlen, Reihenfolge festlegen
  const o = orderOf(F); F.run = o.map(i => F.plan[i] ?? 'G'); F.runSplash = o.indexOf(F.splash);
  if (F.marks.erase !== undefined) { const k = o.indexOf(F.marks.erase); F.erasedAt = k; } else F.erasedAt = -1;
  F.p.will -= F.plan.reduce((a, x) => a + (x === null ? 0 : costOf(F, x)), 0); if (F.splash >= 0) F.p.press = 0;
  F.i = 0; F.prevC = null; F.pTypes = [];
}
export function needsMash(F) { // Gleicher Typ gegen gleichen Typ
  const q = peek(F); return q.pm && q.em && !q.pm.basic && !q.em.basic && q.pin && q.ein && !q.splash && q.pm.type === q.em.type;
}
function peek(F) {
  const i = F.i, { p, e } = F; let pm = moveOf(F, F.run[i]), em = e.plan[i]; const erased = F.erasedAt === i;
  if (erased) pm = null; const pstun = p.st.stun > 0, estun = e.st.stun > 0; if (pstun) pm = null; if (estun) em = null;
  let d = clamp(F.dist + (p.st.bind > 0 ? 0 : pm?.step || 0) + (e.st.bind > 0 ? 0 : em?.step || 0), 1, 3);
  if (pm?.prop === 'hydrant') d = 3;
  const splash = F.runSplash === i && pm && !pm.basic;
  const pin = !!pm && !pm.basic && (splash || (d >= pm.min && d <= pm.max)), ein = !!em && !em.basic && d >= em.min && d <= em.max && p.steam <= 0 && pm?.prop !== 'hydrant' && pm?.prop !== 'steam';
  return { pm, em, d, pin, ein, splash, erased, pstun, estun };
}

export function resolvePanel(F, mash = .5) {
  const { p, e, r } = F, i = F.i, q = peek(F), { pm, em, d, pin, ein, splash } = q; const from = F.dist; F.dist = d;
  const res = { i, id: F.run[i], pm, em, from, dist: d, pin, ein, splash, erased: q.erased, pstun: q.pstun, estun: q.estun, notes: [], duel: null, pd: 0, ed: 0, pheal: 0, eheal: 0 };
  if (p.st.stun) p.st.stun--; if (e.st.stun) e.st.stun--;
  const patk = pm && !pm.basic, eatk = em && !em.basic;
  let pk = 1, ek = 1;
  if (patk && eatk && pin && ein) {
    res.duel = duelOf(pm, em, splash);
    if (res.duel === 'tie') { const m = clamp(mash + (p.g.stats.tempo - 2) * .05); res.mash = m; pk = .6 + .9 * m; ek = 1.5 - .9 * m; if (m >= .58) res.tieWin = true; } else if (res.duel === 'win') { pk = 1.4; ek = .5; } else { pk = .5; ek = 1.35; }
  }
  const won = res.duel === 'win' || res.tieWin;
  // eigener Schaden
  if (patk) {
    let v = pm.dmg + statBonus(p.g, pm.type), k = pk; const last = i === 2, prev = F.prevC;
    const P = p.power;
    if (P === 'open' && i === 0) v += 5; if (P === 'final' && last) k *= 1.5; if (P === 'stubborn' && prev?.atk && prev.type === pm.type) v += 5; if (P === 'revenge' && p.store) { v += p.store; }
    if (P === 'counter' && prev && !prev.atk) k *= 1.6; if (P === 'sniper' && d === 3) v += 5; if (P === 'brawl' && d === 1) v += 4; if (P === 'blood' && (e.st.bleed || e.st.mark)) v += 4; if (P === 'risk' && p.hp < p.max / 2) k *= 1.35;
    if (P === 'triad' && last && new Set([...F.pTypes, pm.type]).size === 3) { v += 8; p.will = Math.min(p.maxWill, p.will + 1); res.notes.push('Triad'); }
    if (p.relics.includes('ring') && pm.cost === 0) v += 2; if (p.relics.includes('feder') && pm.type === 'L') v += 2; if (p.relics.includes('schlag') && pm.type === 'W') v += 2; if (p.relics.includes('schuh') && pm.type === 'H') v += 2;
    if (p.st.bind) k *= .75; if (splash) k *= p.relics.includes('stern') ? 2.8 : 2.3; if (pm.fx === 'crit' && r.chance(pm.fxN * .08)) { k *= 2; res.crit = true; }
    if (!pin) { k *= (p.g.stats.weite - 1) * .16; res.graze = k > 0; }
    if (em?.basic) k *= em.take ?? 1;
    let dmg = v * k; if (dmg > 0) dmg += e.st.mark; if (e.exposed) dmg *= 1.2; res.pd = Math.round(dmg);
    if (res.pd > 0 && P === 'revenge') p.store = 0;
    if (pin) applyFx(F, res, pm, p, e, won, true); else if (pm.fx === 'heal' || pm.fx === 'shield') applyFx(F, res, pm, p, e, won, true);
  }
  // Gegnerschaden
  if (eatk && ein) {
    let k = ek * e.dmgK; if (e.st.bind) k *= .75; if (pm?.basic) k *= pm.take ?? 1; if (pm?.guardUp) k *= .5;
    let dmg = (em.dmg + statBonus(e.g, em.type) * .5) * k + p.st.mark; if (em.fx === 'crit' && r.chance(.12)) { dmg *= 1.7; res.ecrit = true; }
    res.ed = Math.round(dmg); applyFx(F, res, em, e, p, res.duel === 'lose', false);
  }
  // Umgebung und Grundaktionen
  if (pm?.basic && pm.will) { p.will = Math.min(p.maxWill, p.will + pm.will + (p.relics.includes('tee') ? 1 : 0)); }
  if (pm?.prop) {
    F.prop.used = true; const u = F.prop.up; res.prop = pm.prop; const K = 1 + (e.max > 80 ? .5 : 0) + (e.max > 140 ? .5 : 0);
    if (pm.prop === 'lamp' && d < 3) res.pd = Math.round(12 * u * K); if (pm.prop === 'steam') p.steam = 2; if (pm.prop === 'mirror') { res.pd = Math.round(res.ed * u); res.ed = 0; } if (pm.prop === 'power') e.st.stun += 1; if (pm.prop === 'fruit') { heal(p, 9 * u, res); p.will = Math.min(p.maxWill, p.will + 1); } if (pm.prop === 'crate') p.st.shield += 12 * u; if (pm.prop === 'news') { e.st.mark += 3 * u; e.known = [true, true, true]; p.reveal = true; }
  }
  if (p.steam > 0) p.steam--;
  // Regel des Gegners
  const c = { i, atk: !!patk, type: patk ? pm.type : null, prev: F.prevC?.type, prevAtk: !!F.prevC?.atk, dist: d, dealt: res.pd, taken: res.ed, clash: res.duel === 'win' || res.tieWin ? 'win' : res.duel === 'lose' ? 'lose' : null, miss: !!patk && !pin, cost: patk ? pm.cost : null, guard: pm?.id === 'G', sameAsLast: F.last[i] === F.run[i] && typeof F.run[i] === 'number' };
  res.c = c;
  if (!q.erased && !q.pstun && RULES[e.rule].t(c)) {
    const n = e.penN; res.rule = { broken: e.exposed, pen: e.pen, n };
    if (e.exposed) res.pd += Math.round(n * 1.2); else {
      if (e.pen === 'thorn') res.ed += n; if (e.pen === 'heal') { const h = Math.min(e.max - e.hp, Math.round(n * 1.5)); res.eheal += h; e.hp += h; } if (e.pen === 'void') { res.voided = res.pd; res.pd = Math.round(res.pd * .25); } if (e.pen === 'will') { p.will = Math.max(0, p.will - 1); res.ed += Math.round(n / 3); } if (e.pen === 'bleed') p.st.bleed += Math.max(2, Math.round(n / 2));
      F.evidence.push({ page: F.page, i, name: pm ? pm.name : '–', type: c.type, dist: d, prev: F.prevC ? F.prevC.name : null, prevType: F.prevC?.type || null, clash: c.clash, cost: c.cost, vague: PENALTY[e.pen].vague });
    }
  }
  // Schaden anwenden
  const hit = (t, v) => { if (v <= 0) return 0; const s = Math.min(t.st.shield, v); t.st.shield -= s; const x = v - s; t.hp -= x; return x; };
  res.phit = hit(e, res.pd); res.ehit = hit(p, res.ed); F.stats.dealt += res.phit; F.stats.taken += res.ehit;
  F.pageDealt[i] = res.pd;
  if (c.clash === 'win') { F.stats.wins++; p.will = Math.min(p.maxWill, p.will + 1); if (p.power === 'greed') heal(p, 3, res); }
  if (c.clash === 'lose' && p.power === 'revenge') p.store = 7;
  let pr = (res.phit > 0 ? 9 : 0) + (c.clash === 'win' ? 16 : 0) + (res.ehit > 0 ? 6 : 0); if (p.power === 'loom') pr *= 2; if (p.relics.includes('spieluhr')) pr *= 1.3; if (!splash) p.press = Math.min(100, p.press + pr);
  if (p.hp <= 0 && p.power === 'last' && p.lastWord) { p.lastWord = false; p.hp = 1; p.press = 100; res.lastWord = true; }
  if (p.hp <= 0 && p.relics.includes('foto') && !F.fotoUsed) { F.fotoUsed = true; p.hp = 1; res.lastWord = true; }
  if (e.hp <= 0) { e.hp = 0; if (p.hp <= 0) p.hp = 1; F.over = 'win'; } else if (p.hp <= 0) { p.hp = 0; F.over = 'lose'; }
  if (p.st.bind) p.st.bind--; if (e.st.bind) e.st.bind--;
  if (res.newBind) { res.newBind.st.bind = 2; delete res.newBind; }
  F.prevC = { ...c, name: pm ? pm.name : '–' }; if (patk) F.pTypes.push(pm.type); F.i++; return res;
}
function heal(t, n, res) { const h = Math.min(t.max - t.hp, n); t.hp += h; res.pheal += h; }
function applyFx(F, res, m, me, you, won, mine) {
  const n = m.fxN; if (!m.fx) return;
  if (m.fx === 'mark') you.st.mark += n; if (m.fx === 'bleed') you.st.bleed += n; if (m.fx === 'bind') res.newBind = you; if (m.fx === 'stun' && won) you.st.stun += 1; if (m.fx === 'shield') me.st.shield += n * 2;
  if (m.fx === 'drain' || m.fx === 'heal') { const h = Math.min(me.max - me.hp, n + (m.fx === 'heal' ? 0 : 1)); me.hp += h; if (mine) res.pheal += h; else res.eheal += h; } if (m.fx === 'reveal' && mine) { me.reveal = true; }
  if (m.fx !== 'crit' && !(m.fx === 'stun' && !won)) res[mine ? 'pfx' : 'efx'] = m.fx;
}
export function endPage(F) { // Blutung, Riss klingt ab
  const { p, e } = F, out = { pb: 0, eb: 0 };
  if (!F.over) {
    if (e.st.bleed) { out.eb = Math.min(e.hp, e.st.bleed); e.hp -= out.eb; e.st.bleed--; } if (p.st.bleed) { out.pb = Math.min(p.hp - 1, p.st.bleed); p.hp -= out.pb; p.st.bleed--; }
    if (e.st.mark) e.st.mark--; if (p.st.mark) p.st.mark--;
    if (e.hp <= 0) F.over = 'win';
  }
  F.last = [...F.run]; const b = F.pageDealt.indexOf(Math.max(...F.pageDealt)); F.lastBest = F.pageDealt[b] > 0 ? b : undefined;
  if (!F.over && e.phase2 && e.phase === 1 && e.hp <= e.max / 2) { e.phase = 2; out.phase2 = true; const nr = F.r.pick(ENEMY_RULES.filter(x => x !== e.rule && !e.susp.includes(x))); e.rule = nr; e.susp = suspects(nr, F.r, 3); e.exposed = false; e.wrong = []; F.evidence = []; }
  if (!F.over) beginPage(F); return out;
}
export function accuse(F, rule) {
  const { p, e } = F; F.guessed++;
  if (rule === e.rule) { e.exposed = true; e.known = [true, true, true]; e.st.stun = 1; p.press = Math.min(100, p.press + 40); p.will = Math.min(p.maxWill, p.will + 1); return true; }
  e.wrong.push(rule); const d = Math.min(p.hp - 1, 5 + Math.round(e.penN * .6)); p.hp -= d; return -d;
}
export { ENEMY_RULES };
