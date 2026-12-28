// Last Match. The loop, the order of things and what is remembered.
import { Gfx } from './gfx.js';
import { View, rgb } from './view.js';
import { Audio } from './audio.js';
import { UI, Input, $, KEYS } from './ui.js';
import { Sim } from './sim.js';
import { CHARS, WORLDS, BOSSES, ROOMS, FEATS, RECIPES, POWDERS, FOES, BOX, SKILLS, pattern, hash } from './data.js';
import { newRun, doors, go, cards, take, canPowder, stock, eventFor, isFight, heal, rand, EVENTS } from './run.js';
import { LOGO_TIPS } from './atlas.js';
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('lastmatch.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { v === null ? localStorage.removeItem('lastmatch.' + k) : localStorage.setItem('lastmatch.' + k, JSON.stringify(v)); } catch { /* private mode */ } } }, wait = ms => new Promise(r => setTimeout(r, ms));
const set = { vib: true, ...store.get('set', {}) }, fresh = () => ({ phos: 0, box: {}, chars: ['pip'], feats: {}, seen: {}, runs: 0, wins: 0, kills: 0, heat: 0, char: 'pip' }), M = { ...fresh(), ...store.get('meta', {}) }, saveM = () => store.set('meta', M);
let g, view, ui, inp, G = null, mode = 'boot', paused = false, busy = false, stop = 0, menu = {}, finR = null, finT = 0, runFeats = [], token = 0; const au = new Audio(set);
const see = (k, id) => { if (!M.seen[k + id]) { M.seen[k + id] = 1; saveM(); } };
function feat(id) { if (M.feats[id] || !FEATS[id]) return; M.feats[id] = 1; M.phos += FEATS[id].p; saveM(); runFeats.push(id); au.play('recipe'); ui.banner(FEATS[id].n, FEATS[id].t); }

// ---------- Size
function fit() { const W = innerWidth, H = innerHeight, Q = G && G.Q; if (!g) return; view.fit(mode === 'play' && Q ? Q.w : 9, 13, W, H); const k = view.k, hud = $('#hud').offsetHeight || 80; view.hudTop = (hud + 2) / k - 14; view.hudBottom = KEYS ? 6 : Math.max(20, (W > H ? 20 : 112) / k); }
addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 200));

// ---------- Rooms, one after another
const wipe = async (to, ms = 240) => { const a = g.wipe, t0 = performance.now(); await new Promise(r => { const s = () => { const k = Math.min(1, (performance.now() - t0) / ms); g.wipe = a + (to - a) * k; k < 1 ? setTimeout(s, 12) : r(); }; s(); }); };
function begin(R) { G = new Sim(R, view.fx); finR = null; ui.clear(); view.pt = []; view.sky = []; room(true); }
async function room(first) {
  const R = G.R, me = ++token, W = WORLDS[(R.world - 1) % 5]; store.set('save', R); busy = true; G.left = 0; const Q = G.enter(); G.clearAt = 0; mode = 'play'; paused = false; $('#hud').hidden = false; $('#pad').hidden = false; inp.on = true; inp.bomb = inp.skill = false; ui.boss(Q.type === 'boss' ? G.boss : null); ui.hudKey = ''; ui.hud(G); if (Q.type === 'event') { Q.ev = eventFor(R); Q.who = EVENTS[Q.ev].who; } fit(); view.doorT = undefined; view.snap = 1; if (!first) ui.hint(''); for (const f of Q.foes) see('foe', f.id);
  au.music(Q.type === 'boss' ? null : isFight(Q.type) || Q.type === 'vault' ? W.id : 'calm'); au.muffle(false); if (Q.type === 'boss') { ui.banner(BOSSES[G.boss.id].n, BOSSES[G.boss.id].t); au.play('bosscall'); setTimeout(() => { if (me === token) au.music('boss'); }, 1500); } else if (R.room === 1) ui.banner(R.world > 5 ? 'After Midnight' : W.n, R.world > 5 ? W.n + ', but worse' : W.time); else if (Q.dark) ui.banner('Lights out', ''); else if (Q.type === 'vault') ui.banner('Vault', 'Twenty seconds. Take everything.'); else if (Q.type === 'elite') ui.banner('Elite', '');
  await wipe(0, 320); busy = false; if (me !== token) return;
  if (first && R.head) { R.head = 0; await choose('star', 'Head Start', 'Something for the road'); }
  if (!M.feats.first && R.world === 1 && R.room === 1) { ui.hint(KEYS ? 'Arrow keys to walk. <b>Space</b> places a shell, then step around a corner.<br>Shift uses your skill.' : 'Drag anywhere to walk. The <b>red button</b> places a shell. Then step around a corner!'); }
  if (!isFight(Q.type) && Q.type !== 'vault') { await wait(650); if (me === token) await calm(Q); if (me === token) open(); }
}
function open() { const R = G.R; if (G.Q.doors) return; G.openDoors(R.type === 'boss' ? nextFloor(R) : doors(R)); }
const nextFloor = R => { const o = ['star', 'relic', canPowder(R) ? 'powder' : 'supply'], r = rand(R, 'floor'); o.splice(r() * 3 | 0, 1); return o; };
async function choose(kind, title, sub, { n = 3, boost = 0, skip = '' } = {}) { const R = G.R; if (kind === 'powder' && !canPowder(R)) kind = 'relic'; inp.on = false; paused = true; let it; for (; ;) { const list = cards(R, kind, n, undefined, boost); if (!list.length) break; it = await ui.cards(R, list, { title, sub, rerolls: R.rerolls, skip }); if (it !== 'reroll') break; R.rerolls--; R.rs++; } R.rs++; if (it) { take(R, it); got(it); } else if (skip) R.coins += 8; paused = false; inp.on = true; ui.hudKey = ''; if (it) { view.fx.puff(G.P.x, G.P.y, '#ffd84a', 16); } }
function got(it) { const R = G.R; see(it.kind, it.id); if (it.kind === 'powder') for (const [a, b, n, t] of RECIPES) if (R.powders[a] && R.powders[b] && !R.recipes.includes(n)) { R.recipes.push(n); see('recipe', n); feat('recipe'); setTimeout(() => { ui.banner(n, t); au.play('recipe'); }, 350); } if (pattern(R).length >= 40) feat('big40'); if (R.relics.length >= 12) feat('relics12'); }
async function cleared(Q) {
  const R = G.R, me = token, ty = Q.type; G.clearAt = Q.t; au.play('clear'); au.muffle(true); ui.hint(''); feat('first'); if (R.world > 5 && ty === 'boss') feat('loop'); await wait(ty === 'boss' ? 2600 : 1250); if (me !== token || mode !== 'play') return;
  const [n, t] = ROOMS[ty]; if (ty === 'coins') { G.drop(Q.w >> 1, Q.h >> 1, 'coin', 22 + R.world * 4); au.play('open'); } else if (ty === 'heart') { R.maxHp++; heal(R, 1); view.fx.heal(G.P.x, G.P.y); ui.banner('+1 health', ''); } else if (ty === 'elite') { await choose('relic', 'Elite defeated', 'A better trinket', { boost: 3, skip: 'Leave it <small>+8 coins</small>' }); G.drop(Q.w >> 1, Q.h >> 1, 'coin', 10); }
  else if (ty === 'boss') { const e = R.bosses[R.bosses.length - 1]; M.phos += 6; saveM(); const h = heal(R, 2 + R.bHeal + (R.relics.includes('lunch') ? 1 : 0)); if (h) view.fx.heal(G.P.x, G.P.y); feat(e); if (R.world === 5) return midnight(); await choose('relic', BOSSES[e].n + ' is done', 'Take a trinket', { boost: 7 }); } else if (ty !== 'vault') await choose(ty, n, t, { skip: 'Leave it <small>+8 coins</small>' });
  if (me === token) { open(); au.muffle(false); }
}
async function calm(Q) {
  const R = G.R; inp.on = false; paused = true; if (Q.type === 'shop') { Q.stock ||= stock(R); await ui.shop(R, Q.stock, it => { if (it.kind === 'heal') heal(R, 2); else { take(R, it); got(it); } ui.hudKey = ''; }); Q.shut = 1; }
  else if (Q.type === 'event') { (R.seen ||= []).push(Q.ev); const n = await ui.event(R, Q.ev, rand(R, 'ev')); if (n) await choose(n, ROOMS[n][0], ROOMS[n][1]); }
  else if (Q.type === 'bench') { const up = Object.keys(R.powders).filter(k => R.powders[k] < 3), h = R.heat >= 7 ? 2 : 3, f = await ui.bench(R, [['Rest', `Heal ${h}`, () => { heal(R, h); view.fx.heal(G.P.x, G.P.y); }, R.hp < R.maxHp], ['Grind powder', up.length ? `Improve ${POWDERS[up[0]].n}` : 'You have no powder to improve', () => { const it = { kind: 'powder', id: up[0] }; take(R, it); got(it); au.play('recipe'); }, up.length > 0], ['Pack shells', '+10% damage', () => { R.permDmg += .1; }, true]]); f && f(); }
  paused = false; inp.on = true; ui.hudKey = '';
}
async function leave(type) { if (busy) return; busy = true; inp.on = false; token++; au.play('uiback'); await wipe(1, 220); go(G.R, type); room(); }

// ---------- Endings
function reward(R, win) { const n = Math.round((R.rooms - (R.paid || 0) + (win ? 30 : 0)) * (1 + R.heat * .15)); R.paid = R.rooms; M.phos += n; M.kills += R.kills - (R.paidK || 0); R.paidK = R.kills; if (M.kills >= 1000) feat('k1000'); saveM(); return n; }
const BY = { own: 'You stood too close to your own work.', blast: 'Something else exploded first.', fire: 'You caught fire, which is ironic.', tape: 'Taped, stamped and shipped.', confetti: 'Death by confetti.', ice: 'Frozen solid.', drop: 'The dark found you.', brush: 'Swept away.' };
function wrap(R) { if (R.daily) { const d = store.get('daily', {}); if ((d.day !== R.daily) || d.rooms < R.rooms) store.set('daily', { day: R.daily, rooms: R.rooms }); } }
async function dead(src) { const R = G.R, me = ++token; store.set('save', null); inp.on = false; au.music(null); au.play('dead'); M.runs++; const n = reward(R, false); wrap(R); await wait(2300); if (me !== token) return; const by = BY[src] || (FOES[src] ? `Put out by: ${FOES[src].n}.` : BOSSES[src] ? `Put out by ${BOSSES[src].n}.` : ''); await wipe(1); hide(); scene('finale', R); au.music('title'); await wipe(0); const f = runFeats; runFeats = []; ui.summary(R, { win: false, by, phos: n, feats: f, daily: R.daily, again: () => R.daily ? title() : start(R.char, R.heat), box: () => box(R.char), title }); }
async function midnight() { const R = G.R, me = ++token; store.set('save', null); inp.on = false; M.wins++; M.runs++; if (R.heat >= M.heat && M.heat < 8) M.heat = Math.min(8, R.heat + 1); if (R.heat >= 4) feat('heat4'); if (R.heat >= 8) feat('heat8'); if (R.char === 'soggy') feat('soggywin'); const n = reward(R, true); wrap(R); await wipe(1, 500); hide(); scene('finale', R, true); au.muffle(false); au.music(null); await wipe(0, 500); for (let i = 0; i < 3; i++) { ui.banner(['Three', 'Two', 'One'][i]); au.play('bell'); await wait(950); } if (me !== token) return; finT = 0; au.music('auld'); ui.banner('Happy New Year', 'The last match lit them all.'); await wait(9500); if (me !== token) return; const f = runFeats; runFeats = []; ui.summary(R, { win: true, phos: n, feats: f, daily: R.daily, again: () => R.daily ? title() : start(R.char, R.heat), box: () => box(R.char), title, more: async () => { await wipe(1); ui.clear(); finR = null; R.type = 'boss'; R.room = 6; go(R, 'star'); G = new Sim(R, view.fx); room(); } }); }
function hide() { $('#hud').hidden = true; $('#pad').hidden = true; ui.boss(null); ui.hint(''); inp.on = false; }

// ---------- Menus
function scene(m, R = null, win = false) { mode = m; G = m === 'finale' ? G : null; finR = R; finT = win ? -99 : 0; menu = {}; view.pt = []; view.sky = []; view.txt = []; view.lights = []; g.waves = []; g.hurt = 0; fit(); }
function title() { token++; hide(); scene('title'); au.music('title'); au.muffle(false); g.wipe = Math.min(g.wipe, .999); wipe(0); const sv = store.get('save', null); ui.title(M, { save: sv, go: async () => { au.play('strike'); await wipe(1); begin(sv); }, fresh: () => M.chars.length > 1 || M.phos >= 8 ? box(M.char) : start('pip', 0), box: () => box(M.char), daily: daily, almanac: () => ui.almanac(M, title), settings: () => ui.settings(title) }); }
function box(char) { token++; hide(); if (mode !== 'title') { scene('title'); au.music('title'); } wipe(0); ui.box(M, { char: CHARS[char] ? char : 'pip', heat: Math.min(M.heat, M.lastHeat || 0), back: title, start, buy: (k, id, c) => { if (M.phos < c) return false; M.phos -= c; if (k === 'char') { M.chars.push(id); } else M.box[id] = (M.box[id] || 0) + 1; saveM(); return true; } }); }
async function start(char, heat, o = {}) { if (busy) return; busy = true; au.unlock(); au.play('strike'); M.char = char; M.lastHeat = heat; saveM(); runFeats = []; await wipe(1); const R = newRun({ char, heat, box: M.box, ...o }); for (const r of R.relics) see('relic', r); see('skill', R.skill); begin(R); }
function daily() { const d = new Date(), day = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), h = hash('day' + day), ks = Object.keys(CHARS), char = ks[h % ks.length], best = store.get('daily', {}), s = ui.screen(), b = document.createElement('div'); b.className = 'px sheet'; b.innerHTML = `<h2>Daily run</h2><p>The same rooms, cards and doors for everybody, today only. No upgrades from your matchbox.</p><dl class="stat"><dt>Match of the day</dt><dd>${CHARS[char].n}</dd><dt>Your best today</dt><dd>${best.day === day ? best.rooms + ' rooms' : '-'}</dd></dl>`; s.append(b, ui.btn('Strike', () => start(char, 0, { box: {}, seed: h, daily: day }), 'big'), ui.btn('Back', title, 'ghost')); }
function pause() { if (mode !== 'play' || paused || busy || G.dead) return; paused = true; inp.on = false; au.play('uiback'); au.muffle(true); const back = () => { ui.clear(); paused = false; inp.on = true; au.muffle(G.Q.clear && !G.Q.doors); ui.hudKey = ''; }, show = () => ui.pause(G.R, { resume: back, settings: () => ui.settings(show), quit: async give => { paused = false; if (give) { ui.clear(); G.R.hp = 0; G.dead = .01; dead('give'); } else { await wipe(1); title(); } } }); show(); ui.onResume = back; }

// ---------- What the rules report
function report(n, d) {
  if (n === 'clear') cleared(d); else if (n === 'leave') leave(d); else if (n === 'dead') { stop = .12; dead(d); } else if (n === 'boss') { } else if (n === 'bosshp') ui.boss(d); else if (n === 'bossdown') { stop = .25; ui.boss(null); au.music(null); } else if (n === 'feat') feat(d); else if (n === 'chain') { if (d >= 5) feat('chain5'); } else if (n === 'hud') ui.hudKey = '';
  else if (n === 'revive') { stop = .3; view.flare = .6; au.play('revive'); ui.banner('Not yet', 'One more flicker.'); } else if (n === 'finale') { view.flare = .6; ui.banner('Grand Finale', ''); view.sh = 10; au.play('cheer2'); au.boom('gold', 30, 1, 0); } else if (n === 'flare') { view.flare = .7; au.play('flare'); g.wave(G.P.x * 24 + 12, G.P.y * 24 + 12, 8); } else if (n === 'drum') { au.play('drumhit'); g.wave(d.x * 24 + 12, d.y * 24 + 12, 13); view.sh = 5; } else if (n === 'phase') ui.banner(d === 2 ? 'Lights out' : 'Hold on tight', ''); else if (n === 'hush') { g.wave(G.boss.x * 24 + 12, G.boss.y * 24 + 12, 14); au.play('fizz'); }
}

// ---------- The loop
let last = 0, slowN = 0; function frame(t) {
  requestAnimationFrame(frame); const raw = t - last; let dt = Math.min(.05, raw / 1000 || .016); last = t; if (raw < 200) { slowN = Math.max(0, slowN + (raw > 24 ? 1 : -.5)); if (slowN > 80 && view.q > .4) { slowN = 0; view.q *= .7; fit(); } } // tired phones get fewer screen pixels, never fewer art pixels
  if (document.hidden || window.LM?.hold) return; step(dt);
}
function step(dt) {
  const i = inp.read(); if (mode === 'play' && G) {
    if (stop > 0) { stop -= dt; } else if (!paused && !busy) { const n = dt > .022 ? 2 : 1; for (let k = 0; k < n; k++) { const q = G; G.update(dt / n, k ? { ...i, bomb: false, skill: false } : i); if (G !== q || mode !== 'play' || busy) break; } if (i.bomb && M.runs === 0 && G.Q.bombs.length) ui.hint(''); }
    if (mode === 'play' && G.Q) { if (G.Q.type === 'shop' && G.Q.shut && !paused && !busy) { const d = Math.hypot(G.P.x - G.Q.npc[0], G.P.y - G.Q.npc[1]); if (d > 2.4) G.Q.arm = 1; else if (G.Q.arm && d < 1.8) { G.Q.arm = 0; calm(G.Q); } } view.tick(paused ? 0 : dt); view.draw(G, paused ? .0001 : dt); ui.hud(G); $('#skill').style.setProperty('--cd', G.P.cd > 0 ? G.P.cd / (G.P.cdMax || 1) : 0); if (G.Q.vault > 0) ui.hudKey = ui.hudKey; }
  } else if (mode === 'title' || mode === 'finale') {
    view.tick(dt); finT += dt; const w = g.w, h = g.h; if (mode === 'title') { const land = innerHeight < 540 && innerWidth > innerHeight, f = document.querySelector('#title .btn'), y = f ? f.getBoundingClientRect().top / innerHeight : .7; menu.tips = LOGO_TIPS; menu.lx = land ? .34 : .5; menu.logo = land ? .3 : .19; menu.gy = land ? .72 : Math.min(.62, y - 46 / h); menu.cast = M.chars.map((id, k) => ({ id, x: Math.round(w * menu.lx + (k - (M.chars.length - 1) / 2) * Math.min(38, (w - 40) / M.chars.length)) })); } else { menu.gy = .86; menu.cast = finR ? [{ id: finR.char, x: Math.round(w / 2), cheer: 1 }] : []; }
    if (finT > (view.nextF || 0)) { const mine = mode === 'finale', win = mine && finR && finR.bosses.includes('snuffer'); view.nextF = finT + (win ? .28 + Math.random() * .5 : mine ? 1.6 + Math.random() : 1.5 + Math.random() * 2); const ks = Object.keys(POWDERS), R = mine ? finR : { stars: { [['peony', 'halo', 'willow', 'palm', 'knight', 'comet'][Math.random() * 6 | 0]]: 1 + (Math.random() * 2 | 0) }, arm: 1 + (Math.random() * 2 | 0), strays: [] }, own = Object.keys(R.powders || {}), c = rgb(POWDERS[own.length ? own[Math.random() * own.length | 0] : ks[Math.random() * ks.length | 0]].c); if (finT > 0 || !mine) view.firework(w * (.16 + Math.random() * .68), h * (mode === 'title' ? .05 + Math.random() * .26 : .08 + Math.random() * .34), pattern(R, 2), c, Math.random() < .5 ? c : [1, .9, .6], mine ? Math.min(13, w * .21 / Math.max(2, ...pattern(R, 2).map(q => Math.abs(q[0])))) : 7, mine); } if (finT < 0) view.nextF = 0;
    view.town(dt, { finale: mode === 'finale', menu });
  }
  g.crt = set.crt ? .85 : 0; g.flush();
}
async function boot() {
  try { g = new Gfx($('#cv')); await g.load('./'); } catch (e) { console.error(e); $('#fail').hidden = false; $('#fail').style.cssText = 'position:fixed;inset:30% 10% auto;text-align:center;font-size:28px'; return; }
  view = new View(g, au, set); view.on = report; ui = new UI(g.img, au, set); ui.saveSet = () => store.set('set', set); ui.onErase = () => { for (const k of ['meta', 'save', 'daily']) store.set(k, null); Object.assign(M, fresh()); title(); }; inp = new Input(au); inp.onPause = () => { if (paused && ui.onResume && mode === 'play' && !busy && document.querySelector('.scr .top h2')?.textContent === 'Pause') ui.onResume(); else pause(); }; inp.onNum = n => { if (!inp.on) ui.kbd?.(n); }; $('#pause').onclick = pause;
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (mode === 'play') pause(); au.pause(true); } else au.pause(false); }); document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('contextmenu', e => e.preventDefault()); addEventListener('pointerdown', () => au.unlock(), { capture: true });
  g.wipe = 1; title(); if (location.hash === '#test') window.LM = { get G() { return G; }, M, ui, view, g, au, begin, newRun, room, start, step, title, midnight, scene, wipe, take, set, store, inp, get mode() { return mode; }, report }; requestAnimationFrame(frame);
}
boot();
