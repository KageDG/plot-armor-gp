import { GAMES } from './games.js';
import { frames, box, drawScene, rng } from './crayon.js';
const $ = s => document.querySelector(s), root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('arcade.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('arcade.' + k, typeof v === 'string' ? v : JSON.stringify(v)); } catch { /* private mode */ } } };
const wait = ms => new Promise(r => setTimeout(r, ms)), N = GAMES.length, el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const letters = t => [...t].map((c, i) => c === ' ' ? ' ' : `<span style="--i:${i};--r:${[-3, 2, -1.5, 3, -2, 1][i % 6]}">${c}</span>`).join('');
let cur = Math.max(0, GAMES.findIndex(g => g.id === store.get('last', { id: '' }).id)), busy = false, played = store.get('played', {});
const theme = () => root.dataset.theme;

// ---------- Sound: little square waves here, a wobbly toy piano there
let ac, sound = store.get('sound', true);
function tone(f, t = 0, d = .07, type = 'square', v = .045, to) { if (!sound) return; try { ac ??= new AudioContext(); if (ac.state === 'suspended') ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + d); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0008, n + d); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + d + .02); } catch { /* no audio */ } }
const sfx = {
  move: () => theme() === 'retro' ? (tone(520), tone(780, .045)) : tone(420 + Math.random() * 260, 0, .16, 'triangle', .12), type: () => tone(1250, 0, .012, 'square', .012), bump: () => tone(110, 0, .1),
  start: () => theme() === 'retro' ? [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, i * .07, .12)) : [523, 587, 698, 784].forEach((f, i) => tone(f * (1 + (Math.random() - .5) * .03), i * .1, .24, 'triangle', .13)), clunk: () => { tone(90, 0, .14, 'sawtooth', .1, 40); tone(1568, .16, .22, 'square', .04); },
  flip: () => tone(300, 0, .3, theme() === 'retro' ? 'square' : 'triangle', .07, 900),
};
function soundUi() { $('#snd').setAttribute('aria-pressed', sound); $('#snd').setAttribute('aria-label', sound ? 'Sound on' : 'Sound off'); }

// ---------- Retro: the picture of the chosen game as a living 16-bit background
const scene = $('#scene'), sx = scene.getContext('2d'), art = {}, mos = document.createElement('canvas'), mx = mos.getContext('2d'); let bg = cur, from = null, swap = 0, raf = 0, lastT = 0;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; let fade;
for (const g of GAMES) { const i = art[g.id] = new Image(); i.src = `art/${g.id}.png`; }
function sizeScene() { const h = 190, w = Math.max(90, Math.round(h * innerWidth / innerHeight)); if (scene.width === w) return; scene.width = w; scene.height = h; mos.width = w; mos.height = h; fade = document.createElement('canvas'); fade.width = w; fade.height = h; const x = fade.getContext('2d'); for (let y = 0; y < h; y++) { const v = y / h, a = v < .2 ? .62 - v * 2.6 : v < .4 ? .1 : Math.min(1, .1 + (v - .4) * 2.4), L = a * 6, lo = Math.floor(L); for (let i = 0; i < w; i++) { const q = lo + (L - lo > (BAYER[(y % 4) * 4 + i % 4] + .5) / 16 ? 1 : 0); if (q) { x.fillStyle = `rgba(18,12,36,${q / 6})`; x.fillRect(i, y, 1, 1); } } } } // ordered dither between six shades
function paint(t) {
  raf = theme() === 'retro' && !document.hidden ? requestAnimationFrame(paint) : 0; if (t - lastT < 45) return; lastT = t; sizeScene(); const { width: w, height: h } = scene, k = swap ? Math.min(1, (t - swap) / 380) : 1, g = GAMES[k < .5 && from !== null ? from : bg], im = art[g.id]; if (k === 1) swap = 0; if (!im.complete || !im.naturalWidth) return;
  const s = Math.max(w / im.width, h / im.height) * 1.08, W = im.width * s, H = im.height * s, sway = calm ? 0 : Math.sin(t / 2600) * Math.min(8, (W - w) / 2), X = Math.round(Math.max(w - W, Math.min(0, w / 2 - W * g.fx + sway * (w > 200 ? 1 : .6)))), Y = Math.round(-H * .04 + (calm ? 0 : Math.sin(t / 3700) * 3));
  const b = k < 1 ? Math.max(1, Math.round((k < .5 ? k : 1 - k) * 26)) : 1; mx.imageSmoothingEnabled = sx.imageSmoothingEnabled = false;
  if (b > 1) { const a = Math.ceil(w / b), c = Math.ceil(h / b); mx.drawImage(im, X / b, Y / b, W / b, H / b); sx.drawImage(mos, 0, 0, a, c, 0, 0, a * b, c * b); } else sx.drawImage(im, X, Y, W, H);
  if (!calm) { sx.fillStyle = g.c2; for (let i = 0; i < 16; i++) { const p = (t / 9000 + i * .137) % 1, q = i * 61.7 % w; if ((i + (t / 220 | 0)) % 5) sx.fillRect((q + Math.sin(p * 9 + i) * 5) | 0, (h * (1 - p)) | 0, 1 + i % 2, 1 + i % 2); } } sx.drawImage(fade, 0, 0);
}
const live = () => { if (!raf && theme() === 'retro') raf = requestAnimationFrame(paint); };
const carts = $('#carts'), cartEls = GAMES.map((g, i) => { const b = el('div', 'cart', `<img src="art/${g.id}-label.png" alt="" width="80" height="80"><em>${g.title}</em>`); b.id = 'cart-' + g.id; b.setAttribute('role', 'option'); b.setAttribute('aria-label', g.title); b.style.setProperty('--cc', g.c); b.onclick = () => { if (swiped) return; i === cur ? launch() : select(i); }; carts.append(b); return b; });
let typing = 0;
async function type(p, t) { const id = ++typing; if (calm) { p.textContent = t; return; } p.textContent = ''; for (let i = 0; i < t.length; i += 2) { if (id !== typing) return; p.textContent = t.slice(0, i + 2); if (i % 6 === 0) sfx.type(); await wait(18); } }

// ---------- Crayon: a library somebody drew before dinner
const pics = {}, covers = {}; let boilI = 0, crayonReady = false; const hero = $('#c-pic');
const facts = (d, g) => { const p = played[g.id], when = !p ? 'Not yet' : Date.now() - p < 864e5 ? 'Today' : new Date(p).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }); d.innerHTML = [['Kind', g.kind], ['Phone', g.hold], ['Keys', g.keys], ['Last played', when]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join(''); };
function buildCrayon() {
  if (crayonReady) return; crayonReady = true; hero.onclick = () => launch();
  GAMES.forEach((g, i) => {
    const li = el('li'), a = el('button', '', `<canvas width="76" height="76"></canvas><span>${g.title}</span>`); a.type = 'button'; a.onclick = () => { select(i); if (innerWidth <= 860) menu(false); }; li.append(a); $('#c-list').append(li);
    const b = el('button', '', `<canvas width="360" height="360"></canvas><span>${g.title}</span>`); b.type = 'button'; b.style.setProperty('--r', [-1, 1.4, -.6, .9, -1.6, .7, 1.1, -1.2][i % 8]); b.onclick = () => { select(i); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); }; $('#c-grid').append(b); covers[g.id] = { small: a, big: b };
    setTimeout(() => { const c = b.firstChild; drawScene(c, g.id, i * 7 + 3, true); const s = a.firstChild.getContext('2d'); s.imageSmoothingQuality = 'high'; s.drawImage(c, 0, 0, 76, 76); }, 30 + i * 35);
  });
}
function heroPic(id) { const small = innerWidth < 640, w = small ? 760 : 1200, key = id + w; if (hero.width !== w) { hero.width = w; hero.height = w / 2; } pics[key] ??= frames(id, w, w / 2, false, 3); return pics[key]; }
let drawn = 1; // new pictures are scribbled in from left to right
function boil() { if (theme() !== 'crayon' || document.hidden) return; const f = heroPic(GAMES[cur].id), x = hero.getContext('2d'), { width: w, height: h } = hero; if (calm) drawn = 1; else boilI = (boilI + 1) % 3; x.clearRect(0, 0, w, h); if (drawn < 1) { drawn = Math.min(1, drawn + .2); x.save(); x.beginPath(); x.moveTo(0, 0); for (let y = 0; y <= 12; y++) x.lineTo(w * drawn * 1.1 + (y % 2 ? 40 : -40), h * y / 12); x.lineTo(0, h); x.clip(); x.drawImage(f[boilI], 0, 0); x.restore(); } else x.drawImage(f[boilI], 0, 0); }
setInterval(boil, 180);
function boxes() {
  if (theme() !== 'crayon') { for (const b of document.querySelectorAll('.boil')) { b.classList.remove('boil'); b.style.backgroundImage = ''; b._bk = 0; } return; }
  const G = GAMES[cur]; box($('.c-pic'), { w: 5, line: '#33303a' }); box($('#c-play'), { fill: '#2fa84f', line: '#14602c', w: 4, fw: 9 }); box($('#snd'), { w: 2.6, line: sound ? '#2f9e44' : '#8b8696' }); box($('#thm'), { w: 2.6, line: '#e2372b' }); box($('#c-menu'), { fill: '#ffe26a', line: '#d99a00', w: 3 });
  for (const g of GAMES) { const c = covers[g.id], on = g === G; const s = c.small; if (on) box(s, { fill: '#bfe0ff', line: '#2b57c9', w: 2.6 }); else if (s._bk) { s._bk = 0; s.classList.remove('boil'); s.style.backgroundImage = ''; } box(c.big, { line: on ? '#e2372b' : '#8b8696', w: on ? 4.5 : 2.6 }); }
}
const menu = o => { $('#c-menu').setAttribute('aria-expanded', o); requestAnimationFrame(boxes); };

// ---------- Choosing
function show(first) {
  const g = GAMES[cur]; root.style.setProperty('--c', g.c); root.style.setProperty('--c2', g.c2); $('#live').textContent = `${g.title}, ${g.kind}`; carts.setAttribute('aria-activedescendant', 'cart-' + g.id);
  cartEls.forEach((c, i) => { let d = i - cur; if (d > N / 2) d -= N; if (d < -N / 2) d += N; const o = +c.dataset.d; c.style.setProperty('--d', d); c.style.visibility = !first && Math.abs(d - o) > 2 || Math.abs(d) > 3 ? 'hidden' : ''; if (!first && Math.abs(d - o) > 2) { c.style.transition = 'none'; requestAnimationFrame(() => requestAnimationFrame(() => { c.style.transition = ''; if (Math.abs(d) <= 3) c.style.visibility = ''; })); } c.dataset.d = d; c.setAttribute('aria-selected', !d); });
  $('#r-no').textContent = `Game ${cur + 1} of ${N}`; const t = $('#r-title'); t.innerHTML = letters(g.title); t.setAttribute('aria-label', g.title); t.classList.toggle('long', g.title.length > 10); facts($('#r-facts'), g); if (theme() === 'retro') type($('#r-text'), g.retro); else typing++;
  const h = $('#c-title'); h.innerHTML = letters(g.title); h.setAttribute('aria-label', g.title); facts($('#c-facts'), g); $('#c-text').textContent = g.kid; hero.setAttribute('aria-label', `Crayon drawing of ${g.title}`);
  if (theme() === 'crayon') { buildCrayon(); for (const k of GAMES) for (const b of Object.values(covers[k.id])) b.setAttribute('aria-current', k === g); drawn = first ? 1 : .05; requestAnimationFrame(() => { boxes(); boil(); }); }
}
function select(i) { if (busy) return; i = (i + N) % N; if (i === cur) return; from = bg; cur = bg = i; swap = performance.now(); store.set('last', { id: GAMES[i].id }); sfx.move(); show(); }

// ---------- Full-screen wipes
const wc = $('#wipe'), wx = wc.getContext('2d');
async function wipe(style, col, mid) {
  wc.style.display = 'block'; const run = (ms, f) => new Promise(r => { const t0 = performance.now(), s = t => { const p = Math.min(1, Math.max(0, (t - t0) / ms)); f(p); p < 1 ? requestAnimationFrame(s) : r(); }; requestAnimationFrame(s); });
  if (calm) { await mid(); wc.style.display = ''; return; }
  if (style === 'retro') { wc.style.imageRendering = 'pixelated'; const w = wc.width = Math.ceil(innerWidth / 14), h = wc.height = Math.ceil(innerHeight / 14); wx.fillStyle = col; const f = q => { wx.clearRect(0, 0, w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (q * 1.9 - y / h * .9 > (BAYER[(y % 4) * 4 + x % 4] + .5) / 16) wx.fillRect(x, y, 1, 1); }; await run(420, f); if (await mid() === false) return; await run(420, p => f(1 - p)); }
  else { wc.style.imageRendering = ''; const w = wc.width = Math.min(1000, innerWidth), h = wc.height = Math.round(w * innerHeight / innerWidth), n = 15, r = rng(9), P = []; for (let i = 0; i <= n; i++) P.push([i % 2 ? w * 1.06 : -w * .06, h * (i / n * 1.16 - .08) + (r() - .5) * 14]); const lw = h / n * 2.1; wx.lineCap = wx.lineJoin = 'round'; const wax = document.createElement('canvas'); wax.width = wax.height = 220; { const q = wax.getContext('2d'); q.fillStyle = col; q.fillRect(0, 0, 220, 220); for (let i = 0; i < 9000; i++) { q.fillStyle = r() < .72 ? '#ffffff48' : '#00000014'; q.fillRect(r() * 220, r() * 220, 1 + r() * 2, 1 + r()); } } const ink = wx.createPattern(wax, 'repeat');
    const f = (p, op) => { wx.globalCompositeOperation = op; wx.lineWidth = lw; wx.strokeStyle = ink; wx.beginPath(); const L = p * n, k = Math.floor(L); wx.moveTo(...P[0]); for (let i = 1; i <= k; i++) wx.lineTo(...P[i]); if (k < n) wx.lineTo(P[k][0] + (P[k + 1][0] - P[k][0]) * (L - k), P[k][1] + (P[k + 1][1] - P[k][1]) * (L - k)); wx.stroke(); };
    await run(620, p => f(p, 'source-over')); if (await mid() === false) return; await run(560, p => f(p, 'destination-out')); wx.globalCompositeOperation = 'source-over'; }
  wc.style.display = '';
}
function applyTheme(t) { root.dataset.theme = t; $('#thm').setAttribute('aria-checked', t === 'crayon'); $('meta[name=theme-color]').content = t === 'retro' ? '#120c24' : '#fdfaf0'; scrollTo(0, 0); if (t === 'crayon') buildCrayon(); else boxes(); show(true); live(); }
async function toggle() { if (busy) return; busy = true; sfx.flip(); const t = theme() === 'retro' ? 'crayon' : 'retro'; store.set('theme', t); await wipe(t, t === 'retro' ? '#120c24' : GAMES[cur].c, async () => { applyTheme(t); await wait(140); }); busy = false; }

// ---------- Launch
async function launch() {
  if (busy) return; busy = true; const g = GAMES[cur]; played[g.id] = Date.now(); store.set('played', played); store.set('last', { id: g.id }); sfx.start(); const go = () => { location.href = g.id + '/'; return false; };
  if (calm) return go();
  if (theme() === 'retro') { typing++; const c = cartEls[cur].getBoundingClientRect(), s = $('#console').getBoundingClientRect(); document.body.style.setProperty('--fall', (s.height ? s.top - c.bottom + c.height * .5 : innerHeight * .3) + 'px'); document.body.classList.add('launch'); await wait(800); sfx.clunk(); document.body.classList.add('on'); await wait(260); await wipe('retro', '#120c24', go); }
  else await wipe('crayon', g.c, go);
}
addEventListener('pageshow', () => { busy = false; document.body.classList.remove('launch', 'on'); wc.style.display = ''; played = store.get('played', {}); facts($('#r-facts'), GAMES[cur]); facts($('#c-facts'), GAMES[cur]); live(); });

// ---------- Input
$('#thm').onclick = toggle; $('#snd').onclick = () => { sound = !sound; store.set('sound', sound); soundUi(); sfx.move(); boxes(); }; $('#r-start').onclick = launch; $('#c-play').onclick = launch; $('#c-menu').onclick = () => menu($('#c-menu').getAttribute('aria-expanded') !== 'true');
addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key; if (k === 'ArrowRight' || k === 'ArrowDown' && theme() === 'crayon') { select(cur + 1); e.preventDefault(); } else if (k === 'ArrowLeft' || k === 'ArrowUp' && theme() === 'crayon') { select(cur - 1); e.preventDefault(); } else if (k === 'Enter' && !e.target.closest('button')) launch(); else if (k === ' ' && e.target === carts) { launch(); e.preventDefault(); } else if (k === 't' || k === 'T') toggle(); else if (k === 'm' || k === 'M') $('#snd').click(); });
let px = null, swiped = false; carts.addEventListener('pointerdown', e => { px = e.clientX; swiped = false; }); addEventListener('pointermove', e => { if (px === null) return; const d = e.clientX - px, w = cartEls[0].offsetWidth * .62; if (Math.abs(d) > w) { select(cur + (d < 0 ? 1 : -1)); px = e.clientX; swiped = true; } else if (Math.abs(d) > 12) swiped = true; }); addEventListener('pointerup', () => { px = null; setTimeout(() => { swiped = false; }, 0); }); addEventListener('pointercancel', () => { px = null; swiped = false; });
let wl = 0; carts.addEventListener('wheel', e => { e.preventDefault(); const n = performance.now(), d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; if (n - wl < 260 || Math.abs(d) < 6) return; wl = n; select(cur + Math.sign(d)); }, { passive: false });
let held = {}; setInterval(() => { if (document.hidden || !navigator.getGamepads) return; const p = [...navigator.getGamepads()].find(Boolean); if (!p) return; const b = i => p.buttons[i]?.pressed, s = { l: b(14) || p.axes[0] < -.6, r: b(15) || p.axes[0] > .6, a: b(0) || b(9), y: b(3) || b(8) }; if (s.l && !held.l) select(cur - 1); if (s.r && !held.r) select(cur + 1); if (s.a && !held.a) launch(); if (s.y && !held.y) toggle(); held = s; }, 60);
document.addEventListener('visibilitychange', live); let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { boxes(); boil(); }, 160); });
soundUi(); applyTheme(theme()); document.fonts?.ready.then(() => theme() === 'crayon' && boxes());
