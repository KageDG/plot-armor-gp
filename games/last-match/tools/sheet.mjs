// node tools/sheet.mjs out.png cast [filter] : contact sheet to look at, lit a little and enlarged
import { png } from './sculpt.mjs';
const [, , file, mod, filt = '', scale = '3', cols = '1200'] = process.argv, { out } = await import(`./${mod}.mjs`), k = +scale, W = +cols, list = Object.entries(out).filter(([n]) => new RegExp(filt).test(n));
let x = 4, y = 4, row = 0; const pos = list.map(([n, s]) => { if (x + s.w * k + 4 > W) { x = 4; y += row + 4; row = 0; } const p = [x, y, s]; x += s.w * k + 4; row = Math.max(row, s.h * k); return p; }), H = y + row + 4, C = new Uint8Array(W * H * 4);
for (let i = 0; i < W * H; i++) { const q = ((i % W >> 3) + (i / W >> 3)) & 1; C.set(q ? [58, 70, 90, 255] : [52, 62, 82, 255], i * 4); }
for (const [px, py, s] of pos) for (let j = 0; j < s.h * k; j++) for (let i = 0; i < s.w * k; i++) { const a = ((j / k | 0) * s.w + (i / k | 0)) * 4; if (s.C[a + 3]) C.set([s.C[a], s.C[a + 1], s.C[a + 2], 255], ((py + j) * W + px + i) * 4); }
png(file, W, H, C); console.log(list.length, W, H);
