// Regie: Kamera, Manga-Seite mit Panels, Laut-Schriftzüge und die Attacken selbst.
import * as T from '../lib/three.js';
import { World, PALETTES } from './world.js';
import { Fx } from './fx.js';
import { Figure } from './figure.js';
import { U } from './ink.js';
import { hsl, css, clamp, lerp, ease, hex, mix3 } from './util.js';
import { TYPES, moveTitle } from './genome.js';
import { sfx } from './audio.js';

const GAP = [0, .85, 1.45, 2.2];
const V = (x, y, z) => new T.Vector3(x, y, z);

export class Stage {
  constructor(gl, page, over) {
    this.gl = gl; this.pageC = page; this.overC = over; this.px = page.getContext('2d'); this.ox = over.getContext('2d');
    this.R = new T.WebGLRenderer({ canvas: gl, antialias: true, powerPreference: 'high-performance' }); this.R.autoClear = false;
    this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(32, 1, .1, 80); this.world = new World(this.scene); this.fx = new Fx(this.scene);
    this.tw = []; this.time = 0; this.speed = 1; this.sfxs = []; this.actors = []; this.shake = 0; this.roll = 0; this.view = null; this.panel = null; this.hits = 0; this.freeze = 0;
    this.camP = V(0, 1.2, 6); this.camL = V(0, 1, 0); this.shot = null; this.shadow = this.mkShadow(); this.q = 1; this.fpsT = 0; this.fpsN = 0; this.resize(); addEventListener('resize', () => this.resize());
  }
  mkShadow() { const g = new T.CircleGeometry(.5, 20); g.rotateX(-Math.PI / 2); const m = new T.ShaderMaterial({ uniforms: { ...U }, vertexShader: 'varying vec2 vU; void main(){ vU=uv-.5; gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); gl_Position.z-=.0004*gl_Position.w; }', fragmentShader: 'varying vec2 vU; uniform vec3 uInk; void main(){ if(length(vU)>.46) discard; vec2 p=mat2(.7,-.7,.7,.7)*gl_FragCoord.xy/5.; if(length(fract(p)-.5)>.42+.5*(.46-length(vU))) discard; gl_FragColor=vec4(uInk,1.); }' }); const s = new T.InstancedMesh(g, m, 12); s.frustumCulled = false; this.scene.add(s); return s; }
  resize() {
    this.W = innerWidth; this.H = innerHeight; const d = Math.min(devicePixelRatio || 1, this.W < 900 ? 2 : 1.5) * this.q; this.d = d; this.R.setPixelRatio(d); this.R.setSize(this.W, this.H, false);
    const od = Math.min(devicePixelRatio || 1, 2); this.od = od; for (const c of [this.pageC, this.overC]) { c.width = this.W * od; c.height = this.H * od; } U.uDot.value = 3.1 * d; this.onresize?.();
  }
  // ---------- Zeit
  tween(dur, fn, e = ease.lin) { return new Promise(res => this.tw.push({ t: 0, dur: Math.max(.001, dur), fn, e, res })); }
  wait(s) { return this.tween(s, () => {}); }
  step(raw) {
    let dt = Math.min(raw, this.maxDt || .05) * this.speed; if (this.freeze > 0) { this.freeze -= dt; dt *= .06; } this.time += dt; U.uTime.value = this.time;
    const L = this.tw; this.tw = []; for (const w of L) { w.t += dt; w.fn(w.e(clamp(w.t / w.dur))); if (w.t >= w.dur) w.res(); else this.tw.push(w); }
    for (const a of this.actors) if (a.group.visible) a.update(dt); this.fx.update(dt, this.cam); this.shake *= Math.exp(-7 * dt);
    this.tickCam(dt); this.draw(); this.drawOver(dt);
    // Auflösung senken, wenn das Gerät nicht hinterherkommt
    this.fpsT += raw; this.fpsN++; if (this.fpsT > 2.5) { const f = this.fpsN / this.fpsT; if (f < 34 && this.q > .55 && !this.lockQ) { this.q *= .82; this.resize(); } this.fpsT = this.fpsN = 0; }
  }
  // ---------- Kamera: Blick auf Punkt c mit Radius r aus Richtung d
  setShot(s, dur = 0) { this.shot = { c: [0, 1, 0], r: 1.4, d: [0, .1, 1], roll: 0, drift: .03, fov: 32, ...s }; if (!dur) { this.shotNow = JSON.parse(JSON.stringify(this.shot)); this.shotK = 0; } else this.shotK = 3.2 / dur; this.shotT = 0; }
  tickCam(dt) {
    if (!this.shot) return; const s = this.shotNow, t = this.shot; this.shotT += dt; const k = this.shotK ? 1 - Math.exp(-this.shotK * dt) : 1;
    for (let i = 0; i < 3; i++) { s.c[i] += (t.c[i] - s.c[i]) * k; s.d[i] += (t.d[i] - s.d[i]) * k; } s.r += (t.r - s.r) * k; s.roll += (t.roll - s.roll) * k; s.fov += (t.fov - s.fov) * k;
    const v = this.viewRect(), asp = v.w / v.h, tv = Math.tan(s.fov * .00872665), dist = Math.max(t.fitH ? t.fitH / tv : 0, s.r * (1 - Math.min(.25, this.shotT * t.drift)) / (tv * Math.min(1, asp * (t.wide || 1))));
    const l = Math.hypot(...s.d); this.cam.fov = s.fov; this.cam.aspect = asp; this.cam.updateProjectionMatrix(); const sh = this.shake;
    this.cam.position.set(s.c[0] + s.d[0] / l * dist, Math.max(.18, s.c[1] + s.d[1] / l * dist), s.c[2] + s.d[2] / l * dist); this.cam.up.set(Math.sin(s.roll), Math.cos(s.roll), 0); this.cam.lookAt(s.c[0], s.c[1] + (t.lift || 0), s.c[2]);
    if (sh > .002) { this.cam.position.x += (Math.random() - .5) * sh; this.cam.position.y += (Math.random() - .5) * sh; } this.cam.updateMatrixWorld();
  }
  viewRect() { return this.panel ? this.panel.box : this.view || { x: 0, y: 0, w: this.W, h: this.H }; }
  draw() {
    const v = this.viewRect(), R = this.R; let n = 0; const m = new T.Matrix4(); for (const a of this.actors) { if (!a.group.visible || a.noShadow) continue; const p = a.group.position, k = a.g.form === 0 ? 1.7 : 1.25; m.makeScale(k, 1, k * .7).setPosition(p.x, .012, p.z); this.shadow.setMatrixAt(n++, m); } this.shadow.count = n; this.shadow.instanceMatrix.needsUpdate = true; this.shadow.visible = this.world.set3D?.visible !== false;
    R.setScissorTest(true); R.setViewport(v.x, this.H - v.y - v.h, v.w, v.h); R.setScissor(v.x, this.H - v.y - v.h, v.w, v.h); R.clear(); R.render(this.scene, this.cam);
    if (this.freezeReq) { const f = this.freezeReq; this.freezeReq = null; this.bake(); f(); }
  }
  // ---------- Manga-Seite
  openPage(n, seed, one = false) {
    const W = this.W, H = this.H, land = W > H * 1.05, m = Math.max(7, Math.min(W, H) * .018), g = m, sk = land ? H * .075 : W * .085, L = []; const x0 = m, y0 = m + (this.safeT || 0), x1 = W - m, y1 = H - m; const r = (a, b) => a + (b - a) * ((Math.sin(++seed * 12.9898) * 43758.5453) % 1 + 1) % 1;
    const s = seed % 2 ? 1 : -1;
    if (one) L.push([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
    else if (land) { // drei schräge Spalten, die letzte am größten
      const w = x1 - x0, a = x0 + w * (.27 + .06 * Math.sin(seed)), b = x0 + w * (.57 + .05 * Math.cos(seed)), k1 = sk * s, k2 = -sk * s;
      L.push([[x0, y0], [a + k1, y0], [a - k1, y1], [x0, y1]], [[a + k1 + g, y0], [b + k2, y0], [b - k2, y1], [a - k1 + g, y1]], [[b + k2 + g, y0], [x1, y0], [x1, y1], [b - k2 + g, y1]]);
    } else { const v = seed % 3, h = y1 - y0;
      if (v === 0) { const a = y0 + h * .29, b = y0 + h * .57; L.push([[x0, y0], [x1, y0], [x1, a - sk * s], [x0, a + sk * s]], [[x0, a + sk * s + g], [x1, a - sk * s + g], [x1, b + sk * s * .7], [x0, b - sk * s * .7]], [[x0, b - sk * s * .7 + g], [x1, b + sk * s * .7 + g], [x1, y1], [x0, y1]]); }
      else if (v === 1) { const a = y0 + h * .4, mx = (x0 + x1) / 2, t = sk * .5 * s; L.push([[x0, y0], [mx + t, y0], [mx - t, a + sk * .4], [x0, a + sk * .8]], [[mx + t + g, y0], [x1, y0], [x1, a - sk * .5], [mx - t + g, a + sk * .35]], [[x0, a + sk * .8 + g], [x1, a - sk * .5 + g], [x1, y1], [x0, y1]]); }
      else { const a = y0 + h * .34, b = y0 + h * .62; L.push([[x0, y0], [x1, y0], [x1, a + sk * s * .8], [x0, a - sk * s * .8]], [[x0, a - sk * s * .8 + g], [x1, a + sk * s * .8 + g], [x1, b - sk * s], [x0, b + sk * s]], [[x0, b + sk * s + g], [x1, b - sk * s + g], [x1, y1], [x0, y1]]); }
    }
    this.polys = L.map(p => { const xs = p.map(q => q[0]), ys = p.map(q => q[1]), x = Math.min(...xs), y = Math.min(...ys); return { p, box: { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y } }; });
    const c = this.px; c.setTransform(this.od, 0, 0, this.od, 0, 0); c.clearRect(0, 0, W, H); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
    this.polys.forEach((P, i) => { this.path(c, P.p); c.fillStyle = '#eee9f5'; c.fill(); c.save(); c.clip(); c.fillStyle = '#d9cfe8'; const b = P.box, q = 13; for (let yy = b.y; yy < b.y + b.h; yy += q) for (let xx = b.x + ((yy / q | 0) % 2) * q / 2; xx < b.x + b.w; xx += q) { const rr = 4.4 * clamp((yy - b.y) / b.h); if (rr > .4) { c.beginPath(); c.arc(xx, yy, rr, 0, 7); c.fill(); } } if (!one) { c.fillStyle = '#c4b5da'; c.font = `${Math.min(b.w, b.h) * .5}px Dela`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(i + 1, b.x + b.w / 2, b.y + b.h / 2); } c.restore(); this.edge(c, P.p); });
    this.pageOn = true; this.pageC.style.opacity = 1; this.pageC.style.transform = '';
  }
  path(c, p) { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); }
  edge(c, p) { this.path(c, p); c.strokeStyle = '#150722'; c.lineWidth = 4; c.lineJoin = 'miter'; c.stroke(); }
  usePanel(i) { const P = this.polys[i]; this.panel = P; const c = this.px; c.save(); this.path(c, P.p); c.clip(); c.clearRect(0, 0, this.W, this.H); c.restore(); this.edge(c, P.p); }
  bake() { const c = this.px, P = this.panel; if (!P) return; c.save(); this.path(c, P.p); c.clip(); const b = P.box, d = this.d; c.drawImage(this.gl, b.x * d, b.y * d, b.w * d, b.h * d, b.x, b.y, b.w, b.h); c.restore(); this.edge(c, P.p); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(this.overC, 0, 0); c.restore(); }
  async endPanel() { await new Promise(r => this.freezeReq = r); this.sfxs = this.sfxs.filter(s => s.global); this.panel = null; }
  async turnPage() { this.panel = null; const el = this.pageC, land = this.W > this.H; await this.tween(.42, t => { el.style.transform = land ? `perspective(1600px) translateX(${-t * 105}%) rotateY(${t * 40}deg)` : `translate(${-t * 110}%, ${t * 6}%) rotate(${-t * 14}deg)`; }, ease.in); this.closePage(); }
  closePage() { this.pageOn = false; this.panel = null; this.px.clearRect(0, 0, this.W * 3, this.H * 3); this.pageC.style.transform = ''; this.sfxs = []; }
  // ---------- Schrift im Bild
  text(s, o = {}) { this.sfxs.push({ s, t: 0, life: 1, x: .5, y: .5, size: .2, rot: -.12, col: '#fff', edge: '#150722', w: 0, pop: .12, jit: 0, ...o }); }
  menace(n = 4, col, life = 1.6) { for (let i = 0; i < n; i++) this.text(Math.random() < .8 ? 'ゴ' : 'ド', { x: .08 + (i % 2 ? .78 : .02) + Math.random() * .12, y: .12 + i / n * .72, size: .13 + Math.random() * .07, rot: (Math.random() - .5) * .5, col: col || '#fff', life, jit: 2.2, delay: i * .07 }); }
  drawOver(dt) {
    const c = this.ox; c.setTransform(this.od, 0, 0, this.od, 0, 0); c.clearRect(0, 0, this.W, this.H); const v = this.viewRect(), S = Math.min(v.w, v.h * .9);
    for (const s of this.sfxs) {
      s.t += dt; const t = s.t - (s.delay || 0); if (t < 0) continue; const k = t < s.pop ? 1.9 - .9 * (t / s.pop) : 1, a = t > s.life - .18 && !s.stay ? clamp((s.life - t) / .18) : 1; if (a <= 0) continue;
      let z = S * s.size * k; c.save(); c.globalAlpha = a; c.font = `${z}px Dela, sans-serif`; let w = c.measureText(s.s).width; const mw = v.w * (s.maxw || .82); if (w > mw) { z *= mw / w; c.font = `${z}px Dela, sans-serif`; w = mw; }
      let x = v.x + v.w * s.x, y = v.y + v.h * s.y; const al = s.align || 'center'; if (s.box) { x = clamp(x, v.x + w * .5 * (al === 'center') + 12, v.x + v.w - 12); } else if (al === 'center') x = clamp(x, v.x + w / 2 + 3, Math.max(v.x + w / 2 + 3, v.x + v.w - w / 2 - 3));
      if (s.jit) { x += (Math.random() - .5) * s.jit; y += (Math.random() - .5) * s.jit; } if (s.up) y -= s.up * t * 40; c.translate(x, y); c.rotate(s.rot); c.textAlign = al; c.textBaseline = 'middle';
      if (s.box) { const pw = w + z * .7, ph = z * 1.45, bx = al === 'left' ? -z * .35 : al === 'right' ? -w - z * .35 : -pw / 2; c.fillStyle = s.box; c.fillRect(bx, -ph / 2, pw, ph); c.fillStyle = s.col; c.fillText(s.s, 0, z * .04); }
      else { c.lineJoin = 'round'; c.lineWidth = z * .2; c.strokeStyle = s.edge; c.strokeText(s.s, z * .05, z * .06); c.lineWidth = z * .12; c.strokeText(s.s, 0, 0); c.fillStyle = s.col; c.fillText(s.s, 0, 0); }
      c.restore();
    }
    this.sfxs = this.sfxs.filter(s => s.stay || s.t - (s.delay || 0) < s.life);
  }

  // ---------- Figuren
  clearActors() { for (const a of this.actors) { this.scene.remove(a.group); this.fx.drop(a); a.dispose(); } this.actors = []; this.A = null; this.fx.clear(); }
  addFig(g, x, y, z, ry, sc = 1) { const f = new Figure(g); f.group.position.set(x, y, z); f.group.rotation.y = ry; f.group.scale.setScalar(sc); this.scene.add(f.group); this.actors.push(f); return f; }
  setupFight(player, foe, dist, arena, pal, seed) {
    this.clearActors(); this.world.set(arena, pal, seed); const mk = (dir, h, g) => ({ dir, u: this.addFig(h, 0, 0, 0, dir * .95), s: this.addFig(g, 0, 0, 0, dir * 1.0, g.form ? 1.14 : 1), g });
    this.A = { p: mk(1, player.human, player.spirit), e: mk(-1, foe.human, foe.spirit) }; for (const k of ['p', 'e']) this.A[k].s.float = this.A[k].g.form ? 1 : 0; this.dist = dist; this.place(0);
    this.world.addProp(foe.prop, 0, -1.9, 1); this.wide(0);
  }
  home(k, d = this.dist) { const a = this.A[k], h = GAP[d]; return { u: [-a.dir * (h + .62), 0, .12], s: [-a.dir * h, a.g.form ? .16 : 0, -.42] }; }
  place(dur, d = this.dist) { this.dist = d; const ps = []; for (const k of ['p', 'e']) { const a = this.A[k], h = this.home(k, d); for (const w of ['u', 's']) { a[w].to(a[w].idle, 8); const p = a[w].group.position, f = [p.x, p.y, p.z], rot = a[w].group.rotation, r0 = rot.y, r1 = a.dir * (w === 'u' ? .95 : 1.02); if (!dur) { p.set(...h[w]); rot.y = r1; } else ps.push(this.tween(dur, t => { p.set(lerp(f[0], h[w][0], t), lerp(f[1], h[w][1], t), lerp(f[2], h[w][2], t)); rot.y = lerp(r0, r1, t); }, ease.io)); } } return Promise.all(ps); }
  wide(dur = .5) { const h = GAP[this.dist], v = this.viewRect(), tall = v.h > v.w * .95; this.world.mode(0); this.setShot({ c: [0, tall ? 1 : 1.05, 0], r: h + 1.2, d: [.12, tall ? .07 : .14, 1], roll: 0, drift: 0, lift: 0, wide: v.w < v.h ? 1.05 : 1, fov: 30 }, dur); if (!tall) this.shot.r = Math.max(1.5, (h + 1.2) / Math.max(1, v.w / v.h)); { const hud = !this.panel && this.view ? (this.safeT || 0) : 0, asp = v.w / v.h; if (hud) { if (asp > .9) this.shot.r /= 1 - hud / v.h * .9; this.shot.c[1] += hud / v.h * this.shot.r / Math.min(1, asp * (this.shot.wide || 1)); } } if (!dur) { this.shotNow.r = this.shot.r; this.shotNow.c[1] = this.shot.c[1]; } }
  stat(k) { return css(hsl(...this.A[k].g.pal[2])); }
  center(f, y = 1.15) { const p = f.group.position, s = f.group.scale.y; return [p.x, p.y + y * s, p.z]; }
  dmg(k, n, crit) { if (!n) return; const T0 = k === 'e'; this.text(String(n), { x: T0 ? .8 : .2, y: .68, size: crit ? .34 : .25, col: T0 ? '#ffe600' : '#ff4b5c', rot: -.08, life: 1.1, up: .5, global: false }); }
  async react(k, hard, dir) { const a = this.A[k]; const n = hard ? 'thrown' : Math.random() < .5 ? 'hit' : 'gut'; a.s.to(n, 26); a.u.to(hard ? 'hit' : n, 22); a.s.flash(1); a.u.flash(.6); this.tween(.18, t => { a.s.flash(1 - t); a.u.flash(.6 * (1 - t)); }); const p = a.s.group.position, x = p.x; this.tween(.22, t => p.x = x + dir * (hard ? .75 : .22) * t, ease.out); }

  // ---------- Eine Attacke. k = wer, hit = Schaden kommt an, power 0..1 = Gewicht
  async attack(k, m, { hit = true, dmg = 0, weight = 1, crit = false, splash = false, guard = false, last = true } = {}) {
    const a = this.A[k], o = k === 'p' ? 'e' : 'p', b = this.A[o], dir = a.dir, S = a.s, D = b.s, L = m.look, pal = a.g.pal.map(p => hsl(...p)), col = pal[2], c2 = pal[1], fx = this.fx, w = this.world, quick = weight < .8;
    const hands = L.side > 0 ? 'R' : 'L', sp = S.group.position, tx = () => D.group.position.x - dir * .62, home = [sp.x, sp.y, sp.z], tz = D.group.position.z + .05, side = k === 'p' ? 1 : -1;
    // Ausholen: Nahaufnahme von unten
    const wind = { barrage: 'crouch', flurry: 'crouch', shot: 'cast', strike: 'wind' + hands, slam: 'crouch', kick: 'crouch', uppercut: 'crouch', rise: 'cast', orbit: 'cast', warp: 'menace' }[m.kind];
    S.to(wind, 14); a.u.to(['idle2', 'point', 'menace'][Math.abs(L.hits) % 3], 9); S.group.rotation.y = dir * .7;
    w.mode(1, mix3(col, [1, 1, 1], .35)); this.setShot({ c: this.center(S, S.g.form ? 1.35 : 1.15), r: quick ? 1.15 : .95, d: [dir * .75, -.32, 1], roll: side * (.12 + L.roll * .3), drift: .35, fov: 40 });
    this.text(moveTitle(m), { x: .5, y: .9, size: .085, box: css(mix3(c2, [0, 0, 0], .15)), col: '#fff', rot: -.03, life: 1.4, maxw: .8 }); sfx('wind', m.type);
    await this.wait(quick ? .24 : .42);
    if (splash) await this.cutin(k, m);
    // Einschlag vorbereiten
    const T1 = () => this.center(D, D.g.form ? 1.25 : 1.05), dodge = async () => { b.s.to('idle1', 20); b.u.to('idle2', 20); const p = b.s.group.position, q = b.u.group.position, z = p.z, z2 = q.z; await this.tween(.16, t => { p.z = z - .7 * t; q.z = z2 - .3 * t; }, ease.out); };
    const shotImpact = (d = 0) => { this.world.mode(Math.random() < .5 ? 2 : 1, mix3(col, [1, 1, 1], .2)); this.setShot({ c: [(sp.x + D.group.position.x) / 2, 1.2, D.group.position.z], r: 1.35, d: [-dir * .55, .02, 1], roll: -side * .14 + L.roll * .25, drift: .3, fov: 42 }, d); };
    const boom = (heavy) => { const p = T1(); if (!hit) return; const g = guard ? .55 : 1; fx.hit(p, (heavy ? .85 : .42) * L.size * g, col); fx.burst(L.shape, p, [col, c2, pal[0]], Math.round((heavy ? L.amt * 1.3 : 3) * g * (crit ? 1.6 : 1)), heavy ? 4.5 : 2.6, (heavy ? .15 : .1) * L.size); this.shake = Math.max(this.shake, heavy ? .34 * g : .1); if (heavy) { this.freeze = .09; guard ? b.s.to('guard', 30) : this.react(o, !quick, dir); this.dmg(o, dmg, crit); sfx(guard ? 'block' : 'boom'); if (this.shot) { const q = D.group.position.x + (guard ? 0 : dir * .5), asp = this.viewRect().w / this.viewRect().h; this.shot.c = [q - dir * Math.min(.5, asp * .42), asp > 1.5 ? 1.45 : 1.32, D.group.position.z + .1]; this.shot.r = asp < .7 ? 1.05 : 1.4; this.shotK = 11; } } else { sfx('hit'); if (!guard) { D.flash(.8); this.tween(.07, t => D.flash(.8 * (1 - t))); } } };
    const word = (s, o2) => this.text(s, { x: .5 + side * -.2, y: .16, size: .22, col: css(mix3(col, [1, 1, 1], .25)), rot: side * -.16, life: .9, ...o2 });
    const go = async (x, dur, y = home[1], z = tz) => { const f = [sp.x, sp.y, sp.z]; fx.trail([f[0], 1.2, f[2]], [x, 1.2, z], .3 * L.size, L.trail === 1 ? c2 : col, dur + .15); await this.tween(dur, t => sp.set(lerp(f[0], x, t), lerp(f[1], y, t), lerp(f[2], z, t)), ease.in); };
    S.group.rotation.y = dir * 1.45; D.group.rotation.y = -dir * 1.15; { const q = b.u.group.position; q.x = D.group.position.x + dir * .95; q.z = -1.25; a.u.group.position.z = -1.1; } if (!hit) dodge();
    const cry = a.g.cry, K = quick ? .6 : 1;
    if (m.kind === 'barrage' || m.kind === 'flurry') {
      await go(tx() - dir * .15, .15); shotImpact(); S.to('barrage', 24); const n = Math.round((L.hits + (splash ? 16 : 0)) * K), T0 = .055;
      for (let i = 0; i < n; i++) {
        const p = T1(), yy = p[1] + (Math.random() - .5) * .95, zz = p[2] + (Math.random() - .5) * .6, from = [sp.x - dir * .1, 1.3 + (Math.random() - .5) * .4, zz * .6 + .1], to = [p[0] - dir * .22, yy, zz];
        if (m.kind === 'barrage') { fx.fist(S, { pos: [...from], dir: [dir, (yy - from[1]) * .7, (zz - from[2]) * .5], life: .17, s: 1.05 * L.size, keep: true, col: [1, 1, 1], path: (q, u) => { const t = u < .55 ? ease.in(u / .55) : 1 - (u - .55) / .9; for (let j = 0; j < 3; j++) q.pos[j] = lerp(from[j], to[j], t); } }); fx.trail(from, to, .11 * L.size, i % 2 ? col : c2, .13); }
        else { S.to(i % 2 ? 'kick' : 'kickUp', 40); fx.trail([from[0], .8, from[2]], to, .16 * L.size, i % 2 ? col : c2, .16); }
        if (hit) { fx.star([to[0] + dir * .15, yy, zz + .15], .22 * L.size, i % 2 ? [1, 1, 1] : col, .1); if (i % 2 === 0) boom(false); } else sfx('whoosh');
        if (i % 3 === 0) this.text((cry + ' ').repeat(2).trim(), { x: .2 + Math.random() * .6, y: .1 + Math.random() * .75, size: .1 + Math.random() * .07, col: i % 2 ? '#fff' : css(col), rot: (Math.random() - .5) * .5, life: .55, jit: 3 });
        await this.wait(T0);
      }
      S.to(m.kind === 'barrage' ? 'punch' + hands : 'kick', 30); await this.wait(.07); boom(true); word(m.kind === 'barrage' ? cry + '!' : 'バキ');
    } else if (m.kind === 'shot') {
      shotImpact(); this.setShot({ c: [(sp.x + D.group.position.x) / 2, 1.2, -.2], r: 1.3 + Math.abs(sp.x - D.group.position.x) * .3, d: [-dir * .35, .12, 1], roll: side * .08, drift: .15, fov: 38 }); S.to('point', 22); const n = Math.round((L.hits + (splash ? 14 : 0)) * K);
      for (let i = 0; i < n; i++) { const f = [sp.x + dir * .55, 1.45 + (Math.random() - .5) * .5, sp.z + .1 + (Math.random() - .5) * .5], p = T1(), t = [p[0], p[1] + (Math.random() - .5) * .8, p[2] + (hit ? 0 : .6)]; fx.trail(f, t, .06 * L.size, i % 2 ? c2 : col, .22); fx.add(L.shape, { pos: [...f], life: .2, s: .16 * L.size, keep: true, col: i % 2 ? col : c2, spin: 14, path: (q, u) => { for (let j = 0; j < 3; j++) q.pos[j] = lerp(f[j], t[j], u); } }); sfx('whoosh'); await this.wait(.06); if (i % 2 && i > 2) boom(false); }
      await this.wait(.12); boom(true); word('ズガガ');
    } else if (m.kind === 'strike') {
      S.to('wind' + hands, 30); await go(tx() - dir * .55, .16); shotImpact(); await this.wait(.09 * K); for (let i = 0; i < (splash ? 3 : L.hits); i++) { if (i) { S.to('wind' + (i % 2 ? 'L' : 'R'), 34); await this.wait(.1); } S.to('punch' + (i % 2 ? (hands === 'R' ? 'L' : 'R') : hands), 38); const f = [sp.x, 1.45, sp.z + .2]; this.tween(.08, t => sp.x = lerp(f[0], tx(), t)); await this.wait(.07); fx.trail([f[0] - dir * .8, 1.45, f[2]], [tx() + dir * .3, 1.4, tz + .2], .34 * L.size, col, .3); fx.trail([f[0] - dir * .4, 1.45, f[2] + .02], [tx() + dir * .3, 1.4, tz + .22], .17 * L.size, [1, 1, 1], .25); if (i < (splash ? 2 : L.hits - 1)) boom(false); } boom(true); word('ドゴ');
    } else if (m.kind === 'slam') {
      this.setShot({ c: [tx(), 1.9, -.2], r: 1.7, d: [-dir * .5, -.5, 1], roll: side * .2, drift: .1, fov: 46 }, .15); const f = sp.x; S.to('slamUp', 20); await this.tween(.26, t => { sp.x = lerp(f, tx() - dir * .05, t); sp.y = home[1] + 1.35 * ease.out(t); }, ease.lin); await this.wait(.12 * K); shotImpact(); S.to('slam', 34); await this.tween(.1, t => sp.y = lerp(home[1] + 1.35, home[1], t), ease.in); fx.trail([sp.x, 3.4, tz], [sp.x + dir * .35, .7, tz], .5 * L.size, col, .3); boom(true); if (hit) { const p = D.group.position; for (let i = 0; i < 10 + L.amt / 2; i++) { const t = i / (10 + L.amt / 2) * 6.283; fx.add(L.shape, { pos: [p.x + Math.cos(t) * .7, 0, p.z + Math.sin(t) * .6], s: .3 * L.size, life: .7, grow: 6, col: i % 2 ? col : c2, rot: [Math.sin(t) * .6, 0, -Math.cos(t) * .6], keep: true }); } } word('ズドン'.replace('ズ', 'ズ'));
    } else if (m.kind === 'kick') {
      await go(tx() - dir * .1, .15); shotImpact(); S.to('kickUp', 26); await this.wait(.14 * K); S.to('kick', 40); const p = T1(); for (let i = 0; i < 7; i++) { const t = i / 6, an = -1.2 + t * 2; fx.add('streak', { pos: [p[0] - dir * Math.cos(an) * .75, p[1] + Math.sin(an) * .75, p[2] + .25], dir: [Math.sin(an) * dir, Math.cos(an), 0], sc: [.16 * L.size, .16 * L.size, .5], s: 1, life: .16 + t * .12, col: i % 2 ? col : c2, delay: t * .05 }); } await this.wait(.06); boom(true); word('ガキ');
    } else if (m.kind === 'uppercut') {
      S.to('crouch', 30); await go(tx() + dir * .05, .15); shotImpact(); await this.wait(.08 * K); S.to('up', 38); const y = sp.y; this.tween(.3, t => sp.y = y + .55 * t, ease.out); await this.wait(.05); fx.trail([sp.x + dir * .3, .2, tz + .2], [sp.x + dir * .35, 2.8, tz + .2], .32 * L.size, col, .32); boom(true); if (hit && !guard) { const q = D.group.position, y0 = q.y; this.tween(.34, t => q.y = y0 + Math.sin(t * 3.14) * .7); } word('ドガ', { y: .16 });
    } else if (m.kind === 'rise') {
      this.setShot({ c: [D.group.position.x, .95, D.group.position.z], r: 1.4, d: [-dir * .5, .42, 1], roll: side * .1, drift: .25, fov: 40 }); w.mode(0); S.to('castDown', 26); await this.wait(.1); const p = D.group.position, n = L.amt; sfx('rise');
      for (let i = 0; i < n; i++) { const t = i * 2.4, r = .15 + .75 * Math.sqrt(i / n), h = (1 - i / n) * .5; fx.add(L.shape, { pos: [p.x + Math.cos(t) * r, .1, p.z + Math.sin(t) * r * .8], s: (.22 + h * .4) * L.size, life: .85, delay: i * .012, grow: 7, keep: true, col: i % 3 === 0 ? c2 : col, rot: [Math.sin(t) * .5, t, -Math.cos(t) * .5], path: (q, u) => { q.pos[1] = -.2 + Math.min(1, u * 6) * (.5 + h * 1.5); } }); } await this.wait(.26 * K); boom(true); word('ズズ', { y: .78 });
    } else if (m.kind === 'orbit') {
      this.setShot({ c: this.center(D, 1.1), r: 1.45, d: [-dir * .35, .2, 1], roll: side * -.1, drift: .3, fov: 40 }); w.mode(1, c2.map(v => v * .6 + .3)); S.to('cast', 20); const p = T1(), n = Math.min(26, L.amt); sfx('rise'); for (let i = 0; i < n; i++) { const t0 = i / n * 6.283, yy = (Math.random() - .5) * 1.2; fx.add(L.shape, { pos: [...p], s: .17 * L.size, life: .62, keep: true, col: i % 2 ? col : c2, spin: 6, path: (q, u) => { const r = u < .7 ? 1.15 : 1.15 * (1 - (u - .7) / .3), t = t0 + u * 5 * L.spin; q.pos[0] = p[0] + Math.cos(t) * r; q.pos[1] = p[1] + yy * (r / 1.15); q.pos[2] = p[2] + Math.sin(t) * r; } }); } await this.wait(.56 * (quick ? .85 : 1)); S.to('point', 30); boom(true); word('パキ');
    } else if (m.kind === 'warp') {
      fx.burst(L.shape, this.center(S), [col, c2], L.amt, 2, .13 * L.size); const sc = S.group.scale.x; await this.tween(.1, t => S.group.scale.x = S.group.scale.z = sc * (1 - t) + .001); sp.set(D.group.position.x + dir * .72, home[1], tz - .15); S.group.rotation.y = -dir * 1.4; this.setShot({ c: this.center(D, 1.2), r: 1.25, d: [dir * .5, -.1, 1], roll: side * .16, drift: .3, fov: 42 }); w.mode(2, col); await this.wait(.12 * K); this.tween(.08, t => S.group.scale.x = S.group.scale.z = sc * t); fx.burst(L.shape, [sp.x, 1.3, sp.z], [col, c2], L.amt, 2, .13 * L.size); S.to('wind' + hands, 40); sfx('whoosh'); await this.wait(.14); S.to('punch' + hands, 40); await this.wait(.06); boom(true); word('ド');
    }
    if (!hit) { this.text('Miss', { x: .5, y: .3, size: .2, col: '#fff', life: .8, rot: -.1 }); sfx('miss'); }
    await this.wait(quick ? .22 : splash ? .75 : .42);
    if (!last) { sp.set(...home); S.group.rotation.y = dir; }
  }
  // Splash: Nahaufnahme mit Kampfschrei
  async cutin(k, m) {
    const a = this.A[k], S = a.s, col = hsl(...a.g.pal[2]); sfx('splash'); this.world.mode(1, col); S.to('menace', 16); this.setShot({ c: this.center(S, 1.62), r: .5, d: [a.dir * .5, -.18, 1], roll: a.dir * .2, drift: .5, fov: 44 }); U.uMono.value = 1; await this.wait(.16); U.uMono.value = 0;
    for (let i = 0; i < 7; i++) this.text(a.g.cry, { x: .15 + (i * .37) % .8, y: .08 + i * .135, size: .2 + (i % 3) * .06, col: i % 2 ? css(col) : '#fff', rot: (i % 2 ? 1 : -1) * .18, life: 1, jit: 5, delay: i * .06 }); this.shake = .15; await this.wait(.75);
  }
  async guard(k) { const a = this.A[k]; a.s.to('guard', 20); a.u.to('guard', 14); sfx('guard'); }
}
export { GAP };
