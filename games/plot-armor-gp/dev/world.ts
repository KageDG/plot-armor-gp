// Entwickler-Ansicht: Strecke ?t=0..3&at=<Kontrollpunkt>&q=0..2
import * as THREE from 'three';
import { loadAll } from '../src/client/gfx/assets.ts'; import { Stage } from '../src/client/gfx/stage.ts'; import { World } from '../src/client/gfx/world.ts'; import { getTrack } from '../src/shared/tracks.ts'; import { RacerModel, idlePose } from '../src/client/gfx/racer.ts'; import { G } from '../src/client/gfx/materials.ts';
const q = new URLSearchParams(location.search), ti = +(q.get('t') ?? 0), tr = getTrack(ti); await loadAll(() => {});
const st = new Stage(document.getElementById('c') as HTMLCanvasElement, +(q.get('q') ?? 2)); st.auto = false; st.setTheme(ti); const t0 = performance.now(); const w = new World(tr, ti, st.q); st.scene.add(w.group); console.log('world ms', (performance.now() - t0) | 0);
(window as any).go = (at: number, hi = 0) => {
  const s = tr.at(at), y = tr.yawAt(s); const ks = [0, 7, 12, 19].map((o, i) => { const m = new RacerModel((i + Math.floor(at)) % 8); const p = tr.pos(s + o, (i % 2 ? 2.4 : -0.6) * (i ? 1 : 0)); const po = idlePose(); po.v = 30; m.update(po, 0.016, 1); m.place(p.x, p.y, p.z, tr.yawAt(s + o), 0, 0); m.lod(o < 10 ? 6 : 20); st.scene.add(m.root); return m; });
  const p = tr.pos(s, 0), f = new THREE.Vector3(Math.sin(y), 0, Math.cos(y)); st.cam.fov = 72; if (hi) { st.cam.position.set(p.x - f.x * 40, p.y + hi, p.z - f.z * 40); st.cam.lookAt(p.x + f.x * 40, p.y, p.z + f.z * 40); } else { st.cam.position.set(p.x - f.x * 6.3, p.y + 3.3, p.z - f.z * 6.3); st.cam.lookAt(p.x + f.x * 7, p.y + 1.0, p.z + f.z * 7); } st.cam.updateProjectionMatrix(); st.cam.updateMatrixWorld();
  st.follow(new THREE.Vector3(p.x, p.y, p.z), f); G.uTime.value = 3 + at; w.update(3 + at, 0.1, st.cam.position, '', ''); st.render(0); const i = st.r.info.render; console.log(`at ${at} calls ${i.calls} tris ${i.triangles}`); for (const k of ks) k.root.removeFromParent();
};
document.title = 'ready';
