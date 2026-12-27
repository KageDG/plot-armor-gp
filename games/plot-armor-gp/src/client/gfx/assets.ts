import * as THREE from 'three';
import { CHARS } from '../../shared/content.ts';
import { smoothNormals } from './materials.ts';
export type RacerGeo = Record<'body' | 'driver' | 'head' | 'face' | 'wheelF' | 'wheelR', THREE.BufferGeometry>;
export const racers: RacerGeo[] = [], racersLo: RacerGeo[] = [];
export const props: Record<string, THREE.BufferGeometry> = {};
export const tex: Record<string, THREE.Texture> = {};
const base = (import.meta as any).env?.BASE_URL ?? './';
interface Entry { v: number; m: number[]; s: number[]; p: number; n: number; um?: number[]; us?: number[]; u?: number; c?: number; w: number; c_: number; i: number }
/** gepacktes Mesh-Format aus tools/pack.py entpacken; Farben liegen wurzelkodiert (~sRGB) in 8 Bit vor */
async function pack(url: string): Promise<Record<string, THREE.BufferGeometry>> {
  const r = await fetch(url); if (!r.ok) throw new Error(`Modell ${url} fehlt (${r.status})`); const j = (await r.json()) as { meshes: Record<string, Entry>; data: string }, t = atob(j.data), b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); const out: Record<string, THREE.BufferGeometry> = {};
  for (const [k, e] of Object.entries(j.meshes)) {
    const g = new THREE.BufferGeometry(), q = new Uint16Array(b.buffer, e.p, e.v * 3), p = new Float32Array(e.v * 3); for (let i = 0; i < p.length; i++) p[i] = e.m[i % 3] + (q[i] / 65535) * e.s[i % 3]; g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(b.buffer, e.n, e.v * 4).slice(), 4, true));
    if (e.u !== undefined) { const h = new Uint16Array(b.buffer, e.u, e.v * 2), u = new Float32Array(e.v * 2); for (let i = 0; i < u.length; i++) u[i] = e.um![i % 2] + (h[i] / 65535) * e.us![i % 2]; g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); }
    if (e.c !== undefined) g.setAttribute('color', new THREE.BufferAttribute(b.slice(e.c, e.c + e.v * 4), 4, true)); g.setIndex(new THREE.BufferAttribute(e.w === 4 ? new Uint32Array(b.buffer, e.i, e.c_).slice() : new Uint16Array(b.buffer, e.i, e.c_).slice(), 1)); out[k] = g;
  } return out;
}
export async function loadAll(progress: (f: number) => void) {
  const tl = new THREE.TextureLoader(); let done = 0; const total = CHARS.length + 7; const tick = () => progress(++done / total);
  const texture = async (k: string, url: string, srgb: boolean, rep = true) => { const t = await tl.loadAsync(base + url); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; tex[k] = t; tick(); };
  await Promise.all([
    ...CHARS.map(async (c, i) => { const all = await pack(`${base}models/${c.id}.json`), o: any = {}, l: any = {}; for (const k in all) (k.endsWith('_lo') ? l : o)[k.replace('_lo', '')] = all[k]; for (const k of ['body', 'driver', 'head']) smoothNormals(o[k]); l.face = o.face; racers[i] = o; racersLo[i] = l; tick(); }),
    pack(`${base}models/props.json`).then(p => { Object.assign(props, p); tick(); }),
    texture('faces', 'models/faces.webp', true, false), texture('noise', 'textures/noise.webp', false), texture('leaf', 'textures/leaf.webp', true, false), texture('signs', 'textures/signs.webp', true, false), texture('fx', 'textures/fx.webp', true, false), texture('shouts', 'textures/shouts.webp', true, false),
  ]);
  for (const k of ['faces', 'leaf']) { tex[k].flipY = false; tex[k].needsUpdate = true; }
}
