// Everything made of HTML: numbers, answers, screens.
import { KIND, SEEN, WELL, PAPER, NEED, LAW } from './content.js';
import { icon } from './icons.js';
import { M, store, wipe, plates } from './save.js';
import { setOpt, play } from './audio.js';
import { num } from './util.js';
import * as Q from './rules.js';

export const $ = s => document.querySelector(s);
export const el = (tag, cls = '', html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; e.innerHTML = html; if (tag === 'button') e.type = 'button'; return e; };
export const roman = n => { let r = ''; for (const [v, s] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { r += s; n -= v; } return r; };
const over = $('#over'), tip = $('#tip'); export const portraits = {};
export function screen(node) { over.replaceChildren(...(node ? [node] : [])); hideTip(); return node; }
export const top = node => { over.append(node); return node; };
const copy = (id, size) => { const c = icon(id, size), o = document.createElement('canvas'); o.width = c.width; o.height = c.height; o.getContext('2d').drawImage(c, 0, 0); return o; };
export const picture = (id, p = 0) => { if (KIND[id]) { const i = new Image(); i.src = portraits[id + (p || { beetle: 1, moth: 2, carp: 4, snail: 1, spider: 2, toad: 6, jelly: 3, crow: 2, hare: 4, mask: 1, heron: 2, firefly: 4, void: 8, eye: 2 }[id])] || portraits[id + 1] || ''; i.alt = ''; return i; } return copy(id, 132); };

export function note(html, ms = 2600) { const n = el('div', 'slip', html); $('#note').append(n); while ($('#note').children.length > 1) $('#note').firstChild.remove(); setTimeout(() => { n.classList.add('out'); setTimeout(() => n.remove(), 320); }, ms); return n; }
export const quiet = () => { for (const n of $('#note').children) { n.classList.add('out'); setTimeout(() => n.remove(), 300); } };
export function pop(x, y, text, cls = '') { const f = $('#fx'); if (f.childElementCount > 40) f.firstChild.remove(); const p = el('span', 'pop ' + cls); p.textContent = text; p.style.setProperty('--x', x + 'px'); p.style.setProperty('--y', y + 'px'); p.onanimationend = () => p.remove(); f.append(p); return p; }
export const bump = e => { e.classList.add('hit'); setTimeout(() => e.classList.remove('hit'), 110); };

// ---------------------------------------------------------------- numbers during play
let shown = 0, goal = 0;
export function hud(S) { $('#h-ses').textContent = roman(S.session); $('#h-pl').textContent = 'plate ' + S.plate; $('#h-target').textContent = num(S.target); $('#h-gold').textContent = S.gold; folds(S); setScore(S.score, true); }
export function setScore(v, now) { goal = v; if (now) { shown = v; $('#h-score').textContent = num(v); } }
export function tickScore(S, dt) { if (shown !== goal) { shown += (goal - shown) * (1 - Math.exp(-dt * 9)); if (Math.abs(goal - shown) < .6) shown = goal; $('#h-score').textContent = num(shown); } if (S) $('.bar i').style.width = Math.min(100, 100 * goal / S.target) + '%'; }
export function folds(S) { const n = Math.max(S.n0 || 7, S.folds), f = $('#folds'); f.setAttribute('aria-label', S.folds + ' folds left'); f.replaceChildren(...Array.from({ length: n }, (_, i) => el('i', i < n - S.folds ? 'used' : S.folds === 1 ? 'last' : ''))); }
export function calc(ink, mult, txt = '', on = true) { const r = $('#read'); r.classList.toggle('on', on); $('.calc').classList.remove('sum'); const i = num(ink), m = num(Math.round(mult * 10) / 10), I = $('#r-ink'), U = $('#r-mult'); if (I.textContent !== i) I.textContent = i; if (U.textContent !== m) U.textContent = mult % 1 ? (Math.round(mult * 10) / 10).toFixed(1) : m; if ($('#r-note').textContent !== txt) $('#r-note').textContent = txt; }
export function total(n) { $('.calc').classList.add('sum'); $('#r-ink').textContent = num(n); bump($('#r-ink')); }
export function seen(S, act) {
  const box = $('#seen'); box.replaceChildren(...Array.from({ length: S.slots }, (_, i) => { const s = S.seen[i]; if (!s) return el('div', 'pic empty'); const d = SEEN[s.id], b = el('button', 'pic r' + d.rar); b.setAttribute('aria-label', d.q + ' ' + d.d); b.append(copy(s.id, 132)); if (d.grow && s.n) b.append(el('i', 'n', d.grow === 'x' ? '\u00d7' + (1 + s.n * .2).toFixed(1) : '+' + s.n)); b.onclick = e => { e.stopPropagation(); showTip(b, d, s, S, i, act); }; return b; }));
}
export const deaf = on => $('#seen').classList.toggle('deaf', !!on);
export function fire(i) { const c = $('#seen').children[i]; if (!c) return null; c.classList.add('fire'); setTimeout(() => c.classList.remove('fire'), 200); const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top]; }
function showTip(at, d, s, S, i, act) { play('tap'); tip.replaceChildren(el('q', '', d.q), el('p', '', d.d + (d.grow ? ` <b>(now ${d.grow === 'x' ? '\u00d7' + (1 + s.n * .2).toFixed(1) : '+' + s.n})</b>` : ''))); if (act) { const b = el('button', '', `Forget it (+${Q.sellFor(s)} gold)`); b.onclick = () => { hideTip(); act(i); }; tip.append(b); } tip.hidden = false; const r = at.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight; tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; tip.style.top = (r.top - h - 10 > 8 ? r.top - h - 10 : Math.min(innerHeight - h - 8, r.bottom + 10)) + 'px'; }
export function hideTip() { tip.hidden = true; }
addEventListener('pointerdown', e => { if (!tip.hidden && !tip.contains(e.target)) hideTip(); }, true);

// ---------------------------------------------------------------- answers
const PLURAL = { carp: 'carp', jelly: 'jellyfish', firefly: 'fireflies' };
const text = o => o.t === 'seen' ? { q: SEEN[o.id].q, d: SEEN[o.id].d, r: SEEN[o.id].rar } : KIND[o.id] ? { q: WELL[o.id].q, d: `+3 ${{ 1: 'red ', 2: 'blue ', 4: 'yellow ' }[o.p] || ''}${PLURAL[o.id] || KIND[o.id].name.toLowerCase() + 's'}. ${KIND[o.id].text}`, r: 1 } : { q: WELL[o.id].q, d: WELL[o.id].d, r: 1 };
function sayRow(o) { const t = text(o), b = el('button', 'say r' + t.r); b.append(picture(o.id, o.p), el('span', '', `<q>${t.q}</q><small>${t.d}</small>`), el('span', 'c')); return b; }
export function askScreen(S, pay, h) {
  const box = el('div', 'ask'), head = el('h2', '', 'What do you see?'), list = el('div', 'ask'), row = el('div', 'row'), turn = el('button', 'big pale'), next = el('button', 'big'), purse = el('p', 'purse2'), hd = el('div', 'askhead'); hd.append(head, purse); list.style.cssText = 'position:static;padding:0;max-width:none;width:100%;margin:0'; box.append(hd, list, row); row.append(turn, next); let took = null;
  const draw = () => { purse.innerHTML = `<span class="gold">${S.gold}</span> gold${pay ? `<i>, ${pay.sum} of it for this plate</i>` : ''}`; pay = null; list.replaceChildren(...S.offer.map((o, i) => { const b = sayRow(o), c = Q.costOf(S, o), e = b.lastChild; if (o.taken) { b.classList.add('gone'); e.textContent = 'seen'; } else if (!c) { e.textContent = 'free'; e.className = 'c free'; } else { e.innerHTML = `<span class="gold">${c}</span>`; if (c > S.gold) b.classList.add('dear'); } b.onclick = () => { const r = Q.answer(S, i); if (r === 'full') { play('no'); note('Your head is full. Tap one of your answers to forget it.'); return; } if (!r) { play('no'); note('Not enough gold.'); return; } took ||= text(o).q; play('seen', 3); if (c) play('coin'); h.pick(o); b.classList.add('pick'); setTimeout(draw, 260); }; return b; })); turn.innerHTML = `Turn the plate <span class="gold">${S.turnCost}</span>`; turn.disabled = S.gold < S.turnCost; next.textContent = S.free > 0 ? 'Say nothing' : 'Next plate'; next.classList.toggle('pale', S.free > 0); };
  turn.onclick = () => { if (!Q.turnPlate(S)) return; play('open'); play('coin'); h.turn(); draw(); }; next.onclick = () => { next.disabled = true; h.next(took); }; draw(); box.redraw = draw; return screen(box);
}

// ---------------------------------------------------------------- menus
const sheet = (title, close) => { const s = el('div', 'sheet'), d = el('div'), h = el('div', 'head', `<h2>${title}</h2>`), x = el('button', 'quiet', 'Close'); x.onclick = () => { play('tap'); s.remove(); close?.(); }; h.append(x); d.append(h); s.append(d); s.body = d; return s; };
export function optionsScreen(h, inGame) {
  const s = sheet(inGame ? 'Paused' : 'Options', h.close), b = s.body, o = M.opt;
  if (inGame) { const r = el('div', 'row'); r.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap'; const c = el('button', 'big', 'Keep looking'), q = el('button', 'big pale', 'Leave the room'); c.onclick = () => { play('tap'); s.remove(); h.close?.(); }; q.onclick = () => { play('tap'); s.remove(); h.leave(); }; r.append(c, q); b.append(r, el('p', '', 'Your test is saved. You can continue it at any time.')); }
  b.append(el('h3', '', 'How ink meets')); const t = el('div', 'score-table'); for (const [a, c] of [['Two blots meet', 'their ink, +1 mult'], ['Same colour', '+3 mult'], ['Same kind', '+3 mult'], ['Same colour and kind', '+6 mult'], ['Dead centre', '+2 mult'], ['A blot lands in wet ink of its colour', 'its ink +4, +1 mult']]) t.append(el('div', '', `<span>${a}</span><b>${c}</b>`)); b.append(t, el('p', '', 'Score = ink \u00d7 mult. More meetings in one fold raise both, so one great fold beats seven small ones.'), el('h3', '', 'Options'));
  const range = (n, k, f) => { const r = el('label', 'opt', `<span>${n}</span>`), i = el('input'); i.type = 'range'; i.min = 0; i.max = 1; i.step = .05; i.value = o[k]; i.oninput = () => { o[k] = +i.value; f(); store(); }; r.append(i); b.append(r); }; range('Music', 'music', () => setOpt(o)); range('Sounds', 'sound', () => { setOpt(o); });
  const flip = (n, get, act) => { const r = el('div', 'opt', `<span>${n}</span>`), k = el('button', '', get()); k.onclick = () => { act(); k.textContent = get(); store(); play('tap'); }; r.append(k); b.append(r); };
  flip('Vibration', () => o.buzz ? 'On' : 'Off', () => o.buzz = !o.buzz); flip('Shaking and flashes', () => o.calm ? 'Less' : 'Full', () => o.calm = !o.calm); flip('Picture quality', () => ({ auto: 'Automatic', high: 'High', low: 'Saves power' })[o.fine], () => { o.fine = { auto: 'high', high: 'low', low: 'auto' }[o.fine]; h.quality?.(); });
  if (!inGame) { let sure = 0; const r = el('div', 'opt', '<span>Forget all progress</span>'), k = el('button', '', 'Erase'); k.onclick = () => { if (!sure++) { k.textContent = 'Really erase?'; return; } wipe(); location.reload(); }; r.append(k); b.append(r); } return top(s);
}
export const PAPER_CSS = { plate: '#e6d8bc', blueprint: 'repeating-linear-gradient(0deg,#9fc0de40 0 1px,#0000 1px 12px),repeating-linear-gradient(90deg,#9fc0de40 0 1px,#0000 1px 12px),#1d4275', music: 'repeating-linear-gradient(0deg,#0000 0 9px,#4a3b2f 9px 10px),#e2d6bb', graph: 'repeating-linear-gradient(0deg,#4a8f9180 0 1px,#0000 1px 8px),repeating-linear-gradient(90deg,#4a8f9180 0 1px,#0000 1px 8px),#dfe3da', news: 'repeating-linear-gradient(0deg,#0000 0 4px,#3a363a70 4px 6px),#bdb29d', night: 'radial-gradient(circle at 30% 30%,#e2ad4555 0 2px,#0000 3px),radial-gradient(circle at 70% 60%,#7aa0ff55 0 2px,#0000 3px),#141419', map: 'radial-gradient(ellipse at 30% 40%,#0000 38%,#7a4c22 39% 40%,#0000 41%),radial-gradient(ellipse at 30% 40%,#0000 58%,#7a4c22 59% 60%,#0000 61%),#c6a873' };
export function paperScreen(h) {
  const s = sheet('Choose a paper', h.close), g = el('div', 'papers'), go = el('button', 'big', 'Begin'); let cur = M.papers.includes(M.paper) ? M.paper : 'plate', fever = 0;
  const draw = () => g.replaceChildren(...Object.entries(PAPER).map(([id, p]) => { const ok = M.papers.includes(id), b = el('button', 'pap' + (ok ? '' : ' lock') + (id === cur ? ' on' : ''), `<i></i><b>${p.name}</b><span>${ok ? p.d : p.need.t}</span>`); b.firstChild.style.background = PAPER_CSS[id]; b.onclick = () => { if (!ok) { play('no'); return; } play('tap'); cur = id; draw(); }; return b; })); draw(); s.body.append(g);
  if (M.wins > 0) { const r = el('div', 'opt', '<span>Fever <small>(+30 % target per degree, one more blind spot from 3)</small></span>'), k = el('button', '', '0'); k.onclick = () => { fever = (fever + 1) % (M.fever + 1); k.textContent = fever; play('tap'); }; r.append(k); s.body.append(r); }
  go.onclick = () => { M.paper = cur; store(); play('tap'); s.remove(); h.go(cur, fever); }; go.style.cssText = 'position:sticky;bottom:0;width:100%'; s.body.append(go); return top(s);
}
export async function albumScreen(h) {
  const s = sheet('Album', h.close), tabs = el('div', 'tabs'), body = el('div'); body.style.cssText = 'display:grid;gap:14px'; s.body.append(tabs, body); const all = await plates();
  const page = { async Plates() { if (!all.length) { body.replaceChildren(el('p', '', 'Every plate you finish is kept here, with what you saw in it.')); return; } const w = el('div', 'wall'); for (const p of all) { const b = el('button', '', ''), i = new Image(); i.src = p.img; i.alt = ''; i.loading = 'lazy'; b.append(i, el('span', '', p.title)); b.onclick = () => lookAt(p); w.append(b); } body.replaceChildren(w); },
    Answers() { const g = el('div', 'cases'); for (const [id, d] of Object.entries(SEEN)) { const open = !NEED[id] || M.open.includes(id), known = M.seen[id], c = sayRow({ t: 'seen', id }); if (!open) { c.classList.add('lock'); c.querySelector('q').textContent = 'Not yet seen'; c.querySelector('small').textContent = NEED[id].t; } c.lastChild.textContent = open && known ? known + '\u00d7' : ''; g.append(c); } body.replaceChildren(g); },
    Creatures() { const g = el('div', 'cases'); for (const [id, d] of Object.entries(KIND)) { const open = !NEED[id] || M.open.includes(id), c = el('button', 'say r1' + (open ? '' : ' lock')); c.append(picture(id), el('span', '', `<q>${open ? d.name : 'Not yet seen'}</q><small>${open ? d.text : NEED[id].t}</small>`), el('span', 'c', open && d.v ? d.v + ' ink' : '')); g.append(c); } body.replaceChildren(g); },
    Records() { const t = el('div', 'score-table'), b = M.best; for (const [a, c] of [['Tests taken', M.runs], ['Tests finished', M.wins], ['Furthest', b.session > Q.SESSIONS && M.wins ? 'All seven sessions' : 'Session ' + roman(b.session)], ['Best fold', num(b.fold)], ['Most meetings in one fold', b.meet], ['Most blots burst in one fold', b.burst], ['Plates finished', M.plates], ['Folds made', num(M.folds)], ['Blots burst', num(M.burst)], ['Dead-centre meetings', num(M.dead)]]) t.append(el('div', '', `<span>${a}</span><b>${c}</b>`)); body.replaceChildren(t); } };
  for (const k of Object.keys(page)) { const b = el('button', k === 'Plates' ? 'on' : '', k); b.onclick = () => { play('tap'); tabs.querySelector('.on').classList.remove('on'); b.classList.add('on'); page[k](); }; tabs.append(b); } page.Plates(); return top(s);
}
export function lookAt(p) { const v = el('div', 'look'), i = new Image(), c = el('button', 'big pale', 'Back'); i.src = p.full || p.img; i.alt = p.title; v.append(i, el('p', '', `${p.title}<br>${p.sub || ''}`), el('p', '', 'Press and hold the picture to save it.'), c); c.onclick = () => { play('tap'); v.remove(); }; top(v); }
export { LAW };
