// node games/last-match/tools/bake.mjs : renders all pictures into art/ and writes the index js/atlas.js
import { writeFileSync, statSync } from 'node:fs';
import { pack, png } from './sculpt.mjs';
import { out as cast } from './cast.mjs';
import { out as world } from './world.mjs';
import { out as items } from './items.mjs';
const dir = new URL('../', import.meta.url).pathname, A = pack({ ...cast, ...world, ...items }, 1024);
png(dir + 'art/atlas-c.png', A.W, A.H, A.C, 4); png(dir + 'art/atlas-n.png', A.W, A.H, A.D, 3);
writeFileSync(dir + 'js/atlas.js', `// written by tools/bake.mjs: name -> x, y, width, height, origin x, origin y\nexport const AW = ${A.W}, AH = ${A.H}, LOGO_TIPS = ${JSON.stringify(world.logo.tips)};\nexport const ATLAS = ${JSON.stringify(A.map)};\n`);
console.log(Object.keys(A.map).length, 'pictures', A.W, 'x', A.H, ['art/atlas-c.png', 'art/atlas-n.png', 'js/atlas.js'].map(f => (statSync(dir + f).size / 1024 | 0) + ' KB').join(', '));
// icon for the home screen: the burning match on a label
for (const [N, K, f0, dx, dy, file] of [[48, 4, 'pip.c0', 7, 2, dir + 'art/icon.png'], [40, 2, 'pip.i00', 3, 0, dir + '../../launcher/art/last-match-label.png']]) { const C = new Uint8Array(N * K * N * K * 4), put = (x, y, c) => { for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { const p = ((y * K + j) * N * K + x * K + i) * 4; C[p] = c >> 16; C[p + 1] = c >> 8 & 255; C[p + 2] = c & 255; C[p + 3] = 255; } }; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const a = Math.atan2(y - N * .54, x - N / 2), ray = Math.floor((a / 6.2832 + 1) * 16) % 2, e = x < 2 || y < 2 || x > N - 3 || y > N - 3, f = x === 3 || y === 3 || x === N - 4 || y === N - 4; put(x, y, e ? 0x1a1030 : f ? 0xfbc02c : ray ? 0x22388c : 0x2f4aa8); } const stamp = (s, ox, oy) => { for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) { const i = (y * s.w + x) * 4; if (s.C[i + 3] && x + ox >= 0 && y + oy >= 0 && x + ox < N && y + oy < N) put(x + ox, y + oy, s.C[i] << 16 | s.C[i + 1] << 8 | s.C[i + 2]); } }; stamp(cast[f0], dx, dy); stamp(cast['flame.orange2'], dx + 7, dy - 10); png(file, N * K, N * K, C, 3); }
