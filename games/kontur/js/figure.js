// Eine Figur auf der Bühne: Netz, Skelett, Gesicht, Posen.
import * as T from '../lib/three.js';
import { meshSDF } from './sdf.js';
import { BONES, PARENT, REST, standPrims, humanPrims, fistPrims } from './body.js';
import { figureMats } from './ink.js';
import { RNG, hsl, clamp, css } from './util.js';

const V = (a) => new T.Vector3(a[0], a[1], a[2]);
const mir = (v, s) => [v[0] * s, v[1], v[2]];

// ---------- Posen: Richtungen für Ober-/Unterarm und Ober-/Unterschenkel, Körperdrehungen in rad
const D = { hip: [0, 0, 0], sp: [0, 0, 0], ch: [0, 0, 0], hd: [0, 0, 0], pos: [0, 0, 0], L: [[.35, -.9, .1], [.15, -.9, .35]], R: [[-.35, -.9, .1], [-.15, -.9, .35]], LL: [[.16, -1, .1], [.06, -1, -.12]], LR: [[-.16, -1, .0], [-.08, -1, -.16]], tail: 0 };
const P = (o) => ({ ...D, ...o });
export const POSES = {
  stand: P({}),
  // Posen fürs Dastehen: verdreht, Hüfte raus, Hand am Gesicht
  idle0: P({ hip: [0, .5, .1], sp: [.05, -.25, -.12], ch: [-.05, -.35, -.1], hd: [.1, .35, .12], L: [[.75, -.55, .3], [-.75, .15, .75]], R: [[-.85, -.45, -.35], [.35, -.75, .55]], LL: [[.38, -1, .32], [.12, -1, -.3]], LR: [[-.22, -1, -.1], [-.2, -1, -.12]] }),
  idle1: P({ hip: [0, -.55, -.08], sp: [-.06, .3, .1], ch: [-.12, .4, .1], hd: [.18, -.2, -.14], L: [[.55, -.7, -.4], [.4, -.85, .1]], R: [[-.55, .25, .75], [.7, .7, .15]], LL: [[.2, -1, -.05], [.15, -1, -.2]], LR: [[-.42, -1, .4], [-.05, -1, -.35]] }),
  idle2: P({ hip: [.05, .3, 0], sp: [-.12, 0, .06], ch: [-.2, -.1, .1], hd: [.28, .1, 0], L: [[.9, -.2, .1], [-.55, .75, .5]], R: [[-.9, -.3, .1], [.6, -.6, .6]], LL: [[.45, -1, .1], [.12, -1, -.1]], LR: [[-.45, -1, .1], [-.12, -1, -.1]] }),
  idle3: P({ hip: [0, .75, .06], sp: [.02, -.2, -.08], ch: [0, -.3, -.05], hd: [.08, -.1, .1], L: [[.6, -.65, .5], [.1, -.5, .9]], R: [[-.6, -.7, -.45], [-.25, -.7, .7]], LL: [[.3, -1, .45], [.1, -1, -.35]], LR: [[-.3, -1, -.3], [-.12, -1, -.3]] }),
  idle4: P({ hip: [0, -.3, .14], sp: [0, .1, -.16], ch: [.04, .25, -.12], hd: [-.05, .1, .22], L: [[.35, .55, .5], [-.4, .5, -.7]], R: [[-.8, -.55, -.2], [.55, -.65, .45]], LL: [[.1, -1, .15], [.06, -1, -.1]], LR: [[-.5, -1, .05], [-.12, -1, -.1]] }),
  idle5: P({ hip: [.12, .15, 0], sp: [.15, 0, 0], ch: [.1, .1, 0], hd: [-.22, 0, .08], L: [[.7, -.5, .5], [-.5, -.2, .9]], R: [[-.7, -.5, .5], [.5, .1, .85]], LL: [[.5, -.9, .3], [.05, -1, -.3]], LR: [[-.5, -.9, .3], [-.05, -1, -.3]], pos: [0, -.06, 0] }),
  blob0: P({ hip: [.1, .15, 0], sp: [.15, .1, .05], ch: [.1, .1, .08], hd: [-.12, -.1, .1], L: [[.8, -.7, .25], [.2, -.8, .6]], R: [[-.8, -.75, .15], [-.35, -.9, .35]] }),
  blob1: P({ hip: [.05, -.2, 0], sp: [.1, -.1, -.1], ch: [.05, 0, -.12], hd: [0, .1, -.2], L: [[.95, -.3, .2], [.5, .5, .6]], R: [[-.75, -.8, .1], [-.2, -.9, .4]] }),
  menace: P({ hip: [.05, .2, 0], sp: [.1, -.1, 0], ch: [.12, -.1, .06], hd: [-.1, 0, .1], L: [[.85, -.35, .3], [.35, .35, .9]], R: [[-.85, -.35, .3], [-.35, .3, .9]], LL: [[.42, -1, .25], [.1, -1, -.25]], LR: [[-.42, -1, .05], [-.1, -1, -.25]] }),
  windR: P({ hip: [.1, -.55, 0], sp: [.05, -.35, 0], ch: [0, -.55, -.08], hd: [.05, .9, 0], L: [[.45, -.25, .85], [-.2, .35, .9]], R: [[-.75, -.05, -.65], [.1, .25, .9]], LL: [[.25, -.9, .6], [.05, -1, -.45]], LR: [[-.3, -1, -.45], [-.1, -.9, -.45]], pos: [0, -.06, -.12] }),
  punchR: P({ hip: [.22, .5, 0], sp: [.15, .4, 0], ch: [.12, .6, .1], hd: [-.15, -.9, 0], L: [[.7, -.4, -.6], [.2, .15, .95]], R: [[-.45, .02, 1], [-.12, .03, 1]], LL: [[.2, -.72, .85], [.05, -1, -.25]], LR: [[-.22, -.85, -.65], [-.08, -.75, -.75]], pos: [0, -.13, .24] }),
  windL: P({ hip: [.1, .55, 0], sp: [.05, .35, 0], ch: [0, .55, .08], hd: [.05, -.9, 0], R: [[-.45, -.25, .85], [.2, .35, .9]], L: [[.75, -.05, -.65], [-.1, .25, .9]], LR: [[-.25, -.9, .6], [-.05, -1, -.45]], LL: [[.3, -1, -.45], [.1, -.9, -.45]], pos: [0, -.06, -.12] }),
  punchL: P({ hip: [.22, -.5, 0], sp: [.15, -.4, 0], ch: [.12, -.6, -.1], hd: [-.15, .9, 0], R: [[-.7, -.4, -.6], [-.2, .15, .95]], L: [[.45, .02, 1], [.12, .03, 1]], LR: [[-.2, -.72, .85], [-.05, -1, -.25]], LL: [[.22, -.85, -.65], [.08, -.75, -.75]], pos: [0, -.13, .24] }),
  barrage: P({ hip: [.12, .1, 0], sp: [.14, 0, 0], ch: [.14, 0, 0], hd: [-.22, 0, 0], L: [[.7, -.2, .6], [-.1, .1, 1]], R: [[-.7, -.2, .6], [.1, .1, 1]], LL: [[.4, -.85, .5], [.08, -1, -.35]], LR: [[-.4, -.9, -.35], [-.1, -.9, -.45]], pos: [0, -.1, .1] }),
  up: P({ hip: [-.1, .45, 0], sp: [-.18, .25, 0], ch: [-.25, .35, .1], hd: [-.3, -.4, 0], R: [[-.3, .85, .55], [-.05, 1, .25]], L: [[.6, -.75, -.2], [.3, -.6, .6]], LL: [[.2, -.55, .9], [.05, -1, -.5]], LR: [[-.15, -1, -.25], [-.08, -1, -.3]], pos: [0, .25, .1] }),
  crouch: P({ hip: [.35, -.4, 0], sp: [.3, -.1, 0], ch: [.2, -.3, 0], hd: [-.45, .6, 0], R: [[-.7, -.7, -.3], [-.1, -.6, .8]], L: [[.55, -.5, .6], [-.2, .2, .9]], LL: [[.45, -.5, .8], [.05, -1, -.4]], LR: [[-.45, -.7, .3], [-.1, -.6, -.9]], pos: [0, -.32, -.05] }),
  slamUp: P({ hip: [-.15, 0, 0], sp: [-.25, 0, 0], ch: [-.32, 0, 0], hd: [.1, 0, 0], R: [[-.3, .95, -.2], [.25, .8, -.5]], L: [[.3, .95, -.2], [-.25, .8, -.5]], LL: [[.25, -.6, .7], [.05, -.6, -.9]], LR: [[-.25, -.8, .3], [-.05, -.6, -.9]], pos: [0, .5, 0] }),
  slam: P({ hip: [.5, 0, 0], sp: [.45, 0, 0], ch: [.35, 0, 0], hd: [-.5, 0, 0], R: [[-.25, -.35, .95], [.2, -.75, .7]], L: [[.25, -.35, .95], [-.2, -.75, .7]], LL: [[.5, -.6, .65], [.05, -1, -.5]], LR: [[-.5, -.6, .65], [-.05, -1, -.5]], pos: [0, -.3, .2] }),
  kickUp: P({ hip: [-.25, -.8, .25], sp: [-.1, .2, .2], ch: [0, .3, .15], hd: [.1, .5, -.1], L: [[.7, -.3, .5], [-.3, .5, .8]], R: [[-.9, -.2, -.3], [-.3, -.4, .8]], LL: [[.18, -1, -.1], [.06, -1, -.2]], LR: [[-.55, .1, .85], [-.1, -.75, .3]] }),
  kick: P({ hip: [-.35, -1.1, .4], sp: [-.05, .3, .25], ch: [.05, .4, .2], hd: [.05, .7, -.2], L: [[.8, -.1, .4], [-.2, .5, .85]], R: [[-.8, -.3, -.55], [-.5, -.6, .3]], LL: [[.2, -1, -.12], [.06, -1, -.2]], LR: [[-.98, .35, .35], [-1, .4, .3]], pos: [0, 0, .15] }),
  point: P({ hip: [0, .55, .06], sp: [0, -.1, -.08], ch: [-.06, .15, -.08], hd: [.1, -.5, .1], R: [[-.4, .02, 1], [-.1, .06, 1]], L: [[.75, -.6, -.15], [-.45, -.45, .75]], LL: [[.35, -1, .35], [.1, -1, -.3]], LR: [[-.3, -1, -.15], [-.12, -1, -.2]] }),
  cast: P({ hip: [-.05, .1, 0], sp: [-.12, 0, 0], ch: [-.2, 0, 0], hd: [.2, 0, 0], L: [[.8, .35, .45], [.25, .95, .3]], R: [[-.8, .35, .45], [-.25, .95, .3]], LL: [[.35, -1, .1], [.1, -1, -.2]], LR: [[-.35, -1, .1], [-.1, -1, -.2]], pos: [0, .08, 0] }),
  castDown: P({ hip: [.25, .2, 0], sp: [.25, 0, 0], ch: [.2, .2, 0], hd: [-.35, -.2, 0], L: [[.6, -.5, .7], [.2, -.75, .7]], R: [[-.6, -.2, -.6], [-.7, .3, -.3]], LL: [[.45, -.7, .6], [.05, -1, -.5]], LR: [[-.4, -.8, -.4], [-.1, -.6, -.8]], pos: [0, -.18, 0] }),
  guard: P({ hip: [.12, .2, 0], sp: [.15, 0, 0], ch: [.1, 0, 0], hd: [.15, 0, 0], L: [[.55, -.35, .8], [-.55, .85, .35]], R: [[-.55, -.35, .8], [.55, .8, .25]], LL: [[.35, -.85, .4], [.05, -1, -.4]], LR: [[-.35, -.95, -.15], [-.1, -.9, -.35]], pos: [0, -.07, -.05] }),
  hit: P({ hip: [-.25, -.35, .1], sp: [-.35, -.2, .1], ch: [-.4, -.25, .1], hd: [-.55, -.3, .25], L: [[.85, .1, .45], [.45, -.2, .9]], R: [[-.85, .05, .5], [-.4, -.35, .85]], LL: [[.3, -.95, .4], [.05, -1, -.1]], LR: [[-.25, -.95, .15], [-.1, -.95, -.4]], pos: [0, -.03, -.22] }),
  gut: P({ hip: [.4, .2, 0], sp: [.45, 0, 0], ch: [.4, .1, 0], hd: [.35, 0, .1], L: [[.35, -.55, .8], [-.45, -.3, .75]], R: [[-.4, -.6, .7], [.4, -.35, .8]], LL: [[.25, -.9, .4], [.05, -1, -.5]], LR: [[-.3, -.95, .0], [-.1, -.9, -.5]], pos: [0, -.12, -.25] }),
  down: P({ hip: [-1.35, .2, .1], sp: [-.1, 0, .1], ch: [-.1, .1, 0], hd: [.1, .3, 0], L: [[.95, -.1, -.15], [.6, .75, -.1]], R: [[-.95, -.15, -.1], [-.9, -.3, .1]], LL: [[.3, -.85, .5], [.1, -.85, -.6]], LR: [[-.3, -1, .05], [-.1, -1, -.05]], pos: [0, -.84, -.3] }),
  thrown: P({ hip: [-.8, .6, .4], sp: [-.35, 0, .2], ch: [-.4, .2, .1], hd: [-.5, .3, 0], L: [[.7, .3, .7], [.4, .1, .9]], R: [[-.8, .5, .35], [-.5, .6, .6]], LL: [[.3, -.5, .8], [.1, -.7, .7]], LR: [[-.4, -.8, .5], [-.1, -.9, .3]], pos: [0, .3, -.4] }),
  birth: P({ hip: [.3, 0, 0], sp: [.45, 0, 0], ch: [.5, 0, 0], hd: [.5, 0, 0], L: [[.3, -.6, .75], [-.75, .1, .5]], R: [[-.3, -.6, .75], [.75, .1, .5]], LL: [[.2, -.2, .95], [0, -1, -.45]], LR: [[-.2, -.2, .95], [0, -1, -.45]], pos: [0, .25, 0] }),
};

// ---------- Gesicht und Emblem werden als Tuschezeichnung aufgelegt
export function decal(g) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); const F = g.face, ink = '#150722';
  const poly = (pts, f, st) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); if (f) { x.fillStyle = f; x.fill(); } if (st) { x.strokeStyle = ink; x.lineWidth = st; x.stroke(); } };
  const line = (pts, w, col = ink) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.lineJoin = 'round'; x.stroke(); };
  x.lineJoin = 'round';
  if (g.human) {
    const iris = css(hsl(g.pal[2][0], 80, 48)), sh = css(hsl(g.pal[0][0] - 8, 60, g.pal[0][2] * .62));
    for (const s of [1, -1]) {
      const X = u => 128 + s * u, t = F.brow * 10;
      poly([[X(14), 128], [X(56), 118 - t * .5], [X(60), 128], [X(48), 142], [X(18), 141]], '#fff'); // Auge
      x.save(); x.beginPath(); [[14, 128], [56, 118 - t * .5], [60, 128], [48, 142], [18, 141]].forEach((p, i) => i ? x.lineTo(X(p[0]), p[1]) : x.moveTo(X(p[0]), p[1])); x.clip();
      x.fillStyle = iris; x.beginPath(); x.arc(X(34), 130, 11, 0, 7); x.fill(); x.fillStyle = ink; x.beginPath(); x.arc(X(34), 130, 4.5, 0, 7); x.fill(); x.fillStyle = '#fff'; x.fillRect(X(34) - 5, 123, 4, 4); x.restore();
      line([[X(10), 130], [X(22), 122], [X(58), 114 - t * .5], [X(66), 122]], 6); line([[X(20), 143], [X(48), 143]], 2.5);
      poly([[X(6), 112 + t], [X(28), 100 + t * .3], [X(66), 96 - t], [X(64), 104 - t], [X(30), 110 + t * .4]], ink);
      if (F.lash) for (let i = 0; i < 3; i++) line([[X(52 + i * 6), 115 - i], [X(60 + i * 8), 106 - i * 3]], 3);
      line([[X(72), 140], [X(58), 168], [X(48), 178]], 3, sh); line([[X(68), 148], [X(56), 166]], 2.5, sh);
      if (F.mark === 1) line([[X(34), 146], [X(30), 176]], 5, iris); if (F.mark === 2 && s > 0) { line([[X(20), 90], [X(44), 160]], 3.5, sh); line([[X(26), 116], [X(38), 110]], 3, sh); } if (F.mark === 3) { x.fillStyle = iris; x.beginPath(); x.arc(X(58), 158, 5, 0, 7); x.fill(); }
    }
    line([[128, 118], [120, 156], [128, 162]], 3.5, sh); line([[116, 164], [140, 164]], 3, sh);
    if (F.mouth === 0) line([[108, 184], [128, 180], [150, 184]], 4.5); if (F.mouth === 1) { line([[106, 180], [130, 186], [154, 174]], 4.5); } if (F.mouth === 2) { poly([[106, 180], [128, 176], [152, 180], [128, 194]], css(hsl(350, 60, 45)), 3); line([[106, 182], [152, 182]], 3); } if (F.mouth === 3) { poly([[104, 178], [154, 174], [146, 194], [114, 194]], '#fff', 4); line([[108, 186], [150, 184]], 2.5); }
    line([[118, 202], [138, 202]], 3, sh);
  } else if (!g.form) {
    const lc = css(hsl(g.pal[2][0], 95, 80));
    for (const s of [1, -1]) { const X = u => 128 + s * u; x.fillStyle = lc; x.strokeStyle = ink; x.lineWidth = 6; x.beginPath(); if (F.eyes === 0) x.ellipse(X(38), 128, 14, 22, 0, 0, 7); else if (F.eyes === 1) x.arc(X(40), 128, 17, 0, 7); else if (F.eyes === 2) x.ellipse(X(40), 128, 24, 8, s * .3, 0, 7); else x.ellipse(X(36), 128, 9, 30, s * -.2, 0, 7); x.stroke(); x.fill(); }
  } else {
    const glow = css(hsl(g.pal[2][0], 100, 78)), dk = css(hsl(...g.pal[3])), ac = css(hsl(...g.pal[2])), sl = F.slant * 26;
    // Augenhöhle
    poly([[52, 104 - sl * .4], [204, 104 - sl * .4], [196, 150], [150, 158], [128, 146], [106, 158], [60, 150]], dk);
    for (const s of [1, -1]) {
      const X = u => 128 + s * u; x.fillStyle = glow;
      if (F.eyes === 0) poly([[X(14), 134], [X(66), 114 - sl], [X(60), 138], [X(22), 144]], glow);
      if (F.eyes === 1) { x.beginPath(); x.arc(X(40), 130, 17, 0, 7); x.fill(); x.fillStyle = dk; x.beginPath(); x.arc(X(40), 130, 6, 0, 7); x.fill(); }
      if (F.eyes === 2) for (let i = 0; i < 3; i++) poly([[X(16 + i * 3), 120 + i * 11 - sl * .2], [X(64 - i * 6), 112 + i * 12 - sl], [X(62 - i * 6), 118 + i * 12 - sl], [X(18 + i * 3), 126 + i * 11 - sl * .2]], glow);
      if (F.eyes === 3) poly([[X(12), 126], [X(70), 122 - sl], [X(70), 132 - sl], [X(12), 138]], glow);
      if (F.eyes === 4) { poly([[X(18), 130], [X(40), 108 - sl * .4], [X(64), 128 - sl * .3], [X(40), 150]], glow); x.fillStyle = dk; x.fillRect(X(40) - 3, 112, 6, 34); }
      if (F.eyes === 5) { x.beginPath(); x.arc(X(36), 132, 9, 0, 7); x.fill(); x.beginPath(); x.arc(X(60), 122, 6, 0, 7); x.fill(); x.beginPath(); x.arc(X(56), 142, 5, 0, 7); x.fill(); }
      if (F.lines & 1) { line([[X(40), 156], [X(36), 212]], 6, ac); line([[X(40), 156], [X(36), 212]], 1.5); } if (F.lines & 2) { line([[X(82), 130], [X(62), 176], [X(44), 196]], 6, ac); } if (F.lines === 4) for (let i = 0; i < 3; i++) line([[X(60 + i * 7), 160 + i * 6], [X(78 + i * 5), 154 + i * 6]], 4);
    }
    if (F.mouth === 0) line([[104, 188], [152, 188]], 5); if (F.mouth === 1) { poly([[96, 176], [160, 176], [150, 200], [106, 200]], dk, 3); for (let i = 0; i < 5; i++) line([[106 + i * 11, 178], [108 + i * 10, 198]], 3.5, glow); }
    if (F.mouth === 2) { line([[92, 186], [164, 186]], 4); for (let i = 0; i < 7; i++) line([[96 + i * 10.5, 178], [96 + i * 10.5, 194]], 3.5); } if (F.mouth === 3) { poly([[90, 176], [128, 184], [166, 176], [150, 204], [106, 204]], '#fff', 5); for (let i = 1; i < 6; i++) line([[96 + i * 11, 180], [100 + i * 9.5, 203]], 3); line([[98, 192], [158, 192]], 3); }
    if (F.mouth === 4) for (let i = 0; i < 3; i++) line([[108 + i * 4, 180 + i * 9], [148 - i * 4, 180 + i * 9]], 5);
  }
  // Emblem
  x.save(); x.translate(384, 128); const e = g.emblem | 0, a = css(hsl(...g.pal[2]));
  x.fillStyle = a; x.strokeStyle = ink; x.lineWidth = 9;
  if (e === 1) { x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 36 : 84, t = i / 10 * 6.283 - 1.571; x.lineTo(Math.cos(t) * r, Math.sin(t) * r); } x.closePath(); x.stroke(); x.fill(); }
  if (e === 2) { x.beginPath(); x.moveTo(0, 78); x.bezierCurveTo(-110, 0, -60, -90, 0, -34); x.bezierCurveTo(60, -90, 110, 0, 0, 78); x.stroke(); x.fill(); }
  if (e === 3) { for (const r of [80, 46]) { x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); x.fillStyle = r > 50 ? a : ink; x.fill(); } x.fillStyle = a; x.beginPath(); x.arc(0, 0, 18, 0, 7); x.fill(); }
  if (e === 4) { x.beginPath(); x.moveTo(20, -88); x.lineTo(-54, 14); x.lineTo(-6, 14); x.lineTo(-24, 88); x.lineTo(56, -22); x.lineTo(8, -22); x.closePath(); x.stroke(); x.fill(); }
  if (e === 5) { x.beginPath(); x.moveTo(0, -84); x.lineTo(66, 0); x.lineTo(0, 84); x.lineTo(-66, 0); x.closePath(); x.stroke(); x.fill(); x.fillStyle = ink; x.beginPath(); x.moveTo(0, -40); x.lineTo(30, 0); x.lineTo(0, 40); x.lineTo(-30, 0); x.fill(); }
  x.restore();
  const t = new T.CanvasTexture(c); t.minFilter = T.LinearFilter; t.generateMipmaps = false; return t;
}

const geoCache = new Map();
export function buildGeo(g) {
  const key = JSON.stringify(g.human ? [g.seed, g.b, g.coat, g.hair] : [g.seed, g.b, g.f, g.form, g.motif, g.motif2]);
  if (geoCache.has(key)) return geoCache.get(key);
  const K = g.human ? humanPrims(g) : standPrims(g), m = meshSDF(K.out), geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(m.pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(m.nor, 3)); geo.setAttribute('sn', new T.BufferAttribute(m.sn, 3)); geo.setAttribute('reg', new T.BufferAttribute(m.reg, 4)); geo.setAttribute('cav', new T.BufferAttribute(m.ao, 1));
  geo.setAttribute('skinIndex', new T.BufferAttribute(m.si, 4)); geo.setAttribute('skinWeight', new T.BufferAttribute(m.sw, 4)); geo.setIndex(new T.BufferAttribute(m.idx, 1));
  const r = { geo, P: K.P }; geoCache.set(key, r); if (geoCache.size > 14) { const k = geoCache.keys().next().value; geoCache.get(k).geo.dispose(); geoCache.delete(k); } return r;
}
export function buildFist(g) {
  const m = meshSDF(fistPrims(g).out, .022), geo = new T.BufferGeometry(), N = m.count, col = new Float32Array(N * 3), pal = g.pal.map(p => hsl(...p));
  for (let i = 0; i < N; i++) { const R = [m.reg[i * 4], m.reg[i * 4 + 1], m.reg[i * 4 + 2]]; const k = R.indexOf(Math.min(...R)); col.set(pal[k], i * 3); }
  geo.setAttribute('position', new T.BufferAttribute(m.pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(m.nor, 3)); geo.setAttribute('sn', new T.BufferAttribute(m.sn, 3)); geo.setAttribute('col', new T.BufferAttribute(col, 3)); geo.setIndex(new T.BufferAttribute(m.idx, 1)); return geo;
}

const q1 = new T.Quaternion(), q2 = new T.Quaternion(), v1 = new T.Vector3(), v2 = new T.Vector3(), eu = new T.Euler();
const lerpA = (a, b, k) => { for (let i = 0; i < a.length; i++) a[i] += (b[i] - a[i]) * k; };
const flatPose = p => ({ hip: [...p.hip], sp: [...p.sp], ch: [...p.ch], hd: [...p.hd], pos: [...p.pos], L: p.L.map(v => [...v]), R: p.R.map(v => [...v]), LL: p.LL.map(v => [...v]), LR: p.LR.map(v => [...v]) });
const RD = { L: V(REST.arm), R: V(mir(REST.arm, -1)), L2: V(REST.arm2), R2: V(mir(REST.arm2, -1)), LL: V(REST.leg), LR: V(mir(REST.leg, -1)), SL: V(REST.shin), SR: V(mir(REST.shin, -1)) };

let uid = 1;
export class Figure {
  constructor(g, { aura = !g.human } = {}) {
    this.group = new T.Group(); this.inner = new T.Group(); this.group.add(this.inner); this.m = figureMats(uid++ * 1.7); this.withAura = aura; this.t = Math.random() * 10; this.speed = 9; this.scale = 1; this.float = 0; this.tail = [0, 0];
    this.set(g); this.pose = flatPose(POSES[this.idle]); this.target = this.idle;
  }
  set(g) {
    this.g = g; const { geo, P } = buildGeo(g); this.P = P;
    if (this.mesh) { this.inner.remove(this.mesh, this.line, this.aura, this.root); this.m.u.uDecal.value.dispose(); this.skel.dispose(); }
    const B = {}; this.B = B;
    for (const n of BONES) { const b = new T.Bone(), p = PARENT[n], a = P[n]; const o = p ? P[p] : [0, 0, 0]; b.position.set(a[0] - o[0], a[1] - o[1], a[2] - o[2]); B[n] = b; if (p) B[p].add(b); }
    this.root = B.hips; this.rest = B.hips.position.clone(); this.inner.add(B.hips);
    const inv = BONES.map(n => new T.Matrix4().makeTranslation(-P[n][0], -P[n][1], -P[n][2])); this.skel = new T.Skeleton(BONES.map(n => B[n]), inv);
    const mk = mat => { const m = new T.SkinnedMesh(geo, mat); m.frustumCulled = false; m.bind(this.skel, new T.Matrix4()); this.inner.add(m); return m; };
    this.mesh = mk(this.m.body); this.line = mk(this.m.line); this.aura = mk(this.m.aura); this.aura.visible = this.withAura; this.aura.renderOrder = -1;
    const u = this.m.u; if (!g.human) u.uFace.value.set(0, 0, 0, 0); g.pal.forEach((p, i) => u.uPal.value[i].set(...hsl(...p))); this.m.aura.uniforms.uCol.value.set(...hsl(g.pal[2][0], 95, 66));
    u.uDecal.value = decal(g); const h = g.b.head, H = P.head;
    if (g.human) u.uFace.value.set(0, H[1] + .072, .2, .2); else if (!g.form) u.uFace.value.set(0, H[1] + .02, .36 * h, .36 * h); else u.uFace.value.set(0, H[1] + .068, .222 * h, .222 * h);
    const E = P.chest[1]; u.uEmb.value.set(0, E + (g.human ? .06 : .09), g.emblem ? .13 : 0, .13); if (!g.emblem) u.uEmb.value.z = 0;
    u.uPat.value.set(g.pat.t, g.pat.scale, g.pat.amt, g.human ? (g.seed % 3 ? 1 : 3) : (g.seed % 2 ? 1 : 0)); u.uForm.value = g.human || g.form ? 1 : 0; u.uWob.value = g.human ? 0 : g.form ? 0 : .022;
    this.idle = g.form === 0 ? 'blob' + (g.pose % 2) : 'idle' + ((g.pose | 0) % 6); this.height = P.head[1] + .25; this.fistGeo = null; this.inner.scale.setScalar(g.b.height * this.scale);
  }
  get fist() { return this.fistGeo ||= buildFist(this.g); }
  to(name, speed = 9) { this.target = name; this.speed = speed; }
  snap(name) { this.target = name; this.pose = flatPose(POSES[name]); }
  update(dt) {
    this.t += dt; const t = this.t, p = this.pose, q = POSES[this.target] || POSES.stand, k = 1 - Math.exp(-this.speed * dt);
    for (const n of ['hip', 'sp', 'ch', 'hd', 'pos']) lerpA(p[n], q[n], k); for (const n of ['L', 'R', 'LL', 'LR']) { lerpA(p[n][0], q[n][0], k); lerpA(p[n][1], q[n][1], k); }
    const calm = /^(idle|blob)/.test(this.target) || this.target === 'menace' ? 1 : .25, br = Math.sin(t * 2.1) * .03 * calm, sw = Math.sin(t * 1.3) * .025 * calm;
    const B = this.B, rot = (b, e, x = 0, y = 0, z = 0) => B[b].quaternion.setFromEuler(eu.set(e[0] + x, e[1] + y, e[2] + z));
    this.root.position.set(this.rest.x + p.pos[0], this.rest.y + p.pos[1] + br * .25 + (this.float ? Math.sin(t * 1.7) * .035 * this.float : 0), this.rest.z + p.pos[2]);
    rot('hips', p.hip, 0, sw); rot('spine', p.sp, br * .4); rot('chest', p.ch, -br, 0, sw * .5); rot('neck', p.hd.map(v => v * .35)); rot('head', p.hd.map(v => v * .65), -br * .6);
    const limb = (a, b, rest1, rest2, d) => { v1.set(...d[0]).normalize(); q1.setFromUnitVectors(rest1, v1); B[a].quaternion.copy(q1); v2.set(...d[1]).normalize(); q2.setFromUnitVectors(rest2, v2); B[b].quaternion.copy(q1).invert().multiply(q2); return q2; };
    limb('uaL', 'faL', RD.L, RD.L, p.L); limb('uaR', 'faR', RD.R, RD.R, p.R);
    for (const s of ['L', 'R']) { const w = limb('th' + s, 'sh' + s, RD['L' + s], RD['S' + s], p['L' + s]); B['ft' + s].quaternion.copy(w).invert().slerp(q1.identity(), .25); }
    if (this.g.f?.arms2) { const a = Math.sin(t * 1.9) * .15; for (const s of ['L', 'R']) { const m = s === 'L' ? 1 : -1, u = p[s]; limb('ua2' + s, 'fa2' + s, RD[s + '2'], RD[s + '2'], [[m * .9, -.35 + u[0][1] * .4 + a, .25 + u[0][2] * .5], [m * .25 + u[1][0] * .3, .15 + a, .95]]); } }
    for (let i = 1; i < 5; i++) B['t' + i].quaternion.setFromEuler(eu.set(.12 + Math.sin(t * 1.8 - i * .7) * .13 - (i > 2 ? .35 : 0), Math.sin(t * 1.4 - i * .8) * .28, 0));
    const fl = Math.sin(t * 2.4) * .08, drag = clamp(p.pos[2] * 1.6 + p.hip[0] * .8, -.3, .9); for (const s of ['fl', 'fr']) { B[s + 1].quaternion.setFromEuler(eu.set(.1 + drag * .7 + fl, 0, s === 'fl' ? .08 : -.08)); B[s + 2].quaternion.setFromEuler(eu.set(.12 + drag * .5 + Math.sin(t * 2.4 - 1) * .12, 0, 0)); }
  }
  bonePos(n, out = new T.Vector3()) { this.group.updateWorldMatrix(true, true); return this.B[n].getWorldPosition(out); }
  flash(v) { this.m.u.uFlash.value = v; }
  dispose() { this.m.body.dispose(); this.m.line.dispose(); this.m.aura.dispose(); this.skel.dispose(); this.m.u.uDecal.value?.dispose(); this.fistGeo?.dispose(); }
}
