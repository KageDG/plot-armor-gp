// Headless-Test: komplette Rennen auf allen Strecken, inklusive eines simulierten Spielers.
import { RoomHost, packKart } from '../src/shared/host.ts';
import { TRACKS, getTrack } from '../src/shared/tracks.ts';
import { spawnKart, stepKart, interact, giveBoost, progress } from '../src/shared/kart.ts';
import { botInput, newMind } from '../src/shared/bot.ts';
import { computeMods, PERKS } from '../src/shared/content.ts';
let fail = 0; const ok = (c: boolean, m: string) => { if (!c) { fail++; console.log('  FEHLER', m); } };
for (let ti = 0; ti < TRACKS.length; ti++) for (const diff of [0, 1, 2]) {
  const h = new RoomHost({ solo: true, track: ti, diff }); h.join('me'); h.input('me', { n: 'Test', c: ti * 2, b: [0, 0, 0, 0, 0] }); h.startRace(ti);
  const tr = getTrack(ti), me = h.racers.find(r => r.pid)!; let k = spawnKart(tr, me.id); const mind = newMind(0.7, 3); let iu = 0, uu = 0, xa = 0, seq = 0, maxB = 0; const cnt: Record<string, number> = {};
  let stuck = 0, far = 0;
  for (let f = 0; f < 60 * 240 && h.ph === 'race'; f++) {
    const dt = 1 / 60; me.k.st.forEach((v, i) => (k.st[i] = v));
    stepKart(k, botInput(k, tr, mind, h.t), me.m, tr, dt, h.t < 0);
    for (const e of k.ev) { cnt[e] = (cnt[e] ?? 0) + 1; if (e === 'turbo1') xa += 8; if (e === 'turbo2') xa += 14; if (e === 'turbo3') xa += 22; }
    if (h.t > 5 && k.v < 3 && k.respawn <= 0 && k.st[0] <= 0) stuck++;
    if (Math.abs(k.d) > 11) far++;
    if (f % 90 === 0) { iu++; if (me.aura >= 100) uu++; }
    h.input('me', { n: 'Test', c: ti * 2, b: [0, 0, 0, 0, 0], q: h.q, k: packKart(k), iu, uu, xa, pk: [me.pend?.[0] ?? 0, 0] });
    h.tick(dt);
    const sn = h.snapshot(); if (f % 20 === 0) maxB = Math.max(maxB, JSON.stringify(sn).length);
    for (const e of sn.ev) if (e[0] > seq) { seq = e[0]; cnt['ev_' + e[1]] = (cnt['ev_' + e[1]] ?? 0) + 1; if (e[1] === 'b' && e[2] === me.id) giveBoost(k, e[3], e[4]); }
  }
  ok(h.ph === 'end', 'Rennen endet'); ok(stuck < 60, 'nicht festgefahren ' + stuck); ok(far === 0, 'auf der Strecke'); ok(maxB < 3900, 'Snapshot < 4 KB: ' + maxB);
  const fin = h.racers.map(r => r.fin).sort((a, b) => a - b);
  console.log(TRACKS[ti].id, 'diff', diff, 'Zeit', me.fin.toFixed(1), 'Platz', me.place, 'Feld', fin[0].toFixed(1), '-', fin[7].toFixed(1), 'Lvl', h.racers.map(r => r.lvl).join(''), maxB + 'B', diff === 1 ? JSON.stringify(cnt) : '');
}
console.log(fail ? fail + ' Fehler' : 'Alles in Ordnung'); process.exit(fail ? 1 : 0);
