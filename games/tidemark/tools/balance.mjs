// Plays bot matches and prints how the classes and cards do.   node tools/balance.mjs [rounds] [2 = 2v2] [bot level]
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { Game } from '../js/sim.js'; import { SIDES, MAPS, CLASSES, RULES } from '../js/data.js';
const [rounds = 6, team = 1, lvl = 2, lvl2 = lvl] = isMainThread ? process.argv.slice(2).map(Number) : workerData.a;
function run(part, parts) {
  const res = []; let k = 0;
  for (let r = 0; r < rounds; r++) for (let m = 0; m < MAPS.length; m++) for (const a of SIDES[0]) for (const b of SIDES[1]) {
    if (k++ % parts !== part) continue; const seed = r * 7919 + m * 104729 + k * 31, two = team === 2;
    const P = [{ side: 0, cls: a, bot: lvl }, { side: 1, cls: b, bot: lvl2 }]; if (two) P.push({ side: 0, cls: SIDES[0][(SIDES[0].indexOf(a) + r) % 3], bot: lvl }, { side: 1, cls: SIDES[1][(SIDES[1].indexOf(b) + r) % 3], bot: lvl2 });
    const g = new Game({ seed, map: m, players: P }); while (!g.over) g.step();
    res.push({ m, a, b, w: g.over, t: g.sec, light: g.light / g.maxLight, k: g.p[0].st, d: g.p[1].st, dealt: g.tw.filter(t => t.o === 0).map(t => [t.c.id, t.dealt / t.spent]) });
  } return res;
}
if (!isMainThread) parentPort.postMessage(run(workerData.p, 2));
else {
  const all = (await Promise.all([0, 1].map(p => new Promise(ok => new Worker(new URL(import.meta.url), { workerData: { p, a: [rounds, team, lvl, lvl2] } }).on('message', ok))))).flat();
  const pc = f => { const x = all.filter(f); return x.length ? (100 * x.filter(q => q.w === 2).length / x.length).toFixed(0).padStart(4) + '%' : '   -'; };
  console.log(`${all.length} matches, the deep wins ${pc(() => 1)}   mean length ${(all.reduce((s, q) => s + q.t, 0) / all.length).toFixed(0)} s   mean light left when keepers win ${(100 * all.filter(q => q.w === 1).reduce((s, q) => s + q.light, 0) / (all.filter(q => q.w === 1).length || 1)).toFixed(0)}%`);
  console.log('deep wins by'.padEnd(12), SIDES[1].map(b => b.padStart(8)).join('')); for (const a of SIDES[0]) console.log(a.padEnd(12), SIDES[1].map(b => pc(q => q.a === a && q.b === b).padStart(8)).join(''), '  all', pc(q => q.a === a)); console.log('all'.padEnd(12), SIDES[1].map(b => pc(q => q.b === b).padStart(8)).join(''));
  console.log('maps: ' + MAPS.map((m, i) => m.id + pc(q => q.m === i)).join('  ')); const avg = f => (all.reduce((s, q) => s + f(q), 0) / all.length).toFixed(0); console.log('money made: keepers', avg(q => q.k.made), ' deep', avg(q => q.d.made));
  const T = [0, 0, 0, 0, 0]; for (const q of all) if (q.w === 2) T[Math.min(4, Math.floor(q.t / 60))]++; console.log('deep wins by minute', T.join(' '));
  for (const s of [0, 1]) for (const c of SIDES[s]) { const x = all.filter(q => (s ? q.b : q.a) === c); console.log('\n' + c + ': ' + CLASSES[c].cards.map((k, i) => { let u = 0, w = 0, n = 0; for (const q of x) { const st = s ? q.d : q.k; u += st.use[i]; if (st.use[i]) { n++; if ((q.w === 2) === !!s) w++; } } const e = s ? '' : (() => { let v = 0, m = 0; for (const q of x) for (const [id, d] of q.dealt) if (id === k.id) { v += d; m++; } return m ? ' dmg/$' + (v / m).toFixed(1) : ''; })(); return `${k.id} ${(u / x.length).toFixed(1)}x ${n ? (100 * w / n).toFixed(0) : '-'}%${e}`; }).join(' | ')); }
}
