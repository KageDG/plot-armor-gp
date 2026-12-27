// Plays whole runs without a screen, for balancing.   node tools/bot.mjs [runs] [skill 0..1] [paper]
import * as R from '../js/rules.js'; import { SEEN, KIND, NEED } from '../js/content.js';
const runs = +process.argv[2] || 60, skill = +(process.argv[3] ?? .5), paper = process.argv[4] || 'plate', startOnly = process.argv[5] === 'new';
const ends = {}, folds = Array.from({ length: 21 }, () => []), used = {}, won = {}; let wins = 0;
export function best(S, skill, rnd = Math.random) { let b = null; const B = S.blots; const tries = 6 + skill * 220;
  for (let i = 0; i < tries; i++) { const a = B[Math.floor(rnd() * B.length)], c = B[Math.floor(rnd() * B.length)]; if (a === c) continue; const j = skill > .3 ? .9 : .3; let k = R.crease(a.x, a.y, c.x + (rnd() - .5) * j, c.y + (rnd() - .5) * j); if (S.law === 'ruler') k = R.straighten(k, a.x, a.y); const f = R.look(S, k); if (!f.valid) continue; const s = R.score(S, f).total; if (!b || s > b.s) b = { s, k }; } return b; }
/** How good is this set of answers? Average of decent folds on fresh pages. */
function val(S, seen) { let t = 0; for (let n = 0; n < 5; n++) { const C = structuredClone({ ...S, offer: null }); C.seen = seen.map(s => ({ ...s })); C.rng = 1000 + n * 77 + S.session * 1000; C.plate = 1; R.startPlate(C); for (let k = 0; k < 2; k++) { let x = 7 + n; const r = () => (x = (x * 16807) % 2147483647) / 2147483647; const b = best(C, .1, r); if (!b) continue; const o = R.press(C, b.k); if (o) { t += Math.sqrt(o.r.total); R.live(C); } } } return t; }
for (let g = 0; g < runs; g++) {
  const open = startOnly ? Object.keys(SEEN).concat(Object.keys(KIND)).filter(i => !NEED[i]) : null, S = R.newRun({ seed: g * 7919 + 13, paper, open }); let over = false;
  while (!over) {
    let moves = 0; while (true) { const b = best(S, skill), k = b ? b.k : R.crease(3, 4, -2, -3); const o = R.press(S, k); if (!o) { S.folds--; if (S.folds <= 0) { over = true; break; } continue; } folds[Math.min(20, R.plateNo(S))].push(o.r.total); moves++; if (o.won) break; if (o.lost) { over = true; break; } R.live(S); }
    if (over) break; if (R.finished(S)) { wins++; over = true; for (const s of S.seen) won[s.id] = (won[s.id] || 0) + 1; ends[21] = (ends[21] || 0) + 1; break; }
    R.finishPlate(S); for (let n = 0; n < 4; n++) { const I = S.offer.map((o, i) => [o, i]).filter(([o]) => !o.taken && R.costOf(S, o) <= S.gold && (S.free || S.gold - R.costOf(S, o) >= 2)); if (!I.length) break; const v0 = val(S, S.seen), v = o => o.t === 'seen' ? (o.w ??= val(S, [...S.seen.slice(S.seen.length >= S.slots ? 1 : 0), { id: o.id, n: ['fishbone', 'door'].includes(o.id) ? 3 : o.id === 'buttons' ? 25 : 0 }]) / v0) : 1.06 + Math.random() * .1; I.sort((a, b) => v(b[0]) - v(a[0])); const o = I[0][0]; if (o.t === 'seen' && S.seen.length >= S.slots) { const full = val(S, S.seen), w = S.seen.map((s, i) => [val(S, [...S.seen.filter(t => t !== s), { id: o.id, n: 0 }]), i]).sort((a, b) => b[0] - a[0])[0]; if (w[0] > full * 1.05) R.forget(S, w[1]); else if (!S.free) break; else { const q = I.find(([o]) => o.t === 'well'); if (!q) break; R.answer(S, q[1]); continue; } } if (o.t === 'seen') used[o.id] = (used[o.id] || 0) + 1; if (R.answer(S, I[0][1]) !== true) break; }
    R.nextPlate(S);
  }
  if (!ends[21] || S.score < S.target) { const i = R.plateNo(S); if (!(R.finished(S) && S.score >= S.target)) ends[i] = (ends[i] || 0) + 1; }
}
const q = (a, p) => { a.sort((x, y) => x - y); return a[Math.floor(a.length * p)] | 0; };
console.log(`skill ${skill}  paper ${paper}  wins ${wins}/${runs}`); let alive = runs;
for (let i = 0; i < 21; i++) { const d = ends[i] || 0; if (folds[i].length) console.log(`${i + 1}`.padStart(2), `S${(i / 3 | 0) + 1}.${i % 3 + 1}`, 'alive', `${alive}`.padStart(3), 'fail', `${alive ? Math.round(100 * d / alive) : 0}%`.padStart(4), ' fold median', q(folds[i], .5), ' p90', q(folds[i], .9), ' target', R.targetOf({ session: (i / 3 | 0) + 1, plate: i % 3 + 1, paper, fever: 0 })); alive -= d; }
if (process.argv[6]) console.log(Object.keys(used).map(k => [k, ((won[k] || 0) / used[k]).toFixed(2), used[k]]).sort((a, b) => b[1] - a[1]).map(x => x.join(' ')).join('\n'));
