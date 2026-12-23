import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { CHARS } from '../../shared/content.ts';
import { smoothNormals } from './materials.ts';
export type RacerGeo = Record<'body' | 'driver' | 'head' | 'face' | 'wheelF' | 'wheelR', THREE.BufferGeometry>;
export const racers: RacerGeo[] = [], racersLo: RacerGeo[] = [];
export const props: Record<string, THREE.BufferGeometry> = {};
export const tex: Record<string, THREE.Texture> = {};
const base = (import.meta as any).env?.BASE_URL ?? './';
/** 16-Bit-Farben auf 8 Bit packen, spart ein Drittel Speicher auf dem Handy */
function slim(g: THREE.BufferGeometry) {
  const c = g.attributes.color; if (c) { const a = new Uint8Array(c.count * 4); for (let i = 0; i < c.count; i++) { a[i * 4] = Math.round(Math.sqrt(c.getX(i)) * 255); a[i * 4 + 1] = Math.round(Math.sqrt(c.getY(i)) * 255); a[i * 4 + 2] = Math.round(Math.sqrt(c.getZ(i)) * 255); a[i * 4 + 3] = 255; }
    // Wurzel-kodiert (~sRGB) gegen Farbstufen im Dunkeln
    g.setAttribute('color', new THREE.BufferAttribute(a, 4, true)); }
  return g;
}
export async function loadAll(progress: (f: number) => void) {
  const gl = new GLTFLoader(), tl = new THREE.TextureLoader(); let done = 0; const total = CHARS.length + 7; const tick = () => progress(++done / total);
  const texture = async (k: string, url: string, srgb: boolean, rep = true) => { const t = await tl.loadAsync(base + url); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; tex[k] = t; tick(); };
  await Promise.all([
    ...CHARS.map(async (c, i) => { const g = await gl.loadAsync(`${base}models/${c.id}.glb`); const o: any = {}, l: any = {}; g.scene.traverse((m: any) => { if (!m.isMesh) return; const lo = m.name.endsWith('_lo'); (lo ? l : o)[m.name.replace('_lo', '')] = m.name === 'face' ? m.geometry : slim(m.geometry); }); for (const k of ['body', 'driver', 'head']) smoothNormals(o[k]); l.face = o.face; racers[i] = o; racersLo[i] = l; tick(); }),
    (async () => { const g = await gl.loadAsync(`${base}models/props.glb`); g.scene.traverse((m: any) => { if (m.isMesh) props[m.name] = slim(m.geometry); }); tick(); })(),
    texture('faces', 'models/faces.webp', true, false), texture('noise', 'textures/noise.webp', false), texture('leaf', 'textures/leaf.webp', true, false), texture('signs', 'textures/signs.webp', true, false), texture('fx', 'textures/fx.webp', true, false), texture('shouts', 'textures/shouts.webp', true, false),
  ]);
  for (const k of ['faces', 'leaf']) { tex[k].flipY = false; tex[k].needsUpdate = true; }
}
