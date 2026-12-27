// Renderer, Licht, Schatten, Nachbearbeitung und dynamische Auflösung.
import * as THREE from 'three';
import { clamp, damp } from '../../shared/math.ts';
import { G } from './materials.ts';
import { tex } from './assets.ts';
import { QUALITY, markSlow, type Quality } from './quality.ts';
import { col, THEMES, type Theme } from './themes.ts';
import { buildSky } from './sky.ts';
const VS = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }';
export class Stage {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(70, 1, 0.3, 900); sun = new THREE.DirectionalLight(); hemi = new THREE.HemisphereLight(); q: Quality; theme: Theme = THEMES[0];
  private sky?: ReturnType<typeof buildSky>; private rt?: THREE.WebGLRenderTarget; private b: THREE.WebGLRenderTarget[] = []; private fs = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); private fsS = new THREE.Scene(); private fsC = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private down: THREE.ShaderMaterial; private up: THREE.ShaderMaterial; private fin: THREE.ShaderMaterial; w = 1; h = 1; scale = 1; private ft = 16; private adj = 0; private slow = 0; fx = { speed: 0, bw: 0, flash: 0, flashC: new THREE.Color('#fff'), aura: 0, auraC: new THREE.Color('#fff') }; auto = true;
  constructor(public canvas: HTMLCanvasElement, qi: number) {
    this.q = QUALITY[qi]; this.r = new THREE.WebGLRenderer({ canvas, antialias: !this.q.post, powerPreference: 'high-performance', stencil: false, preserveDrawingBuffer: location.search.includes('shot') });
    this.r.toneMapping = THREE.NeutralToneMapping; this.r.shadowMap.enabled = this.q.shadow > 0; this.r.shadowMap.type = THREE.PCFShadowMap; this.r.info.autoReset = false;
    this.sun.castShadow = this.q.shadow > 0; const s = this.sun.shadow; s.mapSize.set(this.q.shadow || 256, this.q.shadow || 256); s.camera.near = 1; s.camera.far = 220; const e = 34; s.camera.left = -e; s.camera.right = e; s.camera.top = e; s.camera.bottom = -e; s.bias = -0.0006; s.normalBias = 0.05; s.radius = 2.2;
    this.scene.add(this.sun, this.sun.target, this.hemi); this.fs.frustumCulled = false; this.fsS.add(this.fs);
    const mk = (fs: string, un: any) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: un, depthTest: false, depthWrite: false, toneMapped: false });
    this.down = mk('varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float th; void main(){ vec3 c = texture2D( t, u ).rgb * 4.0; c += texture2D( t, u + px ).rgb + texture2D( t, u - px ).rgb + texture2D( t, u + vec2( px.x, -px.y ) ).rgb + texture2D( t, u - vec2( px.x, -px.y ) ).rgb; c /= 8.0; if ( th > 0.0 ){ c = min( c, vec3( 6.0 ) ); float l = max( c.r, max( c.g, c.b ) ); c *= smoothstep( th, th + 0.7, l ); } gl_FragColor = vec4( c, 1.0 ); }', { t: { value: null }, px: { value: new THREE.Vector2() }, th: { value: 0 } });
    this.up = mk('varying vec2 u; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D( t, u + vec2( px.x, 0.0 ) * 2.0 ).rgb + texture2D( t, u - vec2( px.x, 0.0 ) * 2.0 ).rgb + texture2D( t, u + vec2( 0.0, px.y ) * 2.0 ).rgb + texture2D( t, u - vec2( 0.0, px.y ) * 2.0 ).rgb; c += 2.0 * ( texture2D( t, u + px ).rgb + texture2D( t, u - px ).rgb + texture2D( t, u + vec2( px.x, -px.y ) ).rgb + texture2D( t, u - vec2( px.x, -px.y ) ).rgb ); gl_FragColor = vec4( c / 12.0, 1.0 ); }', { t: { value: null }, px: { value: new THREE.Vector2() } }); this.up.blending = THREE.AdditiveBlending; this.up.transparent = true;
    this.fin = mk(`varying vec2 u; uniform sampler2D t, bl; uniform float bs, sp, bw, fl, asp, time, sat, au; uniform vec3 tint, fc, ac; uniform vec3 sunP; uniform vec3 sunC; float h( float n ){ return fract( sin( n * 127.1 ) * 43758.5453 ); }
      void main(){ vec2 c0 = vec2( 0.5, 0.56 ), d = u - c0; vec2 da = d * vec2( asp, 1.0 ); float r = length( da ); vec3 c;
      if ( sp > 0.02 ){ c = vec3( 0.0 ); float k = sp * 0.045 * smoothstep( 0.1, 0.6, r ); for ( int i = 0; i < 6; i++ ) c += texture2D( t, u - d * k * float( i ) / 5.0 ).rgb; c /= 6.0; } else c = texture2D( t, u ).rgb;
      c += texture2D( bl, u ).rgb * bs; if ( sunP.z > 0.0 ){ vec2 sd = ( u - sunP.xy ) * vec2( asp, 1.0 ); c += sunC * ( exp( -length( sd ) * 3.2 ) * 0.22 ) * sunP.z; }
      gl_FragColor = vec4( c, 1.0 ); 
#include <tonemapping_fragment>
      c = gl_FragColor.rgb; float l = dot( c, vec3( 0.299, 0.587, 0.114 ) ); c = mix( vec3( l ), c, sat ) * tint; c = mix( c, c * c * ( 3.0 - 2.0 * c ), 0.18 );
      if ( sp > 0.05 ){ float a = atan( da.y, da.x ) * 26.0; float id = floor( a ), f = fract( a ); float n = h( id + floor( time * 14.0 ) * 7.0 ); float ln = smoothstep( 0.5, 0.0, abs( f - 0.5 ) * ( 1.2 + n * 3.0 ) ) * step( 0.62, n ) * smoothstep( 0.24 + n * 0.22, 0.75, r ); c = mix( c, vec3( 1.0 ), ln * sp * 0.6 ); }
      if ( au > 0.01 ){ float e = smoothstep( 0.28, 0.62, abs( d.x ) * 1.1 + abs( d.y ) * 0.2 + 0.05 * sin( u.y * 30.0 - time * 14.0 ) ); c += ac * e * au * 0.55; }
      c *= 1.0 - 0.32 * smoothstep( 0.35, 1.05, length( d * vec2( 1.05, 1.0 ) ) * 1.25 ); if ( bw > 0.01 ){ vec2 q = floor( gl_FragCoord.xy / 3.0 ); float g = l + ( mod( q.x + q.y, 2.0 ) - 0.5 ) * 0.10; vec3 m = vec3( smoothstep( 0.22, 0.62, g ) * 0.92 + 0.05 ); c = mix( c, m, bw ); } c = mix( c, fc, fl ); gl_FragColor = vec4( c, 1.0 ); 
#include <colorspace_fragment>
      }`, { t: { value: null }, bl: { value: null }, bs: { value: 0.6 }, sp: { value: 0 }, bw: { value: 0 }, fl: { value: 0 }, fc: { value: this.fx.flashC }, au: { value: 0 }, ac: { value: this.fx.auraC }, asp: { value: 1 }, time: G.uTime, sat: { value: 1.1 }, tint: { value: new THREE.Vector3(1, 1, 1) }, sunP: { value: new THREE.Vector3() }, sunC: { value: new THREE.Color() } }); this.fin.toneMapped = true;
    this.resize();
  }
  setTheme(i: number) {
    const T = (this.theme = THEMES[i]); this.sky?.dispose(); this.sky = buildSky(this.r, T, this.q.sky); this.scene.background = this.sky.bg; this.scene.environment = this.sky.env; this.scene.environmentIntensity = T.env;
    this.scene.fog = new THREE.Fog(col(T.fog), T.near, T.far); this.sun.color = col(T.sunCol); this.sun.intensity = T.sunInt; this.hemi.color = col(T.hemiSky); this.hemi.groundColor = col(T.hemiGround); this.hemi.intensity = T.hemiInt; this.r.toneMappingExposure = T.exposure;
    G.uSun.value.set(...T.sun).normalize(); G.uRim.value = col(T.rim); G.uRimS.value = T.rimS; G.uFill.value = T.dark ? 0.2 : 0.1; G.uNoise.value = tex.noise; const f = this.fin.uniforms; f.bs.value = T.bloom; f.sat.value = T.sat; f.tint.value.set(...T.tint); f.sunC.value = col(T.glow);
  }
  resize() {
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, this.q.dpr) * this.scale; this.w = w; this.h = h; this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.fin.uniforms.asp.value = w / h;
    if (!this.q.post) return; const W = Math.max(2, Math.round(w * dpr)), H = Math.max(2, Math.round(h * dpr)); this.rt?.dispose(); this.b.forEach(b => b.dispose()); this.rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: this.q.msaa, depthBuffer: true }); this.b = []; for (let i = 0, x = W >> 1, y = H >> 1; i < 5 && x > 8 && y > 8; i++, x >>= 1, y >>= 1) this.b.push(new THREE.WebGLRenderTarget(x, y, { type: THREE.HalfFloatType, depthBuffer: false }));
  }
  private pass(m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null) { this.fs.material = m; this.r.setRenderTarget(to); this.r.render(this.fsS, this.fsC); }
  /** Schattenkamera folgt dem Spieler in Texel-Schritten (kein Flimmern) */
  follow(p: THREE.Vector3, f: THREE.Vector3) { const c = p.clone().addScaledVector(f, 20), st = 68 / (this.q.shadow || 512); const d = G.uSun.value; c.x = Math.round(c.x / st) * st; c.z = Math.round(c.z / st) * st; this.sun.target.position.copy(c); this.sun.position.copy(c).addScaledVector(d, 110); this.sun.target.updateMatrixWorld(); }
  render(dt: number) {
    const r = this.r, f = this.fin.uniforms; r.info.reset();
    if (this.q.post && this.rt) {
      r.setRenderTarget(this.rt); r.render(this.scene, this.cam); const ac = r.autoClear; let src: THREE.Texture = this.rt.texture, sw = this.rt.width, sh = this.rt.height;
      this.b.forEach((b, i) => { this.down.uniforms.t.value = src; this.down.uniforms.px.value.set(1 / sw, 1 / sh); this.down.uniforms.th.value = i === 0 ? 1.02 : 0; this.pass(this.down, b); src = b.texture; sw = b.width; sh = b.height; });
      r.autoClear = false; for (let i = this.b.length - 1; i > 0; i--) { this.up.uniforms.t.value = this.b[i].texture; this.up.uniforms.px.value.set(0.5 / this.b[i].width, 0.5 / this.b[i].height); this.pass(this.up, this.b[i - 1]); } r.autoClear = ac;
      f.t.value = this.rt.texture; f.bl.value = this.b[0].texture; f.bs.value = this.theme.bloom * 0.42; f.sp.value = this.fx.speed; f.bw.value = this.fx.bw; f.fl.value = this.fx.flash; f.au.value = this.fx.aura;
      const s = G.uSun.value.clone().multiplyScalar(500).add(this.cam.position).project(this.cam), dir = new THREE.Vector3(); this.cam.getWorldDirection(dir); f.sunP.value.set(s.x * 0.5 + 0.5, s.y * 0.5 + 0.5, clamp(dir.dot(G.uSun.value) * 1.4 - 0.1, 0, 1)); this.pass(this.fin, null);
    } else { r.setRenderTarget(null); r.render(this.scene, this.cam); }
    // Auflösung automatisch an die Bildrate anpassen
    // Nur mit Fokus messen: Hintergrundfenster drosselt der Browser, das sagt nichts über das Gerät
    if (this.auto && document.hasFocus() && dt > 0 && dt < 0.2) { this.ft = damp(this.ft, dt * 1000, 1.2, dt); this.adj += dt; if (this.adj > 1.6) { this.adj = 0; if (this.ft > 21 && this.scale > 0.55) { this.scale = Math.max(0.55, this.scale - 0.1); this.resize(); this.ft = 17; } else if (this.ft > 27 && this.scale <= 0.56 && ++this.slow === 4) markSlow(); else if (this.ft < 14 && this.scale < 1 && this.ft > 0) { this.scale = Math.min(1, this.scale + 0.05); this.resize(); } } }
  }
}
