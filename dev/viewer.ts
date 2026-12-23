// Entwickler-Ansicht: alle Figuren von vorn/hinten oder Requisiten (?props)
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { loadAll, props, tex } from '../src/client/gfx/assets.ts';
import { RacerModel, idlePose } from '../src/client/gfx/racer.ts';
import { propMat, patch } from '../src/client/gfx/materials.ts';
const q = new URLSearchParams(location.search), W = innerWidth, H = innerHeight;
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(W, H); r.toneMapping = THREE.ACESFilmicToneMapping; document.body.append(r.domElement);
const sc = new THREE.Scene(); sc.background = new THREE.Color('#7fb4e8'); const pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.55;
const sun = new THREE.DirectionalLight('#fff1d6', 3); sun.position.set(3, 6, 4); sc.add(sun, new THREE.HemisphereLight('#bfd8ff', '#8a6a7a', 0.8));
await loadAll(() => {});
const cam = new THREE.PerspectiveCamera(28, W / H, 0.1, 400);
if (q.has('props')) {
  const m = propMat(), leaf = patch(new THREE.MeshStandardMaterial({ map: tex.leaf, vertexColors: true, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 }), { key: 'lf', toon: 0.3, rim: 0 }); let x = 0, z = 0; const only = q.get('props')?.split(',').filter(Boolean);
  let row = 0; for (const k in props) { if (only?.length && !only.includes(k)) continue; const g = props[k]; g.computeBoundingSphere(); const s = 2.4 / g.boundingSphere!.radius; const o = new THREE.Mesh(g, /_l$|gras/.test(k) ? leaf : m); o.scale.setScalar(s); o.position.set(x * 5.4 - g.boundingSphere!.center.x * s, -row * 5.6 - g.boundingSphere!.center.y * s, 0); o.rotation.y = 0.35; sc.add(o); if (++x >= +(q.get('c') ?? 9)) { x = 0; row++; } }
  const c = +(q.get('c') ?? 9); cam.position.set((c - 1) * 2.7, -row * 2.8 + 3, 75 * (c / 9)); cam.lookAt((c - 1) * 2.7, -row * 2.8, 0);
} else {
  const back = q.has('back'), only = q.get('o'); let n = 0; const ids = only ? [+only] : [0, 1, 2, 3, 4, 5, 6, 7];
  for (const i of ids) { const m = new RacerModel(i); const p = idlePose(); m.setExpr(+(q.get('e') ?? 0), 9); m.update(p, 0.016, 0); m.place(only ? 0 : ((n % 4) - 1.5) * -2.7, only ? 0 : n < 4 ? 1.55 : -1.45, 0, back ? Math.PI - 0.35 : 0.5, 0, 0); sc.add(m.root); n++; }
  cam.position.set(0, only ? 2 : 3, only ? 7 : 14); cam.lookAt(0, only ? 0.9 : 0.9, 0);
}
r.render(sc, cam); document.title = 'ready';
