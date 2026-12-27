// Animation runtime: uniform 60 fps clips, inertial blending (no floaty crossfades) and spring bones.
import * as T from 'three';
const FPS = 60, _q = new T.Quaternion(), _p = new T.Quaternion(), _r = new T.Quaternion(), _v = new T.Vector3(), _u = new T.Vector3(), _w = new T.Vector3(), _m = new T.Matrix4();
export function bakeClips(gltf) { // resample every track to flat 60 fps arrays
  const out = {};
  for (const c of gltf.animations) {
    const n = Math.round(c.duration * FPS) + 1, bones = {};
    for (const t of c.tracks) {
      const k = t.name.lastIndexOf('.'), b = t.name.slice(0, k), ch = t.name.slice(k + 1), s = t.getValueSize(), it = t.createInterpolant(new Float32Array(s)), a = new Float32Array(n * s);
      for (let i = 0; i < n; i++) a.set(it.evaluate(Math.min(i / FPS, c.duration)), i * s);
      if (ch === 'quaternion') for (let i = 1; i < n; i++) { const o = i * 4; if (a[o] * a[o - 4] + a[o + 1] * a[o - 3] + a[o + 2] * a[o - 2] + a[o + 3] * a[o - 1] < 0) for (let j = 0; j < 4; j++) a[o + j] *= -1; }
      (bones[b] ||= {})[ch === 'quaternion' ? 'q' : ch === 'position' ? 'p' : 's'] = a;
    }
    out[c.name] = { name: c.name, n, dur: (n - 1) / FPS, bones };
  }
  return out;
}
const qlog = (q, o) => { const s = q.w < 0 ? -1 : 1, l = Math.hypot(q.x, q.y, q.z), k = l < 1e-6 ? 2 * s : 2 * Math.atan2(l, q.w * s) / l * s; return o.set(q.x * k, q.y * k, q.z * k); };
const qexp = (x, y, z, o) => { const a = Math.hypot(x, y, z), k = a < 1e-6 ? .5 : Math.sin(a / 2) / a; return o.set(x * k, y * k, z * k, Math.cos(a / 2)); };
export class Rig {
  constructor(root, clips, filter) {
    this.root = root; this.clips = clips; this.bones = []; this.map = {};
    root.traverse(o => { if (o.isBone && (!filter || filter(o.name))) { const b = { o, name: o.name, rq: o.quaternion.clone(), rp: o.position.clone(), q: new T.Quaternion().copy(o.quaternion), p: o.position.clone(), s: new T.Vector3(1, 1, 1), lq: o.quaternion.clone(), lp: o.position.clone(), xq: new T.Vector3(), vq: new T.Vector3(), xp: new T.Vector3(), vp: new T.Vector3(), anim: false }; this.bones.push(b); this.map[o.name] = b; } });
    for (const c of Object.values(clips)) for (const n in c.bones) if (this.map[n]) this.map[n].anim = true;
    this.t = 0; this.it = 9; this.iw = 20; this.speed = 1; this.loop = true; this.clip = null; this.other = null; this.mix = 0; this.done = false; this.ldt = 1 / 60;
  }
  sample(b, c, t, q, p, s) {
    const k = c.bones[b.name]; if (!k) { q.copy(b.rq); p.copy(b.rp); s && s.set(1, 1, 1); return; }
    const f = Math.max(0, Math.min(t * FPS, c.n - 1)), i = Math.min(f | 0, c.n - 2), a = f - i, z = 1 - a, x = i * 4, y = i * 3, A = k.q, P = k.p, S = k.s;
    if (A) { q.set(A[x] * z + A[x + 4] * a, A[x + 1] * z + A[x + 5] * a, A[x + 2] * z + A[x + 6] * a, A[x + 3] * z + A[x + 7] * a).normalize(); } else q.copy(b.rq);
    if (P) p.set(P[y] * z + P[y + 3] * a, P[y + 1] * z + P[y + 4] * a, P[y + 2] * z + P[y + 5] * a); else p.copy(b.rp);
    if (s) { if (S) s.set(S[y] * z + S[y + 3] * a, S[y + 1] * z + S[y + 4] * a, S[y + 2] * z + S[y + 5] * a); else s.set(1, 1, 1); }
  }
  play(name, { loop = false, speed = 1, blend = .11, from = 0, keep = false } = {}) {
    const c = this.clips[name]; if (!c) { console.warn('no clip', name); return; }
    if (keep && this.clip === c) { this.speed = speed; return; }
    const first = !this.clip; this.clip = c; this.other = null; this.mix = 0; this.t = from; this.loop = loop; this.speed = speed; this.done = false;
    if (first || blend <= 0) { this.it = 9; return; } this.inert(blend);
  }
  inert(blend) { // remember the difference to the old pose and let it die out like a critically damped spring
    this.it = 0; this.iw = 4.2 / blend; const d = Math.max(this.ldt, 1 / 240);
    for (const b of this.bones) { if (!b.anim) continue;
      this.sample(b, this.clip, this.t, _q, _u); _r.copy(_q).invert(); _p.copy(b.q).multiply(_r); qlog(_p, b.xq); _p.copy(b.lq).multiply(_r); qlog(_p, _w);
      b.vq.copy(b.xq).sub(_w); if (b.vq.lengthSq() > 9) b.vq.set(0, 0, 0); b.vq.divideScalar(d); const vl = b.vq.length(), vm = 14; if (vl > vm) b.vq.multiplyScalar(vm / vl);
      b.xp.copy(b.p).sub(_u); b.vp.copy(b.p).sub(b.lp).divideScalar(d); if (b.vp.length() > 5) b.vp.setLength(5); }
  }
  update(dt) {
    const c = this.clip; if (!c) return; this.t += dt * this.speed;
    if (this.loop) { while (this.t >= c.dur) this.t -= c.dur; } else if (this.t >= c.dur) { this.t = c.dur; this.done = true; }
    this.it += dt; const w = this.iw, t = this.it, e = Math.exp(-w * t), on = e * (1 + w * t) > .002; if (dt > 0) this.ldt = dt; const o2 = this.other, mx = this.mix, t2 = o2 ? this.t / c.dur * o2.dur : 0;
    for (const b of this.bones) { if (!b.anim) continue; if (dt > 0) { b.lq.copy(b.q); b.lp.copy(b.p); }
      this.sample(b, c, this.t, b.q, b.p, b.s); if (o2 && mx > .001) { this.sample(b, o2, t2, _q, _u); if (_q.dot(b.q) < 0) _q.set(-_q.x, -_q.y, -_q.z, -_q.w); b.q.set(b.q.x + (_q.x - b.q.x) * mx, b.q.y + (_q.y - b.q.y) * mx, b.q.z + (_q.z - b.q.z) * mx, b.q.w + (_q.w - b.q.w) * mx).normalize(); b.p.lerp(_u, mx); }
      if (on) { const k = (v, x) => (x + (v + x * w) * t) * e; qexp(k(b.vq.x, b.xq.x), k(b.vq.y, b.xq.y), k(b.vq.z, b.xq.z), _q); b.q.premultiply(_q); b.p.set(b.p.x + k(b.vp.x, b.xp.x), b.p.y + k(b.vp.y, b.xp.y), b.p.z + k(b.vp.z, b.xp.z)); }
      b.o.quaternion.copy(b.q); b.o.position.copy(b.p); b.o.scale.copy(b.s); }
  }
  phase() { return this.clip ? this.t / this.clip.dur : 0; }
}
// ---- spring bones: hair, scarf and coat tails react to every step, spin and stop
export class Springs {
  constructor(rig, chains, colliders) {
    this.root = rig.root; this.col = colliders.map(c => ({ ...c, o: rig.map[c.bone].o, off: new T.Vector3(...(c.off || [0, 0, 0])), w: new T.Vector3() })); this.ch = [];
    rig.root.updateWorldMatrix(true, true);
    for (const c of chains) { const j = c.bones.map((n, i) => { const o = rig.map[n].o, nx = rig.map[c.bones[i + 1]]?.o, ax = nx ? nx.position.clone() : o.position.clone().multiplyScalar(c.tail ?? 1); return { o, rq: o.quaternion.clone(), ax, len: ax.length(), dir: ax.clone().normalize(), p: new T.Vector3(), l: new T.Vector3(), k: c.stiff * (c.fall ?? .8) ** i }; }); this.ch.push({ ...c, j }); }
    this.reset(); this.acc = 0; this.wind = new T.Vector3(); this.time = 0;
  }
  reset() { this.root.updateWorldMatrix(true, true); for (const c of this.ch) for (const j of c.j) { j.p.copy(j.ax).applyMatrix4(j.o.matrixWorld); j.l.copy(j.p); } this.prev = this.root.getWorldPosition(new T.Vector3()); }
  update(dt, follow = .55) { // follow: share of the body's travel the cloth is carried along with
    this.time += dt; const now = this.root.getWorldPosition(_v), dx = now.x - this.prev.x, dy = now.y - this.prev.y, dz = now.z - this.prev.z; this.prev.copy(now); if (Math.hypot(dx, dy, dz) > 4) { this.reset(); return; }
    for (const c of this.ch) for (const j of c.j) { j.p.x += dx * follow; j.p.y += dy * follow; j.p.z += dz * follow; j.l.x += dx * follow; j.l.y += dy * follow; j.l.z += dz * follow; }
    const n = Math.min(3, Math.max(1, Math.round(dt * 90))), h = dt / n; for (const c of this.col) { c.o.updateWorldMatrix(true, false); c.w.copy(c.off).applyMatrix4(c.o.matrixWorld); }
    for (let s = 0; s < n; s++) for (const c of this.ch) this.step(c, h, s === n - 1);
  }
  step(c, h, last) {
    const g = (c.grav ?? 6) * h * h, dr = Math.exp(-(c.drag ?? 4) * h), W = this.wind; c.j[0].o.parent.updateWorldMatrix(true, false);
    for (let i = 0; i < c.j.length; i++) { const j = c.j[i], o = j.o, par = o.parent; if (i === 0 || 1) { _m.multiplyMatrices(par.matrixWorld, _mm(o.position, j.rq)); } const hx = _m.elements[12], hy = _m.elements[13], hz = _m.elements[14];
      _u.copy(j.ax).applyMatrix4(_m); const st = 1 - Math.exp(-j.k * h), fl = Math.sin(this.time * 5.1 + i * 1.3 + (c.seed || 0)) * .5 + .5; const px = j.p.x, py = j.p.y, pz = j.p.z;
      j.p.x += (px - j.l.x) * dr + W.x * h * h * (.6 + fl); j.p.y += (py - j.l.y) * dr - g + W.y * h * h * fl; j.p.z += (pz - j.l.z) * dr + W.z * h * h * (.6 + fl); j.l.set(px, py, pz); j.p.lerp(_u, st);
      for (const q of this.col) { if (c.skip && c.skip.includes(q.bone)) continue; const r = q.r + (c.rad ?? .02), x = j.p.x - q.w.x, y = j.p.y - q.w.y, z = j.p.z - q.w.z, d = Math.hypot(x, y, z); if (d < r && d > 1e-5) { const k = r / d; j.p.set(q.w.x + x * k, q.w.y + y * k, q.w.z + z * k); } }
      _v.set(j.p.x - hx, j.p.y - hy, j.p.z - hz); const L = _v.length() || 1; _v.multiplyScalar(j.len / L); j.p.set(hx + _v.x, hy + _v.y, hz + _v.z); if (j.p.y < .02) j.p.y = .02;
      _u.set(j.p.x - hx, j.p.y - hy, j.p.z - hz).normalize(); _r.setFromRotationMatrix(_rot(par.matrixWorld)).multiply(j.rq); _p.copy(_r).invert(); _u.applyQuaternion(_p); _q.setFromUnitVectors(j.dir, _u); if (c.max) { const a = 2 * Math.acos(Math.min(1, Math.abs(_q.w))); if (a > c.max) _q.slerp(_id, 1 - c.max / a); }
      o.quaternion.copy(j.rq).multiply(_q); o.updateMatrix(); o.matrixWorld.multiplyMatrices(par.matrixWorld, o.matrix); }
  }
}
const _id = new T.Quaternion(), _one = new T.Vector3(1, 1, 1), _m2 = new T.Matrix4(), _m3 = new T.Matrix4(); function _mm(p, q) { return _m2.compose(p, q, _one); } function _rot(m) { return _m3.extractRotation(m); }
