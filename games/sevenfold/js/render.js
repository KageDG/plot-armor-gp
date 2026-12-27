// Draws desk, paper, ink, creatures and particles. Knows nothing about rules.
import { makeGL, program, set, texture, target } from './gl.js';
import * as SH from './shaders.js';
import { clamp, TAU, toward } from './util.js';

const PW = 10, PH = 14, DIST = 34, KINDS = ['beetle', 'moth', 'carp', 'snail', 'spider', 'toad', 'jelly', 'crow', 'hare', 'mask', 'heron', 'firefly', 'void', 'eye'];
export const kindNo = k => KINDS.indexOf(k);
export const PAPERS = ['plate', 'blueprint', 'music', 'graph', 'news', 'night', 'map'];
// How strongly each pigment swallows red, green and blue light. Index = pigment mask, 8 = black.
const abs = (r, g, b) => [-Math.log(r), -Math.log(g), -Math.log(b), 0];
export const PIGMENT = [abs(.5, .5, .5), abs(.80, .085, .055), abs(.035, .16, .47), abs(.24, .07, .40), abs(.93, .53, .045), abs(.90, .27, .035), abs(.06, .33, .17), abs(.30, .16, .09), abs(.035, .035, .042)];
export const PIG_CSS = { 1: '#d1402f', 2: '#2c5a9e', 3: '#6d3f8c', 4: '#e8a81f', 5: '#df7022', 6: '#3d8456', 7: '#7a5236', 8: '#1a1a1d' };
const PIG_RGB = { 1: [.78, .12, .08], 2: [.07, .24, .6], 3: [.32, .12, .5], 4: [.95, .62, .06], 5: [.9, .33, .05], 6: [.1, .42, .22], 7: [.35, .2, .12], 8: [.03, .03, .035] };

function noiseData(n) {
  const out = new Uint8Array(n * n * 4), rnd = (s => () => ((s = Math.imul(s ^ s >>> 15, s | 1) + 0x6D2B79F5 | 0) >>> 0) / 4294967296)(77);
  const layer = (per, oct) => { const f = new Float32Array(n * n); let amp = 1, tot = 0; for (let o = 0; o < oct; o++, per *= 2, amp *= .5) { const g = Float32Array.from({ length: per * per }, rnd); tot += amp; const st = per / n; for (let y = 0; y < n; y++) { const fy = y * st, iy = fy | 0; let ty = fy - iy; ty = ty * ty * (3 - 2 * ty); const y0 = iy % per * per, y1 = (iy + 1) % per * per; for (let x = 0; x < n; x++) { const fx = x * st, ix = fx | 0; let tx = fx - ix; tx = tx * tx * (3 - 2 * tx); const x0 = ix % per, x1 = (ix + 1) % per; f[y * n + x] += amp * ((g[y0 + x0] * (1 - tx) + g[y0 + x1] * tx) * (1 - ty) + (g[y1 + x0] * (1 - tx) + g[y1 + x1] * tx) * ty); } } } let a = 9, b = -9; for (const v of f) { if (v < a) a = v; if (v > b) b = v; } for (let i = 0; i < f.length; i++) f[i] = (f[i] - a) / (b - a); return f; };
  const r = layer(6, 6), b = layer(64, 3), a = layer(3, 6), c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#000'; x.fillRect(0, 0, n, n); x.lineCap = 'round';
  for (let i = 0; i < 520; i++) { let px = rnd() * n, py = rnd() * n, an = rnd() * TAU; const cu = (rnd() - .5) * .16, pts = []; const len = 8 + rnd() * 26 | 0; for (let j = 0; j < len; j++) { pts.push([px, py]); px += Math.cos(an) * 3; py += Math.sin(an) * 3; an += cu + (rnd() - .5) * .22; } x.strokeStyle = `rgba(255,255,255,${.1 + rnd() * .55})`; x.lineWidth = .5 + rnd() * 1.1; for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { x.beginPath(); pts.forEach((p, k) => x[k ? 'lineTo' : 'moveTo'](p[0] + ox, p[1] + oy)); x.stroke(); } }
  const g = x.getImageData(0, 0, n, n).data; for (let i = 0; i < n * n; i++) { out[i * 4] = r[i] * 255; out[i * 4 + 1] = g[i * 4]; out[i * 4 + 2] = b[i] * 255; out[i * 4 + 3] = a[i] * 255; } return out;
}

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas; const gl = this.gl = makeGL(canvas); if (!gl) throw new Error('no webgl2');
    this.t = 0; this.paper = 0; this.dpr = 1; this.maxDpr = 2; this.fold = { on: 0, nx: 1, ny: 0, c: 0, ph: 0, R: .4, sag: 0, lift: 0 }; this.sheet = { x: 0, y: 0, z: 0, wave: 0 }; this.creases = []; this.kintsugi = 0; this.holes = []; this.holeGrow = 1; this.burn = 0; this.flood = 0; this.xray = 0; this.flashes = []; this.blots = []; this.parts = []; this.marks = []; this.stamps = []; this.wetUntil = 0; this.dry = .0011; this.grade = [1, 1, 1]; this.dim = 1; this.shake = 0;
    this.view = { rect: [0, 0, 100, 100], tilt: .24435, roll: 0, sway: [0, 0] }; this.cur = null;
    const P = (n, v, f) => program(gl, n, v, f); this.P = { ink: P('ink', SH.QUAD_VS, SH.INK_STEP), print: P('print', SH.QUAD_VS, SH.INK_PRINT), stamp: P('stamp', SH.STAMP_VS, SH.STAMP_FS), blot: P('blot', SH.BLOT_VS, SH.BLOT_FS), desk: P('desk', SH.DESK_VS, SH.DESK_FS), page: P('page', SH.PAGE_VS, SH.PAGE_FS), part: P('part', SH.PART_VS, SH.PART_FS) };
    this.noise = texture(gl, 512, 512, { data: noiseData(512), wrap: true, mip: true }); this.white = texture(gl, 1, 1, { data: new Uint8Array([255, 255, 255, 255]) }); this.black = texture(gl, 1, 1, { data: new Uint8Array(4) }); this.print = this.white; this.desk = null; this.bake = [1, 1, 0, 0];
    this.ink = [0, 1].map(() => target(gl, 640, 896, 2)); this.setLayer(1024);
    this.vaoQ = gl.createVertexArray(); this.mesh = this.dyn([2]); this.iStamp = this.dyn([4, 4, 4], 1); this.iBlot = this.dyn([4, 4, 4, 4], 1); this.iPart = this.dyn([4, 4, 4], 1); this.idx = gl.createBuffer(); this.idxKey = ''; this.pigs = new Float32Array(PIGMENT.flat());
  }
  /** Waits until all shaders are compiled, without blocking the page while the driver still works on them. */
  async ready(step) { const gl = this.gl, ext = gl.getExtension('KHR_parallel_shader_compile'), all = Object.values(this.P); let n = 0; for (const p of all) { if (ext) while (!gl.getProgramParameter(p.p, ext.COMPLETION_STATUS_KHR)) await new Promise(r => setTimeout(r, 16)); p.check(); step?.(++n / all.length); await new Promise(r => setTimeout(r)); } }
  setLayer(w) { this.layer?.free(); this.layer = target(this.gl, w, Math.round(w * 1.4), 2); }
  dyn(sizes, inst = 0) { const gl = this.gl, vao = gl.createVertexArray(), buf = gl.createBuffer(), stride = sizes.reduce((a, b) => a + b) * 4; gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); let o = 0; sizes.forEach((s, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, s, gl.FLOAT, false, stride, o); if (inst) gl.vertexAttribDivisor(i, 1); o += s * 4; }); gl.bindVertexArray(null); return { vao, buf }; }
  fill(d, arr) { const gl = this.gl; gl.bindBuffer(gl.ARRAY_BUFFER, d.buf); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.DYNAMIC_DRAW); }
  setDesk(img, bake) { const gl = this.gl; if (this.desk) gl.deleteTexture(this.desk); this.desk = img ? texture(gl, 0, 0, { data: img, mip: true }) : null; this.bake = bake; }
  setPrint(cv) { const gl = this.gl; if (this.print !== this.white) gl.deleteTexture(this.print); this.print = cv ? texture(gl, 0, 0, { data: cv, mip: true }) : this.white; }
  resize(w, h) { this.vw = w; this.vh = h; const d = Math.min(this.maxDpr, window.devicePixelRatio || 1), W = Math.round(w * d), H = Math.round(h * d); this.dpr = d; if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; } }

  // ---------------------------------------------------------- camera
  camera(v = this.cur) {
    const S = Math.sin(v.tilt), C = Math.cos(v.tilt), cr = Math.cos(v.roll), sr = Math.sin(v.roll); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const [px, py] of [[-5, -7], [5, -7], [5, 7], [-5, 7]]) { const X = px * cr - py * sr, Y = px * sr + py * cr, d = DIST + Y * S; x0 = Math.min(x0, X / d); x1 = Math.max(x1, X / d); y0 = Math.min(y0, Y * C / d); y1 = Math.max(y1, Y * C / d); }
    const [a, b, c, d] = v.rect, F = Math.min((c - a) / (x1 - x0), (d - b) / (y1 - y0)), cx = (a + c) / 2 - F * (x0 + x1) / 2, cy = (b + d) / 2 + F * (y0 + y1) / 2; this.cam = { S, C, F, cx, cy, cr, sr };
    const w = this.vw, h = this.vh, sx = 2 * F / w, sy = 2 * F / h, ox = 2 * cx / w - 1, oy = 1 - 2 * cy / h, n = 10, f = 60, A = (f + n) / (f - n), B = -2 * f * n / (f - n); this.M = new Float32Array([sx, 0, 0, 0, ox * S, sy * C + oy * S, A * S, S, -ox * C, sy * S - oy * C, -A * C, -C, ox * DIST, oy * DIST, A * DIST + B, DIST]);
  }
  /** Screen point (CSS px) to page point. */
  pick(px, py) { const { S, C, F, cx, cy, cr, sr } = this.cam, v = -(py - cy) / F, Y = v * DIST / (C - v * S), X = (px - cx) / F * (DIST + Y * S); return [X * cr + Y * sr, -X * sr + Y * cr]; }
  project(x, y, z = 0) { const { S, C, F, cx, cy, cr, sr } = this.cam, X = x * cr - y * sr, Y = x * sr + y * cr, d = DIST + Y * S - z * C; return [cx + F * X / d, cy - F * (Y * C + z * S) / d]; }
  unit() { return this.cam.F / DIST; }

  // ---------------------------------------------------------- ink
  stamp(o) { this.stamps.push(o); this.wetUntil = this.t + 16; }
  clearInk() { const gl = this.gl; for (const i of this.ink) { gl.bindFramebuffer(gl.FRAMEBUFFER, i.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); } gl.bindFramebuffer(gl.FRAMEBUFFER, null); this.stamps.length = 0; }
  pass(p, dst, u) { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f); gl.viewport(0, 0, dst.w, dst.h); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); set(gl, p, u); gl.bindVertexArray(this.vaoQ); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  printFold(k) { const [a, b] = this.ink; this.flushStamps(); this.pass(this.P.print, b, { uA: a.tex[0], uB: a.tex[1], uFold: [k.nx, k.ny, k.c] }); this.ink = [b, a]; this.wetUntil = this.t + 16; }
  flushStamps() { if (!this.stamps.length) return; const gl = this.gl, a = this.ink[0], d = new Float32Array(this.stamps.length * 12); this.stamps.forEach((s, i) => d.set([s.x, s.y, s.r, s.a || 0, s.p, s.q || s.p, s.dens ?? 1, s.water ?? 1, s.seed ?? Math.random(), s.kind || 0, s.gold || 0, s.asp || 1], i * 12)); this.fill(this.iStamp, d); gl.bindFramebuffer(gl.FRAMEBUFFER, a.f); gl.viewport(0, 0, a.w, a.h); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.disable(gl.DEPTH_TEST); set(gl, this.P.stamp, { uNoise: this.noise, uPig: this.pigs }); gl.bindVertexArray(this.iStamp.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.stamps.length); this.stamps.length = 0; }
  stepInk(n = 1) { this.flushStamps(); if (this.t > this.wetUntil) return; for (let i = 0; i < n; i++) { const [a, b] = this.ink; this.pass(this.P.ink, b, { uA: a.tex[0], uB: a.tex[1], uNoise: this.noise, uPx: [1 / a.w, 1 / a.h], uDry: this.dry }); this.ink = [b, a]; } }

  drawBlots() {
    const gl = this.gl, l = this.layer, B = this.blots; gl.bindFramebuffer(gl.FRAMEBUFFER, l.f); gl.viewport(0, 0, l.w, l.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); if (!B.length) return;
    const d = new Float32Array(B.length * 16); B.forEach((b, i) => d.set([b.x, b.y, b.r, b.a, b.k, b.p, b.gold, b.seed, b.born, b.walk, b.fear, 0, b.lx, b.ly, b.flat || 0, 0], i * 16)); this.fill(this.iBlot, d); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST); set(gl, this.P.blot, { uNoise: this.noise, uPig: this.pigs, uT: this.t % 600 }); gl.bindVertexArray(this.iBlot.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, B.length);
  }
  /** Mesh whose rows run parallel to the crease, so even a razor-sharp fold stays a straight line. */
  buildMesh() {
    const f = this.fold, N = 12, C = [[-5, -7], [5, -7], [5, 7], [-5, 7]], nx = f.on ? f.nx : 0, ny = f.on ? f.ny : 1, c = f.on ? f.c : 0, D = C.map(p => p[0] * nx + p[1] * ny - c), lo = Math.min(...D), hi = Math.max(...D); let S = [lo, hi, ...D]; const step = f.on ? .45 : .7; for (let s = lo + step; s < hi; s += step) S.push(s);
    if (f.on) { const h = f.ph * Math.max(f.R, .004) / 2; for (let i = 0; i <= 18; i++) S.push(-h + 2 * h * i / 18); S.push(0, h * 1.05, -h * 1.05); } S = S.filter(s => s >= lo && s <= hi).sort((a, b) => a - b).filter((s, i, a) => !i || s - a[i - 1] > 1e-5);
    const v = new Float32Array(S.length * (N + 1) * 2); let o = 0; for (const s0 of S) { const s = clamp(s0, lo + 1e-5, hi - 1e-5); let u0 = 1e9, u1 = -1e9; for (let i = 0; i < 4; i++) { const a = C[i], b = C[(i + 1) % 4], da = D[i], db = D[(i + 1) % 4]; if ((da - s) * (db - s) > 0 || da === db) continue; const t = (s - da) / (db - da), x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, u = -x * ny + y * nx; u0 = Math.min(u0, u); u1 = Math.max(u1, u); } if (u0 > u1) u0 = u1 = 0; for (let j = 0; j <= N; j++) { const u = u0 + (u1 - u0) * j / N; v[o++] = nx * (s + c) - ny * u; v[o++] = ny * (s + c) + nx * u; } }
    const gl = this.gl; this.fill(this.mesh, v); const key = S.length; if (this.idxKey !== key) { this.idxKey = key; const I = new Uint16Array((S.length - 1) * N * 6); let k = 0; for (let i = 0; i < S.length - 1; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j, b = a + N + 1; I.set([a, a + 1, b, b, a + 1, b + 1], k); k += 6; } gl.bindVertexArray(this.mesh.vao); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.idx); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I, gl.DYNAMIC_DRAW); this.count = I.length; }
  }
  pageU(more) {
    const f = this.fold, cr = new Float32Array(56); this.creases.slice(-14).forEach((c, i) => cr.set([c.nx, c.ny, c.c, c.w ?? 1], i * 4)); const ho = new Float32Array(12); this.holes.forEach((h, i) => ho.set([h[0], h[1], h[2], this.holeGrow], i * 4)); const fl = new Float32Array(32), fc = new Float32Array(24); this.flashes.slice(-8).forEach((h, i) => { fl.set([h.x, h.y, h.v, h.r || 1.6], i * 4); fc.set(h.c || [1, .8, .45], i * 3); });
    return { uM: this.M, uRot: [this.cam.cr, this.cam.sr], uFold: [f.nx, f.ny, f.c, f.on], uBend: [f.ph, f.R, f.sag, f.lift], uGrade: this.grade, uT: this.t % 600, uSheet: [this.sheet.x, this.sheet.y, this.sheet.z, this.sheet.wave], uNoise: this.noise, uA: this.ink[0].tex[0], uB: this.ink[0].tex[1], uC0: this.layer.tex[0], uC1: this.layer.tex[1], uPrint: this.print, uPaper: this.paper, uEye: [0, -DIST * this.cam.S, DIST * this.cam.C], uCrease: cr, uNc: Math.min(14, this.creases.length), uKin: this.kintsugi, uHole: ho, uBurn: this.burn, uFlash: fl, uFlashC: fc, uFlat: 0, uFlood: this.flood, uXray: this.xray, ...more };
  }
  frame(dt) {
    const gl = this.gl, v = this.view; this.t += dt; if (!this.cur) this.cur = { rect: v.rect.slice(), tilt: v.tilt, roll: v.roll }; const k = toward(5.5, dt), c = this.cur; for (let i = 0; i < 4; i++) c.rect[i] += (v.rect[i] - c.rect[i]) * k; c.tilt += (v.tilt + v.sway[1] - c.tilt) * k; c.roll += (v.roll - c.roll) * k; this.camera(); if (this.shake > .01) { const a = this.shake * 9; this.M[12] += Math.sin(this.t * 71) * a / this.vw * DIST; this.M[13] += Math.cos(this.t * 83) * a / this.vh * DIST; this.shake *= Math.exp(-dt * 9); }
    this.stepInk(dt > .02 ? 2 : 1); this.drawBlots(); this.buildMesh();
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.canvas.width, this.canvas.height); gl.clearColor(.03, .022, .02, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
    const u = this.pageU(); set(gl, this.P.desk, { ...u, uArea: [46, 40, 0, 0], uDesk: this.desk || this.black, uHasDesk: this.desk ? 1 : 0, uBake: this.bake, uDim: this.dim, uScr: [this.vw, this.vh] }); gl.bindVertexArray(this.vaoQ); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); if (this.sheet.x < 90) { set(gl, this.P.page, { ...u, uPart: 0 }); gl.bindVertexArray(this.mesh.vao); gl.drawElements(gl.TRIANGLES, this.count, gl.UNSIGNED_SHORT, 0); if (this.fold.on) { gl.uniform1i(this.P.page.u.uPart.loc, 1); gl.drawElements(gl.TRIANGLES, this.count, gl.UNSIGNED_SHORT, 0); } }
    this.drawParts(dt);
  }
  // ---------------------------------------------------------- particles. type: 0 drop, 1 glow, 2 ring, 3 gold flake, 4 dashed line, 5 dust, 6 spark
  add(o) { if (this.parts.length < 700) this.parts.push({ x: 0, y: 0, z: .2, vx: 0, vy: 0, vz: 0, s: .1, g: 0, drag: 0, rot: 0, vr: 0, asp: 1, life: 1, t: 0, c: [1, 1, 1], al: 1, type: 0, e: 0, grow: 0, ...o }); }
  drawParts(dt) {
    const gl = this.gl, P = this.parts; let n = 0; for (const p of P) { p.t += dt; if (p.t >= p.life) continue; const dr = Math.exp(-p.drag * dt); p.vx *= dr; p.vy *= dr; p.vz = p.vz * dr - p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.rot += p.vr * dt; p.s += p.grow * dt; if (p.z < .03 && p.g) { p.z = .03; if (p.land) p.land(p); if (p.type === 0) continue; p.vx = p.vy = p.vz = p.vr = 0; p.g = 0; } P[n++] = p; } P.length = n;
    const all = P.length + this.marks.length; if (!all) return; const d = new Float32Array(all * 12); let i = 0; for (const p of P) { const q = p.t / p.life, al = p.al * Math.min(1, (1 - q) * 3) * (p.fade ? Math.min(1, q * p.fade) : 1); d.set([p.x, p.y, p.z, p.s, p.c[0], p.c[1], p.c[2], al, p.type, p.rot, p.asp, p.e], i++ * 12); } for (const p of this.marks) d.set([p.x, p.y, p.z ?? .1, p.s, p.c[0], p.c[1], p.c[2], p.al ?? 1, p.type, p.rot || 0, p.asp || 1, p.e || 0], i++ * 12);
    this.fill(this.iPart, d); gl.depthMask(false); gl.disable(gl.DEPTH_TEST); set(gl, this.P.part, { uM: this.M, uRot: [this.cam.cr, this.cam.sr], uNoise: this.noise, uT: this.t % 600 }); gl.bindVertexArray(this.iPart.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, all); gl.depthMask(true); gl.enable(gl.DEPTH_TEST);
  }
  splash(x, y, p, n = 14, pow = 1) { const c = PIG_RGB[p] || PIG_RGB[8]; for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = (1.5 + Math.random() * 6) * pow; this.add({ x, y, z: .15, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: 2 + Math.random() * 8 * pow, g: 22, s: .035 + Math.random() ** 2 * .13, life: 1.6, c, land: q => { if (Math.random() < .7 && Math.abs(q.x) < 5 && Math.abs(q.y) < 7) this.stamp({ x: q.x, y: q.y, r: q.s * 2.6, p, dens: .8, water: .5, seed: Math.random() }); } }); } }
  /** The creature layer alone, on a transparent ground. */
  layerPicture(w, h) {
    const gl = this.gl, T = target(gl, w, h, 1, { half: false }); this.P.copy ||= program(gl, 'copy', SH.QUAD_VS, SH.LAYER_FS).check(); this.pass(this.P.copy, T, { uC0: this.layer.tex[0], uC1: this.layer.tex[1] }); const px = new Uint8Array(w * h * 4); gl.bindFramebuffer(gl.FRAMEBUFFER, T.f); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px); gl.bindFramebuffer(gl.FRAMEBUFFER, null); T.free(); const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), im = x.createImageData(w, h); for (let y = 0; y < h; y++) im.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); x.putImageData(im, 0, 0); return c;
  }
  /** The finished sheet as a flat picture. */
  snapshot(w = 500, h = 700) {
    const gl = this.gl, T = target(gl, w, h, 1, { half: false }), keep = [this.M, this.cam, this.fold.on, this.flashes, this.sheet, this.xray, this.flood]; this.M = new Float32Array([.2, 0, 0, 0, 0, 1 / 7, 0, 0, 0, 0, .001, 0, 0, 0, 0, 1]); this.cam = { ...this.cam, cr: 1, sr: 0 }; this.fold.on = 0; this.flashes = []; this.sheet = { x: 0, y: 0, z: 0, wave: 0 }; this.flood = 0; this.flushStamps(); this.buildMesh();
    gl.bindFramebuffer(gl.FRAMEBUFFER, T.f); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); set(gl, this.P.page, this.pageU({ uPart: 2, uFlat: 1, uC0: this.black, uC1: this.black, uPrint: this.white })); gl.bindVertexArray(this.mesh.vao); gl.drawElements(gl.TRIANGLES, this.count, gl.UNSIGNED_SHORT, 0);
    const px = new Uint8ClampedArray(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px); gl.bindFramebuffer(gl.FRAMEBUFFER, null); T.free();[this.M, this.cam, this.fold.on, this.flashes, this.sheet, this.xray, this.flood] = keep; const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), im = x.createImageData(w, h); for (let y = 0; y < h; y++) im.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); x.putImageData(im, 0, 0); return c;
  }
}
