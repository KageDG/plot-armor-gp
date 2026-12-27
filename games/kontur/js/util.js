// Kleine Helfer: Zufall mit Seed, Mathe, Farben.
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = {
  out: t => 1 - (1 - t) ** 3, in: t => t * t * t, io: t => t < .5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2,
  back: t => { const c = 1.9; return 1 + (c + 1) * ((t - 1) ** 3) + c * ((t - 1) ** 2); }, lin: t => t,
};
export const newSeed = () => (Math.random() * 0xffffffff) >>> 0;

export function RNG(seed) {
  let s = seed >>> 0;
  const f = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const r = {
    f, get state() { return s; }, set state(v) { s = v; },
    range: (a, b) => a + (b - a) * f(), int: n => Math.floor(f() * n), chance: p => f() < p,
    pick: a => a[Math.floor(f() * a.length)],
    shuffle: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    some: (a, n) => r.shuffle(a).slice(0, n),
    weighted: (arr, w) => { let t = 0; const ws = arr.map(x => { const v = Math.max(0, w(x)); t += v; return v; }); let k = f() * t; for (let i = 0; i < arr.length; i++) { k -= ws[i]; if (k <= 0) return arr[i]; } return arr[arr.length - 1]; },
  };
  return r;
}

export function hsl(h, s, l) {
  h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)];
}
export const css = c => `rgb(${c.map(v => Math.round(clamp(v) * 255)).join(',')})`;
export const hex = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
export const mix3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
export const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
