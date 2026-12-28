// node games/last-match/tools/bot.mjs 20 [char] [heat] : a careful bot plays without a screen. For balancing and for finding crashes.
import { Sim } from '../js/sim.js';
import { brain } from './brain.mjs';
import { newRun, doors, go, cards, take, stock, price, EVENTS, eventFor, isFight, heal, rand, world, damage, maxShells } from '../js/run.js';
import { pattern, CHARS } from '../js/data.js';
const N = +process.argv[2] || 10, WHO = process.argv[3] || '', HEAT = +process.argv[4] || 0, BOX = process.argv[5] ? { hp: 2, dmg: 5, coin: 3, reroll: 3, luck: 3, speed: 2, heal: 2, shop: 2, revive: 1 } : {}, FROM = +process.env.FROM || 1;
const fx = new Proxy({}, { get: (_, k) => k === 'event' ? (n, d) => { ev.push([n, d]); } : () => { } }); let ev = [];
const res = [];
for (let n = 0; n < N; n++) {
  const chars = Object.keys(CHARS), R = newRun({ char: WHO || chars[n % chars.length], seed: 1000 + n * 77, heat: HEAT, box: BOX }); const G = new Sim(R, fx); if (FROM > 1) { for (let w = 1; w < FROM; w++) for (let i = 1; i < 7; i++) { R.world = w; R.room = i; const c = cards(R, ['star', 'powder', 'relic', 'supply', 'supply', 'relic'][i - 1], 3)[0]; if (c) take(R, c); } R.world = FROM; R.room = 1; R.type = 'star'; }
  let t = 0, end = '', log = [], t0 = 0, roomT = {}; G.enter();
  outer: for (; ;) { ev = []; const inp = brain(G); for (let k = 0; k < 2; k++) { G.update(1 / 60, k ? { ...inp, bomb: false, skill: false } : inp); t += 1 / 60; if (!isFinite(G.P.x) || !isFinite(G.P.y) || G.Q.foes.some(f => !isFinite(f.x) || !isFinite(f.hp))) throw new Error('not a number in ' + R.type + ' ' + R.world); }
    for (const [e, d] of ev) { if (e === 'dead') { end = 'W' + R.world + '.' + R.room + ' ' + d; break outer; } if (e === 'clear') { const ty = R.type; (roomT[R.world + (ty === 'boss' ? 'B' : '')] ||= []).push(G.Q.t); const kind = ty === 'elite' ? 'relic' : ty === 'boss' ? 'relic' : ty; if (['star', 'powder', 'relic', 'supply'].includes(kind)) { const c = cards(R, kind)[0]; if (c) take(R, c); } else if (kind === 'coins') R.coins += 25; else if (kind === 'heart') { R.maxHp++; heal(R, 1); } if (ty === 'boss' && R.bHeal) heal(R, R.bHeal); if (ty === 'boss' && R.world === 5) { end = 'WIN'; break outer; } G.openDoors(ty === 'boss' ? ['star', 'relic'] : doors(R)); }
      if (e === 'leave') { go(R, d); G.left = 0; G.enter(); if (d === 'shop') for (const it of stock(R)) { const p = price(R, it); if (R.coins >= p && !(it.kind === 'heal' && R.hp >= R.maxHp)) { R.coins -= p; if (it.kind === 'heal') heal(R, 2); else take(R, it); } } if (d === 'event') { const E = EVENTS[eventFor(R)], o = E.o.find(o => !o[3] || o[3](R)); const r = o[2](R, rand(R, 'ev')); if (r[1]) { const c = cards(R, r[1])[0]; if (c) take(R, c); } } if (d === 'bench') heal(R, 2); if (!isFight(d) && d !== 'vault') G.openDoors(doors(R)); t0 = t; } }
    if (G.Q.t > 240) { end = 'stuck W' + R.world + '.' + R.room + ' ' + R.type + ' ' + G.Q.foes.map(f => f.id).join(); break; } }
  for (const k in roomT) roomT[k] = Math.round(roomT[k].reduce((a, b) => a + b, 0) / roomT[k].length); res.push(end); console.log(R.char.padEnd(6), end.padEnd(22), (t / 60).toFixed(1) + ' min', 'hits', R.hits, 'dmg', damage(R).toFixed(0), 'shells', maxShells(R), 'tiles', pattern(R).length, 'coins', R.coins, JSON.stringify(roomT));
}
