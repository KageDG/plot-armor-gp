// Small helpers shared by the race logic and the screen.
export const rng = s => { s = s >>> 0 || 1; const f = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f.int = n => f() * n | 0; f.range = (a, b) => a + f() * (b - a); f.pick = a => a[f() * a.length | 0]; f.shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = f() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }; return f; };
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const damp = (a, b, k, dt) => b + (a - b) * Math.exp(-k * dt), TAU = Math.PI * 2, mod = (a, n) => (a % n + n) % n;
export const angle = a => mod(a + Math.PI, TAU) - Math.PI, wait = ms => new Promise(r => setTimeout(r, ms));
export const time = t => { t = Math.max(0, t); const m = t / 60 | 0, s = t % 60; return `${m}:${s < 10 ? '0' : ''}${s.toFixed(1)}`; };
export const ordinal = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
