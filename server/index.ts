// Spielserver: liefert die gebaute Webseite aus und hostet Mehrspieler-Räume per WebSocket.
// Start: npm run build && npm start   (PORT, Standard 8787)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { randomBytes } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { WebSocketServer, type WebSocket } from 'ws';
import { GRID, RoomHost } from '../src/shared/host.ts';

const PORT = Number(process.env.PORT ?? 8787), ROOT = resolve(process.env.WEB_ROOT ?? 'dist'), MAX_ROOMS = Number(process.env.MAX_ROOMS ?? 200);
const MIME: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };

/** Vorschau für geteilte Links (WhatsApp, Discord …); braucht absolute Adressen */
function preview(html: string, h: import('node:http').IncomingHttpHeaders) {
  const host = String(h['x-forwarded-host'] ?? h.host ?? ''); if (!/^[a-z0-9.-]+(:\d+)?$/i.test(host)) return html; const o = `${h['x-forwarded-proto'] === 'https' ? 'https' : 'http'}://${host}`;
  return html.replace('</head>', `<meta property="og:type" content="website"><meta property="og:title" content="Plot Armor GP"><meta property="og:description" content="Anime-Parodie-Fun-Racer: driften, leveln, Attacken brüllen. Direkt im Browser."><meta property="og:url" content="${o}/"><meta property="og:image" content="${o}/vorschau.jpg"><meta name="twitter:card" content="summary_large_image"></head>`);
}
/** große Dateien einmal packen und im Speicher halten */
const packed = new Map<string, { m: number; b: Buffer }>();
const http = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://x'); if (url.pathname === '/health') { res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true, rooms: rooms.size, players: [...rooms.values()].reduce((a, r) => a + r.sockets.size, 0) })); return; }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end(); return; }
  let p: string; try { p = normalize(join(ROOT, decodeURIComponent(url.pathname))); } catch { res.writeHead(400).end(); return; }
  if (p !== ROOT && !p.startsWith(ROOT + sep)) { res.writeHead(403).end(); return; }
  try { let f = await stat(p); if (f.isDirectory()) f = await stat((p = join(p, 'index.html'))); const tag = `"${f.size.toString(36)}-${Math.round(f.mtimeMs).toString(36)}"`, isPage = p.endsWith('index.html'); if (!isPage && req.headers['if-none-match'] === tag) { res.writeHead(304, { etag: tag }).end(); return; } let b: Uint8Array = await readFile(p); if (isPage) b = Buffer.from(preview(String(b), req.headers)); const enc: Record<string, string> = isPage ? {} : { etag: tag }; if (!isPage && /\.(glb|js|css|json)$/.test(p) && /\bgzip\b/.test(String(req.headers['accept-encoding'] ?? ''))) { let c = packed.get(p); if (!c || c.m !== f.mtimeMs) packed.set(p, (c = { m: f.mtimeMs, b: gzipSync(b, { level: 6 }) })); b = c.b; enc['content-encoding'] = 'gzip'; } res.writeHead(200, { ...enc, vary: 'accept-encoding', 'content-type': MIME[extname(p)] ?? 'application/octet-stream', 'cache-control': p.includes(`${sep}assets${sep}`) ? 'public, max-age=31536000, immutable' : 'no-cache', 'x-content-type-options': 'nosniff' }); res.end(req.method === 'HEAD' ? undefined : b); }
  catch { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Nicht gefunden. Wurde schon "npm run build" ausgeführt?'); }
});

interface Room { code: string; pub: boolean; host: RoomHost; sockets: Map<string, WebSocket>; empty: number; acc: number }
const rooms = new Map<string, Room>(); const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const makeCode = () => { for (;;) { const c = [...randomBytes(5)].map(b => ABC[b % 32]).join(''); if (!rooms.has(c)) return c; } };
const open = (code: string, pub: boolean): Room => { const r: Room = { code, pub, host: new RoomHost({ code }), sockets: new Map(), empty: 0, acc: 0 }; rooms.set(code, r); return r; };
function find(want: string): Room | string {
  if (want === 'NEU') return rooms.size >= MAX_ROOMS ? 'Der Server ist voll.' : open(makeCode(), false);
  if (want) { const r = rooms.get(want); return r ? (r.sockets.size >= GRID ? 'Der Raum ist voll.' : r) : 'Diesen Raum gibt es nicht (mehr).'; }
  // schnelles Spiel: bevorzugt Räume in der Lobby, sonst dort warten, sonst neu
  const pub = [...rooms.values()].filter(r => r.pub && r.sockets.size < GRID).sort((a, b) => Number(b.host.ph === 'lobby') - Number(a.host.ph === 'lobby') || b.sockets.size - a.sockets.size);
  return pub[0] ?? (rooms.size >= MAX_ROOMS ? 'Der Server ist voll.' : open(makeCode(), true));
}
const wss = new WebSocketServer({ server: http, path: '/ws', maxPayload: 4096, perMessageDeflate: false });
wss.on('connection', ws => {
  let room: Room | null = null, budget = 60; const pid = randomBytes(6).toString('hex'); const refill = setInterval(() => (budget = Math.min(80, budget + 40)), 1000); let alive = true; const beat = setInterval(() => { if (!alive) return ws.terminate(); alive = false; ws.ping(); }, 15000); ws.on('pong', () => (alive = true));
  const send = (o: unknown) => ws.readyState === ws.OPEN && ws.send(JSON.stringify(o)); const kick = setTimeout(() => { if (!room) ws.close(); }, 30000);
  ws.on('message', raw => {
    if (--budget < 0) return; let d: any; try { d = JSON.parse(String(raw)); } catch { return; } if (!d || typeof d !== 'object') return;
    if (d.t === 'ping') return void send({ t: 'pong', at: Number(d.at) || 0 });
    if (d.t === 'join' && !room) { const r = find(String(d.room ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5)); if (typeof r === 'string') { send({ t: 'err', m: r }); return void ws.close(); } if (!r.host.join(pid)) { send({ t: 'err', m: 'Der Raum ist voll.' }); return void ws.close(); } room = r; r.sockets.set(pid, ws); send({ t: 'hi', pid, code: r.code }); return; }
    if (d.t === 'm' && room) room.host.input(pid, d.m);
  });
  ws.on('close', () => { clearInterval(refill); clearInterval(beat); clearTimeout(kick); if (room) { room.host.leave(pid); room.sockets.delete(pid); } }); ws.on('error', () => ws.terminate());
});
let last = performance.now();
setInterval(() => {
  const n = performance.now(), dt = Math.min(0.1, (n - last) / 1000); last = n;
  for (const r of rooms.values()) {
    if (!r.sockets.size) { r.empty += dt; if (r.empty > 20) rooms.delete(r.code); continue; } r.empty = 0; const st = Math.max(1, Math.ceil(dt / 0.0175)); for (let i = 0; i < st; i++) r.host.tick(dt / st);
    r.acc += dt; if (r.acc >= (r.host.ph === 'lobby' ? 0.2 : 0.045)) { r.acc = 0; const s = JSON.stringify({ t: 's', s: r.host.snapshot() }); for (const w of r.sockets.values()) if (w.readyState === w.OPEN && w.bufferedAmount < 65536) w.send(s); }
  }
}, 16);
http.listen(PORT, () => console.log(`Plot Armor GP läuft auf http://localhost:${PORT}`));
for (const s of ['SIGINT', 'SIGTERM'] as const) process.on(s, () => { wss.clients.forEach(c => c.terminate()); http.close(() => process.exit(0)); });
