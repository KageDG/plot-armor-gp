// Spielablauf: Laden, Menü, Rennen, Turnier, Online.
import * as THREE from 'three';
import { T as _t } from '../shared/lang.ts';
import { clamp } from '../shared/math.ts';
import { CHARS } from '../shared/content.ts';
import { TRACKS, getTrack } from '../shared/tracks.ts';
import type { ClientMsg, HostMsg } from '../shared/host.ts';
import { loadAll } from './gfx/assets.ts'; import { Stage } from './gfx/stage.ts'; import { guessQuality, isTouch } from './gfx/quality.ts'; import { World } from './gfx/world.ts'; import { RacerModel, idlePose } from './gfx/racer.ts'; import { G } from './gfx/materials.ts'; import { Fx, P } from './gfx/fx.ts';
import { renderIcons } from './icons.ts'; import { audio } from './audio.ts'; import { Controls } from './input.ts'; import { LocalLink, PeerLink, RoomLink, WsLink, type Link } from './link.ts'; import { Race, counters, type Hud } from './race.ts';
import { CUP_PTS, build, load, reward, save, store } from './save.ts'; import * as ui from './ui.ts';

load(); const $ = (s: string) => document.querySelector(s) as HTMLElement; const params = new URLSearchParams(location.search);
const TIPS = [_t('Warming up the main character …', 'Die Hauptfigur wird aufgewärmt …'), _t('Tip: Screaming doesn’t make attacks stronger. Doesn’t hurt either.', 'Tipp: Schreien macht Angriffe nicht stärker. Schadet aber auch nicht.'), _t('Loading flashback from episode 3 …', 'Lade Rückblende aus Folge 3 …'), _t('Applying hair gel …', 'Haare werden gegelt …'), _t('Tip: The further behind you are, the better the items. Law of the script.', 'Tipp: Wer hinten liegt, bekommt bessere Items. Drehbuchgesetz.'), _t('Placing cherry blossoms one by one …', 'Kirschblüten werden einzeln platziert …')];
let tip = 0; const tipI = setInterval(() => { const e = $('#tip'); if (e) e.textContent = TIPS[++tip % TIPS.length]; }, 1500);
let st: Stage, race: Race | null = null, link: Link | null = null, hudV: ui.HudView | null = null, garage: Garage | null = null; const ctl = new Controls(); let last = 0, paused = false, fps = 60, loading = false;
let mode: 'solo' | 'cup' | 'online' = 'solo'; let cup: { i: number; bots: { name: string; ci: number }[]; pts: number[] } | null = null; let lob: ReturnType<typeof ui.lobby> | null = null, vote = -1, ready = false, resShown = false, pub = true;

/** Menühintergrund: Figur auf der echten Sakura-Strecke */
class Garage {
  g = new THREE.Group(); m!: RacerModel; world: World; fx: Fx; t = 0; a = 0.5; p; yaw; spin = 0; hop = 0;
  constructor() { const tr = getTrack(0), s = tr.at(2.25); this.p = tr.pos(s, 0); this.yaw = tr.yawAt(s); st.setTheme(0); this.world = new World(tr, 0, st.q); this.fx = new Fx(st.theme, st.q.particles, tr); this.g.add(this.world.group, this.fx.group); st.scene.add(this.g); this.pick(save.char); }
  pick(i: number) { this.m?.dispose(); this.m = new RacerModel(i, st.q.shadow > 0); this.m.setExpr(1, 1.6); this.g.add(this.m.root); this.spin = 1; this.hop = 1; this.fx.burst(P.Star, this.p.x, this.p.y + 1, this.p.z, 14, 6, [CHARS[i].color, CHARS[i].color2, '#fff']); this.fx.spawn(P.Ring, this.p.x, this.p.y + 0.8, this.p.z, { c: CHARS[i].color2, s0: 1, s1: 7, life: 0.4, add: 0.6 }); }
  update(dt: number) {
    this.t += dt; G.uTime.value += dt; this.spin = Math.max(0, this.spin - dt * 1.7); this.hop = Math.max(0, this.hop - dt * 2.4); const po = idlePose(); po.steer = Math.sin(this.t * 0.7) * 0.35; const e = this.spin * this.spin * Math.PI * 2; if (Math.sin(this.t * 0.5) > 0.92) this.m.setExpr(1, 0.3); this.m.update(po, dt, this.t, Math.sin(this.t * 0.45) * 0.25); const y = this.p.y + Math.sin(this.hop * Math.PI) * 0.7; const land = st.w > st.h; this.m.place(this.p.x, y, this.p.z, this.yaw + Math.PI + e + Math.sin(this.t * 0.25) * 0.25, 0, 0);
    const a = this.yaw + Math.PI + 0.45 + Math.sin(this.t * 0.16) * 0.3, d = land ? 5.2 : clamp(3.05 / (st.w / st.h), 4.6, 7.4), c = st.cam; c.position.set(this.p.x + Math.sin(a) * d, this.p.y + (land ? 1.35 : 1.55), this.p.z + Math.cos(a) * d); c.up.set(0, 1, 0); const r = new THREE.Vector3(Math.cos(a), 0, -Math.sin(a)); c.lookAt(this.p.x - (land ? r.x * 1.25 : 0), this.p.y + (land ? 0.95 : 0.1), this.p.z - (land ? r.z * 1.25 : 0)); c.fov = land ? 42 : 46; c.updateProjectionMatrix(); c.updateMatrixWorld(); const f = new THREE.Vector3(this.p.x, this.p.y, this.p.z); st.follow(f, new THREE.Vector3(Math.sin(a) * -0.5, 0, Math.cos(a) * -0.5));
    this.fx.beginFrame(); const M = new THREE.Matrix4().compose(new THREE.Vector3(this.p.x, this.p.y + 0.05, this.p.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, this.m.root.rotation.y, 0)), new THREE.Vector3(1.85, 1, 2.6)); this.fx.blob(M); this.fx.endFrame(); this.world.update(this.t, dt, c.position, '1'.repeat(99), '1'.repeat(99)); this.fx.update(dt, c, new THREE.Vector3());
  }
  dispose() { this.world.dispose(); this.fx.dispose(); this.m.dispose(); this.g.removeFromParent(); }
}
const cover = (t: string) => { let e = $('#load'); if (!e) { e = document.createElement('div'); e.id = 'load'; e.innerHTML = '<div class="logo"><b>PLOT ARMOR</b><i>GP</i></div><p id="tip"></p>'; $('#ui').append(e); } $('#tip').textContent = t; e.classList.remove('bye'); return e; };
const uncover = () => { const e = $('#load'); if (!e) return; e.classList.add('bye'); setTimeout(() => e.classList.contains('bye') && e.remove(), 380); };
const soon = (f: () => void) => new Promise<void>(r => requestAnimationFrame(() => setTimeout(() => { f(); r(); }, 20)));
const msgOf = (): ClientMsg => ({ n: save.name, c: save.char, b: build(save.char), r: ready, v: vote, q: 0, k: null, iu: counters.iu, uu: counters.uu, pk: [0, 0], xa: 0 });

async function toHome() { leaveRace(); link?.close(); link = null; lob = null; cup = null; ready = false; ui.clear(); if (!garage) { cover(_t('Back to headquarters …', 'Zurück ins Hauptquartier …')); await soon(() => (garage = new Garage())); uncover(); } audio.music('menu'); audio.tempo(1); showHome(); }
function showHome() { ui.home({ play: () => ui.setup(showHome, () => startSolo(save.track)), cup: () => ui.cup(showHome, startCup), online: showOnline, train: () => ui.train(showHome), opts: () => ui.options(showHome, q => { if (q) setTimeout(() => location.reload(), 250); }, qi), pick: i => garage?.pick(i) }); }
function leaveRace() { race?.dispose(); race = null; hudV?.dispose(); hudV = null; resShown = false; paused = false; }

async function begin(first: HostMsg) { // Rennen aus dem ersten Host-Zustand aufbauen
  loading = true; ui.clear(); lob = null; cover(`${_t('Drawing', 'Wird gezeichnet:')} ${TRACKS[first.tr].name} …`); await soon(() => { garage?.dispose(); garage = null; leaveRace(); race = new Race(st, link!, ctl, first); hudV = new ui.HudView(i => race?.pickCard(i), pause, () => (ctl.item = true), () => (ctl.ult = true)); hudV.ids = first.pl.map(p => p[1]); hudV.track(first.tr); if (!isTouch() && !ctl.touched) hudV.el.classList.add('key'); ctl.bind($('#zone'), $('#pad'), $('#pad i'), $('#drift'), $('#brake')); st.scale = 1; st.resize(); }); last = performance.now(); loading = false; uncover();
}
function local(track: number, bots?: { name: string; ci: number }[]) { const go = () => { link = new LocalLink({ track, diff: save.diff, bots }, msgOf()); begin(link.msg!); }; if (!save.seen) { save.seen = true; store(); ui.how(go); } else go(); }
function startSolo(t: number) { mode = 'solo'; local(t); }
function startCup() { mode = 'cup'; const N = [_t('Rival with Trauma', 'Rivale mit Trauma'), _t('Class President', 'Klassensprecher'), _t('The Quiet One', 'Der stille Typ'), _t('Evil Twin', 'Böser Zwilling'), _t('Bento Bandit', 'Bento-Bandit'), _t('Extra #14', 'Statist #14'), _t('Cousin from Osaka', 'Cousin aus Osaka')], C = CHARS.map((_, i) => i).filter(i => i !== save.char).sort(() => Math.random() - 0.5); cup = { i: 0, bots: N.map((name, i) => ({ name, ci: C[i] })), pts: new Array(8).fill(0) }; local(0, cup.bots); }

// ---------- Online ----------
/** Statische Seiten (GitHub Pages) haben keinen Spielserver, dort verbinden sich die Browser direkt. */
const P2P = (import.meta as any).env?.VITE_NET === 'p2p' || params.has('p2p');
const hasRooms = () => typeof (globalThis as any).claude?.use === 'function'; const wsUrl = () => params.get('server') ?? `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws`;
const newCode = () => Array.from({ length: 5 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('');
function showOnline() { ui.online({ back: showHome, quick: () => connect(''), make: () => connect(hasRooms() || P2P ? newCode() : 'NEU'), join: c => connect(c), hint: hasRooms() ? _t('Friends can join when they open this page through your shared link and are signed in. Whoever has been here longest hosts.', 'Freunde spielen mit, wenn sie diese Seite über deinen geteilten Link öffnen und angemeldet sind. Der am längsten Anwesende hostet.') : P2P ? _t('You are connected directly to each other, without a game server. Other players can technically see your IP address. If connecting fails, switching to Wi-Fi usually helps.', 'Ihr seid direkt miteinander verbunden, ganz ohne Spielserver. Mitspieler können dabei technisch deine IP-Adresse sehen. Klappt die Verbindung nicht, hilft meist WLAN.') : _t('Friends open the same address and enter your code.', 'Freunde öffnen dieselbe Adresse und geben deinen Code ein.') }); }
async function connect(code: string) {
  mode = 'online'; pub = !code; vote = -1; ready = false; cover(_t('Connecting …', 'Verbinde …')); const fail = (w: string) => { const was = link; link = null; was?.close(); uncover(); if (race || !garage) toHome().then(() => ui.toast(w)); else { showOnline(); ui.toast(w); } };
  const open = () => { uncover(); lobby(); };
  try { if (hasRooms()) { const l = await RoomLink.open(code || 'offen'); link = l; l.onClose = fail; open(); } else if (P2P) { const l = await PeerLink.open(code, /^localhost:\d+$/.test(params.get('p2p') ?? '') ? params.get('p2p')! : undefined); link = l; l.onClose = fail; open(); } else { const l = new WsLink(wsUrl(), code, open); l.onClose = fail; link = l; } } catch (e: any) { fail(e?.message ?? _t('Online play is not reachable right now.', 'Online ist gerade nicht erreichbar.')); }
}
function lobby() { ready = false; lob = ui.lobby({ code: link!.code, pub, link: link!.kind !== 'room' && !pub ? `${location.origin}${location.pathname}?room=${link!.code}` : '', leave: toHome, ready: () => { ready = !ready; }, vote: i => (vote = i), pick: i => { save.char = i; store(); garage?.pick(i); } }); }

function pause() { if (!race || resShown || document.querySelector('.modal')) return; paused = mode !== 'online'; const m = ui.modal(`<h3 class="d" style="font-size:26px">${paused ? _t('Commercial Break', 'Werbepause') : _t('Quick break?', 'Kurze Pause?')}</h3>${paused ? '' : '<p>' + _t('The race keeps running online.', 'Online läuft das Rennen weiter.') + '</p>'}<button class="btn hot" data-a>${_t('Continue', 'Weiter')}</button>${mode === 'solo' ? '<button class="btn sun" data-b>' + _t('Restart', 'Neu starten') + '</button>' : ''}<button class="btn" data-c>${_t('Give up', 'Aufgeben')}</button>`); m.onclick = e => { const b = (e.target as HTMLElement).closest('button'); if (!b) return; m.remove(); paused = false; last = performance.now(); if ('b' in b.dataset) startSolo(race!.tr.def ? TRACKS.indexOf(race!.tr.def) : 0); if ('c' in b.dataset) toHome(); }; }
ctl.onPause = pause; addEventListener('visibilitychange', () => { if (document.hidden && race && mode !== 'online' && !resShown) pause(); });

function showResults(h: Hud) {
  resShown = true; const me = h.places.find(p => p.me)!, rew = reward(me.p, mode === 'online' ? 1 : save.diff, race!.hud.lvl); hudV!.el.style.display = 'none'; audio.music('menu');
  if (mode === 'cup' && cup) {
    const c = cup, add = CUP_PTS; const who = h.places.map(p => ({ ...p })); const key = (p: { n: string; me: boolean }) => (p.me ? 7 : c.bots.findIndex(b => b.name === p.n)); who.forEach(p => { c.pts[key(p)] += add[p.p - 1]; }); const pts = who.map(p => ({ n: p.n, ci: p.ci, me: p.me, p: c.pts[key(p)], add: add[p.p - 1] })).sort((a, b) => b.p - a.p); c.i++; const end = c.i >= TRACKS.length; const rk = pts.findIndex(p => p.me) + 1;
    if (end && rk === 1) { save.cup++; save.coins += 150; store(); audio.play('ziel'); } ui.results({ hud: { ...h, places: h.places.map(p => (p.me && end ? { ...p, p: rk } : p)) }, title: end ? (rk === 1 ? _t('CUP WINNER!', 'POKALSIEG!') : `${_t('Overall:', 'Gesamt:')} ${ui.ord(rk)}`) : `${ui.ord(me.p)} ${_t('Place', 'Platz')}`, rew, pts, next: end ? _t('Main menu', 'Zum Hauptmenü') : `${_t('Next:', 'Weiter:')} ${TRACKS[c.i].name}`, onNext: () => { if (end) toHome(); else local(c.i, c.bots); }, onHome: end ? undefined : toHome });
  } else if (mode === 'online') ui.results({ hud: h, title: `${ui.ord(me.p)} ${_t('Place', 'Platz')}`, rew, next: _t('Back to the room', 'Zurück in den Raum'), onNext: backToLobby, onHome: toHome });
  else ui.results({ hud: h, title: me.p === 1 ? _t('YOU WIN!', 'GEWONNEN!') : `${ui.ord(me.p)} ${_t('Place', 'Platz')}`, rew, next: _t('Again!', 'Nochmal!'), onNext: () => startSolo(save.track), onHome: toHome });
}
async function backToLobby() { if (!race) return; cover(_t('Back to the room …', 'Zurück in den Raum …')); await soon(() => { leaveRace(); garage = new Garage(); }); uncover(); lobby(); }

function frame(now: number) {
  requestAnimationFrame(frame); const raw = (now - last) / 1000; last = now; if (loading || !st) return; const dt = clamp(raw, 0.001, mode === 'online' && race ? 0.24 : 0.05); fps += (1 / Math.max(raw, 0.001) - fps) * 0.05;
  if (link && !paused) link.tick(link.kind === 'local' ? dt : clamp(raw, 0.001, 0.25));
  if (link && link.kind !== 'local') { const m = link.msg; if (!race) { link.send(msgOf()); lob?.(m, link.pid, vote, ready); if (m && m.ph === 'race' && m.ids.includes(link.pid)) { ready = false; begin(m); return; } } else if (m && (m.q !== race.q || m.ph === 'lobby')) { if (m.ph === 'lobby' && !resShown) { backToLobby(); return; } if (m.ph === 'race' && m.q !== race.q && m.ids.includes(link.pid)) { begin(m); return; } } }
  if (race && !paused) { race.update(dt, raw); const h = race.hud; if (h && hudV) { hudV.update(h, fps); for (const e of race.events) hudV.event(e, h); race.events.length = 0; if (h.ph === 'end' && !resShown) setTimeoutOnce(h); } } else if (garage) garage.update(dt);
  if (!paused) st.render(raw);
}
let endT = 0; function setTimeoutOnce(h: Hud) { if (!endT) endT = performance.now(); if (performance.now() - endT > 700) { endT = 0; showResults(h); } }
let qi = 0;
async function boot() {
  qi = save.set.quality >= 0 ? save.set.quality : params.has('q') ? +params.get('q')! : guessQuality(); await Promise.all([loadAll(f => { const b = $('#lb'); if (b) b.style.width = f * 100 + '%'; }), document.fonts?.load('20px Dela').catch(() => {})]);
  st = new Stage($('#c') as HTMLCanvasElement, qi); (window as any).__pa = { st, get race() { return race; }, get link() { return link; }, startSolo, save, ctl, counters }; await soon(() => { st.setTheme(0); renderIcons(st); garage = new Garage(); }); clearInterval(tipI); addEventListener('resize', () => st.resize()); const un = () => audio.unlock(); for (const e of ['pointerdown', 'keydown', 'touchend']) addEventListener(e, un, { passive: true }); audio.music('menu'); last = performance.now(); requestAnimationFrame(frame); showHome(); uncover(); const r = (params.get('room') ?? params.get('raum')); if (r) { { const u = new URLSearchParams(params); u.delete('raum'); u.delete('room'); history.replaceState(null, '', location.pathname + (u.size ? '?' + u : '')); } setTimeout(() => connect(r.toUpperCase()), 600); }
}
document.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('gesturestart', e => e.preventDefault());
boot().catch(e => { console.error(e); clearInterval(tipI); const t = $('#tip'); if (t) t.textContent = _t('The game could not start: ', 'Das Spiel konnte nicht starten: ') + (e?.message ?? e) + _t('. Please reload the page. It needs a browser with WebGL 2.', '. Bitte Seite neu laden. Es braucht einen Browser mit WebGL 2.'); });
