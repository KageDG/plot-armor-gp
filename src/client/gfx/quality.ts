export interface Quality { name: string; dpr: number; shadow: number; propShadow: boolean; post: boolean; msaa: number; density: number; grass: number; sky: number; particles: number }
export const QUALITY: Quality[] = [
  { name: 'Niedrig', dpr: 1.0, shadow: 0, propShadow: false, post: false, msaa: 0, density: 0.6, grass: 0, sky: 512, particles: 0.5 },
  { name: 'Mittel', dpr: 1.5, shadow: 1024, propShadow: false, post: true, msaa: 2, density: 0.85, grass: 0.45, sky: 768, particles: 0.8 },
  { name: 'Hoch', dpr: 2, shadow: 2048, propShadow: true, post: true, msaa: 4, density: 1, grass: 1, sky: 1024, particles: 1 },
];
export const isTouch = () => matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
export function guessQuality(): number { const m = (navigator as any).deviceMemory ?? 8, c = navigator.hardwareConcurrency ?? 4; if (isTouch()) return m <= 3 || c <= 4 ? 0 : 1; return c >= 8 ? 2 : 1; }
