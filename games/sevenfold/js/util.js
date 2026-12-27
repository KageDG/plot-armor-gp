export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const ease = { out: t => 1 - (1 - t) ** 3, in: t => t ** 3, io: t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2 };
/** Framerate-independent approach: how much of the remaining way to go in dt seconds. */
export const toward = (rate, dt) => 1 - Math.exp(-rate * dt);
/** Small seeded generator whose state lives in a plain object, so a saved run continues exactly where it stopped. */
export function rand(o) { let t = o.rng = (o.rng + 0x6D2B79F5) | 0; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
export const pick = (o, a) => a[Math.floor(rand(o) * a.length)];
export function shuffle(o, a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand(o) * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }
export const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h | 0; };
export const num = n => n < 1e6 ? Math.round(n).toLocaleString('en-US') : n < 1e9 ? (n / 1e6).toFixed(2) + 'M' : n < 1e12 ? (n / 1e9).toFixed(2) + 'B' : n.toExponential(2).replace('+', '');
