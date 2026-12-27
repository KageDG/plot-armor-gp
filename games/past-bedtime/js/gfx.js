// The renderer: one surface shader for everything solid, baked room light, live key light with one big shadow map, and a camera-like finish
// (depth of field, bloom, film curve). three.js only manages buffers and matrices.
import * as T from '../lib/three.js';
import { clamp } from './util.js';
export const U = { // shared by every material
  uTime: { value: 0 }, uKeyDir: { value: new T.Vector3(.4, .8, .3) }, uKey: { value: new T.Color() }, uShadowM: { value: new T.Matrix4() }, uShadow: { value: null }, uShadowPx: { value: 1 / 2048 }, uEnv: { value: null }, uSH: { value: Array.from({ length: 9 }, () => new T.Vector3()) }, uProbe: { value: null }, uRoom: { value: new T.Vector4(150, 141, 150, 17) },
  uAmb: { value: 1 }, uLM: { value: null }, uLMs: { value: 1 }, uFoot: { value: null }, uScr: { value: null }, uHaze: { value: new T.Vector4(.1, .1, .2, 0) }, uHeadP: { value: new T.Vector3() }, uHeadD: { value: new T.Vector3(0, 0, -1) }, uHead: { value: new T.Color(0, 0, 0) }, uGlowP: { value: new T.Vector3() }, uGlow: { value: new T.Color(0, 0, 0) }, uWarp: { value: 0 },
};
const COMMON = /* glsl */`
#define PI 3.14159265
vec3 toLin(vec3 c) { return c * (c * (c * .305306011 + .682171111) + .012522878); }`;
const VERT = /* glsl */`
attribute vec4 acol; attribute vec4 amat;
#if defined(LM) || defined(ROAD)
attribute vec2 auv; varying vec2 vUv;
#endif
#ifdef USE_INSTANCING
attribute vec4 itint; varying vec4 vTint;
#endif
varying vec3 vW, vN, vO; varying vec4 vC, vM; varying vec3 vSh; uniform mat4 uShadowM; uniform float uTime; uniform vec4 uBend;
void main() {
  vec3 p = position, n = normal; vO = p; mat4 M = modelMatrix;
#ifdef USE_INSTANCING
  M = modelMatrix * instanceMatrix; vTint = itint;
#endif
#ifdef WIND
  vec3 b = (M * vec4(0., 0., 0., 1.)).xyz; float g = p.y * p.y * .0055; p.x += (sin(uTime * 1.3 + b.x * .06 + b.z * .04) * .7 + sin(uTime * 3.1 + b.x * .3) * .25) * g; p.z += cos(uTime * 1.1 + b.z * .07) * .5 * g;
  vec2 dq = b.xz - uBend.xy; float push = uBend.z * max(0., 1. - length(dq) / 16.); p.xz += normalize(dq + .001) * push * p.y * .35; p.y -= push * p.y * .12;
#endif
#ifdef WOBBLE
  p.xz *= 1. + uBend.x * .16 * smoothstep(0., 1.2, p.y); p.y *= 1. - uBend.x * .55 + .04 * sin(uTime * 5. + p.x * .8); p.x += .05 * sin(uTime * 4. + p.z) * p.y;
#endif
  vec4 w = M * vec4(p, 1.); vW = w.xyz; mat3 m = mat3(M); vN = m * (n / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2]))); vC = acol; vM = amat;
#if defined(LM) || defined(ROAD)
  vUv = auv;
#endif
  vSh = (uShadowM * vec4(w.xyz + normalize(vN) * .22, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * w;
}`;
export const LIGHT = COMMON + /* glsl */`
uniform vec3 uKeyDir, uKey, uSH[9]; uniform sampler2D uEnv, uProbe; uniform highp sampler2DShadow uShadow; uniform float uShadowPx, uAmb; uniform vec4 uRoom, uHaze; uniform vec3 uHeadP, uHeadD, uHead, uGlowP, uGlow;
vec3 sh(vec3 n) { return max(vec3(0.), uSH[0] * .282095 + (uSH[1] * n.y + uSH[2] * n.z + uSH[3] * n.x) * .488603 + (uSH[4] * n.x * n.y + uSH[5] * n.y * n.z + uSH[7] * n.x * n.z) * 1.092548 + uSH[6] * .315392 * (3. * n.y * n.y - 1.) + uSH[8] * .546274 * (n.x * n.x - n.z * n.z)); }
vec3 env(vec3 p, vec3 r, float rough) {
#ifdef BOX
  vec3 lo = vec3(-uRoom.x, 0., -uRoom.z), hi = uRoom.xyz, t = max((hi - p) / r, (lo - p) / r); float k = min(min(t.x, t.y), t.z); r = normalize(mix(r * uRoom.x, p + r * max(k, 1.) - vec3(0., uRoom.w, 0.), 1. - rough * .5));
#endif
  vec2 uv = vec2(atan(r.x, -r.z) * .15915494 + .5, acos(clamp(r.y, -1., 1.)) * .31830989); return textureLod(uEnv, uv, rough * 5.).rgb * uAmb;
}
float shadow(vec3 s) {
  if (s.x < 0. || s.x > 1. || s.y < 0. || s.y > 1. || s.z > 1.) return 1.; float a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.283, q = 0.; vec2 e = vec2(cos(a), sin(a)) * uShadowPx * 1.7;
  q += texture(uShadow, s); q += texture(uShadow, vec3(s.xy + e, s.z)); q += texture(uShadow, vec3(s.xy - e, s.z)); q += texture(uShadow, vec3(s.xy + vec2(-e.y, e.x), s.z)); q += texture(uShadow, vec3(s.xy + vec2(e.y, -e.x), s.z)); return q * .2;
}
vec2 brdf(float r, float nv) { vec4 q = r * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float a = min(q.x * q.x, exp2(-9.28 * nv)) * q.x + q.y; return vec2(-1.04, 1.04) * a + q.zw; }
float ggx(float nh, float a) { float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (PI * d * d); }
vec3 probe(vec3 p) { vec3 q = texture(uProbe, clamp(p.xz / (uRoom.xz * 2.) + .5, 0., 1.)).rgb; return q * q * 4.; }`;
const FRAG = LIGHT + /* glsl */`
varying vec3 vW, vN, vO; varying vec4 vC, vM; varying vec3 vSh; uniform sampler2D uScr; uniform vec4 uTint; uniform float uTime;
#ifdef LM
uniform sampler2D uLM; uniform float uLMs; varying vec2 vUv;
#endif
#ifdef ROAD
varying vec2 vUv; uniform vec3 uBand;
#endif
#ifdef TILE
uniform sampler2D uTc, uTn; uniform vec4 uTile;
#endif
#ifdef FOOT
uniform sampler2D uFoot;
#endif
#ifdef USE_INSTANCING
varying vec4 vTint;
#endif
#ifdef CAR
uniform float uGhost; uniform vec3 uRim;
#endif
void main() {
  vec3 N = normalize(vN), Vv = cameraPosition - vW; float dist = length(Vv); vec3 V = Vv / dist, base = toLin(vC.rgb); if (!gl_FrontFacing) N = -N; float ao = vC.a, rough = vM.x, metal = vM.y, cs = vM.z, glow = vM.w;
#ifdef USE_INSTANCING
  base *= vTint.rgb; glow = max(glow, vTint.a);
#endif
  base *= uTint.rgb; float coat = cs < .5 ? cs / .49 : 0., soft = cs >= .5 ? (cs - .5) * 2. : 0.;
#ifdef CAR
  if (uGhost > .01) { float f = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))); if (f < uGhost * .55) discard; }
#endif
#ifdef TILE
  vec3 an = abs(N); vec2 tuv = an.y > .6 ? vW.xz : an.x > .6 ? vec2(vW.z, -vW.y) : vec2(vW.x, -vW.y); tuv *= uTile.x; vec3 tn = texture(uTn, tuv).rgb; vec3 tc = toLin(texture(uTc, tuv).rgb); base = uTile.y > .5 ? base * tc * uTile.z : tc * uTile.z; rough = clamp(tn.b * uTile.w, .06, 1.);
  vec3 tx = an.x > .6 ? vec3(0., 0., 1.) : vec3(1., 0., 0.), ty = an.y > .6 ? vec3(0., 0., 1.) : vec3(0., -1., 0.); vec2 nn = (tn.rg * 2. - 1.) * smoothstep(170., 20., dist); N = normalize(N + tx * nn.x + ty * -nn.y); coat = 0.; soft = 0.; ao = 1.; glow = 0.;
#else
  { vec3 an = abs(vN); vec2 q = an.y > an.x && an.y > an.z ? vO.xz : an.x > an.z ? vO.zy : vO.xy; vec4 s = texture(uScr, q * .085); rough = clamp(rough + (s.b - .42) * .34 * (1. - metal * .4), .04, 1.); base *= .93 + s.b * .16; }
#endif
#ifdef ROAD
  if (abs(vUv.x) < 4.78 && N.y * N.y + 1. > 0. && vC.a > -1.) { float d = vUv.x, s = vUv.y, ad = abs(d), fw = fwidth(d) + .004, fd = smoothstep(70., 12., dist); vec3 dx = normalize(dFdx(vW) * dFdy(vUv.y) - dFdy(vW) * dFdx(vUv.y)); dx *= sign(dot(dx, dFdx(vW) * dFdx(vUv.x) + dFdy(vW) * dFdy(vUv.x)) + 1e-6);
    float print_ = step(.93, min(vC.r, min(vC.g, vC.b))), band = smoothstep(3.72 - fw, 3.72 + fw, ad), line_ = smoothstep(.055 + fw, .055 - fw * .2, abs(ad - 3.6)); base = mix(base, uBand, band * .85 * (1. - print_)); base = mix(base, vec3(.92, .86, .74), line_ * .9);
    vec2 q = vec2(d + s, s - d) * 1.15; vec2 cell = abs(fract(q) - .5); float dm = smoothstep(.40, .28, max(cell.x, cell.y)); float gr = band * fd * smoothstep(.12, .03, fw); N = normalize(N + dx * gr * .45 * dm * sign(fract(q.x) - .5)); base *= 1. - gr * .22 * (1. - dm);
    float rib = sin(d * 5.2360) , rw = (1. - band) * fd; N = normalize(N + dx * rw * .10 * smoothstep(.86, 1., abs(rib)) * sign(cos(d * 5.2360)));
    vec4 m1 = texture(uScr, vec2(d * .11, s * .0045)), m2 = texture(uScr, vec2(d * .31 + .37, s * .021)); float mark = smoothstep(.42, .72, m1.b) * smoothstep(3.4, 1.2, abs(ad - 1.3)) * .55 + smoothstep(.55, .8, m2.b) * .25; base *= 1. - mark * .42 * (1. - print_ * .6); rough = clamp(rough + mark * .22 + band * .12, .05, 1.); soft = 0.; }
#endif
  float nv = clamp(dot(N, V), .001, 1.), nl = dot(N, uKeyDir), sh_ = nl > -.45 ? shadow(vSh) : 0.; vec3 dif = base * (1. - metal), F0 = mix(vec3(.04), base, metal), col = vec3(0.), H = normalize(V + uKeyDir);
#ifdef LM
  vec3 lm = texture(uLM, vUv).rgb; vec3 amb = lm * lm * 4. * uLMs * uAmb;
#else
  vec3 amb = sh(N) * probe(vW) * uAmb * ao;
#endif
#ifdef FOOT
  float ft = texture(uFoot, vW.xz / 300. + .5).r; amb *= 1. - ft * .72;
#endif
  float lit = max(nl, 0.) * sh_; vec3 D = amb + uKey * lit; if (soft > 0.) { float wr = clamp((nl + .55) / 1.55, 0., 1.); D += soft * uKey * (mix(sh_, 1., .25) * (wr * wr - max(nl, 0.)) * .8 + pow(clamp(dot(-V, uKeyDir), 0., 1.), 3.) * .5 * sh_) * mix(vec3(1.), base, .6) + soft * amb * .35; } col = dif * D;
  // reflections
  vec3 R = reflect(-V, N); R = normalize(mix(R, N, rough * rough * .6)); vec2 b = brdf(rough, nv); float so = clamp(pow(nv + ao, exp2(-16. * rough - 1.)) - 1. + ao, 0., 1.); vec3 E = env(vW, R, rough);
#ifdef FOOT
  E *= 1. - ft * .6;
#endif
  col += E * (F0 * b.x + b.y) * so; float nh = max(dot(N, H), 0.), a = max(rough * rough, .012), vh = max(dot(V, H), 0.); vec3 F = F0 + (1. - F0) * pow(1. - vh, 5.); float vis = .25 / max(mix(nv * max(nl, 0.), 1., a * .5) * 1., .08); col += uKey * PI * lit * min(ggx(nh, a) * vis, 14.) * F;
#ifndef TILE
  if (coat > .01) { float fc = (.04 + .96 * pow(1. - nv, 5.)) * coat; col *= 1. - fc; col += env(vW, reflect(-V, N), .05) * fc * so; col += uKey * PI * lit * min(ggx(nh, .02) * .25, 30.) * .06 * coat; }
#endif
  // head lights of the player and the flash of a boost
  { vec3 q = vW - uHeadP; float d = length(q); vec3 l = q / max(d, .01); float c = dot(l, uHeadD), s = smoothstep(.80, .97, c) * smoothstep(75., 6., d) / (1. + d * d * .0016); col += (dif * max(dot(N, -l), 0.) + F0 * pow(max(dot(R, -l), 0.), 24.) * 2.) * uHead * s; vec3 g = uGlowP - vW; float e = dot(g, g); col += dif * uGlow * max(dot(N, g) / sqrt(e + .1), 0.) * 6. / (4. + e); }
  col += base * glow * glow * 8.;
#ifdef CAR
  col += uRim * pow(1. - nv, 3.) * (.3 + .7 * clamp(N.y * .5 + .5, 0., 1.)); if (uGhost > .01) col = mix(col, vec3(.35, 1., .8) * (.25 + pow(1. - nv, 2.) * 2.), uGhost * .75);
#endif
  col = mix(col, uHaze.rgb, 1. - exp(-dist * dist * uHaze.w * uHaze.w)); gl_FragColor = vec4(min(col, vec3(60.)), 1.);
}`;
const cache = new Map(); export let BOX = true; export const setBox = b => { BOX = b; };
/** kind: list of switches such as LM, TILE, WIND, CAR; own: uniforms of this material */
export function surface(kinds = [], own = {}, opts = {}) {
  const defines = {}; for (const k of kinds) defines[k] = 1; if (BOX) defines.BOX = 1; const m = new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, defines, uniforms: { ...U, uTint: { value: new T.Vector4(1, 1, 1, 1) }, uBend: { value: new T.Vector4() }, uGhost: { value: 0 }, uRim: { value: new T.Color(0, 0, 0) }, uTc: { value: null }, uTn: { value: null }, uTile: { value: new T.Vector4(1, 0, 1, 1) }, uBand: { value: new T.Color() }, ...own }, ...opts }); return m;
}
export const glassMat = tint => new T.ShaderMaterial({ transparent: true, depthWrite: false, defines: BOX ? { BOX: 1 } : {}, uniforms: { ...U, uCol: { value: new T.Color(tint || '#cfeeff') } }, vertexShader: `varying vec3 vW, vN; void main() { mat4 M = modelMatrix;
#ifdef USE_INSTANCING
M = M * instanceMatrix;
#endif
vec4 w = M * vec4(position, 1.); vW = w.xyz; vN = mat3(M) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`, fragmentShader: LIGHT + `varying vec3 vW, vN; uniform vec3 uCol; void main() { vec3 N = normalize(vN), V = normalize(cameraPosition - vW); float nv = abs(dot(N, V)), f = .05 + .95 * pow(1. - nv, 4.); vec3 r = env(vW, reflect(-V, N), .04); float s = pow(max(dot(reflect(-V, N), uKeyDir), 0.), 240.); vec3 c = r * f * 1.6 + uKey * s * 14. + toLin(uCol) * .05; gl_FragColor = vec4(c, clamp(f * .8 + s + .08, 0., 1.)); }`, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor });

export const QUALITY = [
  { name: 'Low', dpr: 1, msaa: 0, shadow: 1024, dof: 0, grass: 260, parts: .5 }, { name: 'Medium', dpr: 1.5, msaa: 4, shadow: 2048, dof: 1, grass: 620, parts: .8 }, { name: 'High', dpr: 2, msaa: 4, shadow: 4096, dof: 1, grass: 1500, parts: 1 },
];
const FS = `varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
export class Gfx {
  constructor(canvas, q) {
    this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false }); this.r.outputColorSpace = T.LinearSRGBColorSpace; this.r.autoClear = false; this.r.info.autoReset = false; this.scene = new T.Scene(); this.scene.matrixWorldAutoUpdate = false; this.cam = new T.PerspectiveCamera(60, 1, .3, 1400); this.scale = 1; this.setQuality(q);
    this.sunCam = new T.OrthographicCamera(-150, 150, 150, -150, 10, 520); this.quad = new T.Mesh(new T.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.qs = new T.Scene(); this.qs.add(this.quad); this.qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const pass = (f, u, o = {}) => new T.ShaderMaterial({ vertexShader: FS, fragmentShader: 'varying vec2 v;\n' + f, uniforms: u, depthTest: false, depthWrite: false, ...o }), tx = () => ({ value: null });
    this.mDown = pass(`uniform sampler2D t; uniform vec2 px; uniform float cut; void main() { vec3 a = texture(t, v + px * vec2(-1., -1.)).rgb, b = texture(t, v + px * vec2(1., -1.)).rgb, c = texture(t, v + px * vec2(-1., 1.)).rgb, d = texture(t, v + px).rgb; if (cut > 0.) { vec4 w = 1. / (1. + vec4(max(a.r, max(a.g, a.b)), max(b.r, max(b.g, b.b)), max(c.r, max(c.g, c.b)), max(d.r, max(d.g, d.b)))); vec3 s = (a * w.x + b * w.y + c * w.z + d * w.w) / (w.x + w.y + w.z + w.w); float m = max(s.r, max(s.g, s.b)); gl_FragColor = vec4(s * smoothstep(cut * .55, cut * 1.9, m), 1.); } else gl_FragColor = vec4((a + b + c + d) * .25, 1.); }`, { t: tx(), px: { value: new T.Vector2() }, cut: { value: 0 } });
    this.mUp = pass(`uniform sampler2D t; uniform vec2 px; uniform float k; void main() { vec3 s = texture(t, v).rgb * 4.; s += (texture(t, v + vec2(px.x, 0.)).rgb + texture(t, v - vec2(px.x, 0.)).rgb + texture(t, v + vec2(0., px.y)).rgb + texture(t, v - vec2(0., px.y)).rgb) * 2.; s += texture(t, v + px).rgb + texture(t, v - px).rgb + texture(t, v + vec2(px.x, -px.y)).rgb + texture(t, v + vec2(-px.x, px.y)).rgb; gl_FragColor = vec4(s / 16. * k, 1.); }`, { t: tx(), px: { value: new T.Vector2() }, k: { value: 1 } }, { blending: T.AdditiveBlending, transparent: true });
    const COC = `uniform sampler2D z; uniform vec4 lens; uniform vec2 nf; float dep(vec2 p) { float d = texture(z, p).r; return nf.x * nf.y / (nf.y - d * (nf.y - nf.x)); } float coc(float d) { return clamp((d - lens.y) / lens.z, 0., 1.) - clamp((lens.x - d) / lens.w, 0., 1.); }`;
    this.mPre = pass(COC + `uniform sampler2D t; uniform vec2 px; void main() { vec3 s = vec3(0.); float w = 0., c0 = coc(dep(v)); for (int i = 0; i < 4; i++) { vec2 o = px * vec2(float(i & 1) * 2. - 1., float(i >> 1) * 2. - 1.); vec3 c = texture(t, v + o).rgb; float k = 1. / (1. + max(c.r, max(c.g, c.b)) * .15); s += c * k; w += k; } gl_FragColor = vec4(s / w, c0); }`, { t: tx(), z: tx(), lens: { value: new T.Vector4() }, nf: { value: new T.Vector2() }, px: { value: new T.Vector2() } });
    this.mBok = pass(`uniform sampler2D t; uniform vec2 px; uniform float rad; void main() { vec4 c = texture(t, v); float R = abs(c.a), tot = 1., nr = max(-c.a, 0.); vec3 s = c.rgb; float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.283; for (int i = 1; i < 26; i++) { float f = float(i), a = f * 2.39996 + j, r = sqrt(f / 26.); vec4 q = texture(t, v + vec2(cos(a), sin(a)) * r * rad * px); float k = q.a < 0. ? -q.a : min(q.a, R), w = smoothstep(r - .25, r + .1, k); s += q.rgb * w; tot += w; nr = max(nr, q.a < 0. ? -q.a * w * .8 : 0.); } gl_FragColor = vec4(s / tot, nr); }`, { t: tx(), px: { value: new T.Vector2() }, rad: { value: 9 } });
    this.mEnd = pass(COMMON + COC + `uniform sampler2D t, b, d; uniform float bloom, dof, vig, sat, time, warp, flash, fade, asp; uniform vec3 lift, gain, flashC; uniform vec2 px;
      vec3 agx(vec3 c) { mat3 A = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104); c = clamp((log2(max(A * c, 1e-10)) + 12.47393) / 16.5, 0., 1.); vec3 x2 = c * c, x4 = x2 * x2; c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + .4298 * x2 + .1191 * c - .00232; float l = dot(c, vec3(.2126, .7152, .0722)); c = pow(max(c, 0.), vec3(1.34)); l = dot(c, vec3(.2126, .7152, .0722)); c = l + (c - l) * sat; mat3 B = mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116); return clamp(B * c, 0., 1.); }
      void main() { vec2 c = v - .5; vec3 s = texture(t, v).rgb; if (warp > .01) { float e = dot(c, c) * warp; for (int i = 1; i < 6; i++) { vec2 q = v - c * e * float(i) * .085; s += texture(t, q).rgb; } s /= 6.; }
        if (dof > .5) { vec2 h = px * 1.6; vec4 q = (texture(d, v + h) + texture(d, v - h) + texture(d, v + vec2(h.x, -h.y)) + texture(d, v + vec2(-h.x, h.y))) * .25; float k = max(max(coc(dep(v)), 0.), q.a); s = mix(s, q.rgb, smoothstep(.06, .5, k)); } s += texture(b, v).rgb * bloom; s *= gain; float r = dot(c * vec2(min(asp, 1.) * 1.1, 1. / max(asp, 1.) * 1.0), c * vec2(min(asp, 1.) * 1.1, 1.)) ; s *= 1. - vig * smoothstep(.06, .42, dot(c, c)); s = s + lift * (1. - s / (1. + s)); s = agx(s); s = mix(s, flashC, flash); s *= fade; float n = fract(sin(dot(gl_FragCoord.xy + time, vec2(12.9898, 78.233))) * 43758.5453) - .5; s += n * .016; gl_FragColor = vec4(s, 1.); }`,
      { t: tx(), b: tx(), d: tx(), z: tx(), lens: { value: new T.Vector4(5, 70, 190, 4) }, nf: { value: new T.Vector2() }, px: { value: new T.Vector2() }, bloom: { value: .55 }, dof: { value: 1 }, vig: { value: .5 }, sat: { value: 1.28 }, time: { value: 0 }, warp: { value: 0 }, flash: { value: 0 }, flashC: { value: new T.Color(1, 1, 1) }, fade: { value: 1 }, lift: { value: new T.Color(0, 0, 0) }, gain: { value: new T.Color(1, 1, 1) }, asp: { value: 1 } });
    this.mDepth = new T.ShaderMaterial({ side: T.DoubleSide, colorWrite: false, vertexShader: `void main() { mat4 M = modelMatrix;
#ifdef USE_INSTANCING
M = M * instanceMatrix;
#endif
gl_Position = projectionMatrix * viewMatrix * M * vec4(position, 1.); }`, fragmentShader: 'void main() { gl_FragColor = vec4(1.); }' });
    this.mFoot = new T.ShaderMaterial({ side: T.DoubleSide, blending: T.CustomBlending, blendEquation: T.MaxEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor, depthTest: false, vertexShader: `varying float y; void main() { mat4 M = modelMatrix;
#ifdef USE_INSTANCING
M = M * instanceMatrix;
#endif
vec4 w = M * vec4(position, 1.); y = w.y; gl_Position = projectionMatrix * viewMatrix * w; }`, fragmentShader: 'varying float y; void main() { gl_FragColor = vec4(vec3(clamp(1. - y / 15., 0., 1.)), 1.); }' });
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; }); canvas.addEventListener('webglcontextrestored', () => location.reload());
  }
  setQuality(i) { this.q = QUALITY[i]; this.qi = i; this.W = 0; }
  resize(w, h) {
    const dpr = Math.min(this.q.dpr, window.devicePixelRatio || 1) * this.scale, W = Math.max(2, Math.round(w * dpr)), H = Math.max(2, Math.round(h * dpr)); if (W === this.W && H === this.H) return; this.W = W; this.H = H; this.r.setPixelRatio(1); this.r.setSize(W, H, false); const o = { type: T.HalfFloatType, magFilter: T.LinearFilter, minFilter: T.LinearFilter, depthBuffer: false };
    for (const t of this.rts || []) { t.depthTexture?.dispose(); t.dispose(); } this.main = new T.WebGLRenderTarget(W, H, { ...o, depthBuffer: true, samples: this.q.msaa }); this.main.depthTexture = new T.DepthTexture(W, H, T.UnsignedIntType); this.rts = [this.main]; this.bl = []; let a = W, b = H; for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); const t = new T.WebGLRenderTarget(a, b, o); this.bl.push(t); this.rts.push(t); }
    if (this.q.dof) { const a = Math.max(2, W >> 1), b = Math.max(2, H >> 1); this.d1 = new T.WebGLRenderTarget(a, b, o); this.d2 = new T.WebGLRenderTarget(a, b, o); this.rts.push(this.d1, this.d2); } this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
  }
  pass(m, rt) { this.quad.material = m; this.r.setRenderTarget(rt); this.r.render(this.qs, this.qc); }
  /** the key light looks at the whole room once; roots: objects that throw shadows, floor: objects that darken the ground below */
  bakeShadows(roots, under, size = 150) {
    const n = this.q.shadow; if (!this.sm || this.sm.width !== n) { this.sm?.dispose(); this.sm = new T.WebGLRenderTarget(n, n, { depthBuffer: true }); const d = this.sm.depthTexture = new T.DepthTexture(n, n, T.UnsignedIntType); d.compareFunction = T.LessEqualCompare; d.minFilter = d.magFilter = T.LinearFilter; }
    const c = this.sunCam, k = U.uKeyDir.value; c.left = c.bottom = -size; c.right = c.top = size; c.near = 20; c.far = 560; c.position.copy(k).multiplyScalar(300); c.up.set(0, 1, 0); c.lookAt(0, 6, 0); c.updateProjectionMatrix(); c.updateMatrixWorld(); const vis = new Map(); this.scene.traverse(o => { if (o.isMesh || o.isPoints) { vis.set(o, o.visible); o.visible = false; } }); const show = l => { for (const o of l) o.traverse(q => { if (q.isMesh && !q.userData.noShadow) q.visible = true; }); }; show(roots); this.scene.updateMatrixWorld();
    const R = this.r; this.scene.overrideMaterial = this.mDepth; R.setRenderTarget(this.sm); R.clear(); R.render(this.scene, c); U.uShadow.value = this.sm.depthTexture; U.uShadowPx.value = 1 / n; U.uShadowM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .4985, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    for (const o of vis.keys()) o.visible = false; show(under); if (!this.f1) { const o = { type: T.UnsignedByteType, depthBuffer: false }; this.f1 = new T.WebGLRenderTarget(512, 512, o); this.f2 = new T.WebGLRenderTarget(512, 512, o); this.topCam = new T.OrthographicCamera(-150, 150, 150, -150, 1, 300); this.topCam.position.set(0, 200, 0); this.topCam.up.set(0, 0, 1); this.topCam.lookAt(0, 0, 0); this.mBlur = new T.ShaderMaterial({ vertexShader: FS, fragmentShader: 'varying vec2 v; uniform sampler2D t; uniform vec2 px; void main() { vec4 s = vec4(0.); float w = 0.; for (int i = -7; i <= 7; i++) { float f = float(i), g = exp(-f * f * .045); s += texture(t, v + px * f) * g; w += g; } gl_FragColor = s / w; }', uniforms: { t: { value: null }, px: { value: new T.Vector2() } }, depthTest: false, depthWrite: false }); }
    this.scene.overrideMaterial = this.mFoot; R.setClearColor(0, 1); R.setRenderTarget(this.f1); R.clear(); R.render(this.scene, this.topCam); this.scene.overrideMaterial = null; for (const [t, a, x, y] of [[this.f1, this.f2, 1, 0], [this.f2, this.f1, 0, 1], [this.f1, this.f2, 1, 0], [this.f2, this.f1, 0, 1]]) { this.mBlur.uniforms.t.value = t.texture; this.mBlur.uniforms.px.value.set(x / 512, y / 512); this.pass(this.mBlur, a); }
    // the camera above looks down with +Z at the top; turn the picture so that u = x, v = z
    this.f1.texture.wrapS = this.f1.texture.wrapT = T.ClampToEdgeWrapping; U.uFoot.value = this.f1.texture; for (const [o, v] of vis) o.visible = v; R.setRenderTarget(null);
  }
  render(time) {
    if (this.lost) return; const R = this.r, c = this.cam, e = this.mEnd.uniforms; R.info.reset(); R.setClearColor(this.clear || 0, 1); R.setRenderTarget(this.main); R.clear(); R.render(this.scene, c);
    this.mDown.uniforms.t.value = this.main.texture; this.mDown.uniforms.cut.value = this.cut || 1.5; this.mDown.uniforms.px.value.set(1 / this.W, 1 / this.H).multiplyScalar(.75); this.pass(this.mDown, this.bl[0]); this.mDown.uniforms.cut.value = 0; for (let i = 1; i < 6; i++) { const s = this.bl[i - 1]; this.mDown.uniforms.t.value = s.texture; this.mDown.uniforms.px.value.set(.75 / s.width, .75 / s.height); this.pass(this.mDown, this.bl[i]); }
    for (let i = 5; i > 0; i--) { const s = this.bl[i]; this.mUp.uniforms.t.value = s.texture; this.mUp.uniforms.px.value.set(1 / s.width, 1 / s.height); this.mUp.uniforms.k.value = .85; this.pass(this.mUp, this.bl[i - 1]); }
    e.nf.value.set(c.near, c.far); if (this.q.dof && this.dof !== false) { const p = this.mPre.uniforms; p.t.value = this.main.texture; p.z.value = this.main.depthTexture; p.lens.value.copy(e.lens.value); p.nf.value.copy(e.nf.value); p.px.value.set(.5 / this.W, .5 / this.H); this.pass(this.mPre, this.d1); const k = this.mBok.uniforms; k.t.value = this.d1.texture; k.px.value.set(1 / this.d1.width, 1 / this.d1.height); k.rad.value = (this.bokeh || 9) * this.d1.height / 420; this.pass(this.mBok, this.d2); e.d.value = this.d2.texture; e.dof.value = 1; } else e.dof.value = 0;
    e.t.value = this.main.texture; e.b.value = this.bl[0].texture; e.z.value = this.main.depthTexture; e.time.value = time % 10; e.asp.value = c.aspect; e.px.value.set(1 / this.W, 1 / this.H); this.pass(this.mEnd, null);
  }
}
export const autoQuality = () => { const touch = matchMedia('(pointer: coarse)').matches, m = navigator.deviceMemory, c = navigator.hardwareConcurrency || 4; return touch ? (m && m <= 3 ? 0 : 1) : c >= 8 ? 2 : 1; };
export { T, clamp };
