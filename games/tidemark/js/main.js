// Ties everything together: attract mode behind the menu, bot games in a local room, online games over the network.
import { SIDES, CLASSES, MAPS } from './data.js'; import { Game } from './sim.js'; import { View } from './view.js'; import { Hud } from './hud.js'; import { Menu, clear } from './menu.js'; import { Room } from './room.js'; import { Match } from './match.js'; import { Net } from './net.js'; import { store, toast } from './dom.js'; import { wake, sound, volume, setMood, sleep } from './audio.js'; import { SERVER } from './config.js';
const app = {
  server: store.get('server', '') || SERVER, view: null, hud: null, menuUi: null, room: null, link: null, match: null, demo: null, state: null, last: 0, vt: 1000, paused: false, over: 0,
  // ---------------------------------------------------------------- ways into a match
  local(s) { this.leave(); const side = s.side === 2 ? Math.round(Math.random()) : s.side; this.level = s.level; this.room = new Room({ size: s.size, draft: s.draft, level: s.level, send: (_, m) => this.hear(m) }); this.room.mapPick = this.fixMap ?? null; this.room.tick(this.vt); this.room.join('me', store.get('name', '') || 'You', side); this.room.act('me', { k: 'start' }); },
  net(path, s) { this.leave(); this.menuUi.wait('Connecting...'); let id = store.get('id', ''); if (!id) { id = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join(''); store.set('id', id); } this.link = new Net(this.server, m => this.hear(m)); this.link.open(path, { id, name: store.get('name', '') || 'Sailor', side: s.side === 2 ? undefined : s.side }); },
  act(m) { if (this.room) this.room.act('me', m); else if (this.link) this.link.send(m); },
  send(c) { this.act({ k: 'c', c }); },
  /** Messages from the room, no matter where it lives. */
  hear(m) {
    if (m.k === 'room') { this.state = m; if (m.phase === 'play') return; if (m.phase === 'end') { if (this.over) this.menuUi.result(this.match.g, this.match.me, m, !!this.link); return; } if (this.match) this.endMatch(); this.menuUi.room(m); }
    else if (m.k === 'start') this.begin(m); else if (m.k === 't') { if (this.match) this.match.add(m.t, m.c, m.h); } else if (m.k === 'wait') toast('Connection lost, trying again'); else if (m.k === 'no') { this.quit(); toast(m.why || 'That did not work'); }
  },
  begin(m) { clear(); this.demo = null; this.over = 0; this.paused = false; this.match = new Match(m, this.view, m.me); this.view.start(this.match.g, m.me); this.view.banner = k => { const p = this.match && this.match.g.p.find(p => p.cls === k); if (p) this.hud.banner(CLASSES[k].power.name, CLASSES[k].c); }; this.jobs = this.view.warm([...new Set(m.players.map(p => p.cls))]); this.hud.start(this.match, this.view); setMood(1); },
  endMatch() { this.match = null; this.over = 0; this.hud.stop(); this.view.banner = null; this.attract(); },
  menu() { if (!this.match || this.over) return; if (this.room) { this.paused = true; this.room.tick(this.vt); this.room.pause = 1; } this.menuUi.pause(!!this.link); },
  resume() { clear(); if (this.room && this.paused) { this.room.tick(this.vt); this.room.pause = 0; } this.paused = false; },
  leave() { if (this.link) { this.link.send({ k: 'bye' }); this.link.close(); this.link = null; } this.room = null; this.state = null; },
  quit() { this.leave(); if (this.match) this.endMatch(); this.paused = false; this.menuUi.title(); },
  quality() { const q = store.get('pic', 0), S = q === 1 ? 1 : 2; this.view.auto = !q; if (this.view.g3.S !== S) { this.view.g3.S = S; this.resize(); } },
  /** A bot match runs behind the menu. */
  attract() { const r = a => a[Math.floor(Math.random() * 3)]; this.demo = { g: new Game({ seed: Math.random() * 1e9 | 0, map: Math.floor(Math.random() * MAPS.length), players: [{ side: 0, cls: r(SIDES[0]), bot: 3, name: '' }, { side: 1, cls: r(SIDES[1]), bot: 3, name: '' }] }), acc: 0 }; for (let i = 0; i < 1100; i++) this.demo.g.step(); this.view.start(this.demo.g, -1); this.jobs = this.view.warm(this.demo.g.p.map(p => p.cls)); this.resize(); },
  resize() { if (this.match) return this.hud.sizes(); const w = innerWidth, h = innerHeight, tall = h > w; this.view.layout(w, h, devicePixelRatio || 1, tall ? { t: h * .16, b: h * .24, l: 0, r: 0 } : { t: 10, b: 10, l: 0, r: 0 }); },
  frame(now) {
    requestAnimationFrame(t => app.frame(t)); this.step(now);
  },
  step(now) {
    const dt = Math.min(.1, (now - this.last) / 1000 || 0); this.last = now; this.vt += dt * 1000; if (this.jobs) { const t = performance.now(); while (performance.now() - t < 5) if (this.jobs.next().done) { this.jobs = null; break; } }
    if (this.room) this.room.tick(this.vt); const m = this.match; if (this.noShake === undefined || Math.random() < .02) this.noShake = store.get('shake', true) === false; if (this.noShake) this.view.shake = 0;
    if (m) { if (!this.paused) m.update(dt, !!this.link); const g = m.g; this.view.draw(Math.min(1, m.acc), now, this.hud.ui); this.hud.frame(); if (!this.over) { const lf = g.light / g.maxLight; setMood(lf < .35 ? 3 : g.sec > 150 || g.u.length > 14 ? 2 : 1); } if (g.over && !this.over) { this.over = now; this.hud.cancel(); this.hud.closeSel(); const won = g.over - 1 === g.p[m.me].side; sound('end', won ? 'win' : 'lose'); this.hud.banner(g.over === 1 ? 'The light held' : 'The light is out', won ? '' : '#ff7a6b'); if (won && this.room) { const w = store.get('wins', {}), k = g.p[m.me].cls; w[k] = w[k] || []; w[k][this.level] = (w[k][this.level] || 0) + 1; store.set('wins', w); } setMood(0); setTimeout(() => { if (this.match !== m) return; if (this.room) this.room.finish(g.over); else if (this.state && this.state.phase === 'end') this.menuUi.result(g, m.me, this.state, true); this.shown = 1; }, 2300); } }
    else if (this.demo) { const d = this.demo; d.acc += dt * 20; let n = 0; while (d.acc >= 1 && n++ < 3) { d.acc--; d.g.step(); this.view.tick(); } if (d.g.over) { this.attract(); return; } this.view.draw(Math.min(1, d.acc), now, { still: true, vig: .8 }); }
  },
};
function boot() {
  try { app.view = new View(document.getElementById('view'), (k, id, x) => { if (app.match) sound(k, id, x); }); } catch (e) { console.error(e); document.getElementById('ui').innerHTML = '<div class="screen"><h2 class="big2">This device cannot draw the harbor</h2><p class="note">Tidemark needs WebGL 2. A current version of Chrome, Edge, Firefox or Safari has it.</p></div>'; return; }
  volume(...store.get('vol', [.5, .7])); app.hud = new Hud(app); app.menuUi = new Menu(app); app.quality(); app.attract(); app.menuUi.title(); addEventListener('resize', () => app.resize()); for (const k of ['pointerdown', 'keydown']) addEventListener(k, wake, { capture: true }); document.addEventListener('visibilitychange', () => { sleep(document.hidden); if (document.hidden && app.room && app.match && !app.over) app.menu(); }); document.addEventListener('gesturestart', e => e.preventDefault());
  const room = new URLSearchParams(location.search).get('room'); if (room && app.server) { app.menuUi.online(); app.net('room/' + room.toUpperCase().slice(0, 4), app.menuUi.set); } window.tidemark = app; requestAnimationFrame(t => app.frame(t)); if ('serviceWorker' in navigator && location.protocol === 'https:' && !window.__single) navigator.serviceWorker.register('sw.js').catch(() => { });
}
(document.fonts && document.fonts.load ? Promise.race([Promise.all([document.fonts.load('20px Jersey'), document.fonts.load('40px Jacquard')]), new Promise(r => setTimeout(r, 1500))]) : Promise.resolve()).finally(boot);
