/* POSEDRIFT tracks: spline, road, landscape, sky. Point = [x, z, y, half road width] */
'use strict';
const TRACKS = [
  { id: 'riviera', name: 'Riviera Rosso', sub: { en: 'Marble coast, sulphur sky', de: 'Marmorküste, Schwefelhimmel' }, bpm: 124, key: 0, seed: 7, color: '#ff5f7e',
    pts: [[0, 0, 0], [0, -120, 0], [22, -205, 4], [92, -245, 9], [172, -215, 11], [196, -140, 8], [152, -78, 5], [170, -8, 8], [250, 22, 12], [302, 92, 9], [262, 172, 4], [172, 184, 2], [112, 130, 5], [52, 152, 4], [10, 92, 1]],
    w: 9.5, sh: 6, ramps: [[.165, 0], [.565, 0]], pads: [[.06, -4], [.33, 4], [.49, -3], [.86, 0]], haz: [[.27, 1.1], [.41, 1.5], [.70, 1.2], [.79, 1.7]], hazK: 'bust', drops: [.03, .12, .22, .36, .46, .62, .74, .9],
    pal: { sun: '#fff6c9', top: '#ffc21a', mid: '#ffe27a', low: '#ff9fb0', cloud: '#fff4d0', fog: '#ffd98a', shade: '#8f5bc4', road: '#e86d8c', road2: '#d65580', line: '#fff3d6', kA: '#1ba6a6', kB: '#fff3d6', dirt: '#f5c069', ground: '#35b08a', ground2: '#1f8f86', wall: '#fff3d6', wall2: '#e0315f', sea: '#128fb0', sea2: '#6fe0d8', ink: '#2a1048' }, sunDir: [.5, .75, .3] },
  { id: 'ossuary', name: 'Ossuary Canyon', sub: { en: 'Racing through something’s ribs', de: 'Mitten durch fremde Rippen' }, bpm: 134, key: 3, seed: 21, color: '#19c2b4',
    pts: [[0, 0, 4], [0, -112, 2], [-48, -182, 6], [-130, -194, 13], [-176, -132, 17], [-134, -68, 12], [-150, 2, 7], [-222, 42, 5], [-238, 122, 9], [-168, 176, 15], [-86, 144, 17], [-58, 214, 13], [14, 236, 9], [64, 172, 7], [20, 86, 5]],
    w: 9, sh: 5.5, ramps: [[.10, 0], [.40, 0], [.68, 0]], pads: [[.05, 4], [.27, -3], [.52, 4], [.84, -4], [.95, 0]], haz: [[.19, 1.4], [.33, 1.2], [.58, 1.8], [.77, 1.3]], hazK: 'skull', drops: [.02, .15, .24, .36, .47, .61, .73, .81, .91],
    pal: { sun: '#fff', top: '#0f8f9e', mid: '#2cc9b8', low: '#d8f5a2', cloud: '#eafff0', fog: '#8fe0bd', shade: '#6a4fc0', road: '#7d57c2', road2: '#6a45b0', line: '#ffe9b8', kA: '#ff7a2f', kB: '#fff0cf', dirt: '#ffb35c', ground: '#f7873f', ground2: '#d9552f', wall: '#fff0cf', wall2: '#6a45b0', sea: '#d9552f', sea2: '#f7873f', ink: '#260f3f' }, sunDir: [-.5, .7, .35] },
  { id: 'opera', name: 'Midnight Opera', sub: { en: 'The road floats, the masks watch', de: 'Die Straße schwebt, die Masken schauen zu' }, bpm: 142, key: 5, seed: 33, color: '#c23bff', floating: true,
    pts: [[0, 30, 0], [0, -90, 0], [38, -178, 4], [122, -202, 10], [186, -142, 16], [156, -58, 19], [70, -32, 20], [-50, -28, 18], [-140, -50, 12], [-200, 14, 7], [-176, 104, 4], [-96, 124, 2], [-34, 112, 0]],
    w: 8.5, sh: 1.4, ramps: [[.085, 0], [.50, 0], [.80, 0]], pads: [[.04, 3], [.24, -3], [.44, 3], [.60, -3], [.93, 0]], haz: [[.18, 1.3], [.31, 1.7], [.68, 1.4], [.88, 1.9]], hazK: 'mask', drops: [.02, .13, .21, .28, .36, .55, .64, .75, .9],
    pal: { sun: '#ffe27a', top: '#120a3a', mid: '#3a128a', low: '#e0267e', cloud: '#ff5fa8', fog: '#4a1690', shade: '#5a46d8', road: '#fbf4e6', road2: '#efe2d0', line: '#1a0f2e', kA: '#ffd21f', kB: '#d3163f', dirt: '#7b2bd6', ground: '#2a0f66', ground2: '#1b0a48', wall: '#ffd21f', wall2: '#b0124a', sea: '#2a0f66', sea2: '#6a1fc0', ink: '#0d0524' }, sunDir: [.3, .85, .45] }
];

class Track {
  constructor(d) {
    this.d = d; this.group = new THREE.Group(); this.anim = []; const R = this.R = rng(d.seed), P = d.pts;
    const cv = new THREE.CatmullRomCurve3(P.map(p => V3(p[0], p[2], p[1])), true, 'centripetal'); cv.arcLengthDivisions = 1200;
    this.len = cv.getLength(); const N = this.N = Math.round(this.len / 2); this.seg = this.len / N;
    const f = () => new Float32Array(N); Object.assign(this, { x: f(), y: f(), z: f(), tx: f(), tz: f(), rx: f(), rz: f(), h: f(), slope: f(), curv: f(), w: f() });
    for (let i = 0; i < N; i++) { const p = cv.getPointAt(i / N); this.x[i] = p.x; this.y[i] = p.y; this.z[i] = p.z; this.w[i] = d.w; }
    const blur = (a, r, n, ang) => { for (let k = 0; k < n; k++) { const b = a.slice(); for (let i = 0; i < N; i++) { let s = 0; for (let j = -r; j <= r; j++) s += b[(i + j + N) % N]; a[i] = s / (2 * r + 1); } } }; blur(this.y, 5, 2); blur(this.x, 3, 1); blur(this.z, 3, 1);
    for (let i = 0; i < N; i++) { const a = (i + N - 1) % N, b = (i + 1) % N; let tx = this.x[b] - this.x[a], tz = this.z[b] - this.z[a]; const l = Math.hypot(tx, tz); tx /= l; tz /= l; this.tx[i] = tx; this.tz[i] = tz; this.rx[i] = -tz; this.rz[i] = tx; this.h[i] = Math.atan2(tx, -tz); this.slope[i] = (this.y[b] - this.y[a]) / l; }
    for (let i = 0; i < N; i++) this.curv[i] = angDiff(this.h[(i + 2) % N], this.h[(i + N - 2) % N]) / (4 * this.seg); blur(this.curv, 4, 2);
    const at = t => Math.round(t * N) % N;
    this.ramps = d.ramps.map(([t]) => ({ i: at(t), n: 4 })); this.pads = d.pads.map(([t, l]) => ({ i: at(t), l }));
    this.haz = d.haz.map(([t, s], n) => ({ i: at(t), s, p: n * 1.7, dead: 0, l: 0, x: 0, y: 0, z: 0 }));
    this.drops = []; d.drops.forEach((t, n) => { for (let q = 0; q < 6; q++) { const i = (at(t) + q * 3) % N, l = n % 3 === 0 ? Math.sin(q * .9) * 5 : n % 3 === 1 ? (q % 2 ? 4.5 : -4.5) : (q - 2.5) * 2.2; this.drops.push({ i, l, x: this.x[i] + this.rx[i] * l, y: this.y[i] + 1.1, z: this.z[i] + this.rz[i] * l, off: 0 }); } });
    this.lim = d.w + d.sh;
  }
  ramp(i, t, lat) { for (const r of this.ramps) { const k = ((i - r.i + this.N) % this.N) + t; if (k >= 0 && k < r.n && Math.abs(lat) < 5.6) return k / r.n; } return 0; }
  locate(k) { // refresh k.idx, k.lat, k.gy from world position
    const N = this.N; let best = 1e9, bi = k.idx; for (let j = -8; j <= 14; j++) { const i = (k.idx + j + N) % N, dx = k.x - this.x[i], dz = k.z - this.z[i], q = dx * dx + dz * dz; if (q < best) { best = q; bi = i; } }
    const dx = k.x - this.x[bi], dz = k.z - this.z[bi], t = clamp((dx * this.tx[bi] + dz * this.tz[bi]) / this.seg, -.5, .5); k.idx = bi; k.frac = t; k.lat = dx * this.rx[bi] + dz * this.rz[bi]; k.slope = this.slope[bi]; k.gy = this.y[bi] + this.slope[bi] * t * this.seg; k.rmp = this.ramp(bi, t, k.lat); k.gy += k.rmp * 1.7;
  }
  build(scene) {
    const d = this.d, p = d.pal, N = this.N, G = this.group, lim = this.lim; scene.add(G);
    LOOK.uFog.value.set(p.fog); LOOK.uShade.value.set(p.shade); LOOK.uInk.value.set(p.ink); LOOK.uSun.value.set(...d.sunDir).normalize(); LOOK.uFogD.value.set(d.floating ? 110 : 120, d.floating ? 460 : 520);
    /* road ribbon */
    const strip = (rows, mat) => { const V = [], U = [], I = [], C = rows.length; for (let i = 0; i <= N; i++) { const j = i % N; for (const [l, y, u] of rows) { V.push(this.x[j] + this.rx[j] * l, this.y[j] + y, this.z[j] + this.rz[j] * l); U.push(u, i * this.seg); } } for (let i = 0; i < N; i++) for (let c = 0; c < C - 1; c++) { const a = i * C + c, b = a + C; I.push(a, a + 1, b, b, a + 1, b + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; G.add(m); return m; };
    const L = this.len, U = Object.assign({ uW: { value: d.w }, uLim: { value: lim }, uLen: { value: L }, a: { value: COL(p.road) }, b: { value: COL(p.road2) }, ln: { value: COL(p.line) }, kA: { value: COL(p.kA) }, kB: { value: COL(p.kB) }, dt: { value: COL(p.dirt) }, uPiano: { value: d.floating ? 1 : 0 } }, LOOK);
    const vs = `varying vec2 u; varying float vD; void main(){ u=uv; vec4 m=modelViewMatrix*vec4(position,1.); vD=-m.z; gl_Position=projectionMatrix*m; }`;
    strip([[-lim, 0, -lim], [-d.w, 0, -d.w], [0, 0, 0], [d.w, 0, d.w], [lim, 0, lim]], new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: U, vertexShader: vs, fragmentShader: `
      varying vec2 u; varying float vD; uniform float uW,uLim,uLen,uPiano,uPx; uniform vec3 a,b,ln,kA,kB,dt,uFog,uInk; uniform vec2 uFogD;
      float aa(float e,float x){ float w=fwidth(x)+1e-4; return smoothstep(e-w,e+w,x); }
      void main(){ float x=abs(u.x), v=u.y;
        float st=aa(.5,abs(fract(v/16.)-.5)*2.); vec3 c=mix(a,b,st);
        if(uPiano>.5){ float k=v/2.6, f=fract(k), i=mod(floor(k),7.); c=mix(uInk,a,aa(.03,min(f,1.-f))); float bl=(i<.5||i>2.5&&i<3.5)?0.:1.; c=mix(c,uInk,bl*(1.-aa(.27,min(f,1.-f)))*aa(uW*.42,x)*(1.-aa(uW-.9,x))); }
        else { float dash=(1.-aa(.16,x))*aa(.5,abs(fract(v/8.)-.5)*2.); c=mix(c,ln,dash);
          float h=sin((u.x*1.4+v)*2.2)*.5+.5; c=mix(c,b*.86,(1.-smoothstep(20.,50.,vD))*smoothstep(.8,.95,h)*smoothstep(uW*.45,uW*.95,x)); }
        float cb=aa(uW-1.,x); c=mix(c,mix(kA,kB,aa(.5,abs(fract(v/5.)-.5)*2.)),cb);
        c=mix(c,uInk,aa(uW-1.14,x)*(1.-aa(uW-.98,x))); c=mix(c,uInk,aa(uW-.02,x)*(1.-aa(uW+.16,x)));
        float o=aa(uW+.12,x); float w=smoothstep(.6,.9,sin(u.x*1.1+sin(v*.35)*1.6)*.5+.5); c=mix(c,mix(dt,dt*.88,w),o);
        float s=v<2.4?1.:0.; vec2 q=floor(vec2(u.x/1.2,v/1.2)); if(v<2.4&&x<uW-1.) c=mix(uInk,vec3(1.),mod(q.x+q.y,2.));
        gl_FragColor=vec4(mix(c,uFog,smoothstep(uFogD.x,uFogD.y,vD)*.92),1.); }` }));
    /* walls */
    const wm = s => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: Object.assign({ a: { value: COL(p.wall) }, b: { value: COL(p.wall2) } }, LOOK), vertexShader: vs, fragmentShader: `varying vec2 u; varying float vD; uniform vec3 a,b,uFog,uInk; uniform vec2 uFogD; void main(){ float f=abs(fract(u.y/6.+u.x*.35)-.5)*2.; float w=fwidth(f); vec3 c=mix(a,b,smoothstep(.5-w,.5+w,f)); c=mix(c,uInk,step(.9,u.x)+step(u.x,.04)); if(u.x<0.) c=b*.55; gl_FragColor=vec4(mix(c,uFog,smoothstep(uFogD.x,uFogD.y,vD)*.92),1.); }` });
    const dn = d.floating ? -3 : -9; for (const s of [-1, 1]) strip([[s * lim, dn, -1], [s * lim, -.01, -.01], [s * lim, 0, 0], [s * lim, 1.05, 1]], wm(s)); if (d.floating) strip([[-lim, dn, -1], [0, dn - 2, -1], [lim, dn, -1]], wm());
    this.land(G, p); this.sky(G, p); this.props(G, p);
  }
  near(x, z) { let b = 1e9, bi = 0; for (let i = 0; i < this.N; i += 2) { const q = (x - this.x[i]) ** 2 + (z - this.z[i]) ** 2; if (q < b) { b = q; bi = i; } } return [Math.sqrt(b), bi]; }
  height(x, z) {
    const [d, i] = this.near(x, z), id = this.d.id, L = this.lim, n = Math.sin(x * .021 + 1) * Math.cos(z * .017) + .5 * Math.sin(x * .05 + z * .043), t = smooth(L + 2, L + 60, d), base = this.y[i] - 1.1;
    if (id === 'riviera') { const coast = smooth(-60, -20, x + 16 * Math.sin(z * .02)) * smooth(-300, -262, z) * smooth(362, 330, x) * smooth(262, 225, z); return lerp(base, lerp(-9, 6 + n * 9 + 10 * smooth(60, 120, d), coast), t); }
    return lerp(base, 9 + n * 8 + 34 * smooth(46, 120, d) + 6 * Math.round(n * 2), t);
  }
  land(G, p) {
    const sea = new THREE.Mesh(new THREE.CircleGeometry(1400, 40), new THREE.ShaderMaterial({ uniforms: Object.assign({ a: { value: COL(p.sea) }, b: { value: COL(p.sea2) } }, LOOK), vertexShader: `varying vec3 w; varying float vD; void main(){ vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; vec4 m=viewMatrix*q; vD=-m.z; gl_Position=projectionMatrix*m; }`, fragmentShader: `varying vec3 w; varying float vD; uniform float uTime; uniform vec3 a,b,uFog; uniform vec2 uFogD; void main(){ vec2 q=w.xz*.06; q+=vec2(sin(q.y*1.3+uTime*.4),cos(q.x*1.1-uTime*.3))*.9; float f=abs(sin(q.x)+sin(q.y*1.2+sin(q.x*.6)*1.5)); float e=fwidth(f)+.02; float l=1.-smoothstep(.12-e,.12+e,f); vec3 c=mix(a,b,l*(1.-smoothstep(120.,420.,vD))); gl_FragColor=vec4(mix(c,uFog,smoothstep(uFogD.x*1.4,uFogD.y*1.7,vD)),1.); }` }));
    sea.rotation.x = -PI / 2; sea.position.set(0, this.d.floating ? -42 : -5, 0); G.add(sea); if (this.d.floating) return;
    const n = 110, S = 760, cx = this.d.id === 'riviera' ? 140 : -85, cz = 0, k = new THREE.PlaneGeometry(S, S, n, n); k.rotateX(-PI / 2); const P = k.attributes.position; for (let i = 0; i < P.count; i++) { P.setX(i, P.getX(i) + cx); P.setZ(i, P.getZ(i) + cz); P.setY(i, this.height(P.getX(i), P.getZ(i))); }
    const g = k.toNonIndexed(); g.computeVertexNormals(); const Q = g.attributes.position, C = [], a = COL(p.ground), b = COL(p.ground2), s = COL(p.dirt); for (let i = 0; i < Q.count; i += 3) { const y = (Q.getY(i) + Q.getY(i + 1) + Q.getY(i + 2)) / 3, ny = g.attributes.normal.getY(i), c = y < -2.5 ? s : ny < .8 ? b : Math.floor(y / 5) % 2 ? a : a.clone().lerp(b, .3); for (let q = 0; q < 3; q++) C.push(c.r, c.g, c.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); G.add(new THREE.Mesh(g, inkMat()));
  }
  sky(G, p) {
    const m = this.skyM = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: Object.assign({ A: { value: COL(p.top) }, B: { value: COL(p.mid) }, C: { value: COL(p.low) }, D: { value: COL(p.cloud) }, S: { value: COL(p.sun) }, uNight: { value: this.d.floating ? 1 : 0 } }, LOOK),
      vertexShader: `varying vec3 v; void main(){ v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec3 v; uniform vec3 A,B,C,D,S,uInk; uniform float uTime,uPx,uNight; void main(){ vec3 d=normalize(v); float y=d.y, a=atan(d.x,d.z);
        vec3 c=mix(C,B,smoothstep(-.02,.2,y)); c=mix(c,A,smoothstep(.2,.62,y));
        float r=sin(a*18.)*.5+.5; c=mix(c,c*1.07+.02,smoothstep(.45,.55,r)*smoothstep(.0,.3,y));
        vec2 q=vec2(a*3.,y*9.); q.x+=uTime*.012; float n=sin(q.x*1.7+sin(q.y*1.9)*1.4)+.7*sin(q.x*3.1-q.y*2.3+1.)+.45*sin(q.x*6.3+q.y*4.1); float cl=n-1.05-abs(y-.24)*5.2; float e=min(fwidth(cl),.12)+.01;
        float inC=smoothstep(-e,e,cl); float sw=smoothstep(-.1,.1,sin(cl*13.)); c=mix(c,mix(D,mix(D,C,.55),sw*step(.12,cl)),inC); c=mix(c,uInk,(1.-smoothstep(0.,.05+e,abs(cl)))*.75*step(-.0,y));
        vec3 sd=normalize(vec3(-.28,.36,-.9)); float s=acos(dot(d,sd)); float se=min(fwidth(s),.01); float R=.15; c=mix(c,S,1.-smoothstep(R-se,R+se,s)); c=mix(c,uInk,(1.-smoothstep(.004,.004+se,abs(s-R-.012)))*.8); if(uNight>.5){ float s2=acos(dot(d,normalize(sd+vec3(.09,.035,0.)))); c=mix(c,mix(B,A,.3),(1.-smoothstep(R*.86-se,R*.86+se,s2))*(1.-smoothstep(R-se,R+se,s))); vec2 g=floor(vec2(a*40.,y*50.)); float h=fract(sin(dot(g,vec2(12.9,78.2)))*43758.5); vec2 f=fract(vec2(a*40.,y*50.))-.5; c=mix(c,S,step(.965,h)*step(.15,y)*(1.-smoothstep(.0,.12,abs(f.x)*abs(f.y)*9.+length(f)*.12))*(1.-inC)); }
        gl_FragColor=vec4(c,1.); }` })); m.renderOrder = -5; m.frustumCulled = false; G.add(m);
  }
  inst(G, geo, list, w = .05, glow) { // list of [x,y,z,ry,s,(tint)]
    if (!list.length) return; const m = new THREE.InstancedMesh(geo, glow ? inkMat({ glow: .25, glowC: glow }) : inkMat(), list.length), o = new THREE.InstancedMesh(geo, outlineMat(w), list.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    list.forEach((a, i) => { const s = Array.isArray(a[4]) ? a[4] : [a[4], a[4], a[4]]; M.compose(V3(a[0], a[1], a[2]), q.setFromEuler(e.set(a[6] || 0, a[3], a[7] || 0, 'YXZ')), V3(...s)); m.setMatrixAt(i, M); o.setMatrixAt(i, M); m.setColorAt(i, COL(a[5] || '#fff')); });
    m.frustumCulled = o.frustumCulled = false; G.add(m, o); return [m, o];
  }
  props(G, p) {
    const R = this.R, d = this.d, N = this.N, lim = this.lim, W = d.w, K = () => new Kit(), dk = p.ink, floor = (x, z) => d.floating ? -4 : this.height(x, z);
    const scatter = (n, a, b, rad, fn) => { const out = []; let tries = 0; while (out.length < n && tries++ < n * 14) { const i = R() * N | 0, s = R() < .5 ? -1 : 1, l = s * (lim + a + R() * (b - a)), x = this.x[i] + this.rx[i] * l, z = this.z[i] + this.rz[i] * l, [q] = this.near(x, z); if (q < lim + rad) continue; const y = floor(x, z); const r = fn(x, y, z, i, s); if (r) out.push(r); } return out; };
    const side = (t, l, y = 0) => { const i = Math.round(t * N) % N; return [this.x[i] + this.rx[i] * l, this.y[i] + y, this.z[i] + this.rz[i] * l, -this.h[i]]; };
    /* start gate */
    const W2 = lim + .6, gate = K(); for (const s of [-1, 1]) { gate.add(cyl(.55, .8, 9, 10), p.wall, [s * W2, 4.5, 0]).add(cyl(1.1, 1.1, .5, 10), p.wall2, [s * W2, .3, 0]).add(cyl(1.1, .6, .7, 10), p.wall2, [s * W2, 9, 0]).add(sph(.85), p.kA, [s * W2, 10, 0]); }
    gate.add(slab([[-W2, 0], [W2, 0], [W2, 1.5], [W2 * .5, 2.6], [0, 3.4], [-W2 * .5, 2.6], [-W2, 1.5]], .7, .1), p.wall2, [0, 7.3, 0]).add(slab([[-W2 + .8, .35], [W2 - .8, .35], [W2 - .8, 1.35], [W2 * .5, 2.2], [0, 2.9], [-W2 * .5, 2.2], [-W2 + .8, 1.35]], 1.3, 0), p.wall, [0, 7.3, 0]);
    const gx = side(0, 0); this.inst(G, gate.geo(), [[gx[0], gx[1], gx[2], gx[3], 1]], .07);
    const tc = document.createElement('canvas'); tc.width = 1024; tc.height = 128; this.gateDraw = () => { const g = tc.getContext('2d'); g.clearRect(0, 0, 1024, 128); g.fillStyle = p.ink; g.font = '104px "Dela Gothic One", "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('POSEDRIFT', 512, 70, 960); gt.needsUpdate = true; }; const gt = new THREE.CanvasTexture(tc); this.gateDraw();
    for (const s of [0, PI]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(W2 * 1.25, W2 * .156), new THREE.MeshBasicMaterial({ map: gt, transparent: true })); m.position.set(gx[0], gx[1] + 8.75, gx[2]); m.rotation.y = gx[3] + s; m.translateZ(.7); G.add(m); }
    /* ramps and pads */
    const rk = K().add(slab([[0, 0], [8, 0], [8, 1.7]], 11, .02), p.kA, [0, .02, 0], [0, PI / 2, 0]); for (let i = 0; i < 3; i++) rk.add(slab([[-2.6, 0], [0, 1.1], [2.6, 0], [2.6, .8], [0, 1.9], [-2.6, .8]], .05, 0), i % 2 ? '#fff' : p.wall2, [0, .42 + i * .5, -1.6 - i * 2.4], [-PI / 2 + .21, 0, 0]);
    this.inst(G, rk.geo(), this.ramps.map(r => [this.x[r.i], this.y[r.i], this.z[r.i], -this.h[r.i], 1, 0, Math.atan(this.slope[r.i])]), .05);
    const pk = K(); for (let i = 0; i < 3; i++) pk.add(slab([[-1.7, 0], [0, 1.2], [1.7, 0], [1.7, .9], [0, 2.1], [-1.7, .9]], .05, 0), i % 2 ? '#fff' : '#ffd21f', [0, .1, 1.6 - i * 1.7], [-PI / 2, 0, 0]); pk.add(box(4, .06, 6), '#e3223f', [0, .04, 0]);
    this.inst(G, pk.geo(), this.pads.map(r => [this.x[r.i] + this.rx[r.i] * r.l, this.y[r.i], this.z[r.i] + this.rz[r.i] * r.l, -this.h[r.i], 1, 0, Math.atan(this.slope[r.i])]), .04);
    /* ink drops */
    const dg = K().add(lathe([[0, -.5], [.25, -.42], [.38, -.18], [.33, .08], [.14, .38], [0, .72]], 10), '#ffd21f').add(tor(.52, .05, 6, 18), '#fff', [0, -.12, 0], [PI / 2, 0, 0]).geo(); this.dropM = this.inst(G, dg, this.drops.map(o => [o.x, o.y, o.z, 0, 1]), .045);
    /* hazards */
    const hk = K(); if (d.hazK === 'bust') { hk.add(cyl(1, 1.2, .9, 12), p.wall2, [0, .5, 0]).add(cyl(.8, .9, .3, 12), '#fff', [0, 1.1, 0]).add(lathe([[0, 0], [.5, 0], [.95, .5], [.85, .8], [.3, 1], [.28, 1.3], [0, 1.3]], 14), '#fff7ea', [0, 1.2, 0], [0, 0, 0], [1.1, 1, .7]).add(sph(.52), '#fff7ea', [0, 2.85, 0], [0, 0, 0], [.85, 1.2, .95]).add(cone(.12, .4, 4), '#fff7ea', [0, 2.8, .5], [-.4, 0, 0]); for (let i = 0; i < 8; i++) hk.add(sph(.2), '#ffd21f', [Math.cos(i / 8 * TAU) * .42, 3.2, Math.sin(i / 8 * TAU) * .42]); for (const s of [-1, 1]) hk.add(slab([[-.16, 0], [.16, .06], [.1, -.1]], .05, 0), dk, [s * .2, 2.92, .47]); }
    if (d.hazK === 'skull') { hk.add(sph(1.15), '#fff3da', [0, 1.7, 0], [0, 0, 0], [1, .95, 1.1]).add(box(1.1, .7, .9), '#fff3da', [0, .8, .5]).add(sph(.36), dk, [-.45, 1.65, .95], [0, 0, .3], [1, 1.1, .5]).add(sph(.36), dk, [.45, 1.65, .95], [0, 0, -.3], [1, 1.1, .5]).add(cone(.16, .3, 3), dk, [0, 1.2, 1.15]); for (let i = 0; i < 5; i++) hk.add(box(.05, .4, .1), dk, [-.4 + i * .2, .6, .95]); for (const s of [-1, 1]) hk.add(horn([[s * .8, 2, 0], [s * 1.9, 2.3, 0], [s * 2.3, 3.3, .2], [s * 1.8, 3.9, .3]], .32, .04), '#ff7a2f'); }
    if (d.hazK === 'mask') hk.add(new THREE.SphereGeometry(1.4, 18, 12, 0, PI), '#fff', [0, 1.9, -.4], [0, 0, 0], [1, 1.3, .7]).add(slab([[-.75, .1], [-.2, 0], [-.25, .25], [-.6, .4]], .2, 0), dk, [0, 2, .42]).add(slab([[.75, .1], [.2, 0], [.25, .25], [.6, .4]], .2, 0), dk, [0, 2, .42]).add(slab([[-.6, .2], [0, -.15], [.6, .2], [0, -.42]], .2, 0), '#d3163f', [0, 1.15, .42]).add(cyl(.07, .07, 1, 6), '#ffd21f', [0, .4, 0]).add(cyl(.9, 1, .22, 14), '#ffd21f', [0, .12, 0]);
    this.hazM = this.haz.map(h => { const g = inked(hk.geo(), inkMat(), .05); g.scale.setScalar(.92); G.add(g); return g; });
    /* set dressing */
    const hand = (list, c, c2) => this.inst(G, handGeo(c, c2), list, .05);
    if (d.id === 'riviera') {
      const cy = K().add(cyl(.18, .25, 1, 6), '#6b3a2a', [0, .4, 0]).add(lathe([[0, .6], [.75, 1.2], [.95, 2.4], [.6, 5], [0, 7.6]], 9), '#1f7f5c', [0, 0, 0], [0, 0, 0], 1, '#4fd08a').geo(); this.inst(G, cy, scatter(120, 2, 55, 1.5, (x, y, z) => y > -3 && [x, y - .2, z, R() * 6, .9 + R() * .8]));
      const vk = K().add(box(8, 7, 7), '#fff', [0, 3.5, 0]).add(cyl(.1, 6.6, 2.6, 4), '#e0452f', [0, 8.3, 0], [0, PI / 4, 0], [1, 1, .9]).add(box(3, 10, 3), '#fff', [3.2, 5, 1]).add(cyl(.1, 2.7, 1.6, 4), '#e0452f', [3.2, 10.8, 1], [0, PI / 4, 0]); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) vk.add(slab([[-.5, 0], [.5, 0], [.5, 1.3], [0, 1.8], [-.5, 1.3]], .2, .02), '#2a4b8d', [-2.6 + i * 2, 1.2, s * 3.5]).add(box(.9, 1.1, .2), '#2a4b8d', [-2.6 + i * 2, 5, s * 3.5]);
      this.inst(G, vk.geo(), scatter(46, 7, 48, 8, (x, y, z, i) => y > -2 && [x, y - 1.2, z, -this.h[i] + (R() < .5 ? PI / 2 : 0), .9 + R() * .6, ['#ffd9b8', '#ffb3a6', '#fff0c9', '#ffc4d6', '#c9f0e0'][R() * 5 | 0]]), .08);
      const ck = K(); for (let i = 0; i < 4; i++) ck.add(cyl(.42, .5, 6, 10), '#fff7ea', [0, 3, i * 4]).add(box(1.2, .4, 1.2), '#fff7ea', [0, 6.1, i * 4]).add(box(1.3, .4, 1.3), '#fff7ea', [0, .1, i * 4]); ck.add(box(1.4, 1, 13.6), '#ffe0ea', [0, 6.8, 6]); const cl = []; for (const [t, n, s] of [[.02, 5, -1], [.63, 5, 1], [.36, 4, 1]]) for (let i = 0; i < n; i++) { const q = side(t + i * 14 / this.len, s * (lim + 2), -.6); cl.push([q[0], q[1], q[2], q[3] + PI, 1]); } this.inst(G, ck.geo(), cl, .06);
      hand([[...side(.115, 26, -2), 5], [...side(.45, -26, -2), 6], [...side(.72, 27, -2), 5], [-90, -8, -60, 1.2, 11], [-130, -9, -190, .6, 14]], '#fff7ea', '#ffd21f');
      const bk = K().add(slab([[-3, 0], [2.4, 0], [3.6, 1.4], [-3.4, 1.2]], 2, .1), '#e0315f', [0, 0, 0]).add(slab([[0, 0], [2.8, .3], [0, 6]], .1, .02), '#fff7ea', [.1, 1.6, 0]).add(slab([[0, 0], [-2, .3], [0, 5]], .1, .02), '#ffd21f', [-.2, 1.6, 0]).add(cyl(.09, .09, 7, 6), dk, [0, 4, 0]); this.inst(G, bk.geo(), Array.from({ length: 12 }, (_, i) => [-120 - R() * 180, -5, -280 + i * 48, R() * 6, 1.4 + R()]), .06);
    }
    if (d.id === 'ossuary') {
      const rb = K(); for (const s of [-1, 1]) rb.add(horn([[s * .4, 13.6, 0], [s * 9, 13.8, 0], [s * 17.5, 10, .4], [s * 19.5, 3, 0], [s * 17.5, -4, -.8]], .95, .5, 18), '#fff3da'); rb.add(sph(1.5), '#fff3da', [0, 13.8, 0], [0, 0, 0], [1.1, 1, 1.4]).add(cone(.8, 3.4, 6), '#ffd9a0', [0, 16, .6], [.4, 0, 0]);
      const rl = []; for (const [t, n] of [[.215, 9], [.72, 10]]) for (let i = 0; i < n; i++) { const q = side(t + i * 7 / this.len, 0); rl.push([q[0], q[1], q[2], q[3], .94 + .06 * Math.sin(i)]); } this.inst(G, rb.geo(), rl, .09);
      const cc = K().add(new THREE.CapsuleGeometry(.6, 4, 3, 9), '#2f9e6a', [0, 2.3, 0], [0, 0, 0], 1, '#56d694'); for (const s of [-1, 1]) cc.add(horn([[s * .3, 2.4 + s * .4, 0], [s * 1.7, 2.5 + s * .4, 0], [s * 1.9, 4.6 + s * .5, 0]], .4, .34), '#3fbf80'); cc.add(sph(.4, 7, 5), '#ff4f8a', [0, 5, 0], [0, 0, 0], [1, .6, 1]); this.inst(G, cc.geo(), scatter(80, 2, 40, 2, (x, y, z) => [x, y - .4, z, R() * 6, .8 + R() * .9]));
      const ms = K().add(cyl(7, 10, 18, 9), '#e8653a', [0, 9, 0]).add(cyl(7.4, 7.2, 3, 9), '#ffb35c', [0, 13, 0]).add(cyl(5.5, 7, 5, 9), '#d9552f', [0, 20, 0]).add(cyl(6, 5.6, 1.6, 9), '#ffd08a', [0, 23, 0]); this.inst(G, ms.geo(), scatter(46, 26, 110, 22, (x, y, z) => [x, y - 5, z, R() * 6, [.8 + R() * .8, .8 + R() * 1.3, .8 + R() * .8]]), .1);
      const bn = K().add(new THREE.CapsuleGeometry(.3, 3, 2, 7), '#fff3da', [0, .4, 0], [0, 0, PI / 2]); for (const s of [-1, 1]) for (const q of [-1, 1]) bn.add(sph(.45, 7, 5), '#fff3da', [s * 1.9, .4 + q * .3, 0]); this.inst(G, bn.geo(), scatter(50, 1.5, 22, 1.5, (x, y, z) => [x, y + .1, z, R() * 6, .7 + R() * .8]));
      const sk = K().add(sph(9, 20, 14), '#fff3da', [0, 9, 0], [0, 0, 0], [1, .95, 1.1]).add(box(9, 6, 8), '#fff3da', [0, 2, 5]).add(sph(3), dk, [-3.6, 9, 7.2], [0, 0, .3], [1, 1.1, .6]).add(sph(3), dk, [3.6, 9, 7.2], [0, 0, -.3], [1, 1.1, .6]).add(cone(1.3, 2.6, 3), dk, [0, 5.6, 9.2]); for (const s of [-1, 1]) sk.add(horn([[s * 7, 12, 0], [s * 15, 14, 0], [s * 19, 22, 2], [s * 15, 29, 4]], 2.4, .3), '#7d57c2'); for (let i = 0; i < 7; i++) sk.add(box(.3, 2.6, .5), dk, [-3.6 + i * 1.2, 1, 9]);
      this.inst(G, sk.geo(), [[...side(.14, 44, 2).slice(0, 3), -this.h[Math.round(.14 * N)] - .4, 1], [...side(.47, -46, 3).slice(0, 3), -this.h[Math.round(.47 * N)] + .8, .9]], .12); hand([[...side(.3, 25, -1), 5], [...side(.9, -25, -1), 5.5], [...side(.6, 26, -1), 5]], '#ffd9a0', '#7d57c2');
    }
    if (d.id === 'opera') {
      const cu = K(); for (let i = 0; i < 9; i++) cu.add(cyl(1.9, 2.3, 66, 8), i % 2 ? '#d3163f' : '#a50f45', [-16 + i * 4, 0, (i % 2) * .8]); cu.add(box(38, 3, 5), '#ffd21f', [0, 32, 0]); for (let i = 0; i < 9; i++) cu.add(sph(2.3), '#ffd21f', [-16 + i * 4, 29, 1.4], [0, 0, 0], [1, .8, .7]); this.inst(G, cu.geo(), scatter(30, 40, 130, 46, (x, y, z, i, s) => [x, 8 + R() * 14, z, -this.h[i] - s * PI / 2, 1 + R() * .5]), .12);
      const co = K().add(cyl(1.5, 1.7, 60, 14), '#fbf4e6', [0, -12, 0]).add(cyl(2.8, 1.6, 2, 14), '#ffd21f', [0, 18.5, 0]).add(box(6, 1.2, 6), '#ffd21f', [0, 20, 0]).add(tor(1.75, .3, 6, 18), '#ffd21f', [0, 6, 0], [PI / 2, 0, 0]).add(sph(2.2), '#ff5fa8', [0, 22.6, 0]); const cs = []; for (let i = 0; i < 26; i++) for (const s of [-1, 1]) { const q = side(i / 26 + .01, s * (lim + 5)); if (this.near(q[0], q[2])[0] > lim + 3.5) cs.push([q[0], q[1], q[2], 0, 1]); } this.inst(G, co.geo(), cs, .08);
      const ch = K().add(tor(4, .3, 8, 24), '#ffd21f', [0, 0, 0], [PI / 2, 0, 0]).add(tor(2.2, .25, 8, 20), '#ffd21f', [0, 1.6, 0], [PI / 2, 0, 0]).add(cyl(.15, .15, 40, 6), '#ffd21f', [0, 20, 0]).add(sph(.9), '#ff5fa8', [0, -.6, 0]); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; ch.add(cone(.35, 1.4, 6), '#fff6c9', [Math.cos(a) * 4, 1, Math.sin(a) * 4]).add(cyl(.22, .22, .6, 8), '#fff', [Math.cos(a) * 4, .2, Math.sin(a) * 4]); } this.inst(G, ch.geo(), Array.from({ length: 11 }, (_, i) => { const q = side(i / 11 + .06, 0, 15); return [q[0], q[1], q[2], i, 1]; }), .07, '#ffe27a');
      const mk = K().add(new THREE.SphereGeometry(14, 24, 16, 0, PI), '#fff', [0, 0, 0], [0, 0, 0], [1, 1.3, .6]).add(slab([[-8, 1], [-2, 0], [-2.6, 3], [-6.6, 4.4]], 3, 0), dk, [0, 2, 7]).add(slab([[8, 1], [2, 0], [2.6, 3], [6.6, 4.4]], 3, 0), dk, [0, 2, 7]); const mj = s => { const k = K(); k.p = mk.p.slice(); k.n = mk.n.slice(); k.c = mk.c.slice(); k.u = mk.u.slice(); k.o = mk.o.slice(); return k.add(slab([[-6, 2 * s], [0, -1.6 * s], [6, 2 * s], [0, -4.4 * s]], 3, 0), '#d3163f', [0, -7, 6.4]).add(slab([[-3, 0], [0, 4], [3, 0], [0, -4]], 2, 0), '#ffd21f', [0, 11, 6.5]); };
      const ml = (o) => [.12, .34, .52, .7, .86].map((t, i) => { const s = (i + o) % 2 ? 1 : -1, q = side(t + o * .07, s * 78, 16); return [q[0], q[1], q[2], q[3] - s * PI / 2, 1.1]; }); this.inst(G, mj(1).geo(), ml(0), .12); this.inst(G, mj(-1).geo(), ml(1), .12);
      hand([[...side(.02, 30, -12), 9], [...side(.23, -30, -14), 9], [...side(.63, 32, -14), 9], [...side(.93, -30, -12), 9]], '#ffd21f', '#d3163f');
      const st = K().add(slab(Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU + PI / 2, r = i % 2 ? .45 : 1; return [Math.cos(a) * r, Math.sin(a) * r]; }), .3, .06), '#ffe27a'); this.inst(G, st.geo(), scatter(70, 10, 90, 6, (x, y, z) => [x, 10 + R() * 45, z, R() * 6, .8 + R() * 1.6]), .05, '#fff6c9');
    }
  }
  tick(t, dt, cam) {
    if (this.skyM) this.skyM.position.copy(cam); const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(); if (this.dropM) { this.drops.forEach((o, i) => { const s = o.off > 0 ? 0 : 1; M.compose(V3(o.x, o.y + Math.sin(t * 3 + i) * .15, o.z), q.setFromEuler(e.set(0, t * 2.5 + i, 0)), V3(s, s, s)); this.dropM[0].setMatrixAt(i, M); this.dropM[1].setMatrixAt(i, M); }); this.dropM[0].instanceMatrix.needsUpdate = this.dropM[1].instanceMatrix.needsUpdate = true; }
    this.haz.forEach((h, i) => { const m = this.hazM && this.hazM[i]; if (!m) return; m.visible = h.dead <= 0; m.position.set(h.x, h.y + Math.abs(Math.sin(t * 6 + i)) * .18, h.z); m.rotation.y = -this.h[h.i] + Math.sin(t * 2 + i) * .3; });
  }
  hazStep(wt, dt) { for (const h of this.haz) { h.l = Math.sin(wt * h.s * .62 + h.p) * (this.d.w - 2.2); h.x = this.x[h.i] + this.rx[h.i] * h.l; h.y = this.y[h.i]; h.z = this.z[h.i] + this.rz[h.i] * h.l; if (h.dead > 0) h.dead -= dt; } for (const o of this.drops) if (o.off > 0) o.off -= dt; }
}
