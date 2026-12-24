import { T as _t } from '../../shared/lang.ts';
export interface Quality { name: string; dpr: number; shadow: number; propShadow: boolean; post: boolean; msaa: number; density: number; grass: number; sky: number; particles: number }
export const QUALITY: Quality[] = [
  { name: _t('Low', 'Niedrig'), dpr: 1.0, shadow: 0, propShadow: false, post: false, msaa: 0, density: 0.6, grass: 0, sky: 512, particles: 0.5 },
  { name: _t('Medium', 'Mittel'), dpr: 1.75, shadow: 1024, propShadow: false, post: true, msaa: 2, density: 0.85, grass: 0.45, sky: 768, particles: 0.8 },
  { name: _t('High', 'Hoch'), dpr: 2, shadow: 2048, propShadow: true, post: true, msaa: 4, density: 1, grass: 1, sky: 1024, particles: 1 },
];
export const isTouch = () => matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
const SLOW = 'plot-armor-gp-langsam';
/** Merkt sich, wenn ein Gerät trotz kleinster Auflösung ruckelt; beim nächsten Start gilt dann "Niedrig". */
export const markSlow = () => { try { localStorage.setItem(SLOW, '1'); } catch { /* egal */ } };
export function guessQuality(): number {
  try { if (localStorage.getItem(SLOW)) return 0; } catch { /* egal */ }
  const mem = (navigator as any).deviceMemory as number | undefined, c = navigator.hardwareConcurrency ?? 4; // iOS meldet keinen Arbeitsspeicher
  if (isTouch()) return mem !== undefined && mem <= 3 ? 0 : 1; return c >= 8 ? 2 : 1;
}
