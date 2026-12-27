/* POSEDRIFT art: ink shader, geometry helpers, drivers, phantoms, karts. Everything is built from code. */
'use strict';
const PI = Math.PI, TAU = PI * 2;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const angDiff = (a, b) => { let d = (a - b) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };
function rng(seed) { let s = seed >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), COL = c => new THREE.Color(c);

/* ---------- shared look ---------- */
const LOOK = {
  uSun: { value: V3(.45, .8, .35).normalize() }, uShade: { value: COL('#8a5fc0') }, uFog: { value: COL('#ffd84a') },
  uFogD: { value: new THREE.Vector2(90, 420) }, uPx: { value: 1 }, uTime: { value: 0 }, uInk: { value: COL('#1a0f2e') }
};
const VERT = `
varying vec3 vC; varying vec3 vN; varying vec3 vW; varying float vD; varying vec2 vUv;
void main(){
  vec4 p=vec4(position,1.); vec3 n=normal;
  #ifdef USE_INSTANCING
    p=instanceMatrix*p; n=mat3(instanceMatrix)*n;
  #endif
  vec4 w=modelMatrix*p; vW=w.xyz; vN=normalize(mat3(modelMatrix)*n); vUv=uv;
  vC=vec3(1.);
  #ifdef USE_COLOR
    vC=color;
  #endif
  #ifdef USE_INSTANCING_COLOR
    vC*=instanceColor;
  #endif
  vec4 mv=viewMatrix*w; vD=-mv.z; gl_Position=projectionMatrix*mv;
}`;
const FRAG = `
varying vec3 vC; varying vec3 vN; varying vec3 vW; varying float vD; varying vec2 vUv;
uniform vec3 uSun,uShade,uFog,uInk,uGlowC; uniform vec2 uFogD; uniform float uPx,uTime,uGlow,uFlash;
#ifdef USE_TEX
uniform sampler2D uTex;
#endif
void main(){
  vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n;
  vec3 b=vC;
  #ifdef USE_TEX
    b*=texture2D(uTex,vUv).rgb;
  #endif
  float l=dot(n,uSun);
  float lit=smoothstep(.0,.05,l);
  vec3 c=mix(b*mix(uShade,vec3(1.),.18),b,lit);
  float near=1.-smoothstep(26.,60.,vD);
  vec2 f=gl_FragCoord.xy/uPx;
  float h=smoothstep(.45,.75,sin((f.x+f.y)*1.15)*.5+.5);
  c=mix(c,mix(c,uInk,.42),h*near*(1.-smoothstep(-.42,-.3,l)));
  vec3 v=normalize(cameraPosition-vW);
  float rim=pow(1.-max(dot(n,v),0.),3.);
  c+=b*.22*smoothstep(.8,.84,l)+vec3(.13)*smoothstep(.55,.6,rim)*lit;
  c=mix(c,uGlowC,uGlow*(.18+.9*smoothstep(.25,.7,rim)));
  c=mix(c,vec3(1.),uFlash);
  c=mix(c,uFog,smoothstep(uFogD.x,uFogD.y,vD)*.92);
  gl_FragColor=vec4(c,1.);
}`;
function inkMat(o = {}) {
  const m = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, vertexColors: o.vc !== false, side: o.double ? THREE.DoubleSide : THREE.FrontSide,
    uniforms: Object.assign({ uGlow: { value: o.glow || 0 }, uGlowC: { value: COL(o.glowC || '#fff') }, uFlash: { value: 0 } }, LOOK)
  });
  if (o.tex) { m.defines = { USE_TEX: 1 }; m.uniforms.uShade = { value: COL('#c98fb8') }; m.uniforms.uTex = { value: o.tex }; }
  return m;
}
const outlineCache = {};
function outlineMat(w = .035, col) {
  const k = w + (col || ''); if (outlineCache[k]) return outlineCache[k];
  return outlineCache[k] = new THREE.ShaderMaterial({
    side: THREE.BackSide, uniforms: Object.assign({}, LOOK, { uW: { value: w }, uInk: col ? { value: COL(col) } : LOOK.uInk }),
    vertexShader: `attribute vec3 onorm; uniform float uW; varying float vD;
    void main(){ vec4 p=vec4(position,1.); vec3 n=onorm;
    #ifdef USE_INSTANCING
      p=instanceMatrix*p; n=mat3(instanceMatrix)*n;
    #endif
    vec4 w=modelMatrix*p; n=normalize(mat3(modelMatrix)*n+vec3(1e-5)); float d=distance(w.xyz,cameraPosition);
    w.xyz+=n*uW*clamp(d*.085,.55,3.2); vec4 mv=viewMatrix*w; vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 uInk,uFog; uniform vec2 uFogD; varying float vD; void main(){ gl_FragColor=vec4(mix(uInk,uFog,smoothstep(uFogD.x*.6,uFogD.y*.8,vD)*.95),1.); }`
  });
}

/* ---------- geometry kit ---------- */
class Kit {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.o = []; }
  add(g, col, pos = [0, 0, 0], rot = [0, 0, 0], scl = 1, col2) {
    const s = typeof scl === 'number' ? V3(scl, scl, scl) : V3(...scl);
    const m = new THREE.Matrix4().compose(V3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2], 'YXZ')), s);
    return this.addM(g, col, m, col2);
  }
  addM(g, col, m, col2) {
    let q = g.index ? g.toNonIndexed() : g.clone(); q.applyMatrix4(m);
    const flip = m.determinant() < 0, P = q.attributes.position, N = q.attributes.normal, T = q.attributes.uv, a = COL(col), b = COL(col2 || col), hash = new Map(), key = i => Math.round(P.getX(i) * 500) + ',' + Math.round(P.getY(i) * 500) + ',' + Math.round(P.getZ(i) * 500);
    q.computeBoundingBox(); const y0 = q.boundingBox.min.y, yh = Math.max(1e-4, q.boundingBox.max.y - y0);
    for (let i = 0; i < P.count; i++) {
      const k = key(i); let h = hash.get(k); if (!h) hash.set(k, h = { x: 0, y: 0, z: 0, s: new Set() });
      const nk = Math.round(N.getX(i) * 20) + ',' + Math.round(N.getY(i) * 20) + ',' + Math.round(N.getZ(i) * 20);
      if (!h.s.has(nk)) { h.s.add(nk); h.x += N.getX(i); h.y += N.getY(i); h.z += N.getZ(i); }
    }
    const order = i => flip ? (i % 3 === 1 ? i + 1 : i % 3 === 2 ? i - 1 : i) : i;
    for (let j = 0; j < P.count; j++) {
      const i = order(j), h = hash.get(key(i)), l = Math.hypot(h.x, h.y, h.z) || 1, t = (P.getY(i) - y0) / yh;
      this.p.push(P.getX(i), P.getY(i), P.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i));
      this.o.push(h.x / l, h.y / l, h.z / l); this.c.push(lerp(a.r, b.r, t), lerp(a.g, b.g, t), lerp(a.b, b.b, t));
      this.u.push(T ? T.getX(i) : 0, T ? T.getY(i) : 0);
    }
    return this;
  }
  geo() {
    const g = new THREE.BufferGeometry(), f = (a, n) => new THREE.Float32BufferAttribute(a, n);
    g.setAttribute('position', f(this.p, 3)); g.setAttribute('normal', f(this.n, 3)); g.setAttribute('color', f(this.c, 3));
    g.setAttribute('uv', f(this.u, 2)); g.setAttribute('onorm', f(this.o, 3)); g.computeBoundingSphere(); return g;
  }
}
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z), sph = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b),
  cyl = (a, b, h, n = 14, open) => new THREE.CylinderGeometry(a, b, h, n, 1, !!open), cone = (r, h, n = 10) => new THREE.ConeGeometry(r, h, n),
  tor = (r, t, a = 8, b = 20, arc = TAU) => new THREE.TorusGeometry(r, t, a, b, arc), cap = (r, l) => new THREE.CapsuleGeometry(r, l, 5, 12),
  lathe = (pts, n = 18) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), n);
function slab(pts, depth, bevel = .03, curve) { // 2D outline (x,y) extruded and centred along z
  const s = new THREE.Shape(); if (curve) s.splineThru(pts.map(p => new THREE.Vector2(p[0], p[1]))); else pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1, curveSegments: 8 }); g.translate(0, 0, -depth / 2); return g;
}
function horn(pts, r0, r1, seg = 14) { // tapered tube through points
  const cv = new THREE.CatmullRomCurve3(pts.map(p => V3(...p))), fr = cv.computeFrenetFrames(seg), P = [], I = [], R = 8;
  for (let i = 0; i <= seg; i++) { const c = cv.getPoint(i / seg), r = lerp(r0, r1, i / seg); for (let j = 0; j < R; j++) { const a = j / R * TAU; P.push(c.x + r * (Math.cos(a) * fr.normals[i].x + Math.sin(a) * fr.binormals[i].x), c.y + r * (Math.cos(a) * fr.normals[i].y + Math.sin(a) * fr.binormals[i].y), c.z + r * (Math.cos(a) * fr.normals[i].z + Math.sin(a) * fr.binormals[i].z)); } }
  for (let i = 0; i < seg; i++) for (let j = 0; j < R; j++) { const a = i * R + j, b = i * R + (j + 1) % R; I.push(a, b, a + R, b, b + R, a + R); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
function inked(geo, mat, w) { const g = new THREE.Group(), m = new THREE.Mesh(geo, mat), o = new THREE.Mesh(geo, outlineMat(w)); m.add(o); g.add(m); g.ink = o; g.body = m; return g; }

/* ---------- cast ---------- */
const CAST = [
  { id: 'vasco', name: 'Vasco Velour', ph: 'Halftime', skin: '#f2b48c', hair: '#2a1b6b', hairS: 'fin', eye: '#17c3b2', lip: '#d9486b', mark: 'lash', coat: '#6a1fb0', coat2: '#ffd21f', trim: '#17c3b2', pants: '#241048', kart: ['#6a1fb0', '#ffd21f', '#17c3b2'], pc: ['#17c3b2', '#ffd21f', '#6a1fb0'], glow: '#7dfff0', st: [4, 3, 3], poster: '#17c3b2' },
  { id: 'ottavia', name: 'Ottavia Brass', ph: 'Loud Parade', skin: '#8a4b2f', hair: '#ff3d6e', hairS: 'rolls', eye: '#ffd21f', lip: '#ff2a55', mark: 'lash', coat: '#e3223f', coat2: '#ffc62e', trim: '#fff2d8', pants: '#5b0f2a', kart: ['#e3223f', '#ffc62e', '#fff2d8'], pc: ['#ffc62e', '#e3223f', '#fff2d8'], glow: '#ffb13d', st: [3, 3, 4], poster: '#ffc62e' },
  { id: 'nico', name: 'Nico Nettle', ph: 'Long Thread', skin: '#f6cfae', hair: '#1f9d55', hairS: 'braids', eye: '#ff5d2e', lip: '#c25b45', mark: 'stitch', coat: '#f7efe0', coat2: '#1f9d55', trim: '#ff5d2e', pants: '#2c5a44', kart: ['#1f9d55', '#f7efe0', '#ff5d2e'], pc: ['#ff5d2e', '#f7efe0', '#1f9d55'], glow: '#ff9d6b', st: [3, 5, 2], poster: '#ff7a4a' },
  { id: 'baron', name: 'Baron Bismuth', ph: 'Heavy Weather', skin: '#d99a76', hair: '#e8ecf5', hairS: 'slab', eye: '#3b6bff', lip: '#a8583f', mark: 'beard', coat: '#26346e', coat2: '#a7b8e8', trim: '#ff7bb0', pants: '#141a3c', kart: ['#26346e', '#a7b8e8', '#ff7bb0'], pc: ['#3d4f9e', '#c9d6ff', '#ff7bb0'], glow: '#9fb4ff', st: [5, 1, 5], poster: '#8fa6f2' },
  { id: 'mimi', name: 'Mimi Janus', ph: 'Trading Places', skin: '#f7d9c4', hair: '#121018', hair2: '#fbf7f0', hairS: 'split', eye: '#ff4fa3', lip: '#ff4fa3', mark: 'half', coat: '#fbf7f0', coat2: '#121018', trim: '#ff4fa3', pants: '#121018', kart: ['#ff4fa3', '#121018', '#fbf7f0'], pc: ['#fbf7f0', '#121018', '#ff4fa3'], glow: '#ff9fd0', st: [2, 5, 3], poster: '#ff7dba' },
  { id: 'rocco', name: 'Rocco Bravado', ph: 'Big Talk', skin: '#b86f42', hair: '#ff8a1f', hairS: 'fan', eye: '#e8f046', lip: '#8c3b22', mark: 'paint', coat: '#ff8a1f', coat2: '#1b3fd6', trim: '#e8f046', pants: '#1b2a7a', kart: ['#ff8a1f', '#1b3fd6', '#e8f046'], pc: ['#1b3fd6', '#ff8a1f', '#e8f046'], glow: '#ffe14d', st: [4, 2, 5], poster: '#ff9d3d' },
  { id: 'cleo', name: 'Cleo Montage', ph: 'Jump Cut', skin: '#6e3d28', hair: '#c7f03a', hairS: 'beret', eye: '#c7f03a', lip: '#7d1f5a', mark: 'lash', coat: '#1a1a22', coat2: '#c7f03a', trim: '#f4f4f0', pants: '#3b3b48', kart: ['#c7f03a', '#1a1a22', '#f4f4f0'], pc: ['#f4f4f0', '#1a1a22', '#c7f03a'], glow: '#d8ff6b', st: [5, 3, 2], poster: '#c7f03a' },
  { id: 'florian', name: 'Florian Thorne', ph: 'Rosewater', skin: '#f3c1a5', hair: '#ff86ad', hairS: 'petal', eye: '#1e8f4e', lip: '#d1335f', mark: 'lash', coat: '#0f6b46', coat2: '#ff86ad', trim: '#ffe9c4', pants: '#0a3d2a', kart: ['#0f6b46', '#ff86ad', '#ffe9c4'], pc: ['#19935f', '#ff3d73', '#ffe9c4'], glow: '#ff9ec0', st: [3, 4, 3], poster: '#ff9ab9' }
];

function faceTex(d) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), ink = '#1a0f2e';
  g.fillStyle = d.skin; g.fillRect(0, 0, 512, 512);
  const poly = (p, f) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fillStyle = f; g.fill(); };
  const line = (p, w, col = ink) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.lineWidth = w; g.strokeStyle = col; g.lineCap = g.lineJoin = 'round'; g.stroke(); };
  if (d.mark === 'half') { g.fillStyle = '#ff4fa3'; poly([[256, 120], [380, 120], [380, 270], [256, 300]], '#ffb7d8'); }
  if (d.mark === 'paint') { poly([[120, 268], [392, 268], [380, 306], [132, 306]], '#e8f046'); }
  for (const s of [-1, 1]) {
    const X = x => 256 + s * x;
    // cheek hatching
    for (let i = 0; i < 3; i++) line([[X(136 - i * 13), 276 + i * 7], [X(122 - i * 13), 308 + i * 6]], 4);
    // eye
    poly([[X(22), 248], [X(48), 224], [X(98), 214], [X(112), 226], [X(84), 254], [X(44), 260]], '#fff');
    poly([[X(50), 222], [X(80), 216], [X(80), 254], [X(54), 258]], d.eye); poly([[X(60), 228], [X(71), 226], [X(71), 248], [X(62), 249]], ink);
    line([[X(18), 250], [X(48), 222], [X(98), 211], [X(118), 220]], 11); line([[X(40), 262], [X(84), 257], [X(104), 238]], 5);
    if (d.mark === 'lash' || d.mark === 'half') { line([[X(100), 212], [X(134), 194]], 8); line([[X(108), 218], [X(140), 212]], 7); }
    // brow
    poly([[X(12), 226], [X(20), 204], [X(94), 172], [X(134), 186], [X(92), 192], [X(30), 224]], d.hairS === 'slab' ? '#aab3cc' : ink);
    line([[X(30), 278], [X(62), 284]], 4);
  }
  line([[262, 228], [276, 300], [262, 312], [246, 310]], 7); for (let i = 0; i < 3; i++) line([[276 + i * 8, 276 + i * 6], [282 + i * 8, 300 + i * 2]], 4);
  // mouth
  poly([[214, 352], [240, 340], [256, 346], [272, 340], [300, 349], [256, 358]], d.lip); poly([[218, 356], [256, 361], [296, 353], [278, 378], [256, 383], [234, 378]], d.lip);
  line([[210, 353], [256, 359], [306, 346]], 6); line([[236, 396], [276, 396]], 5);
  if (d.mark === 'stitch') for (let i = 0; i < 4; i++) { line([[330 + i * 9, 316 + i * 15], [350 + i * 9, 308 + i * 15]], 6, '#ff5d2e'); }
  if (d.mark === 'beard') { poly([[180, 350], [256, 322], [332, 350], [368, 372], [320, 372], [256, 352], [192, 372], [144, 372]], '#e8ecf5'); line([[180, 350], [256, 322], [332, 350], [368, 372]], 5); line([[144, 372], [192, 372], [256, 352], [320, 372], [368, 372]], 4); }
  if (d.id === 'florian' || d.id === 'ottavia') { g.fillStyle = ink; g.beginPath(); g.arc(318, 330, 6, 0, TAU); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
}
let HEADGEO;
function headGeo() {
  if (HEADGEO) return HEADGEO;
  const g = new THREE.SphereGeometry(.25, 28, 22), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const t = clamp(-y / .25, 0, 1);
    x *= .86 * (1 - .42 * t * t); y *= 1.32; z *= .98; if (z < 0) { z -= .05 * t * (1 - Math.abs(x) * 3); z *= lerp(1, .9, t); } else z *= 1 - .3 * t;
    if (y < 0 && z < -.12) y -= .03 * t; P.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals(); const k = new Kit().add(g, '#fff'), o = k.geo(), p = o.attributes.position, u = o.attributes.uv;
  for (let i = 0; i < p.count; i++) { if (p.getZ(i) > -.02) u.setXY(i, .02, .02); else u.setXY(i, .5 - p.getX(i) / .47, .5 + p.getY(i) / .74); }
  // nose
  const nk = new Kit().add(cone(.03, .12, 4), '#fff', [0, -.045, -.243], [.3, PI / 4, 0], [.85, 1, .9]).geo(); const n0 = nk.attributes.uv; for (let i = 0; i < n0.count; i++) n0.setXY(i, .02, .02);
  const J = new Kit(); for (const s of [o, nk]) { J.p.push(...s.attributes.position.array); J.n.push(...s.attributes.normal.array); J.c.push(...s.attributes.color.array); J.u.push(...s.attributes.uv.array); J.o.push(...s.attributes.onorm.array); }
  return HEADGEO = J.geo();
}
function hairGeo(d) {
  const k = new Kit(), h = d.hair, h2 = d.hair2 || h, shell = (col, s = 1) => k.add(new THREE.SphereGeometry(.262, 18, 12, 0, TAU, 0, PI * .56), col, [0, .035, .03], [.62, 0, 0], [.95 * s, 1.27 * s, 1.08 * s]);
  switch (d.hairS) {
    case 'fin': shell(h); k.add(slab([[.02, .1], [-.2, .2], [-.52, .33], [-.4, .5], [0, .72], [.3, .52], [.34, .1], [.2, -.1]], .15, .05, 1), h, [0, .12, 0], [0, -PI / 2, 0]);
      k.add(slab([[-.1, .2], [-.36, .36], [0, .56], [.2, .4], [.1, .2]], .22, .02, 1), '#5a3fd0', [0, .12, 0], [0, -PI / 2, 0]); for (const s of [-1, 1]) k.add(cone(.07, .3, 6), h, [s * .22, -.03, .04], [PI, 0, s * .1]); break;
    case 'rolls': shell(h); for (const s of [-1, 1]) { k.add(tor(.13, .075, 9, 18), h, [s * .15, .36, -.05], [0, s * 1.2, 0], [1, 1, 1.5]); k.add(tor(.11, .07, 9, 18), h, [s * .25, .12, .1], [0, s * 1.35, 0], [1, 1, 1.4]); k.add(sph(.05), d.coat2, [s * .26, -.12, .02]); }
      k.add(sph(.17), h, [0, .2, .25]); k.add(slab([[-.3, 0], [0, .07], [.3, 0], [0, -.07]], .05, .01, 1), d.coat2, [0, .24, -.22], [-.3, 0, 0]); break;
    case 'braids': shell(h); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) k.add(sph(.085 - i * .007), i % 2 ? h : '#2fc26f', [s * (.24 + .03 * Math.sin(i)), -.02 - i * .13, .08 + i * .035], [0, 0, 0], [1, .95, 1]);
      k.add(slab([[-.24, 0], [-.05, .13], [.2, .02], [.02, -.14]], .1, .03, 1), h, [-.03, .24, -.2], [-.5, 0, .1]); k.add(tor(.245, .035, 7, 20), '#ff5d2e', [0, .17, 0], [PI / 2 + .25, 0, 0], [.95, 1.08, 1]); break;
    case 'slab': shell(h); k.add(box(.52, .4, .54), h, [0, .33, .03], [-.12, 0, 0], 1, '#fff'); k.add(slab([[-.17, 0], [.17, 0], [.13, -.2], [0, -.46], [-.13, -.2]], .15, .03), h, [0, -.15, -.17], [-.12, 0, 0]);
      for (const s of [-1, 1]) k.add(box(.05, .26, .13), h, [s * .22, -.06, -.02]); break;
    case 'split': for (const s of [-1, 1]) { const c = s < 0 ? h : h2; k.add(new THREE.SphereGeometry(.27, 12, 12, s < 0 ? PI * .5 : -PI * .5, PI, 0, PI * .56), c, [0, .04, .03], [.62, 0, 0], [1, 1.3, 1.1]); k.add(slab([[0, .22], [.14, .16], [.2, -.2], [.27, -.42], [.02, -.33]], .3, .04, 1), c, [s * .13, .03, .1], [0, 0, 0], [s, 1, 1]); k.add(slab([[0, .05], [.22, 0], [.24, -.13], [.03, -.05]], .06, .02), c, [0, .235, -.2], [-.5, 0, 0], [s, 1, 1]); } break;
    case 'fan': shell(h); for (let i = 0; i < 9; i++) { const a = (i / 8 - .5) * 2.7; k.add(slab([[-.075, 0], [.075, 0], [.04, .42], [0, .56], [-.04, .42]], .09, .03), i % 2 ? '#ffd21f' : h, [Math.sin(a) * .16, .08 + Math.cos(a) * .2, .06], [.12, 0, -a]); } k.add(tor(.25, .03, 7, 20), '#1b3fd6', [0, .14, 0], [PI / 2 + .3, 0, 0], [.95, 1.08, 1]); break;
    case 'beret': k.add(sph(.29, 14, 10), h, [0, .0, .08], [0, 0, 0], [1, 1.12, .95]); k.add(sph(.36, 18, 10), '#1a1a22', [.06, .27, .03], [.1, 0, -.22], [1, .38, 1]); k.add(cyl(.02, .03, .1), '#1a1a22', [.09, .43, .03]); k.add(slab([[-.24, .04], [.24, .04], [.25, -.07], [0, -.03], [-.25, -.07]], .08, .02), h, [0, .215, -.19], [-.45, 0, 0]);
      for (const s of [-1, 1]) { k.add(tor(.055, .016, 6, 14), '#f4f4f0', [s * .21, -.17, .0], [0, PI / 2, 0]); k.add(sph(.13), h, [s * .2, -.12, .1], [0, 0, 0], [.7, 1.4, 1]); } break;
    case 'petal': shell(h); for (let r = 0; r < 3; r++) for (let i = 0; i < 6 + r; i++) { const a = i / (6 + r) * TAU + r * .5, q = .06 + r * .085; k.add(sph(.1, 10, 8), r === 1 ? '#ffb3cb' : h, [Math.cos(a) * q, .42 - r * .075, .03 + Math.sin(a) * q], [.6 * Math.sin(a), 0, -.6 * Math.cos(a)], [1, .5, 1]); }
      for (const s of [-1, 1]) k.add(horn([[s * .2, .05, 0], [s * .28, -.12, .05], [s * .2, -.28, .1], [s * .3, -.4, .06]], .07, .01), h); break;
  }
  for (const s of [-1, 1]) k.add(sph(.05, 8, 8), d.skin, [s * .215, -.02, .02], [0, 0, 0], [.5, 1.2, .9]);
  return k.geo();
}
function torsoGeo(d) {
  const k = new Kit();
  k.add(lathe([[0, 0], [.17, 0], [.15, .12], [.2, .3], [.29, .48], [.29, .58], [.17, .67], [.07, .7], [0, .7]]), d.coat, [0, 0, 0], [0, 0, 0], [1.18, 1, .74]);
  k.add(cyl(.075, .085, .16), d.skin, [0, .73, 0]);
  k.add(slab([[-.13, .62], [.13, .62], [0, .22]], .06, .005), d.skin, [0, 0, -.185], [-.14, 0, 0]);
  for (const s of [-1, 1]) {
    k.add(slab([[.04, .66], [.2, .74], [.27, .5], [.02, .14]], .05, .015), d.coat2, [0, 0, -.215], [-.12, 0, 0], [s, 1, 1]);
    k.add(slab([[.02, .6], [.2, .62], [.24, .86], [.1, .8]], .05, .02, 1), d.coat2, [s * .02, .02, .1], [.3, s * .5, 0], [s, 1, 1]);
    k.add(sph(.17), d.coat, [s * .37, .57, 0], [0, 0, s * -.3], [1.15, .82, .95]); k.add(tor(.13, .03, 6, 16), d.trim, [s * .39, .55, 0], [0, PI / 2, s * .4]);
    for (let i = 0; i < 3; i++) k.add(sph(.025, 8, 6), d.trim, [s * .1, .15 + i * .1, -.17 - i * .025]);
  }
  k.add(cyl(.185, .19, .08, 16), d.coat2, [0, .03, 0], [0, 0, 0], [1.05, 1, .78]); k.add(box(.12, .11, .05), d.trim, [0, .03, -.16]);
  return k.geo();
}
const limbCache = {};
function limb(id, parts) { return limbCache[id] || (limbCache[id] = parts(new Kit()).geo()); }

const POSES = {
  sit: { y: 0, hip: [0, 0, 0], tor: [-.05, 0, 0], head: [.05, 0, 0], aR: [1.15, 0, .28], fR: [.55, 0, -.25], aL: [1.15, 0, -.28], fL: [.55, 0, .25], lR: 0, stand: 0 },
  a: { hip: [0, .75, .16], tor: [.18, .3, -.34], head: [-.12, -.95, .24], aR: [.2, 0, 2.55], fR: [.5, 0, 1.5], aL: [.9, -.3, -.7], fL: [1.9, 0, .5], tR: [.15, 0, .35], cR: -.2, tL: [.75, 0, -.18], cL: -1.35, stand: 1 },
  b: { hip: [0, -.6, -.2], tor: [.3, -.5, .36], head: [-.2, .85, -.2], aR: [-.6, .3, .85], fR: [1.75, 0, -1.1], aL: [2.75, 0, -.45], fL: [1.2, 0, 1.25], tR: [.9, 0, .15], cR: -1.5, tL: [-.1, 0, -.42], cL: -.1, stand: 1 },
  c: { hip: [0, 1.35, 0], tor: [-.42, .25, .16], head: [.42, -1.1, .1], aR: [.1, 0, 1.75], fR: [0, 0, .25], aL: [.1, 0, -1.75], fL: [.2, 0, -1.7], tR: [.5, 0, .3], cR: -.8, tL: [-.35, 0, -.3], cL: -.2, stand: 1 },
  d: { hip: [0, .25, .3], tor: [-.12, -.45, -.5], head: [.05, .3, .5], aR: [1.45, .5, .35], fR: [1.6, 0, -.5], aL: [-.35, 0, -2.3], fL: [.2, 0, -.7], tR: [.1, 0, .15], cR: 0, tL: [1.15, 0, -.35], cL: -1.7, stand: 1 },
  e: { hip: [.1, -1.1, .1], tor: [.55, -.35, -.1], head: [-.55, 1.1, 0], aR: [2.3, 0, .75], fR: [1.9, 0, -.4], aL: [-.9, 0, -.5], fL: [1.4, 0, .9], tR: [.2, 0, .5], cR: -.35, tL: [.6, 0, -.25], cL: -1.05, stand: 1 }
};
class Rig {
  constructor(d) {
    this.d = d; const M = this.mat = inkMat(), g = this.g = new THREE.Group(), W = .016, inks = this.inks = [], limbs = this.limbs = [];
    const mk = (geo, parent, x, y, z, mat = M) => { const n = new THREE.Group(); n.position.set(x, y, z); const m = new THREE.Mesh(geo, mat), o = new THREE.Mesh(geo, outlineMat(W)); n.add(m, o); inks.push(o); parent.add(n); return n; };
    this.hip = new THREE.Group(); g.add(this.hip);
    this.tor = mk(torsoGeo(d), this.hip, 0, 0, 0);
    this.neck = new THREE.Group(); this.neck.position.set(0, .78, -.01); this.tor.add(this.neck);
    this.faceMat = inkMat({ tex: faceTex(d) }); this.head = mk(headGeo(), this.neck, 0, .3, -.02, this.faceMat); this.hair = mk(hairGeo(d), this.head, 0, 0, 0); this.neck.scale.setScalar(1.06);
    const up = limb(d.id + 'u', k => k.add(cap(.088, .24), d.coat, [0, -.19, 0]).add(tor(.09, .025, 6, 14), d.trim, [0, -.33, 0], [PI / 2, 0, 0])),
      fo = limb(d.id + 'f', k => { k.add(cyl(.07, .1, .27), d.coat2, [0, -.15, 0], [0, 0, 0]).add(tor(.09, .028, 6, 14), d.trim, [0, -.05, 0], [PI / 2, 0, 0]).add(box(.11, .12, .07), d.skin, [0, -.35, 0]); for (let i = 0; i < 4; i++) k.add(cap(.018, .1), d.skin, [-.045 + i * .03, -.46 + Math.abs(i - 1.4) * .012, -.01 + i * .008], [.12 * i - .1, 0, (i - 1.5) * .13]); return k.add(cap(.02, .07), d.skin, [.075, -.37, -.03], [0, 0, .7]); }),
      th = limb(d.id + 't', k => k.add(cap(.118, .32), d.pants, [0, -.24, 0])), ca = limb(d.id + 'c', k => k.add(cyl(.1, .06, .42), d.pants, [0, -.21, 0]).add(cyl(.075, .09, .17), d.coat2, [0, -.38, 0]).add(slab([[-.09, 0], [.24, 0], [.05, .13], [-.08, .13]], .1, .02), d.coat2, [0, -.52, 0], [0, PI / 2, 0]));
    for (const [n, s] of [['R', 1], ['L', -1]]) {
      const a = this['a' + n] = mk(up, this.tor, s * .41, .56, 0); this['f' + n] = mk(fo, a, 0, -.37, 0);
      const t = this['t' + n] = mk(th, this.hip, s * .11, -.02, 0); this['c' + n] = mk(ca, t, 0, -.47, 0); limbs.push(t);
    }
    this.cur = {}; this.set('sit', 1);
  }
  set(name, k = 1) {
    const p = POSES[name], q = this.cur; this.pose = name;
    const app = (o, key, v) => { const c = q[key] || (q[key] = [0, 0, 0]); for (let i = 0; i < 3; i++) c[i] = lerp(c[i], v[i], k); o.rotation.set(c[0], c[1], c[2], 'YXZ'); };
    app(this.hip, 'hip', p.hip); app(this.tor, 'tor', p.tor); app(this.neck, 'head', p.head);
    for (const n of ['R', 'L']) { app(this['a' + n], 'a' + n, p['a' + n]); app(this['f' + n], 'f' + n, p['f' + n]); app(this['t' + n], 't' + n, p['t' + n] || [1.4, 0, 0]); app(this['c' + n], 'c' + n, [p['c' + n] || 0, 0, 0]); }
    q.st = lerp(q.st || 0, p.stand, k); this.hip.position.y = q.st * .78; const v = q.st > .06; this.limbs.forEach(l => l.visible = v);
  }
  steer(s) { if (this.pose === 'sit') { this.tor.rotation.z = -s * .22; this.neck.rotation.y = -s * .35; this.aR.rotation.x += s * .25; this.aL.rotation.x -= s * .25; } }
  detail(on) { if (on !== this._d) { this._d = on; this.inks.forEach(o => o.visible = on); } }
}

/* ---------- phantoms: each head is an object ---------- */
function phantomHead(d) {
  const k = new Kit(), [a, b, c] = d.pc, ink = '#1a0f2e';
  switch (d.ph) {
    case 'Halftime': k.add(cyl(.42, .42, .16, 28), b, [0, .3, 0], [PI / 2, 0, 0]).add(cyl(.34, .34, .2, 28), '#fffbe8', [0, .3, 0], [PI / 2, 0, 0]).add(tor(.09, .035), b, [0, .82, 0]).add(cyl(.05, .07, .12), b, [0, .72, 0]);
      for (let i = 0; i < 12; i++) k.add(box(.03, i % 3 ? .05 : .1, .03), ink, [Math.sin(i / 12 * TAU) * .27, .3 + Math.cos(i / 12 * TAU) * .27, -.1], [0, 0, -i / 12 * TAU]);
      k.add(slab([[-.03, 0], [.03, 0], [0, .25]], .03, 0), c, [0, .3, -.12], [0, 0, .7]).add(slab([[-.03, 0], [.03, 0], [0, .19]], .03, 0), c, [0, .3, -.12], [0, 0, -.9]); break;
    case 'Loud Parade': k.add(lathe([[.05, 0], [.07, .3], [.13, .5], [.3, .66], [.52, .72], [.5, .75], [.28, .72], [.1, .56]], 22), a, [0, .1, -.05], [-1.05, 0, 0]).add(sph(.2), b, [0, .1, .05]).add(sph(.1), b, [0, .42, -.52]); for (const s of [-1, 1]) k.add(horn([[s * .1, .1, .1], [s * .4, .25, .2], [s * .35, .6, .2], [s * .6, .8, .15]], .07, .1), a); break;
    case 'Long Thread': k.add(cyl(.32, .32, .08, 22), b, [0, .02, 0]).add(cyl(.32, .32, .08, 22), b, [0, .62, 0]); for (let i = 0; i < 8; i++) k.add(tor(.24 + (i % 2) * .015, .045, 7, 20), a, [0, .1 + i * .064, 0], [PI / 2, 0, 0]);
      k.add(cone(.035, 1.3, 8), '#dfe7ee', [.12, .5, .1], [.3, 0, -.7]).add(slab([[-.17, .02], [-.05, -.03], [-.04, .05]], .04, 0), '#fff', [0, .36, -.29]).add(slab([[.17, .02], [.05, -.03], [.04, .05]], .04, 0), '#fff', [0, .36, -.29]); break;
    case 'Heavy Weather': k.add(slab([[-.28, 0], [.28, 0], [.16, .16], [.2, .3], [.62, .42], [.34, .58], [-.4, .58], [-.44, .4], [-.18, .3], [-.16, .16]], .34, .04), a, [0, .08, 0], [0, -PI / 2, 0]).add(box(.3, .05, .04), c, [0, .42, -.66]);
      for (let i = 0; i < 7; i++) k.add(sph(.17), b, [Math.cos(i / 7 * TAU) * .36, -.02, Math.sin(i / 7 * TAU) * .28], [0, 0, 0], [1, .8, 1]); break;
    case 'Trading Places': for (const s of [-1, 1]) k.add(slab([[0, 0], [.2, .08], [.34, .34], [.3, .62], [0, .74]], .16, .04), s < 0 ? b : a, [s * .03, .02, s * .04], [0, -s * .12, 0], [s, 1, 1]).add(slab([[.07, .42], [.24, .5], [.25, .42], [.12, .37]], .05, 0), s < 0 ? a : b, [s * .03, .02, -.13 + s * .04], [0, -s * .12, 0], [s, 1, 1]);
      k.add(slab([[-.16, .24], [0, .16], [.16, .26], [0, .21]], .06, .005), c, [0, 0, -.15]).add(tor(.46, .045, 8, 28), c, [0, .38, .1]); for (const s of [-1, 1]) k.add(horn([[s * .2, .7, 0], [s * .4, .95, .05], [s * .3, 1.15, .1]], .06, .01), c); break;
    case 'Big Talk': k.add(cyl(.2, .5, .6, 20), a, [0, .3, -.2], [PI / 2 - .1, 0, 0], [1, 1, .8]).add(tor(.44, .08, 9, 24), b, [0, .33, -.5], [-.1, 0, 0], [1, .8, 1]).add(sph(.3), ink, [0, .33, -.42], [0, 0, 0], [1.25, .95, .3]); for (let i = 0; i < 5; i++) k.add(box(.12, .1, .06), '#fff', [-.26 + i * .13, .5 - Math.abs(i - 2) * .025, -.52]).add(box(.12, .08, .06), '#fff', [-.26 + i * .13, .15 + Math.abs(i - 2) * .025, -.5]);
      k.add(slab([[0, 0], [.4, .2], [.1, .4], [-.1, .3]], .1, .02), c, [0, .6, .05], [0, -PI / 2, 0]); break;
    case 'Jump Cut': k.add(box(.84, .5, .12), b, [0, .22, -.04]).add(box(.76, .06, .14), a, [0, .32, -.04]).add(box(.76, .03, .14), a, [0, .16, -.04]); for (const [y, r] of [[.52, 0], [.66, .28]]) { k.add(box(.84, .11, .12), a, [0, y, -.04], [0, 0, r]); for (let i = 0; i < 4; i++) k.add(slab([[0, -.055], [.09, -.055], [.13, .055], [.04, .055]], .14, 0), b, [(-.4 + i * .21) * Math.cos(r), y + (-.4 + i * .21) * Math.sin(r), -.04], [0, 0, r]); }
      for (const s of [-1, 1]) k.add(cyl(.07, .07, .05), c, [s * .18, .23, -.12], [PI / 2, 0, 0]); break;
    default: for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) { const q = i / 5 * TAU + r * .65, w = .08 + r * .1; k.add(sph(.2 + r * .02, 10, 8), r % 2 ? b : '#ff6f98', [Math.cos(q) * w, .42 + r * .02 - r * r * .015, Math.sin(q) * w], [Math.sin(q) * (r * .32), 0, -Math.cos(q) * (r * .32)], [.8, 1.1, .8]); }
      for (let i = 0; i < 6; i++) k.add(slab([[-.09, 0], [.09, 0], [0, .36]], .02, .01), a, [Math.cos(i) * .15, .1, Math.sin(i) * .15], [.4 * Math.sin(i), -i, -1.1]); k.add(sph(.06), '#fff', [-.12, .38, -.43]).add(sph(.06), '#fff', [.12, .38, -.43]);
  }
  return k.geo();
}
class Phantom {
  constructor(d) {
    this.d = d; const g = this.g = new THREE.Group(), [a, b, c] = d.pc, M = this.mat = inkMat({ glow: .8, glowC: d.glow }), W = .024; this.k = 0;
    const mk = (geo, par, x, y, z) => { const n = new THREE.Group(); n.position.set(x, y, z); n.add(new THREE.Mesh(geo, M), new THREE.Mesh(geo, outlineMat(W))); par.add(n); return n; };
    const t = new Kit().add(lathe([[0, -1.5], [.05, -1.3], [.16, -.8], [.2, -.3], [.19, 0], [.27, .25], [.42, .55], [.4, .72], [.14, .86], [0, .88]], 20), a, [0, 0, 0], [0, 0, 0], [1.15, 1, .75], b);
    for (const s of [-1, 1]) t.add(sph(.24), c, [s * .54, .66, 0], [0, 0, 0], [1.1, .95, 1]).add(cone(.12, .36, 6), b, [s * .66, .9, 0], [0, 0, -s * .6]).add(slab([[.03, .02], [.3, .16], [.3, .3], [.03, .24]], .05, .02), b, [0, .32, -.3], [-.25, 0, 0], [s, 1, 1]).add(tor(.2, .03, 6, 18), c, [0, -.3 - .22 * (s + 1), 0], [PI / 2, 0, 0], [1.1, .8, 1]);
    t.add(sph(.1), c, [0, .42, -.32]).add(tor(.21, .05, 7, 18), b, [0, .0, 0], [PI / 2, 0, 0], [1.1, .85, 1]);
    this.tor = mk(t.geo(), g, 0, 1.6, 0); this.head = mk(phantomHead(d), this.tor, 0, .9, 0);
    const up = new Kit().add(cap(.12, .32), a, [0, -.24, 0]).add(tor(.12, .035, 6, 14), b, [0, -.38, 0], [PI / 2, 0, 0]).geo(), fg = new Kit(); fg.add(cyl(.13, .1, .4), b, [0, -.22, 0]).add(tor(.14, .04, 6, 16), c, [0, -.36, 0], [PI / 2, 0, 0]);
    const fist = this.fistKit(c, b); const fi = new Kit(); fi.p = fg.p.concat(fist.p.map((v, i) => i % 3 === 1 ? v - .55 : v)); fi.n = fg.n.concat(fist.n); fi.c = fg.c.concat(fist.c); fi.u = fg.u.concat(fist.u); fi.o = fg.o.concat(fist.o); const fo = fi.geo();
    for (const [n, s] of [['R', 1], ['L', -1]]) { const A = this['a' + n] = mk(up, this.tor, s * .62, .62, 0); this['f' + n] = mk(fo, A, 0, -.48, 0); }
    // barrage fists
    const fk = new Kit(); fk.p = fist.p.map((v, i) => 0); const fg2 = this.fistKit(c, b).geo(); fg2.rotateX(PI / 2); const on = fg2.attributes.onorm; for (let i = 0; i < on.count; i++) { const y = on.getY(i), z = on.getZ(i); on.setXYZ(i, on.getX(i), -z, y); }
    this.F = new THREE.InstancedMesh(fg2, M, 14); this.FO = new THREE.InstancedMesh(fg2, outlineMat(W), 14); this.F.frustumCulled = this.FO.frustumCulled = false; g.add(this.F, this.FO); g.visible = false; this.barrage = 0; this.scale = 1;
  }
  fistKit(c, b) { const k = new Kit().add(box(.26, .2, .22), c, [0, 0, 0]); for (let i = 0; i < 4; i++) k.add(cap(.036, .09), c, [-.095 + i * .064, -.1, -.03], [.5, 0, 0]); return k.add(cap(.036, .08), b, [.1, -.02, -.13], [0, 0, 1.2]); }
  update(dt, on, t, strike) {
    this.k = clamp(this.k + (on ? dt * 7 : -dt * 4), 0, 1); const v = this.g.visible = this.k > .01; if (!v) return;
    const s = this.k * this.scale * (1 + .12 * Math.sin(this.k * PI)); this.g.scale.setScalar(Math.max(.01, s)); this.tor.position.y = 1.6 + Math.sin(t * 3) * .07;
    const j = Math.sin(t * 42), p = strike ? 1 : 0; this.tor.rotation.set(strike ? -.35 : -.05, strike ? j * .25 : Math.sin(t * 1.3) * .12, 0);
    this.head.rotation.set(strike ? .2 : 0, strike ? 0 : Math.sin(t * .9) * .2, 0);
    if (strike) { this.aR.rotation.set(1.5 + j * .5, 0, .35); this.aL.rotation.set(1.5 - j * .5, 0, -.35); this.fR.rotation.set(.2 - j * .3, 0, 0); this.fL.rotation.set(.2 + j * .3, 0, 0); }
    else { this.aR.rotation.set(.35, 0, 1.0 + .06 * Math.sin(t * 2)); this.fR.rotation.set(1.9, 0, -.5); this.aL.rotation.set(-.2, 0, -.75); this.fL.rotation.set(.9, 0, 1.0); }
    this.F.visible = this.FO.visible = !!p; if (p) { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(); for (let i = 0; i < 14; i++) { const ph = (t * 7 + i * .618) % 1, n = Math.floor(t * 7 + i * .618), a = Math.sin(n * 12.9 + i * 78.2) * 43758.5, r1 = a - Math.floor(a), b = Math.sin(n * 39.3 + i * 11.1) * 24634.6, r2 = b - Math.floor(b), z = -1 - Math.sin(ph * PI) * (3.4 + r2 * 1.5), sc = 1.1 + r1 * .8; e.set((r2 - .5) * .3, (r1 - .5) * .4, r1 * 6); m.compose(V3((r1 - .5) * 3.4, .9 + r2 * 1.7, z), q.setFromEuler(e), V3(sc, sc, sc * 1.5)); this.F.setMatrixAt(i, m); this.FO.setMatrixAt(i, m); } this.F.instanceMatrix.needsUpdate = this.FO.instanceMatrix.needsUpdate = true; }
  }
}

/* ---------- karts ---------- */
function kartGeo(d) {
  const k = new Kit(), [a, b, c] = d.kart, dk = '#241a33', i = CAST.indexOf(d);
  k.add(slab([[-1.62, .2], [-1.45, .42], [-.7, .62], [-.35, .56], [-.2, .42], [.55, .42], [.7, .98], [1.02, 1.02], [1.28, .72], [1.36, .3], [1.1, .18], [-1.3, .14]], .74, .07), a, [0, 0, 0], [0, -PI / 2, 0]);
  k.add(slab([[-1.5, .34], [-.75, .66], [-.4, .62], [-.4, .5], [-1.4, .2]], .26, .05), b, [0, .05, 0], [0, -PI / 2, 0]);
  for (const s of [-1, 1]) {
    k.add(slab([[-.62, .2], [-.5, .5], [0, .56], [.72, .62], [.95, .34], [.8, .18]], .26, .06, 1), b, [s * .62, 0, 0], [0, -PI / 2, 0]); // pods
    k.add(slab([[-.48, 0], [-.4, .3], [0, .43], [.4, .3], [.5, 0], [.34, .02], [0, .28], [-.34, .02]], .3, .03), a, [s * .8, .52, -1.02], [0, -PI / 2, 0]); // front fender
    k.add(slab([[-.52, 0], [-.42, .34], [0, .5], [.46, .36], [.8, .56], [.55, 0], [.38, .02], [0, .32], [-.38, .02]], .36, .03), a, [s * .84, .6, .98], [0, -PI / 2, 0]);
    k.add(cyl(.1, .13, .5, 12), '#c9cede', [s * .27, .5, 1.45], [PI / 2 - .35, 0, 0]).add(cyl(.075, .075, .52, 10), dk, [s * .27, .5, 1.46], [PI / 2 - .35, 0, 0]);
    k.add(sph(.11, 10, 8), c, [s * .3, .38, -1.5], [0, 0, 0], [1, 1, .6]);
  }
  k.add(tor(.17, .035, 7, 18), dk, [0, .93, -.42], [-.9, 0, 0]).add(cyl(.03, .03, .4, 6), dk, [0, .8, -.58], [.7, 0, 0]);
  k.add(box(.62, .1, .5), dk, [0, .5, .18]).add(slab([[-.3, 0], [.3, 0], [.36, .55], [0, .74], [-.36, .55]], .1, .05, 1), c, [0, .72, .6], [.18, 0, 0]);
  // nose ornament + rear wing vary by driver
  const n = i % 4; if (n === 0) k.add(slab([[-.3, 0], [.3, 0], [.12, .3], [-.5, .5]], .07, .02), c, [0, .52, -1.05], [0, -PI / 2, 0]);
  if (n === 1) k.add(lathe([[.05, 0], [.1, .2], [.26, .32], [.24, .34]], 16), c, [0, .4, -1.55], [-PI / 2, 0, 0]);
  if (n === 2) for (const s of [-1, 1]) k.add(horn([[s * .15, .4, -1.45], [s * .45, .55, -1.7], [s * .5, .85, -1.75]], .09, .02), c);
  if (n === 3) for (let q = 0; q < 5; q++) k.add(cone(.07, .3 - Math.abs(q - 2) * .05, 6), c, [(q - 2) * .14, .66, -1.2]);
  const w = (i >> 1) % 4; if (w === 0) k.add(slab([[-1, 0], [1, 0], [1.12, .22], [0, .1], [-1.12, .22]], .3, .03), c, [0, 1.42, 1.35]).add(box(.07, .6, .16), dk, [.4, 1.15, 1.32]).add(box(.07, .6, .16), dk, [-.4, 1.15, 1.32]);
  if (w === 1) for (const s of [-1, 1]) k.add(slab([[0, 0], [.5, .1], [.75, .85], [.25, .5]], .08, .03), c, [s * .72, .8, .85], [0, -PI / 2, s * -.25]);
  if (w === 2) k.add(tor(.52, .07, 8, 22, PI), c, [0, 1.0, 1.32]).add(tor(.34, .05, 8, 20, PI), b, [0, 1.0, 1.32]);
  if (w === 3) for (let q = 0; q < 5; q++) k.add(slab([[-.1, 0], [.1, 0], [.05, .75], [0, .9], [-.05, .75]], .05, .02), q % 2 ? b : c, [(q - 2) * .13, .85, 1.3], [.3, 0, -(q - 2) * .33]);
  return k.geo();
}
let WHEEL;
function wheelGeo() {
  if (WHEEL) return WHEEL; const k = new Kit().add(cyl(.36, .36, .34, 18), '#2a2140', [0, 0, 0], [0, 0, PI / 2]).add(cyl(.22, .22, .37, 14), '#ffd21f', [0, 0, 0], [0, 0, PI / 2]).add(cyl(.09, .09, .41, 8), '#2a2140', [0, 0, 0], [0, 0, PI / 2]);
  for (let i = 0; i < 5; i++) k.add(box(.39, .3, .05), '#2a2140', [0, 0, 0], [i / 5 * PI, 0, 0]); return WHEEL = k.geo();
}
class KartModel {
  constructor(d) {
    this.d = d; const g = this.g = new THREE.Group(); this.root = new THREE.Group(); g.add(this.root); this.mat = inkMat(); this.body = inked(kartGeo(d), this.mat, .022); this.root.add(this.body); this.wheels = [];
    const wm = inkMat(); for (const [x, z, s] of [[-.86, -1.02, 1], [.86, -1.02, 1], [-.9, .98, 1.18], [.9, .98, 1.18]]) { const p = new THREE.Group(), w = inked(wheelGeo(), wm, .02); p.position.set(x, .36 * s, z); w.scale.setScalar(s); p.add(w); this.root.add(p); this.wheels.push([p, w]); }
    this.rig = new Rig(d); this.rig.g.scale.setScalar(1.12); this.rig.g.position.set(0, .56, .22); this.root.add(this.rig.g);
    this.ph = new Phantom(d); this.ph.g.position.set(.0, .7, 1.7); g.add(this.ph.g);
  }
  detail(on) { this.rig.detail(on); this.body.ink.visible = on; this.wheels.forEach(w => w[1].ink.visible = on); }
}
/* giant marble hand, the running gag of every track */
function handGeo(col, col2) {
  const k = new Kit(); k.add(cyl(.55, .75, 1.3, 14), col2, [0, .5, 0], [0, 0, 0], [1, 1, .7]).add(slab([[-.6, 0], [.6, 0], [.8, 1.1], [.55, 1.5], [-.6, 1.45], [-.75, .8]], .45, .12, 1), col, [0, 1.1, 0]);
  const f = [[-.56, 2.5, -.25, 1.25, -.1], [-.2, 2.65, -.05, 1.5, -.7], [.2, 2.6, .1, 1.45, -.9], [.55, 2.4, .35, 1.1, .1]];
  for (const [x, y, z, l, b] of f) { k.add(cap(.17, l * .5), col, [x, y, b * .1], [-b * .35, 0, -z]); k.add(cap(.15, l * .45), col, [x + z * .6, y + l * .62, b * .55], [-b * 1.0, 0, -z * 1.4]); k.add(tor(.18, .05, 6, 14), col2, [x, y - .15, 0], [PI / 2, 0, 0]); }
  return k.add(cap(.19, .55), col, [-1.0, 1.9, .05], [0, 0, .75]).add(cap(.16, .4), col, [-1.35, 2.45, 0], [0, 0, .25]).geo();
}
