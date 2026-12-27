// Sichtbares Kart samt Fahrer: Federung, Lenkeinschlag, Kopfdrehung, Mimik, Effekte.
import * as THREE from 'three';
import { damp, clamp, lerp } from '../../shared/math.ts';
import { racers, racersLo, tex } from './assets.ts';
import { modelMat, outlineMat } from './materials.ts';
export interface Pose { v: number; steer: number; slip: number; drift: number; air: boolean; airT: number; trick: number; spin: number; boost: number; giant: number; ghost: number; inv: number; shield: number; slow: number; respawn: number }
export const idlePose = (): Pose => ({ v: 0, steer: 0, slip: 0, drift: 0, air: false, airT: 0, trick: 0, spin: 0, boost: 0, giant: 0, ghost: 0, inv: 0, shield: 0, slow: 0, respawn: 0 });
let shieldGeo: THREE.SphereGeometry;
export class RacerModel {
  root = new THREE.Group(); tilt = new THREE.Group(); body: THREE.Mesh; driver: THREE.Mesh; head: THREE.Mesh; face: THREE.Mesh; wheels: THREE.Object3D[] = []; steerF: THREE.Group[] = [];
  mat: THREE.MeshStandardMaterial; u = { uOver: { value: new THREE.Vector4(1, 1, 1, 0) }, uRainbow: { value: 0 }, uFade: { value: 1 } };
  shield: THREE.Mesh; outlines: THREE.Mesh[] = []; ol: THREE.ShaderMaterial; scale = 1; private spinA = 0; private trickA = 0; private bob = 0; private roll = 0; private pitch = 0; private sq = 0; private lastAir = false; private expr = 0; exprT = 0; private wa = 0; hy = 0; flash = 0;
  constructor(public ci: number, shadow = true) {
    const g = racers[ci]; this.mat = modelMat(true, this.u); this.ol = outlineMat('#1a0f2c', 0.0125); this.ol.uniforms.uFade = this.u.uFade;
    const mk = (geo: THREE.BufferGeometry, x: number, y: number, z: number, out = true) => { const m = new THREE.Mesh(geo, this.mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = false; if (out) { const o = new THREE.Mesh(geo, this.ol); m.add(o); this.outlines.push(o); } return m; };
    this.body = mk(g.body, 0, 0, 0); this.driver = mk(g.driver, 0, 0.42, -0.25); this.head = mk(g.head, 0, 0.51, -0.02);
    const faceMat = new THREE.MeshStandardMaterial({ map: tex.faces, transparent: ci !== 2, roughness: 0.6, emissive: ci === 2 ? new THREE.Color('#ffffff') : new THREE.Color('#554a48'), emissiveMap: tex.faces, emissiveIntensity: ci === 2 ? 0.95 : 0.5, polygonOffset: true, polygonOffsetFactor: -2 });
    faceMat.onBeforeCompile = s => { s.uniforms.uF = this.fu; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 uF;').replace('#include <uv_vertex>', '#include <uv_vertex>\n vMapUv = vec2( ( uv.x + uF.x ) * 0.25, ( uv.y + uF.y ) * 0.125 );\n vEmissiveMapUv = vMapUv;'); };
    faceMat.customProgramCacheKey = () => 'face' + (ci === 2 ? 1 : 0);
    this.face = new THREE.Mesh(g.face, faceMat); this.face.renderOrder = 1; this.head.add(this.face); this.driver.add(this.head); this.tilt.add(this.body, this.driver); this.root.add(this.tilt); this.fu.value.set(0, ci);
    for (const [geo, x, y, z] of [[g.wheelF, 0.69, 0.29, 0.78], [g.wheelF, -0.69, 0.29, 0.78], [g.wheelR, 0.7, 0.335, -0.72], [g.wheelR, -0.7, 0.335, -0.72]] as [THREE.BufferGeometry, number, number, number][]) {
      const s = new THREE.Group(); s.position.set(x, y, z); const w = mk(geo, 0, 0, 0, false); s.add(w); this.root.add(s); this.wheels.push(w); if (z > 0) this.steerF.push(s);
    }
    shieldGeo ??= new THREE.SphereGeometry(1.36, 24, 16);
    this.shield = new THREE.Mesh(shieldGeo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, c: { value: new THREE.Color('#5fdcff') } }, vertexShader: 'varying vec3 n; varying vec3 v; varying vec3 p; void main(){ p = position; vec4 m = modelViewMatrix * vec4( position, 1.0 ); n = normalize( normalMatrix * normal ); v = normalize( -m.xyz ); gl_Position = projectionMatrix * m; }', fragmentShader: 'uniform float t; uniform vec3 c; varying vec3 n; varying vec3 v; varying vec3 p; void main(){ float f = pow( 1.0 - abs( dot( n, v ) ), 2.2 ); float h = smoothstep( 0.86, 1.0, sin( p.y * 9.0 - t * 5.0 ) ) * 0.35; vec3 q = abs( fract( p * 1.6 ) - 0.5 ); gl_FragColor = vec4( c * ( f * 0.95 + h * 0.6 ), 1.0 ); }' }));
    this.shield.position.y = 0.85; this.shield.visible = false; this.root.add(this.shield);
  }
  private fu = { value: new THREE.Vector2(0, 0) };
  setExpr(e: number, t = 1) { this.expr = e; this.exprT = t; }
  update(p: Pose, dt: number, time: number, lookX = 0) {
    const sp = clamp(p.v / 31, 0, 1.6);
    if (p.spin > 0) { this.spinA += dt * 13 * clamp(p.spin * 1.6, 0.25, 1); this.setExpr(3, 0.4); } else this.spinA = damp(this.spinA % (Math.PI * 2) > Math.PI ? (this.spinA % (Math.PI * 2)) - Math.PI * 2 : this.spinA % (Math.PI * 2), 0, 9, dt);
    if (p.trick && p.air) this.trickA = Math.min(1, this.trickA + dt * 2.1); else this.trickA = p.air ? this.trickA : 0;
    if (this.lastAir && !p.air) this.sq = -0.22; this.lastAir = p.air; this.sq = damp(this.sq, 0, 9, dt);
    this.bob += dt * (6 + sp * 26); const jig = Math.sin(this.bob) * 0.008 * Math.min(1, sp + 0.25);
    this.roll = damp(this.roll, clamp(-p.steer * 0.05 - p.drift * 0.09, -0.2, 0.2), 9, dt); this.pitch = damp(this.pitch, (p.boost > 0 ? -0.075 : 0) + (p.air ? -0.1 + p.airT * 0.12 : 0), 7, dt);
    const tr = this.trickA < 1 ? this.trickA : 0, e = tr * tr * (3 - 2 * tr);
    this.tilt.position.y = jig + (p.drift ? 0.03 : 0); this.tilt.rotation.set(this.pitch, 0, this.roll);
    this.root.children[0].scale.set(1 - this.sq * 0.5, 1 + this.sq, 1 - this.sq * 0.5);
    this.inner(e * Math.PI * 2, -p.slip + this.spinA);
    for (const s of this.steerF) s.rotation.y = -(p.drift ? -p.drift * 0.35 + p.steer * 0.2 : p.steer * 0.42);
    this.wa += p.v * dt / 0.31; for (const w of this.wheels) w.rotation.x = this.wa;
    this.driver.rotation.set(-this.pitch * 0.6 + (p.boost > 0 ? -0.12 : 0), 0, -this.roll * 1.6 + p.steer * 0.06); this.hy = damp(this.hy, clamp(-p.steer * 0.35 - p.drift * 0.25 + lookX, -1.1, 1.1), 7, dt);
    this.head.rotation.set(-0.04 + Math.sin(time * 2.2) * 0.02, this.hy, p.steer * -0.08 + this.roll * 0.5); this.head.scale.setScalar(1 + (p.trick ? 0.03 : 0));
    this.scale = damp(this.scale, p.giant > 0 ? 2.15 : 1, 8, dt); this.root.scale.setScalar(this.scale * (p.respawn > 0 ? 1 : 1));
    this.u.uRainbow.value = damp(this.u.uRainbow.value, p.inv > 0 ? 0.85 : 0, 10, dt); this.u.uFade.value = damp(this.u.uFade.value, p.ghost > 0 ? 0.38 : p.respawn > 0 ? 0.6 : 1, 10, dt);
    this.flash = Math.max(0, this.flash - dt * 4); const o = this.u.uOver.value; if (p.slow > 0) o.set(0.35, 0.1, 0.55, 0.4); else o.set(1, 1, 1, this.flash * 0.7);
    this.shield.visible = p.shield > 0; if (p.shield > 0) { (this.shield.material as THREE.ShaderMaterial).uniforms.t.value = time; this.shield.scale.setScalar(1 + Math.sin(time * 6) * 0.03); }
    this.exprT -= dt; if (this.exprT <= 0) this.expr = p.boost > 0 || p.trick ? 1 : 0; this.fu.value.x = this.expr;
  }
  private inner(trick: number, yaw: number) { this.yawOff = yaw; this.trickRot = trick; }
  yawOff = 0; trickRot = 0;
  /** Weltlage setzen: Fahrbahnneigung, Driftwinkel, Trick-Drehung */
  place(x: number, y: number, z: number, yaw: number, pitch: number, roll: number) { this.root.position.set(x, y, z); this.root.rotation.set(0, 0, 0); this.root.rotation.order = 'YXZ'; this.root.rotation.set(-pitch, yaw + this.yawOff + this.trickRot, roll); }
  lod(d: number) { const v = d < 26, near = d < 13; for (const o of this.outlines) o.visible = v && near; if (near === this.isNear) return; this.isNear = near; const g = near ? racers[this.ci] : racersLo[this.ci]; this.body.geometry = g.body; this.driver.geometry = g.driver; this.head.geometry = g.head; this.wheels.forEach((w, i) => ((w as THREE.Mesh).geometry = i < 2 ? g.wheelF : g.wheelR)); }
  private isNear = true;
  dispose() { this.root.removeFromParent(); this.mat.dispose(); this.ol.dispose(); (this.face.material as THREE.Material).dispose(); (this.shield.material as THREE.Material).dispose(); }
}
