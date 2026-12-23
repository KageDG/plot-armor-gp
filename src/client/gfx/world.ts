// Baut aus Streckendaten eine komplette Landschaft: Straße, Gelände, Wasser, Stadt, Deko.
import * as THREE from 'three';
import { clamp, fbm, lerp, mod, noise2, rng, smooth } from '../../shared/math.ts';
import { SHOULDER, type Track } from '../../shared/track.ts';
import { props, tex } from './assets.ts';
import { G, patch, propMat } from './materials.ts';
import { col, THEMES, type Theme } from './themes.ts';
import type { Quality } from './quality.ts';

export class World {
  group = new THREE.Group(); theme: Theme; ti: number; water = -999; private trash: { dispose(): void }[] = []; private rnd: () => number;
  boxes!: THREE.InstancedMesh; orbs!: THREE.InstancedMesh; koi: THREE.Mesh[] = []; private leafM!: THREE.MeshStandardMaterial; private propM!: THREE.MeshStandardMaterial; private grassM!: THREE.MeshStandardMaterial;
  private dist!: Float32Array; private near!: Int16Array; private gx = 0; private gz = 0; private gw = 0; private gh = 0; private cs = 4; private occ: { x: number; z: number; r: number }[] = [];
  boxS: Float32Array; orbS: Float32Array;
  constructor(public tr: Track, ti: number, private q: Quality) {
    this.ti = ti; this.theme = THEMES[ti]; this.rnd = rng(77 + ti); this.boxS = new Float32Array(tr.boxes.length).fill(1); this.orbS = new Float32Array(tr.orbs.length).fill(1);
    this.propM = propMat(); this.leafM = patch(new THREE.MeshStandardMaterial({ map: tex.leaf, vertexColors: true, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 1, envMapIntensity: 0.7 }), { key: 'leaf', toon: 0.35, rim: 0, wind: 0.006, frag: 'outgoingLight += diffuseColor.rgb * pow( saturate( dot( -normalize( vViewPosition ), normalize( ( viewMatrix * vec4( uSun, 0.0 ) ).xyz ) ) ), 3.0 ) * 0.5;' });
    const fix = this.leafM.onBeforeCompile; this.leafM.onBeforeCompile = (s: any, r: any) => { fix.call(this.leafM, s, r); s.vertexShader = s.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n vColor.rgb *= color.rgb;'); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); };
    this.grid(); this.road(); this.walls(); this.features();
    if (ti === 0 || ti === 2) this.terrain(); if (ti === 1) this.cityGround(); if (ti === 3) this.cloudSea();
    this.pillars(); this.decorate(); this.pickups();
    this.group.traverse(o => { o.matrixAutoUpdate = false; o.updateMatrix(); });
  }
  private keep<T extends { dispose(): void }>(o: T) { this.trash.push(o); return o; }
  // ---------- Abstandsfeld ----------
  private grid() {
    const t = this.tr, m = 150; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < t.n; i++) { x0 = Math.min(x0, t.x[i]); x1 = Math.max(x1, t.x[i]); z0 = Math.min(z0, t.z[i]); z1 = Math.max(z1, t.z[i]); }
    this.gx = x0 - m; this.gz = z0 - m; this.gw = Math.ceil((x1 - x0 + 2 * m) / this.cs) + 1; this.gh = Math.ceil((z1 - z0 + 2 * m) / this.cs) + 1; this.dist = new Float32Array(this.gw * this.gh); this.near = new Int16Array(this.gw * this.gh);
    for (let j = 0; j < this.gh; j++) for (let i = 0; i < this.gw; i++) { const x = this.gx + i * this.cs, z = this.gz + j * this.cs; let b = 1e9, bi = 0; for (let k = 0; k < t.n; k += 2) { const q = (t.x[k] - x) ** 2 + (t.z[k] - z) ** 2; if (q < b) { b = q; bi = k; } } this.dist[j * this.gw + i] = Math.sqrt(b); this.near[j * this.gw + i] = bi; }
  }
  d2t(x: number, z: number) { const i = clamp(Math.round((x - this.gx) / this.cs), 0, this.gw - 1), j = clamp(Math.round((z - this.gz) / this.cs), 0, this.gh - 1); const k = j * this.gw + i, n = this.near[k]; const t = this.tr; let b = 1e9; for (let q = -4; q <= 4; q++) { const s = mod(n + q, t.n); b = Math.min(b, (t.x[s] - x) ** 2 + (t.z[s] - z) ** 2); } return { d: Math.sqrt(b), n }; }
  height(x: number, z: number) {
    if (this.ti === 1) return 0; if (this.ti === 3) return -999;
    const { d, n } = this.d2t(x, z), t = this.tr, w = t.w[n] + SHOULDER, vul = this.ti === 2;
    let h = vul ? fbm(x * 0.013 + 3, z * 0.013, 4, 5) * 46 - 14 : fbm(x * 0.0105 + 1.7, z * 0.0105 + 4.2, 4, 9) * 44 - 11;
    if (vul) h = lerp(h, Math.floor(h / 6) * 6 + smooth(0.6, 1, (h / 6) % 1) * 6, 0.6);
    let br = 0; for (let q = -14; q <= 14; q += 2) if (t.bridge[mod(n + q, t.n)]) br++;
    const y = t.y[n], sd = clamp((x - t.x[n]) * -t.tz[n] + (z - t.z[n]) * t.tx[n], -12, 12), base = y + t.bank[n] * sd - 0.3;
    if (br > 0) { const deep = this.waterY - 3.5; h = lerp(Math.min(h, deep + Math.max(0, d - 26) * 0.35), Math.min(base, h), 0); if (br < 15) h = lerp(base, h, br / 15); if (br >= 15) h = Math.min(h, y - 4); return h; }
    const e = smooth(w + 1.5, w + 30, d); return lerp(base, Math.max(h, y - 16), e) - (d < w + 1.5 ? 0.55 : 0);
  }
  private get waterY() { return this.ti === 0 ? 0.6 : this.ti === 2 ? 3.2 : 0; }
  // ---------- Straße ----------
  private strip(prof: (i: number, s: number, w: number) => [number, number][], cols: (k: number) => number, step = 1, closed = false) {
    // allgemeiner Streifen entlang der Strecke; prof liefert [d, h] pro Längsschritt
    const t = this.tr, N = t.n * step, pos: number[] = [], uv: number[] = [], w1: number[] = [], idx: number[] = []; let K = 0; const P = { x: 0, y: 0, z: 0 };
    for (let i = 0; i <= N; i++) { const s = (i / N) * t.L, w = t.wAt(s), pr = prof(i, s, w); K = pr.length; pr.forEach(([d, h], k) => { t.pos(s, d, P); pos.push(P.x, P.y + h, P.z); uv.push(d, s); w1.push(w, cols(k)); }); }
    for (let i = 0; i < N; i++) { const sm = ((i + 0.5) / N) * t.L; if (t.inGap(sm)) continue; for (let k = 0; k < K - 1; k++) { const a = i * K + k, b = a + 1, c = a + K, d = c + 1; idx.push(a, b, c, b, d, c); } }
    const g = this.keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aW', new THREE.Float32BufferAttribute(w1, 2)); g.setIndex(idx); g.computeVertexNormals(); return this.split(g, closed);
  }
  /** in Abschnitte teilen, damit das Frustum-Culling greift */
  private split(g: THREE.BufferGeometry, _c: boolean) { const idx = g.index!.array as ArrayLike<number>, n = 8, out: THREE.BufferGeometry[] = [], per = Math.ceil(idx.length / 3 / n) * 3; for (let i = 0; i < n; i++) { const a = Array.prototype.slice.call(idx, i * per, (i + 1) * per); if (!a.length) continue; const h = this.keep(new THREE.BufferGeometry()); for (const k in g.attributes) h.setAttribute(k, g.attributes[k]); h.setIndex(a); const bb = new THREE.Box3(), v = new THREE.Vector3(), p = g.attributes.position; for (const q of a) bb.expandByPoint(v.fromBufferAttribute(p, q)); h.boundingBox = bb; h.boundingSphere = bb.getBoundingSphere(new THREE.Sphere()); out.push(h); } return out; }
  private add(gs: THREE.BufferGeometry[], m: THREE.Material, recv = true, cast = false) { this.keep(m); for (const g of gs) { const o = new THREE.Mesh(g, m); o.receiveShadow = recv; o.castShadow = cast; this.group.add(o); } }
  private road() {
    const T = this.theme, H = SHOULDER, u = { cR: { value: col(T.road) }, cR2: { value: col(T.road2) }, cL: { value: col(T.line) }, kA: { value: col(T.kerbA) }, kB: { value: col(T.kerbB) }, cS: { value: col(T.shoulder) }, cE: { value: col(T.edge) }, wet: { value: T.wet }, uL: { value: this.tr.L } };
    const m = patch(new THREE.MeshStandardMaterial({ roughness: 0.9 }), { key: 'road' + this.ti, toon: 0.2, rim: 0, uniforms: u, vertPars: 'attribute vec2 aW; varying vec2 vR; varying float vHW;', vert: 'vR = uv; vHW = aW.x;',
      fragPars: 'varying vec2 vR; varying float vHW; uniform vec3 cR, cR2, cL, kA, kB, cS, cE; uniform float wet, uL; float gGloss; float gGlow;',
      color: `{ float d = vR.x, s = vR.y, ad = abs( d ), aa = fwidth( d ) * 0.8 + 0.01, as_ = fwidth( s ) * 0.8 + 0.01; vec3 n1 = texture2D( uNoise, vWP.xz * 0.045 ).rgb; vec3 n2 = texture2D( uNoise, vWP.xz * 0.31 ).rgb; vec3 n3 = texture2D( uNoise, vec2( d * 0.11, s * 0.012 ) ).rgb;
        vec3 n4 = texture2D( uNoise, vWP.xz * 1.1 ).rgb; vec3 c = mix( cR, cR2, smoothstep( 0.35, 0.65, n1.r * 0.65 + n3.r * 0.35 ) ); c *= 0.80 + 0.2 * n2.g + 0.2 * n4.g;
        ${this.ti === 3 ? `{ vec2 tq = vec2( d / 2.5, s / 2.5 ); tq.y += step( 1.0, mod( floor( tq.x ), 2.0 ) ) * 0.5; vec2 e = abs( fract( tq ) - 0.5 ); float gr = smoothstep( 0.47, 0.49, max( e.x, e.y ) ); c = mix( c, cS * 0.95, gr * 0.6 ); float r_ = fract( sin( dot( floor( tq ), vec2( 12.9, 78.2 ) ) ) * 43758.5 ); c *= 0.96 + 0.07 * r_; }` : ''}
        float cr = smoothstep( 0.05, 0.0, abs( n1.b - 0.03 ) ); c *= 1.0 - 0.1 * cr;
        c *= 1.0 - 0.10 * smoothstep( 1.4, 0.0, abs( abs( d - 0.0 ) - 2.2 ) ) * ( 0.5 + n3.r );
        float dash = step( 0.5, fract( s / 7.0 ) ) * smoothstep( 0.13 + aa, 0.13, ad ); c = mix( c, cL, dash * 0.75 * smoothstep( 0.2, 0.5, n2.r + 0.12 ) );
        float el = smoothstep( aa, 0.0, abs( ad - ( vHW - 0.75 ) ) - 0.09 ); c = mix( c, cL, el * 0.9 ); gGlow = ( dash * 0.4 + el ) * wet;
        float k = smoothstep( -aa, aa, ad - ( vHW - 0.42 ) ) * ( 1.0 - smoothstep( -aa, aa, ad - ( vHW + 0.28 ) ) ); float st = smoothstep( -as_, as_, abs( fract( s / 3.2 ) - 0.5 ) * 3.2 - 0.8 ); c = mix( c, mix( kA, kB, st ), k ); gGlow += k * wet * 0.45;
        float sh = smoothstep( -aa, aa, ad - ( vHW + 0.28 ) ); vec3 sc = cS * ( 0.82 + 0.3 * n2.r ) * ( 0.94 + 0.12 * n2.g ); c = mix( c, sc, sh );
        float fs = min( s, uL - s ); if ( fs < 1.6 && ad < vHW - 0.42 ){ vec2 ch = floor( vec2( d, s < 10.0 ? s : s - uL ) / 0.8 ); c = mix( vec3( 0.03 ), vec3( 0.95 ), mod( ch.x + ch.y, 2.0 ) ); }
        diffuseColor.rgb = c; gGloss = wet * ( 1.0 - sh * 0.7 ) * smoothstep( 0.42, 0.6, n1.r + n2.r * 0.12 ); }`,
      frag: `${T.wet ? `{ vec3 R = reflect( -normalize( vViewPosition ), vec3( 0.0, 1.0, 0.0 ) ); float gl = smoothstep( 0.0, 1.0, gGloss ); float a_ = floor( vR.y / 9.0 ); float h_ = fract( sin( a_ * 91.7 ) * 4375.5 ); vec3 nc = h_ < 0.33 ? vec3( 1.0, 0.25, 0.6 ) : h_ < 0.66 ? vec3( 0.2, 0.85, 1.0 ) : vec3( 1.0, 0.65, 0.2 ); float sd = vHW - abs( vR.x ); float wv = texture2D( uNoise, vec2( vR.x * 0.35, vR.y * 0.03 ) + vec2( 0.0, uTime * 0.01 ) ).r; outgoingLight += nc * gl * exp( -max( 0.0, sd ) * 0.42 ) * ( 0.12 + 0.75 * smoothstep( 0.4, 0.75, wv ) ) * ( 0.5 + 0.5 * sin( vR.y * 0.7 ) ); outgoingLight += cL * gGlow * 0.9; }` : ''}`,
    });
    if (T.wet) { const o = m.onBeforeCompile; m.onBeforeCompile = (s: any, r: any) => { o.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix( 0.62, 0.08, gGloss );'); }; }
    this.add(this.strip((_i, _s, w) => [[-w - H, 0], [-w - 0.3, 0], [-w + 0.42, 0], [-w * 0.5, 0], [0, 0], [w * 0.5, 0], [w - 0.42, 0], [w + 0.3, 0], [w + H, 0]], () => 0), m);
    // Seiten und Unterseite
    const under = propMat({ key: 'under' + this.ti, mat: false, toon: 0.4, vertPars: '', color: `diffuseColor.rgb = ${T.dark ? 'vec3( 0.05, 0.045, 0.09 )' : 'vec3( 0.42, 0.36, 0.4 )'} * ( 0.8 + 0.4 * texture2D( uNoise, vWP.xz * 0.08 + vWP.y * 0.1 ).r );` }); under.vertexColors = false; under.side = THREE.DoubleSide; under.roughness = 0.8;
    this.add(this.strip((_i, _s, w) => [[-w - H - 0.3, 0.02], [-w - H - 0.3, -1.1], [-w * 0.6, -1.9], [w * 0.6, -1.9], [w + H + 0.3, -1.1], [w + H + 0.3, 0.02]], () => 0), under, false, false);
  }
  private walls() {
    const T = this.theme, h = this.ti === 0 ? 0.62 : 0.78, H = SHOULDER, u = { a: { value: col(T.wallA) }, b: { value: col(T.wallB) }, e: { value: col(T.edge) }, gl: { value: T.wallGlow }, e2: { value: col(T.kerbA) } };
    const m = patch(new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: this.ti === 1 ? 0.3 : 0 }), { key: 'wall' + this.ti, toon: 0.5, uniforms: u, vertPars: 'attribute vec2 aW; varying vec2 vR; varying float vK;', vert: 'vR = uv; vK = aW.y;', fragPars: 'varying vec2 vR; varying float vK; uniform vec3 a, b, e, e2; uniform float gl; float gE;',
      color: `{ float s = vR.y; float st = smoothstep( 0.46, 0.5, abs( fract( s / 6.4 ) - 0.5 ) * 2.0 ); diffuseColor.rgb = mix( a, b, ${this.ti === 1 || this.ti === 2 ? 'step( 0.08, fract( s / 4.0 ) ) * 0.6' : 'st'} ); diffuseColor.rgb *= 0.88 + 0.2 * texture2D( uNoise, vec2( s * 0.1, vK * 0.2 ) ).r; gE = smoothstep( 0.18, 0.1, abs( vK - ${this.ti === 1 ? '1.5' : '1.9'} ) ) ; ${this.ti === 1 ? 'gE = max( gE, step( 0.5, fract( s / 3.0 - uTime * 1.2 ) ) * smoothstep( 0.2, 0.12, abs( vK - 0.65 ) ) * 0.8 );' : ''} }`,
      frag: 'outgoingLight += mix( e, e2, step( 0.0, vR.x ) * gl * 0.62 ) * gE * gl;' });
    const prof = (side: number) => (_i: number, _s: number, w: number): [number, number][] => { const o = w + H; const p: [number, number][] = [[o - 0.02, -0.2], [o + 0.04, h * 0.55], [o + 0.12, h], [o + 0.36, h], [o + 0.42, -0.9]]; return side > 0 ? p.reverse().map(([d, y]) => [d, y]) : p.map(([d, y]) => [-d, y]); };
    const kk = [0, 1, 2, 2.4, 3]; this.add(this.strip(prof(-1), k => kk[k]), m, true, true); this.add(this.strip(prof(1), k => kk[4 - k]), m, true, true);
  }
  private features() {
    const t = this.tr, T = this.theme, P = { x: 0, y: 0, z: 0 };
    // Turbofelder
    const quad = (s: number, d: number, hw: number, len: number, up: number, seg = 6, hf?: (q: number) => number) => { const p: number[] = [], uv: number[] = [], ix: number[] = []; for (let i = 0; i <= seg; i++) for (const k of [-1, 1]) { t.pos(s + (i / seg) * len, d + k * hw, P); p.push(P.x, P.y + up + (hf ? hf(i / seg) : 0), P.z); uv.push(k * 0.5 + 0.5, i / seg); } for (let i = 0; i < seg; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } const g = this.keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; };
    const pm = this.keep(new THREE.ShaderMaterial({ transparent: true, polygonOffset: true, polygonOffsetFactor: -3, side: THREE.DoubleSide, uniforms: { uTime: G.uTime, c: { value: col(T.pad) }, r: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }',
      fragmentShader: 'varying vec2 u; uniform float uTime; uniform vec3 c; void main(){ float x = abs( u.x - 0.5 ) * 2.0; float v = fract( u.y * 3.0 + x * 0.75 - uTime * 2.6 ); float ch = smoothstep( 0.0, 0.08, v ) * smoothstep( 0.55, 0.45, v ); float ed = smoothstep( 0.86, 0.94, x ); vec3 k = mix( c * 0.22, c * 1.15 + 0.06, max( ch * step( x, 0.86 ), ed ) ); gl_FragColor = vec4( k, 0.96 ); \n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
    for (const p of t.pads) this.group.add(new THREE.Mesh(quad(p.s, p.d, 1.75, 4.6, 0.045), pm));
    for (const r of t.ramps) {
      const hw = r.launch ? t.wAt(r.s) + SHOULDER - 0.3 : 3.4, f = (q: number) => r.h * q * q * (1.6 - 0.6 * q); this.group.add(new THREE.Mesh(quad(r.s, 0, hw, r.len, 0.06, 12, f), pm));
      const p: number[] = [], ix: number[] = []; for (const k of [-1, 1]) for (let i = 0; i <= 12; i++) { t.pos(r.s + (i / 12) * r.len, k * hw, P); p.push(P.x, P.y - 0.1, P.z, P.x, P.y + 0.05 + f(i / 12), P.z); } for (const o of [0, 26]) for (let i = 0; i < 12; i++) { const a = o + i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } ix.push(24, 25, 50, 25, 51, 50);
      const g = this.keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); this.group.add(new THREE.Mesh(g, this.keep(new THREE.MeshStandardMaterial({ color: col(T.wallA), side: THREE.DoubleSide, roughness: 0.5 }))));
    }
    // Tunnel
    const runs: [number, number][] = []; let a = -1; for (let i = 0; i <= t.n; i++) { const on = t.tunnel[i % t.n] && i < t.n; if (on && a < 0) a = i; if (!on && a >= 0) { runs.push([a, i]); a = -1; } }
    for (const [i0, i1] of runs) {
      const pos: number[] = [], uv: number[] = [], ix: number[] = [], K = 14; for (let i = i0; i <= i1; i++) { const s = i * t.step, R = t.wAt(s) + SHOULDER + 0.7; for (const o of [0, 1]) for (let k = 0; k <= K; k++) { const an = -0.12 + (k / K) * (Math.PI + 0.24), rr = R + o * 1.6 + (o ? noise2(i * 0.4, k * 0.8, 3) * (this.ti === 2 ? 3.4 : 0.2) : 0); t.pos(s, Math.cos(an) * rr, P); const cy = t.sample(t.y, s); pos.push(P.x, cy + Math.sin(an) * rr * 0.86, P.z); uv.push(k / K, s); } }
      const row = (K + 1) * 2; for (let i = 0; i < i1 - i0; i++) for (const o of [0, K + 1]) for (let k = 0; k < K; k++) { const q = i * row + o + k; ix.push(q, q + 1, q + row, q + 1, q + row + 1, q + row); } for (const i of [0, i1 - i0]) for (let k = 0; k < K; k++) { const q = i * row + k; ix.push(q, q + 1, q + K + 1, q + 1, q + K + 2, q + K + 1); }
      const g = this.keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
      const m = patch(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: this.ti === 1 ? 0.35 : 0.9 }), { key: 'tun' + this.ti, toon: 0.3, uniforms: { e1: { value: col(T.edge) }, e2: { value: col(T.kerbA) } }, vertPars: 'varying vec2 vR;', vert: 'vR = uv;', fragPars: 'varying vec2 vR; uniform vec3 e1, e2;', color: `diffuseColor.rgb = ${this.ti === 1 ? 'vec3( 0.07, 0.07, 0.14 )' : 'mix( vec3( 0.16, 0.1, 0.13 ), vec3( 0.34, 0.22, 0.24 ), texture2D( uNoise, vWP.xz * 0.06 + vWP.y * 0.05 ).b )'};`, frag: this.ti === 1 ? 'float rg = smoothstep( 0.1, 0.05, abs( fract( vR.y / 10.0 ) - 0.5 ) ); float st = smoothstep( 0.012, 0.006, min( abs( vR.x - 0.22 ), abs( vR.x - 0.78 ) ) ); outgoingLight += mix( e1, e2, step( 0.5, fract( vR.y / 20.0 ) ) ) * rg * 1.5 + e1 * st * 2.0;' : 'float cr = smoothstep( 0.09, 0.0, texture2D( uNoise, vWP.xz * 0.03 + vWP.y * 0.045 ).b ); outgoingLight += vec3( 1.6, 0.42, 0.08 ) * cr * ( 0.8 + 0.4 * sin( uTime * 1.5 + vR.y * 0.2 ) );' });
      this.add([g], m, false, false);
    }
  }
  // ---------- Gelände ----------
  private terrain() {
    const vul = this.ti === 2, w = this.gw, h = this.gh, pos = new Float32Array(w * h * 3), ix: number[] = [], shade = new Float32Array(w * h).fill(1);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i, x = this.gx + i * this.cs, z = this.gz + j * this.cs; pos[k * 3] = x; pos[k * 3 + 1] = this.height(x, z); pos[k * 3 + 2] = z; }
    for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i, b = a + 1, c = a + w, d = c + 1; if (Math.min(this.dist[a], this.dist[d]) > 146) continue; if ((i + j) & 1) ix.push(a, c, b, b, c, d); else ix.push(a, c, d, a, d, b); }
    this.hf = pos; const g = this.keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aSh', new THREE.BufferAttribute(shade, 1)); g.setIndex(ix); g.computeVertexNormals(); this.shade = shade; this.terrG = g;
    const c = vul ? ['#6a4c62', '#94646e', '#5a4252', '#ff7a2a'] : ['#5fae4c', '#94cf62', '#8d8478', '#e6d3a0'];
    const m = patch(new THREE.MeshStandardMaterial({ roughness: 1, envMapIntensity: 0.8 }), { key: 'terr' + this.ti, toon: 0.45, rim: 0, uniforms: { c0: { value: col(c[0]) }, c1: { value: col(c[1]) }, c2: { value: col(c[2]) }, c3: { value: col(c[3]) }, wy: { value: this.waterY } }, vertPars: 'attribute float aSh; varying float vSh; varying vec3 vWN;', vert: 'vSh = aSh; vWN = normal;', fragPars: 'varying float vSh; varying vec3 vWN; uniform vec3 c0, c1, c2, c3; uniform float wy; float gL;',
      color: `{ vec3 a = texture2D( uNoise, vWP.xz * 0.012 ).rgb, b = texture2D( uNoise, vWP.xz * 0.09 ).rgb; vec3 f = texture2D( uNoise, vWP.xz * 0.4 ).rgb; float sl = 1.0 - vWN.y;
        ${vul ? `vec3 g_ = mix( c0, c1, smoothstep( 0.35, 0.65, a.r * 0.6 + b.r * 0.4 ) ); vec3 rk = mix( c2, c1, texture2D( uNoise, vec2( vWP.x + vWP.z, vWP.y * 2.5 ) * 0.05 ).r ); g_ = mix( g_, rk, smoothstep( 0.18, 0.4, sl + ( b.r - 0.5 ) * 0.2 ) ); float ck = smoothstep( 0.10, 0.02, texture2D( uNoise, vWP.xz * 0.028 ).b ) * smoothstep( 0.55, 0.7, a.r + 0.06 ); gL = ck + smoothstep( 1.6, 0.0, vWP.y - wy ) * ( 0.4 + 0.6 * b.r ) * 0.8; g_ *= 0.9 + 0.2 * f.g;`
          : `vec3 g_ = mix( c0, c1, smoothstep( 0.36, 0.62, a.r * 0.62 + b.r * 0.38 ) ); g_ = mix( g_, g_ * vec3( 0.86, 0.96, 0.84 ), step( 0.55, b.r ) * 0.7 ); vec3 rk = mix( c2 * 0.82, c2 * 1.25, texture2D( uNoise, vec2( vWP.x + vWP.z, vWP.y * 2.2 ) * 0.05 ).r ); g_ = mix( g_, rk, smoothstep( 0.26, 0.36, sl + ( b.r - 0.5 ) * 0.22 ) ); g_ = mix( g_, c3 * ( 0.9 + 0.15 * f.r ), smoothstep( 1.7, 0.5, vWP.y - wy + ( b.r - 0.5 ) * 1.6 ) ); g_ *= 0.92 + 0.16 * f.g; gL = 0.0; float pk = smoothstep( 0.66, 0.78, a.r * 0.5 + b.r * 0.5 + 0.06 ) * step( 0.62, f.r ); g_ = mix( g_, vec3( 1.0, 0.72, 0.84 ), pk * 0.6 );`}
        diffuseColor.rgb = g_ * mix( vec3( 0.52, 0.5, 0.72 ), vec3( 1.0 ), vSh ); }`,
      frag: vul ? 'outgoingLight += c3 * vec3( 1.6, 0.75, 0.4 ) * gL * ( 1.1 + 0.4 * sin( uTime * 1.3 + vWP.x * 0.1 ) );' : '' });
    this.add([g], m, true); this.waterPlane(vul);
  }
  private hf!: Float32Array; private shade!: Float32Array; private terrG!: THREE.BufferGeometry;
  private waterPlane(lava: boolean) {
    const w = this.gw, h = this.gh, dt = new Float32Array(w * h); for (let k = 0; k < w * h; k++) dt[k] = clamp((this.waterY - this.hf[k * 3 + 1]) / 8, 0, 1) * 255;
    const tx = this.keep(new THREE.DataTexture(Uint8Array.from(dt), w, h, THREE.RedFormat)); tx.magFilter = tx.minFilter = THREE.LinearFilter; tx.needsUpdate = true; this.water = this.waterY;
    const sx = (w - 1) * this.cs, sz = (h - 1) * this.cs, g = this.keep(new THREE.PlaneGeometry(sx, sz, 1, 1)); g.rotateX(-Math.PI / 2); g.translate(this.gx + sx / 2, this.waterY, this.gz + sz / 2); const T = this.theme;
    const m = this.keep(new THREE.ShaderMaterial({ fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uTime: G.uTime, uNoise: G.uNoise, dm: { value: tx }, o: { value: new THREE.Vector4(this.gx, this.gz, sx, sz) }, sun: { value: new THREE.Vector3(...T.sun).normalize() }, sky: { value: col(T.mid) }, hor: { value: col(T.hor) } },
      vertexShader: 'varying vec3 w; \n#include <fog_pars_vertex>\n void main(){ w = position; vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 ); gl_Position = projectionMatrix * mvPosition; \n#include <fog_vertex>\n }',
      fragmentShader: `varying vec3 w; uniform float uTime; uniform sampler2D uNoise, dm; uniform vec4 o; uniform vec3 sun, sky, hor; \n#include <fog_pars_fragment>\n void main(){ float dp = texture2D( dm, ( w.xz - o.xy ) / o.zw ).r; vec3 V = normalize( cameraPosition - w ); vec3 c;
        vec2 n1 = texture2D( uNoise, w.xz * 0.02 + vec2( uTime * 0.008, uTime * 0.005 ) ).rb, n2 = texture2D( uNoise, w.xz * 0.047 - vec2( uTime * 0.012, -uTime * 0.006 ) ).rb;
        ${lava ? `float cr = min( n1.y, n2.y + 0.15 ); float ht = smoothstep( 0.55, 0.0, cr ) + smoothstep( 0.45, 0.7, n1.x ) * 0.45; c = mix( vec3( 0.16, 0.03, 0.03 ), vec3( 1.5, 0.28, 0.03 ), smoothstep( 0.1, 0.6, ht ) ); c = mix( c, vec3( 2.6, 1.3, 0.28 ), smoothstep( 0.62, 1.15, ht + ( 1.0 - dp ) * 0.25 ) );`
          : `vec3 N = normalize( vec3( ( n1.x - 0.5 ) * 0.5 + ( n2.x - 0.5 ) * 0.4, 1.0, ( n2.x - n1.x ) * 0.5 ) ); float fr = 0.06 + 0.94 * pow( 1.0 - max( 0.0, dot( N, V ) ), 4.0 ); vec3 dc = mix( vec3( 0.36, 0.86, 0.82 ), vec3( 0.04, 0.32, 0.6 ), smoothstep( 0.05, 0.75, dp ) ); vec3 R = reflect( -V, N ); vec3 rc = mix( hor, sky, smoothstep( 0.0, 0.4, R.y ) ); c = mix( dc, rc, fr * 0.85 ); c += vec3( 1.0, 0.96, 0.85 ) * pow( max( 0.0, dot( R, sun ) ), 180.0 ) * 2.4; float ca = smoothstep( 0.1, 0.0, min( n1.y, n2.y ) ); c += ca * 0.16 * ( 1.0 - dp );
          float fo = smoothstep( 0.62, 0.72, ( 1.0 - dp * 7.0 ) + 0.28 * sin( dp * 90.0 - uTime * 1.6 ) + ( n2.x - 0.5 ) * 0.8 ); c = mix( c, vec3( 1.0 ), clamp( fo, 0.0, 1.0 ) * step( 0.001, dp ) * 0.9 );`}
        gl_FragColor = vec4( c, 1.0 ); \n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n#include <fog_fragment>\n }` }));
    const o = new THREE.Mesh(g, m); o.receiveShadow = false; this.group.add(o);
  }
  private cityGround() {
    const sx = (this.gw - 1) * this.cs, sz = (this.gh - 1) * this.cs, g = this.keep(new THREE.PlaneGeometry(sx * 1.6, sz * 1.6)); g.rotateX(-Math.PI / 2); g.translate(this.gx + sx / 2, 0, this.gz + sz / 2); this.water = 0;
    const m = patch(new THREE.MeshStandardMaterial({ roughness: 0.25, color: '#15162c' }), { key: 'cg', toon: 0.2, rim: 0, fragPars: '', color: '{ vec2 q = vWP.xz / 26.0; vec2 f = abs( fract( q ) - 0.5 ); float rd = step( 0.36, max( f.x, f.y ) ); diffuseColor.rgb = mix( vec3( 0.05, 0.05, 0.12 ), vec3( 0.02, 0.02, 0.045 ), rd ); }', frag: '{ vec2 q = vWP.xz / 26.0; vec2 f = fract( q ) - 0.5; vec2 af = abs( f ); vec3 e = vec3( 0.0 ); float ln = smoothstep( 0.02, 0.0, abs( af.x - 0.43 ) ) ; float t1 = fract( vWP.z * 0.021 + uTime * 0.23 * ( f.x > 0.0 ? 1.0 : -1.0 ) + floor( q.x ) * 0.37 ); e += ( f.x > 0.0 ? vec3( 1.0, 0.75, 0.45 ) : vec3( 1.0, 0.12, 0.2 ) ) * ln * smoothstep( 0.93, 1.0, t1 ) * 3.0; float l2 = smoothstep( 0.02, 0.0, abs( af.y - 0.43 ) ); float t2 = fract( vWP.x * 0.018 + uTime * 0.2 * ( f.y > 0.0 ? 1.0 : -1.0 ) + floor( q.y ) * 0.53 ); e += ( f.y > 0.0 ? vec3( 1.0, 0.8, 0.5 ) : vec3( 1.0, 0.15, 0.25 ) ) * l2 * smoothstep( 0.93, 1.0, t2 ) * 3.0; float gn = texture2D( uNoise, vWP.xz * 0.008 ).r; e += mix( vec3( 1.0, 0.2, 0.6 ), vec3( 0.1, 0.6, 1.0 ), smoothstep( 0.4, 0.6, gn ) ) * 0.10; outgoingLight += e; }' });
    this.add([g], m, false);
  }
  private cloudSea() {
    this.water = 6; const g = this.keep(new THREE.PlaneGeometry(1500, 1500, 1, 1)); g.rotateX(-Math.PI / 2); g.translate(110, 6, -20); const T = this.theme;
    const m = this.keep(new THREE.ShaderMaterial({ uniforms: { uTime: G.uTime, uNoise: G.uNoise, hor: { value: col(T.hor) }, sh: { value: col('#a99be6') }, fg: { value: col(T.fog) } }, vertexShader: 'varying vec3 w; void main(){ w = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }',
      fragmentShader: `varying vec3 w; uniform float uTime; uniform sampler2D uNoise; uniform vec3 hor, sh, fg; float f( vec2 p ){ float a = texture2D( uNoise, p * 0.0042 + uTime * 0.0012 ).r, b = 1.0 - texture2D( uNoise, p * 0.011 - uTime * 0.0016 ).b, c = texture2D( uNoise, p * 0.027 ).r; return a * 0.75 + ( 1.0 - b ) * 0.4 + c * 0.22; } void main(){ float h = f( w.xz ), l = clamp( 0.5 + ( h - f( w.xz + vec2( 7.0, -10.0 ) ) ) * 3.2, 0.0, 1.0 ); vec3 c = mix( sh, vec3( 1.0, 0.99, 1.0 ), smoothstep( 0.15, 0.75, l * 0.6 + h * 0.42 ) ); float d = length( w.xz - cameraPosition.xz ); c = mix( c, hor, smoothstep( 120.0, 620.0, d ) ); gl_FragColor = vec4( c, 1.0 ); \n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }` }));
    this.group.add(new THREE.Mesh(g, m));
  }
  private pillars() {
    const t = this.tr, M: THREE.Matrix4[] = [], P = { x: 0, y: 0, z: 0 }; if (this.ti === 3) return;
    for (let s = 6; s < t.L; s += 26) { const i = Math.floor(s / t.step) % t.n; if (!t.bridge[i] || t.inGap(s)) continue; t.pos(s, 0, P); const by = this.ti === 1 ? 0 : this.waterY - 5, top = P.y - 1.4; let bad = false; if (this.ti === 1) for (let k = 0; k < t.n; k += 3) { if (Math.abs(k - i) > 20 && t.n - Math.abs(k - i) > 20 && Math.hypot(t.x[k] - P.x, t.z[k] - P.z) < 12 && t.y[k] < P.y) bad = true; } if (bad) continue; for (const d of [-3.4, 3.4]) { const q = { x: 0, y: 0, z: 0 }; t.pos(s, d, q); M.push(new THREE.Matrix4().compose(new THREE.Vector3(q.x, (by + top) / 2, q.z), new THREE.Quaternion(), new THREE.Vector3(1, top - by, 1))); } }
    if (!M.length) return; const g = this.keep(new THREE.CylinderGeometry(0.8, 1.1, 1, 10)), m = this.keep(new THREE.MeshStandardMaterial({ color: this.theme.dark ? '#2a2745' : '#c8b8a8', roughness: 0.8 })); const im = new THREE.InstancedMesh(g, m, M.length); M.forEach((q, i) => im.setMatrixAt(i, q)); im.computeBoundingSphere(); this.group.add(im);
  }
  // ---------- Deko ----------
  private lists: Record<string, THREE.Matrix4[]> = {}; private tints: Record<string, THREE.Color[]> = {};
  private put(k: string, x: number, y: number, z: number, ry = this.rnd() * 6.28, s: number | [number, number, number] = 1, tint?: THREE.Color, rx = 0, rz = 0) { const sc = Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s); (this.lists[k] ??= []).push(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), sc)); if (tint) (this.tints[k] ??= []).push(tint); }
  private free(x: number, z: number, r: number) { for (const o of this.occ) if ((o.x - x) ** 2 + (o.z - z) ** 2 < (o.r + r) ** 2) return false; return true; }
  private scatter(n: number, min: number, max: number, r: number, fn: (x: number, y: number, z: number, d: number) => void, ok?: (y: number, sl: number) => boolean) {
    const t = this.tr; let tries = 0; for (let i = 0; i < n && tries < n * 12; tries++) { const s = this.rnd() * t.L, w = t.wAt(s) + SHOULDER, dd = w + min + Math.pow(this.rnd(), 1.5) * (max - min), sg = this.rnd() < 0.5 ? -1 : 1, p = t.pos(s, sg * dd), { d } = this.d2t(p.x, p.z); if (d < w + min * 0.8 || !this.free(p.x, p.z, r)) continue; const y = this.height(p.x, p.z); if (ok && !ok(y, Math.abs(this.height(p.x + 1.5, p.z) - y) + Math.abs(this.height(p.x, p.z + 1.5) - y))) continue; if (r > 0) this.occ.push({ x: p.x, z: p.z, r }); fn(p.x, y, p.z, d); i++; }
  }
  /** fester Platz neben der Strecke, dem Verlauf zugewandt */
  private side(k: string, at: number, d: number, s = 1, dy = 0, turn = 0) { const t = this.tr, S = typeof at === 'number' ? t.at(at) : 0, w = t.wAt(S) + SHOULDER, p = t.pos(S, d > 0 ? w + d : -w + d), y = this.ti === 1 || this.ti === 3 ? t.sample(t.y, S) : this.height(p.x, p.z); const face = Math.atan2(t.x[Math.floor(S / t.step) % t.n] - p.x, t.z[Math.floor(S / t.step) % t.n] - p.z); this.put(k, p.x, y + dy, p.z, face + turn, s); this.occ.push({ x: p.x, z: p.z, r: 5 * s }); }
  private gate(k: string, at: number, s = 1, dy = 0) { const t = this.tr, S = t.at(at), p = t.pos(S, 0); this.put(k, p.x, t.sample(t.y, S) + dy, p.z, t.yawAt(S) + Math.PI, s); }
  private decorate() {
    const q = this.q, T = this.ti, R = this.rnd, t = this.tr, k = q.density, tint = (h: string, v = 0.08) => { const c = col(h); const f = 1 + (R() - 0.5) * v * 2; return c.multiplyScalar(f); };
    this.gate(T === 2 ? 'daemon' : 'tor', 0.35, 1);
    // Kurventafeln
    for (let i = 0; i < t.n; i += 1) { const s = i * t.step, c = t.curvAt(s); if (Math.abs(c) > 0.024 && i % 7 === 0) { const sg = c > 0 ? 1 : -1, p = t.pos(s, sg * (t.wAt(s) + SHOULDER + 0.75)); this.put('pfeil', p.x, p.y + 0.55, p.z, t.yawAt(s) + Math.PI + (sg > 0 ? -0.35 : 0.35), [sg > 0 ? -1 : 1, 1, 1]); } }
    const gnd = (y: number, sl: number) => y > this.waterY + 1 && sl < 2.2;
    if (T === 0) {
      this.side('haus', 1.5, 9, 1.15); this.side('haus', 3.2, -10, 1.1); this.side('haus', 8.4, 9, 1.1); this.side('haus', 12.5, -9, 1.15); this.side('haus', 15.4, 9, 1); this.side('pagode', 5.6, -22, 1.5); this.side('pagode', 13.7, 26, 1.3); this.side('katze', 17.3, -8, 1.15); this.side('dojo', 6.7, 17, 1.2);
      for (let i = 0; i < 7; i++) this.gate('tor2', 5.0 + i * 0.16); for (let i = 0; i < 5; i++) this.gate('tor2', 14.9 + i * 0.12);
      for (let i = 0; i < 26; i++) { const s = (i / 26) * t.L; if (t.bridge[Math.floor(s / t.step)]) continue; for (const g of [-1, 1]) { const p = t.pos(s, g * (t.wAt(s) + SHOULDER + 1.1)); this.put('laterne', p.x, p.y - 0.2, p.z, t.yawAt(s), 0.95); } }
      for (const a of [16.6, 17.0, 17.4, 0.7, 1.05]) for (const g of [-1, 1]) { const s = t.at(a), p = t.pos(s, g * (t.wAt(s) + SHOULDER + 1.6)); this.put('fans', p.x, p.y - 0.25, p.z, t.yawAt(s) - (g * Math.PI) / 2, 1); }
      this.scatter(Math.round(95 * k), 3.2, 24, 3.2, (x, y, z) => { const c = tint(R() < 0.75 ? '#ffffff' : '#ffe0ee', 0.06), r = R() * 6.28, s = 0.95 + R() * 0.55; this.put('sakura_t', x, y, z, r, s); this.put('sakura_l', x, y, z, r, s, c); this.dark(x, z, 5.5 * s); }, gnd);
      this.scatter(Math.round(70 * k), 14, 80, 3.4, (x, y, z) => { const r = R() * 6.28, s = 1 + R() * 0.8, n = R() < 0.55 ? 'baum' : 'kiefer'; this.put(n + '_t', x, y, z, r, s); this.put(n + '_l', x, y, z, r, s, tint('#ffffff', 0.14)); this.dark(x, z, 5 * s); }, gnd);
      this.scatter(Math.round(26 * k), 3, 26, 2, (x, y, z) => this.put('bambus', x, y - 0.1, z, undefined, 0.9 + R() * 0.5), gnd);
      this.scatter(34, 2.4, 40, 1.4, (x, y, z) => { const s = 0.5 + R() * 1.3; this.put(R() < 0.5 ? 'fels1' : 'fels2', x, y + 0.1, z, undefined, s); });
      if (q.grass) this.scatter(Math.round(5200 * q.grass), 0.3, 17, 0, (x, y, z) => this.put('gras', x, y - 0.04, z, undefined, 0.75 + R() * 0.75, tint(R() < 0.5 ? '#8fdc58' : '#6cc653', 0.12)), gnd);
      this.lampions([[0.9, 9], [16.2, 9]]);
    } else if (T === 2) {
      for (let i = 0; i < 34; i++) { const s = (i / 34) * t.L; if (t.inGap(s) || t.tunnel[Math.floor(s / t.step)]) continue; for (const g of [-1, 1]) { const p = t.pos(s, g * (t.wAt(s) + SHOULDER + 1.1)); this.put('feuer', p.x, p.y - (t.bridge[Math.floor(s / t.step)] ? 0.9 : 0.2), p.z, 0, 0.95); } }
      this.gate('daemon', 9.9, 1.0); this.side('dojo', 6.0, 24, 1.5, 2); this.side('dojo', 13.6, -24, 1.4, 2);
      this.scatter(Math.round(80 * k), 3, 60, 3.4, (x, y, z) => { const s = 0.8 + R() * 1.5; this.put(R() < 0.55 ? 'lava2' : 'zacken', x, y - 0.6, z, undefined, s); this.dark(x, z, 4 * s); }, y => y > this.waterY - 1.5);
      this.scatter(70, 2.6, 50, 1.6, (x, y, z) => this.put('lava1', x, y, z, undefined, 0.5 + R() * 1.2)); this.scatter(44, 2.2, 26, 1.4, (x, y, z) => this.put('kristall', x, y - 0.15, z, undefined, 0.6 + R() * 1.0), y => y > this.waterY + 0.4);
      for (const a of [0.7, 1.05, 18.7]) for (const g of [-1, 1]) { const s = t.at(a), p = t.pos(s, g * (t.wAt(s) + SHOULDER + 1.6)); this.put('fans', p.x, p.y - 0.25, p.z, t.yawAt(s) - (g * Math.PI) / 2, 1); }
    } else if (T === 1) {
      this.city();
      for (let i = 0; i < 40; i++) { const s = (i / 40) * t.L + 4; if (t.tunnel[Math.floor(mod(s, t.L) / t.step)]) continue; const g = i % 2 ? 1 : -1, p = t.pos(s, g * (t.wAt(s) + SHOULDER + 0.25)); this.put('strassenlampe', p.x, p.y, p.z, t.yawAt(s) - (g * Math.PI) / 2, 1); }
      const at = [0.75, 1.6, 2.5, 3.6, 4.7, 5.6, 6.4, 7.4, 8.4, 9.5, 10.5, 11.4, 13.7, 14.7, 15.5, 16.4, 17.3, 18.2, 19.2]; at.forEach((a, i) => { const s = t.at(a), g = i % 2 ? 1 : -1, p = t.pos(s, g * (t.wAt(s) + SHOULDER + 3.6)); this.sign(p.x, p.y - 0.8, p.z, t.yawAt(s) + Math.PI + g * 0.5, i % 10, 1); });
      for (const a of [2.9, 6.9, 10.0, 15.0]) { const p = t.pos(t.at(a), a > 8 ? 16 : -16), m = new THREE.Mesh(props.koi, this.propM); m.position.set(p.x, p.y + 9, p.z); m.scale.setScalar(2.2); m.userData = { a: R() * 6, x: p.x, y: p.y + 9, z: p.z }; this.koi.push(m); this.group.add(m); }
      const sp = t.pos(t.at(3.6), 17); this.put('schuessel', sp.x, sp.y + 1, sp.z, 0.4, 1.7);
      for (const a of [0.55, 0.9, 1.2, 19.3, 19.6]) for (const g of [-1, 1]) { const s = t.at(a), p = t.pos(s, g * (t.wAt(s) + SHOULDER + 1.5)); this.put('fans', p.x, p.y, p.z, t.yawAt(s) - (g * Math.PI) / 2, 1); if (g < 0) { const p2 = t.pos(s + 5, g * (t.wAt(s) + SHOULDER + 1.4)); this.put('automat', p2.x, p2.y, p2.z, t.yawAt(s) - (g * Math.PI) / 2, 1.1); } }
      this.deckPads([0.55, 0.9, 1.2, 19.3, 19.6]);
    } else {
      this.side('dojo', 3.4, 21, 1.6, -6); this.side('insel', 3.4, 21, 2.3, -6.4); this.side('pagode', 6.5, -26, 1.5, -5); this.side('insel', 6.5, -26, 2.0, -5.4); this.side('katze', 12.2, 13, 1.7, -3); this.side('insel', 12.2, 13, 1.5, -3.4); this.side('dojo', 14.6, -24, 1.5, -4); this.side('insel', 14.6, -24, 2.2, -4.4); this.side('katze', 1.7, -12, 1.4, -2); this.side('insel', 1.7, -12, 1.4, -2.3);
      for (let i = 0; i < 26; i++) { const a = R() * 6.28, r = 60 + R() * 210, x = 110 + Math.cos(a) * r, z = -20 + Math.sin(a) * r, d = this.d2t(x, z).d; if (d < 26) continue; const y = 22 + R() * 46, s = 0.8 + R() * 2.2; this.put('insel', x, y, z, undefined, s); for (let j = 0; j < 3; j++) { const n = R() < 0.65 ? 'sakura' : 'kiefer', q1 = R() * 6.28, rr = R() * 3.4 * s, r1 = R() * 6, s1 = 0.8 + R() * 0.7; this.put(n + '_t', x + Math.cos(q1) * rr, y + 0.5 * s, z + Math.sin(q1) * rr, r1, s1); this.put(n + '_l', x + Math.cos(q1) * rr, y + 0.5 * s, z + Math.sin(q1) * rr, r1, s1, tint('#ffffff')); } }
      // Inselchen direkt neben der Strecke mit Kirschbaeumen
      for (let i = 0; i < 30; i++) { const s = (i / 30) * t.L + R() * 10, g = R() < 0.5 ? -1 : 1, p = t.pos(s, g * (t.wAt(s) + SHOULDER + 7 + R() * 5)); if (this.d2t(p.x, p.z).d < 14.5 || !this.free(p.x, p.z, 5)) continue; this.occ.push({ x: p.x, z: p.z, r: 5 }); const y = p.y - 1.5 - R() * 2; this.put('insel', p.x, y, p.z, undefined, 0.62); const r = R() * 6; this.put('sakura_t', p.x, y + 0.35, p.z, r, 1); this.put('sakura_l', p.x, y + 0.35, p.z, r, 1, tint('#ffffff', 0.05)); if (i % 3 === 0) this.put('laterne', p.x + 2, y + 0.3, p.z + 1, 0, 1); }
      for (let i = 0; i < 60; i++) { const a = R() * 6.28, r = 30 + R() * 260, x = 110 + Math.cos(a) * r, z = -20 + Math.sin(a) * r, d = this.d2t(x, z).d; if (d < 22) continue; this.put('wolke', x, 14 + R() * 38, z, undefined, 1.6 + R() * 4); }
      for (let i = 0; i < 6; i++) this.gate('tor2', 4.6 + i * 0.16, 1.02, -0.1); for (let i = 0; i < 6; i++) this.gate('tor2', 10.9 + i * 0.16, 1.02, -0.1); this.gate('tor', 9.35, 1.05);
      for (let i = 0; i < 30; i++) { const s = (i / 30) * t.L; if (t.inGap(s)) continue; for (const g of [-1, 1]) { const p = t.pos(s, g * (t.wAt(s) + SHOULDER + 0.25)); this.put('laterne', p.x, p.y + 0.72, p.z, t.yawAt(s), 0.55); } }
      this.lampions([[0.9, 9], [16.9, 9], [7.2, 9]]);
    }
    this.flush();
    if (this.terrG) this.terrG.attributes.aSh.needsUpdate = true;
  }
  private dark(x: number, z: number, r: number) { if (!this.shade) return; const c = this.cs, i0 = Math.floor((x - r - this.gx) / c), i1 = Math.ceil((x + r - this.gx) / c), j0 = Math.floor((z - r - this.gz) / c), j1 = Math.ceil((z + r - this.gz) / c); for (let j = Math.max(0, j0); j <= Math.min(this.gh - 1, j1); j++) for (let i = Math.max(0, i0); i <= Math.min(this.gw - 1, i1); i++) { const d = Math.hypot(this.gx + i * c - x, this.gz + j * c - z); this.shade[j * this.gw + i] = Math.min(this.shade[j * this.gw + i], 0.45 + 0.55 * smooth(0.25, 1, d / r)); } }
  private lampions(L: [number, number][]) { const t = this.tr; for (const [a, n] of L) for (let i = 0; i < n; i++) { const s = t.at(a) + i * 9, w = t.wAt(s) + SHOULDER, segs = Math.round((w * 2) / 4), p0 = { x: 0, y: 0, z: 0 }; for (let k = 0; k < segs; k++) { const f = (k + 0.5) / segs, d = lerp(-w, w, f); t.pos(s, d, p0); this.put('lampions', p0.x, t.sample(t.y, s) + 6.4 - Math.sin(f * Math.PI) * 0.7, p0.z, t.yawAt(s) + Math.PI, [(w * 2) / segs / 4, 1, 1]); } } }
  private sign(x: number, y: number, z: number, ry: number, cell: number, s: number, frame = true) { if (frame) this.put('tafel', x, y, z, ry, s); (this.signs ??= []).push({ m: new THREE.Matrix4().compose(new THREE.Vector3(x, y + (frame ? 4.75 * s : 0), z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(6.5 * s, 3.25 * s, 1)), c: cell, o: frame ? 0.07 : 0 }); }
  private signs?: { m: THREE.Matrix4; c: number; o: number }[];
  private deckPads(at: number[]) { const t = this.tr, g = this.keep(new THREE.BoxGeometry(4.4, 0.4, 15)), m = this.keep(new THREE.MeshStandardMaterial({ color: '#2f3464', roughness: 0.4 })); for (const a of at) for (const sd of [-1, 1]) { const s = t.at(a) + 2, p = t.pos(s, sd * (t.wAt(s) + SHOULDER + 2.3)), o = new THREE.Mesh(g, m); o.position.set(p.x, p.y - 0.22, p.z); o.rotation.y = t.yawAt(s); o.receiveShadow = true; this.group.add(o); } }
  private city() {
    const t = this.tr, R = this.rnd, M: THREE.Matrix4[] = [], C: number[] = [], cell = 26, x0 = this.gx - 60, z0 = this.gz - 60, nx = Math.ceil((this.gw * this.cs + 120) / cell), nz = Math.ceil((this.gh * this.cs + 120) / cell); let sc = 0;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = Math.floor(x0 / cell) * cell + (i + 0.5) * cell, z = Math.floor(z0 / cell) * cell + (j + 0.5) * cell; let d = 1e9, ry = 0; for (let k = 0; k < t.n; k += 2) { const q = Math.hypot(t.x[k] - x, t.z[k] - z); if (q < d) { d = q; ry = t.y[k]; } }
      if (d > 230 || (d > 120 && R() < 0.35)) continue; const near = d < 24; let w = 13 + R() * 5, dp = 13 + R() * 5, h = near ? Math.max(4, ry - 5 - R() * 4) : 16 + Math.pow(R(), 1.7) * 74 + (d > 90 ? 18 : 0); if (!near && d < 27) { w = 12; dp = 12; }
      if (d < 21.5 && !near) continue; M.push(new THREE.Matrix4().compose(new THREE.Vector3(x, h / 2, z), new THREE.Quaternion(), new THREE.Vector3(w, h, dp))); C.push(R(), near ? 0 : 1);
      if (!near && h > 40 && R() < 0.5) { const h2 = h * (0.15 + R() * 0.2); M.push(new THREE.Matrix4().compose(new THREE.Vector3(x, h + h2 / 2, z), new THREE.Quaternion(), new THREE.Vector3(w * 0.62, h2, dp * 0.62))); C.push(R(), 1); }
      if (!near && d < 60 && sc < 46) { // Leuchtreklame zur Strecke
        let bi = 0, b = 1e9; for (let k = 0; k < t.n; k += 2) { const q = Math.hypot(t.x[k] - x, t.z[k] - z); if (q < b) { b = q; bi = k; } } const ax = t.x[bi] - x, az = t.z[bi] - z, ex = Math.abs(ax) > Math.abs(az), yy = Math.min(h - 4, ry + 3 + R() * 12); if (yy > 6) { const s = 1.5 + R() * 0.5; this.sign(x + (ex ? Math.sign(ax) * (w / 2 + 0.25) : 0), yy, z + (ex ? 0 : Math.sign(az) * (dp / 2 + 0.25)), ex ? (ax > 0 ? Math.PI / 2 : -Math.PI / 2) : az > 0 ? 0 : Math.PI, Math.floor(R() * 10), s, false); sc++; } }
    }
    const g = this.keep(new THREE.BoxGeometry(1, 1, 1)); g.setAttribute('aB', new THREE.InstancedBufferAttribute(new Float32Array(C), 2));
    const m = patch(new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.25 }), { key: 'city', toon: 0.3, rim: 0.4, vertPars: 'attribute vec2 aB; varying vec2 vB; varying vec3 vN2; varying vec3 vS; varying vec3 vL;', vert: 'vB = aB; vN2 = normal; vL = position + 0.5; vS = vec3( length( instanceMatrix[0].xyz ), length( instanceMatrix[1].xyz ), length( instanceMatrix[2].xyz ) );', fragPars: 'varying vec2 vB; varying vec3 vN2; varying vec3 vS; varying vec3 vL; vec3 gW; float hh( vec2 p ){ p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }',
      color: `{ vec3 b = vB.x < 0.3 ? vec3( 0.07, 0.07, 0.16 ) : vB.x < 0.6 ? vec3( 0.11, 0.07, 0.17 ) : vec3( 0.05, 0.09, 0.17 ); gW = vec3( 0.0 ); if ( abs( vN2.y ) < 0.5 ){ float u_ = abs( vN2.x ) > 0.5 ? vL.z * vS.z : vL.x * vS.x; float v_ = vL.y * vS.y; float cw = vB.x < 0.5 ? 1.7 : 2.6, chh = vB.x < 0.25 ? 2.2 : 3.0; vec2 id = floor( vec2( u_ / cw, v_ / chh ) ), f = fract( vec2( u_ / cw, v_ / chh ) ); float fw = fwidth( u_ / cw ); float win = smoothstep( 0.1, 0.16, f.x ) * smoothstep( 0.9, 0.84, f.x ) * smoothstep( 0.25, 0.3, f.y ) * smoothstep( 0.85, 0.8, f.y ); float r = hh( id + vB.x * 77.0 + vN2.xz * 9.0 ); float r2 = hh( id * 1.7 + 5.0 ); vec3 lc = r2 < 0.6 ? vec3( 1.0, 0.78, 0.48 ) : r2 < 0.8 ? vec3( 0.45, 0.9, 1.0 ) : vec3( 1.0, 0.45, 0.8 ); float on = step( 0.58, r ); win = mix( win, 0.35, smoothstep( 0.35, 1.0, fw ) ); gW = lc * win * on * ( 0.55 + 0.8 * r2 ); b = mix( b, vec3( 0.02, 0.03, 0.07 ), win * ( 1.0 - on ) );
          vec3 nc = vB.x < 0.33 ? vec3( 1.0, 0.2, 0.6 ) : vB.x < 0.66 ? vec3( 0.15, 0.85, 1.0 ) : vec3( 1.0, 0.6, 0.15 ); gW += nc * smoothstep( 0.5, 0.2, abs( vS.y - 0.8 - v_ ) ) * 1.8 * step( 0.4, fract( vB.x * 7.3 ) ); float ce = min( u_, ( abs( vN2.x ) > 0.5 ? vS.z : vS.x ) - u_ ); gW += nc * smoothstep( 0.28, 0.1, ce ) * step( 0.72, fract( vB.x * 13.1 ) ) * 1.5; } diffuseColor.rgb = b; }`, frag: 'outgoingLight += gW * 1.15;' });
    // nach Sektoren aufteilen
    const sec: Record<string, number[]> = {}; M.forEach((q, i) => { const e = q.elements; (sec[`${Math.floor(e[12] / 120)},${Math.floor(e[14] / 120)}`] ??= []).push(i); });
    for (const l of Object.values(sec)) { const gg = this.keep(g.clone()); gg.setAttribute('aB', new THREE.InstancedBufferAttribute(Float32Array.from(l.flatMap(i => [C[i * 2], C[i * 2 + 1]])), 2)); const im = new THREE.InstancedMesh(gg, m, l.length); l.forEach((i, n) => im.setMatrixAt(n, M[i])); im.computeBoundingSphere(); this.group.add(im); } this.keep(m);
  }
  private flush() {
    const leafy = /_l$/, S = 90; const shadow = this.q.propShadow;
    this.grassM = patch(new THREE.MeshStandardMaterial({ map: tex.leaf, vertexColors: true, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 1, envMapIntensity: 0.6 }), { key: 'grass', toon: 0.2, rim: 0, wind: 0.16 }); const fx = this.grassM.onBeforeCompile; this.grassM.onBeforeCompile = (s: any, r: any) => { fx.call(this.grassM, s, r); s.vertexShader = s.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n vColor.rgb *= color.rgb;'); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); }; this.keep(this.grassM); this.keep(this.leafM); this.keep(this.propM);
    for (const k in this.lists) { const L = this.lists[k], tn = this.tints[k], sec: Record<string, number[]> = {}, sz = k === 'gras' ? 45 : S; L.forEach((m, i) => { const e = m.elements; (sec[`${Math.floor(e[12] / sz)},${Math.floor(e[14] / sz)}`] ??= []).push(i); }); const g = props[k]; if (!g) { console.warn('fehlt', k); continue; }
      for (const l of Object.values(sec)) { const im = new THREE.InstancedMesh(g, k === 'gras' ? this.grassM : leafy.test(k) ? this.leafM : this.propM, l.length); l.forEach((i, n) => { im.setMatrixAt(n, L[i]); if (tn) im.setColorAt(n, tn[i]); }); im.computeBoundingSphere(); im.castShadow = shadow && k !== 'gras' && !/wolke|insel|lampions|pfeil|feuer|kristall/.test(k); im.receiveShadow = !leafy.test(k) && k !== 'wolke'; im.userData.far = k === 'gras' ? 75 : /laterne|fans|pfeil|automat|feuer|kristall/.test(k) ? 170 : 600; this.lodded.push(im); this.group.add(im); } }
    this.lists = {}; this.tints = {};
    if (this.signs) { const g = this.keep(new THREE.PlaneGeometry(1, 1)), n = this.signs.length; g.setAttribute('aC', new THREE.InstancedBufferAttribute(Float32Array.from(this.signs.map(s => s.c)), 1)); const m = this.keep(new THREE.ShaderMaterial({ fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), map: { value: tex.signs }, uTime: G.uTime }, vertexShader: 'attribute float aC; varying vec2 u; varying float c; \n#include <fog_pars_vertex>\n void main(){ c = aC; float r = floor( aC / 2.0 ); u = vec2( ( uv.x + mod( aC, 2.0 ) ) / 2.0, 1.0 - ( r + 1.0 - uv.y ) / 5.0 ); vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4( position + vec3( 0.0, 0.0, 0.1 ), 1.0 ); gl_Position = projectionMatrix * mvPosition; \n#include <fog_vertex>\n }', fragmentShader: 'uniform sampler2D map; uniform float uTime; varying vec2 u; varying float c; \n#include <fog_pars_fragment>\n void main(){ vec3 k = texture2D( map, u ).rgb; float fl = 1.0 - 0.22 * step( 0.965, fract( sin( floor( uTime * 9.0 ) * 12.9 + c * 7.7 ) * 43758.5 ) ); float sl = 0.94 + 0.06 * sin( u.y * 900.0 ); gl_FragColor = vec4( k * 1.35 * fl * sl, 1.0 ); \n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n#include <fog_fragment>\n }' })); const im = new THREE.InstancedMesh(g, m, n); this.signs.forEach((s, i) => im.setMatrixAt(i, s.m)); im.frustumCulled = false; this.group.add(im); }
  }
  private lodded: THREE.InstancedMesh[] = [];
  private pickups() {
    this.boxes = new THREE.InstancedMesh(props.box, this.propM, this.tr.boxes.length); this.orbs = new THREE.InstancedMesh(props.orb, this.propM, this.tr.orbs.length); for (const o of [this.boxes, this.orbs]) { o.frustumCulled = false; o.castShadow = this.q.shadow > 0; this.group.add(o); } this.boxes.castShadow = false; this.orbs.castShadow = false;
    this.pB = this.tr.boxes.map(b => { const p = this.tr.pos(b.s, b.d); return new THREE.Vector3(p.x, p.y + 1.05, p.z); }); this.pO = this.tr.orbs.map(b => { const p = this.tr.pos(b.s, b.d); return new THREE.Vector3(p.x, p.y + 0.75, p.z); });
  }
  pB: THREE.Vector3[] = []; pO: THREE.Vector3[] = [];
  update(time: number, dt: number, cam: THREE.Vector3, bx: string, ob: string) {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const upd = (im: THREE.InstancedMesh, P: THREE.Vector3[], S: Float32Array, st: string, box: boolean) => { for (let i = 0; i < P.length; i++) { const on = st[i] !== '1'; S[i] += ((on ? 1 : 0) - S[i]) * Math.min(1, dt * (on ? 6 : 22)); const f = P[i].distanceToSquared(cam) < 26000 ? S[i] : 0; e.set(box ? time * 0.7 : 0, time * (box ? 1.1 : 2) + i, box ? 0.4 : 0); q.setFromEuler(e); p.copy(P[i]); p.y += Math.sin(time * 2.4 + i * 0.7) * 0.1; s.setScalar(Math.max(0.0001, f * (box ? 0.95 : 1.05))); m.compose(p, q, s); im.setMatrixAt(i, m); } im.instanceMatrix.needsUpdate = true; };
    upd(this.boxes, this.pB, this.boxS, bx, true); upd(this.orbs, this.pO, this.orbS, ob, false);
    for (const k of this.koi) { const u = k.userData, a = time * 0.25 + u.a; k.position.set(u.x + Math.cos(a) * 9, u.y + Math.sin(a * 2.1) * 1.4, u.z + Math.sin(a) * 9); k.rotation.y = -a; k.rotation.z = Math.sin(time * 1.4 + u.a) * 0.12; k.updateMatrix(); k.updateMatrixWorld(true); }
    for (const l of this.lodded) { const b = l.boundingSphere!; l.visible = b.center.distanceTo(cam) - b.radius < l.userData.far; }
  }
  dispose() { for (const t of this.trash) t.dispose(); this.boxes.dispose(); this.orbs.dispose(); for (const l of this.lodded) l.dispose(); this.group.removeFromParent(); }
}
