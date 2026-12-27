// Effekte: Partikel in Motivform, Schlaghagel-Fäuste, Einschlagsterne, Spuren.
import * as T from '../lib/three.js';
import { stageMat, stageLine } from './ink.js';
import { Build, G } from './world.js';

const W = [1, 1, 1];
const SHAPES = {
  drop: B => B.ball(W, 0, 0, 0, .5, .65, .5), shard: B => B.add(new T.TetrahedronGeometry(1), W, 0, 0, 0, .35, 1, .14), thread: B => { for (let i = 0; i < 5; i++) B.box(W, Math.sin(i * 1.3) * .12, -1 + i * .5, 0, .05, .56, .05, 0, Math.cos(i * 1.3) * .3); },
  gear: B => { B.cyl(W, 0, 0, 0, .6, .2, 1.5708); for (let i = 0; i < 8; i++) B.box(W, Math.cos(i * .785) * .68, Math.sin(i * .785) * .68, 0, .22, .22, .2, 0, i * .785); }, coin: B => B.cyl(W, 0, 0, 0, .6, .12, 1.5708), wing: B => { for (const s of [1, -1]) B.ball(W, s * .42, .18, 0, .42, .3, .04).ball(W, s * .3, -.25, 0, .27, .24, .04); B.ball([.3, .2, .35], 0, 0, 0, .08, .4, .08); },
  nail: B => B.cyl(W, 0, 0, 0, .09, 1.6).add(G.cone, W, 0, -1, 0, .09, .4, .09, Math.PI).cyl(W, 0, .85, 0, .26, .1), sheet: B => B.box(W, 0, 0, 0, .8, 1.1, .03), ring: B => B.ring(W, 0, 0, 0, .6), petal: B => B.ball(W, 0, 0, 0, .28, .6, .07), tooth: B => B.add(G.cone, W, 0, 0, 0, .28, 1.3, .28),
  star: B => { for (let i = 0; i < 9; i++) B.add(G.cone, W, Math.cos(i * .698) * .5, Math.sin(i * .698) * .5, 0, .2, i % 2 ? .9 : 1.5, .04, 0, 0, i * .698 - 1.571); B.ball(W, 0, 0, 0, .42, .42, .05); }, streak: B => B.add(G.cone, W, 0, 0, 0, .5, 1, .5, 1.5708), puff: B => B.ball(W, 0, 0, 0, .5),
};
const o = new T.Object3D(), up = new T.Vector3(0, 1, 0), v = new T.Vector3(), q = new T.Quaternion();

class Pool {
  constructor(scene, geo, n = 120, flat = 0) { this.n = n; this.items = []; this.mats = [stageMat(flat), stageLine(.009)]; this.ms = this.mats.map(m => { const i = new T.InstancedMesh(geo, m, n); i.frustumCulled = false; i.count = 0; i.setColorAt(0, new T.Color(1, 1, 1)); scene.add(i); return i; }); this.ms[1].instanceMatrix = this.ms[0].instanceMatrix; }
  add(p) { if (this.items.length >= this.n) this.items.shift(); this.items.push({ t: 0, life: .6, s: .1, g: 0, vel: null, spin: 0, rot: [0, 0, 0], delay: 0, ...p }); }
  update(dt, cam) {
    const M = this.ms[0]; let n = 0; this.items = this.items.filter(p => (p.t += dt) - p.delay < p.life);
    for (const p of this.items) {
      const t = p.t - p.delay; if (t < 0) continue; const u = t / p.life;
      if (p.path) p.path(p, u, t); else if (p.vel) { p.vel[1] -= p.g * dt; const dr = p.drag ? Math.exp(-p.drag * dt) : 1; for (let i = 0; i < 3; i++) { p.vel[i] *= dr; p.pos[i] += p.vel[i] * dt; } if (p.floor && p.pos[1] < .05) { p.pos[1] = .05; p.vel[1] *= -.3; p.vel[0] *= .6; } }
      o.position.set(...p.pos); if (p.face) o.quaternion.copy(cam.quaternion), p.roll && o.rotateZ(p.roll); else if (p.dir) { v.set(...p.dir).normalize(); o.quaternion.setFromUnitVectors(p.axis === 'y' ? up : Z, v); if (p.spin) o.rotateY(p.spin * t); } else o.rotation.set(p.rot[0] + p.spin * t, p.rot[1] + p.spin * t * .7, p.rot[2] + p.spin * t * .4);
      let k = p.grow ? Math.min(1, u * p.grow) : 1; k *= p.keep ? (u > .85 ? (1 - u) / .15 : 1) : 1 - u * u; const s = p.s * k; Array.isArray(p.sc) ? o.scale.set(p.sc[0] * s, p.sc[1] * s, p.sc[2] * s) : o.scale.setScalar(Math.max(.0001, s));
      o.updateMatrix(); M.setMatrixAt(n, o.matrix); M.setColorAt(n, C.setRGB(p.col[0], p.col[1], p.col[2])); n++;
    }
    for (const m of this.ms) m.count = n; M.instanceMatrix.needsUpdate = true; if (M.instanceColor) M.instanceColor.needsUpdate = true;
  }
  kill() { this.items = []; }
  dispose() { this.ms.forEach(m => { m.parent?.remove(m); m.dispose(); }); this.mats.forEach(m => m.dispose()); }
}
const Z = new T.Vector3(0, 0, 1), C = new T.Color();

export class Fx {
  constructor(scene) { this.scene = scene; this.pools = {}; this.fists = new Map(); }
  pool(s) { if (!this.pools[s]) { const B = new Build(); SHAPES[s](B); this.pools[s] = new Pool(this.scene, B.geo(), s === 'streak' ? 60 : 140, s === 'star' || s === 'streak' ? 1 : 0); } return this.pools[s]; }
  add(shape, p) { this.pool(SHAPES[shape] ? shape : 'drop').add(p); }
  fist(fig, p) { let P = this.fists.get(fig); if (!P) { P = new Pool(this.scene, fig.fist, 40); this.fists.set(fig, P); } P.add(p); }
  burst(shape, pos, col, n, sp = 3, s = .1, opt = {}) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, e = Math.random() * 1.4 - .3, k = sp * (.4 + Math.random() * .8), d = opt.dir || [0, 0, 0]; this.add(shape, { pos: [pos[0], pos[1], pos[2]], vel: [Math.cos(a) * Math.cos(e) * k + d[0], Math.sin(e) * k + 1.2 + d[1], Math.sin(a) * Math.cos(e) * k + d[2]], g: opt.g ?? 7, s: s * (.6 + Math.random() * .8), life: .5 + Math.random() * .6, spin: 4 + Math.random() * 9, rot: [a, e, a], col: Array.isArray(col[0]) ? col[i % col.length] : col, floor: true, ...opt.p }); } }
  star(pos, s, col = [1, 1, 1], life = .16) { this.add('star', { pos: [...pos], s, life, face: true, roll: Math.random() * 6, col, grow: 5 }); }
  hit(pos, s, col) { this.star(pos, s * 1.25, col, .2); this.star([pos[0], pos[1], pos[2] + .06], s * .75, [1, 1, 1], .16); for (let i = 0; i < 5; i++) this.add('drop', { pos: [...pos], vel: [(Math.random() - .5) * 6, Math.random() * 4, (Math.random() - .5) * 5], g: 9, s: .035 + Math.random() * .05, life: .45, col: [.1, .04, .16] }); }
  trail(a, b, w, col, life = .22) { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d); this.add('streak', { pos: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], dir: [-d[0], -d[1], -d[2]], sc: [w, w, L], s: 1, life, col }); }
  update(dt, cam) { for (const k in this.pools) this.pools[k].update(dt, cam); for (const p of this.fists.values()) p.update(dt, cam); }
  clear() { for (const k in this.pools) this.pools[k].kill(); for (const p of this.fists.values()) p.kill(); }
  drop(fig) { const p = this.fists.get(fig); if (p) { p.dispose(); this.fists.delete(fig); } }
}
