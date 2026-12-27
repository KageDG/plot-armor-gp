// Renderer, bloom and grading, plus the material patches (baked light, rim light, dissolve).
import * as T from 'three';
export const SUN = new T.Vector3(-.66, .335, .52).normalize();
export const SUNCOL = new T.Color(1, .70, .42);
export const shared = { uTime: { value: 0 }, uFloorL: { value: null }, uFloorS: { value: null }, uWind: { value: 1 }, uFade: { value: 0 } };
const C = T.ShaderChunk, iD = C.lights_fragment_begin.indexOf('( NUM_DIR_LIGHTS > 0 )'), CALL = 'RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );';
const dirChunk = C.lights_fragment_begin.slice(0, iD) + C.lights_fragment_begin.slice(iD).replace(CALL, 'directLight.color *= kbSun; ' + CALL);
const mapsNoIbl = C.lights_fragment_maps.replace(/irradiance \+= getIBLIrradiance\( geometryNormal \);/, '');
export const LEVELS = {
  low: { pr: 1, msaa: 0, shadow: 768, bloom: 4, grass: .35, fx: .55, point: false, res: 720 },
  medium: { pr: 1.5, msaa: 2, shadow: 1024, bloom: 5, grass: .7, fx: .8, point: true, res: 1000 },
  high: { pr: 2, msaa: 4, shadow: 2048, bloom: 6, grass: 1, fx: 1, point: true, res: 1500 },
};
// whatever stands between the camera and the hero is dithered away
export const FADE = 'if (uFade > 0. && vWy > .42) { float kf = smoothstep(uFade, uFade * .82, vViewPosition.z), dz = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); if (kf > dz) discard; }\n';
// static geometry: indirect light and sun visibility were baked in Blender, moving things still cast real shadows on it
export function litStatic(m, floor) {
  m.vertexColors = !floor; m.envMapIntensity = floor ? .75 : .55;
  m.onBeforeCompile = s => {
    s.uniforms.uFloorL = shared.uFloorL; s.uniforms.uFloorS = shared.uFloorS; s.uniforms.uFade = shared.uFade;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vPl; varying float vWy;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvec3 kbW = (modelMatrix * vec4(position, 1.)).xyz; vPl = vec2(kbW.x, -kbW.z) / 36. + .5; vWy = kbW.y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + 'varying vec2 vPl; varying float vWy; uniform float uFade; uniform sampler2D uFloorL, uFloorS;')
      .replace('#include <clipping_planes_fragment>', floor ? '' : FADE).replace('#include <color_fragment>', '')
      .replace('#include <lights_fragment_begin>', (floor ? 'vec3 kbL = texture2D(uFloorL, vPl).rgb; float kbSun = texture2D(uFloorS, vPl).r;' : 'vec3 kbL = vColor.rgb; float kbSun = vColor.a;') + '\n' + dirChunk)
      .replace('#include <lights_fragment_maps>', (floor ? 'reflectedLight.directSpecular *= .42;\n' : '') + 'irradiance += kbL * kbL * 2. * PI;\n' + mapsNoIbl);
  }; m.customProgramCacheKey = () => 'st' + !!floor; return m;
}
// characters: rim light, hit flash, dissolve and the sun mask of the place they stand on
export function litActor(m, { rim = 1, skin = false, flame = false } = {}) {
  const u = m.userData.u = { uRim: { value: new T.Color(1.0, .62, .38).multiplyScalar(rim) }, uFlash: { value: new T.Vector4(1, 1, 1, 0) }, uCut: { value: 0 }, uCutC: { value: new T.Color(3.2, 1.3, 4.5) }, uSunV: { value: 1 }, uGlow: { value: new T.Vector4(0, 0, 0, 0) } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u); s.uniforms.uTime = shared.uTime;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOb;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOb = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vOb; uniform vec3 uRim, uCutC; uniform vec4 uFlash, uGlow; uniform float uCut, uSunV, uTime;
float kh(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float kn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(kh(i),kh(i+vec3(1,0,0)),f.x),mix(kh(i+vec3(0,1,0)),kh(i+vec3(1,1,0)),f.x),f.y),mix(mix(kh(i+vec3(0,0,1)),kh(i+vec3(1,0,1)),f.x),mix(kh(i+vec3(0,1,1)),kh(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nfloat kcut = 1.; if (uCut > 0.) { kcut = kn(vOb * 9.) * .7 + kn(vOb * 21.) * .3 - uCut * 1.08 + .04; if (kcut < 0.) discard; }')
      .replace('#include <lights_fragment_begin>', 'float kbSun = uSunV;\n' + dirChunk)
      .replace('#include <opaque_fragment>', `
{ vec3 V = normalize(vViewPosition); float nv = saturate(dot(normal, V)); vec3 Lv = normalize((viewMatrix * vec4(${SUN.x.toFixed(4)}, ${SUN.y.toFixed(4)}, ${SUN.z.toFixed(4)}, 0.)).xyz);
  float back = .35 + .65 * saturate(dot(normal, Lv) * .7 + .45); float up = saturate((viewMatrix * vec4(0., 1., 0., 0.)).xyz.y * normal.y * .5 + .6);
  float r = pow(1. - nv, 3.2); outgoingLight += uRim * r * back * up * (.55 + .45 * uSunV) * (.35 + diffuseColor.rgb * 1.6);
  ${skin ? 'outgoingLight += diffuseColor.rgb * vec3(.16, .055, .035) * (.4 + .6 * uSunV) * (1. - .6 * nv * nv);' : ''}
  outgoingLight += uGlow.rgb * uGlow.a * (r * 1.7 + .10); outgoingLight = mix(outgoingLight, uFlash.rgb * (1.2 + 1.2 * r), uFlash.a);
  if (uCut > 0.) outgoingLight += uCutC * smoothstep(.09, .0, kcut); }
#include <opaque_fragment>`);
  }; m.customProgramCacheKey = () => 'ac' + skin; return m;
}
const FS = `varying vec2 v; void main(){ v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`;
export class Gfx {
  constructor(canvas, level) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }); r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.LinearSRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = true; r.info.autoReset = false;
    this.tri = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)), null); this.tri.frustumCulled = false; this.qs = new T.Scene(); this.qs.add(this.tri); this.qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const M = (fs, u) => new T.ShaderMaterial({ vertexShader: FS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false });
    this.mDown = M(`varying vec2 v; uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c = min(texture2D(t, v + o * px).rgb, vec3(24.)); return c; }
void main(){ vec3 a = s(vec2(-1.)), b = s(vec2(1., -1.)), c = s(vec2(-1., 1.)), d = s(vec2(1.)), e = s(vec2(0.)); vec3 o;
 if (first > .5) { float A = 1./(1.+max(a.r,max(a.g,a.b))), B = 1./(1.+max(b.r,max(b.g,b.b))), Cc = 1./(1.+max(c.r,max(c.g,c.b))), D = 1./(1.+max(d.r,max(d.g,d.b))); o = (a*A+b*B+c*Cc+d*D)/(A+B+Cc+D); float l = max(o.r, max(o.g, o.b)); o *= smoothstep(.85, 2.1, l); }
 else o = (a+b+c+d) * .2 + e * .2; gl_FragColor = vec4(o, 1.); }`, { t: { value: null }, px: { value: new T.Vector2() }, first: { value: 0 } });
    this.mUp = M(`varying vec2 v; uniform sampler2D t, h; uniform vec2 px; uniform float k; void main(){ vec3 o = texture2D(t, v).rgb * 4.; o += (texture2D(t, v + vec2(px.x, 0.)).rgb + texture2D(t, v - vec2(px.x, 0.)).rgb + texture2D(t, v + vec2(0., px.y)).rgb + texture2D(t, v - vec2(0., px.y)).rgb) * 2.; o += texture2D(t, v + px).rgb + texture2D(t, v - px).rgb + texture2D(t, v + vec2(px.x, -px.y)).rgb + texture2D(t, v + vec2(-px.x, px.y)).rgb; gl_FragColor = vec4(texture2D(h, v).rgb + o / 16. * k, 1.); }`, { t: { value: null }, h: { value: null }, px: { value: new T.Vector2() }, k: { value: 1 } });
    this.u = { t: { value: null }, b: { value: null }, asp: { value: 1 }, blur: { value: 0 }, ctr: { value: new T.Vector2(.5, .5) }, flash: { value: new T.Vector4(1, 1, 1, 0) }, sat: { value: 1 }, vig: { value: 1 }, hurt: { value: 0 }, expo: { value: 1.2 }, time: { value: 0 }, dim: { value: 0 } };
    this.mOut = M(`varying vec2 v; uniform sampler2D t, b; uniform float asp, blur, sat, vig, hurt, expo, time, dim; uniform vec2 ctr; uniform vec4 flash;
vec3 aces(vec3 x){ const mat3 A = mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777), B = mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x = A * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .4329510) + .238081); return clamp(B * x, 0., 1.); }
void main(){ vec2 d = v - ctr; vec3 c;
 if (blur > .002) { c = vec3(0.); float w = 0.; for (int i = 0; i < 8; i++) { float f = float(i) / 7.; vec2 o = d * f * blur; c += vec3(texture2D(t, v - o * 1.06).r, texture2D(t, v - o).g, texture2D(t, v - o * .94).b); w += 1.; } c /= w; } else c = texture2D(t, v).rgb;
 c += texture2D(b, v).rgb * .115; c *= expo; vec2 q = d * vec2(asp, 1.) / max(1., asp * .62); c *= 1. - vig * .34 * smoothstep(.32, 1.05, length(q));
 c = aces(c); float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, sat * 1.10); c = mix(c, c * c * (3. - 2. * c), .22); c += (vec3(.030, .012, .055)) * (1. - l) * (1. - l) * .55;
 c = mix(c, vec3(.75, .04, .08), hurt * smoothstep(.25, .95, length(q)) * .55); c = mix(c, flash.rgb, flash.a); c *= 1. - dim; c = pow(max(c, 0.), vec3(1. / 2.2)); c += (fract(sin(dot(gl_FragCoord.xy + time, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.; gl_FragColor = vec4(c, 1.); }`, this.u);
    this.scale = 1; this.setLevel(level);
  }
  setLevel(n) { this.level = n; this.q = LEVELS[n]; this.scale = 1; this.resize(true); }
  resize(force) {
    const w = innerWidth, h = innerHeight, q = this.q; let pr = Math.min(devicePixelRatio || 1, q.pr) * this.scale; const mn = Math.min(w, h) * pr; if (mn > q.res) pr *= q.res / mn; const W = Math.max(2, Math.round(w * pr)), H = Math.max(2, Math.round(h * pr)); if (!force && W === this.W && H === this.H) return; this.W = W; this.H = H;
    this.r.setPixelRatio(1); this.r.setSize(W, H, false); this.rt?.dispose(); this.mip?.forEach(m => { m.d.dispose(); m.u.dispose(); });
    this.rt = new T.WebGLRenderTarget(W, H, { type: T.HalfFloatType, samples: q.msaa, depthBuffer: true }); this.mip = []; let a = W, b = H; for (let i = 0; i < q.bloom; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); const o = { type: T.HalfFloatType, depthBuffer: false }; this.mip.push({ w: a, h: b, d: new T.WebGLRenderTarget(a, b, o), u: new T.WebGLRenderTarget(a, b, o) }); } this.u.asp.value = W / H;
  }
  pass(m, rt) { this.tri.material = m; this.r.setRenderTarget(rt); this.r.render(this.qs, this.qc); }
  render(scene, cam) {
    const r = this.r; r.info.reset(); r.setRenderTarget(this.rt); r.render(scene, cam); const sh = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; let src = this.rt.texture, w = this.W, h = this.H;
    this.mip.forEach((m, i) => { this.mDown.uniforms.t.value = src; this.mDown.uniforms.px.value.set(1 / w, 1 / h); this.mDown.uniforms.first.value = i ? 0 : 1; this.pass(this.mDown, m.d); src = m.d.texture; w = m.w; h = m.h; });
    let up = this.mip[this.mip.length - 1].d; for (let i = this.mip.length - 2; i >= 0; i--) { const m = this.mip[i], n = this.mip[i + 1]; this.mUp.uniforms.t.value = up.texture; this.mUp.uniforms.h.value = m.d.texture; this.mUp.uniforms.px.value.set(1 / n.w, 1 / n.h); this.pass(this.mUp, m.u); up = m.u; }
    this.u.t.value = this.rt.texture; this.u.b.value = up.texture; this.pass(this.mOut, null); r.shadowMap.autoUpdate = sh;
  }
}
