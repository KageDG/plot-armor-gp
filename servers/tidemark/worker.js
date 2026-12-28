// Online server for Tidemark on Cloudflare Workers (free plan). One small object per room acts as the referee:
// it runs the same rules as the game, stamps every command with a tick and passes it on. It never trusts a client.
import { DurableObject } from 'cloudflare:workers';
import { Room } from '../../games/tidemark/js/room.js';
const ABC = 'ABCDEFGHJKLMNPRSTUVWXYZ', newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(4)), b => ABC[b % ABC.length]).join('');
const allowed = (origin, env) => { const list = (env.ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean); return !list.length || !origin || list.includes(origin); };
export default {
  async fetch(req, env) {
    const u = new URL(req.url), p = u.pathname.split('/').filter(Boolean); if (!p.length) return new Response('Tidemark server is running.');
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('WebSocket only', { status: 426 }); if (!allowed(req.headers.get('Origin'), env)) return new Response('Not from here', { status: 403 });
    const size = p[1] === '2' ? 2 : 1, draft = p[2] === '1' ? 1 : 0; let code, opt = '';
    if (p[0] === 'quick') { code = await env.LOBBY.get(env.LOBBY.idFromName('main')).seat(size, draft); opt = `size=${size}&draft=${draft}&auto=20&fresh=1`; }
    else if (p[0] === 'new') { code = newCode(); opt = `size=${size}&draft=${draft}&auto=0&fresh=1`; }
    else if (p[0] === 'room' && /^[A-Z]{4}$/.test(p[1] || '')) code = p[1]; else return new Response('Unknown', { status: 404 });
    return env.ROOM.get(env.ROOM.idFromName(code)).fetch(new Request(`https://room/?code=${code}&${opt}`, req));
  },
};
/** Fills open quick matches one after the other. */
export class Lobby extends DurableObject {
  open = {};
  seat(size, draft) { const k = `${size}${draft}`, now = Date.now(); let o = this.open[k]; if (!o || o.left < 1 || now > o.until) o = this.open[k] = { code: newCode(), left: size * 2, until: now + 17000 }; o.left--; return o.code; }
}
export class Table extends DurableObject {
  room = null; socks = new Map(); // player id -> socket
  fetch(req) {
    const q = new URL(req.url).searchParams, [client, ws] = Object.values(new WebSocketPair()); ws.accept(); const no = why => { ws.send(JSON.stringify({ k: 'no', why })); ws.close(1000, 'no'); };
    if (!this.room && !q.get('fresh')) no('This room does not exist or is closed.'); else { if (!this.room) { this.room = new Room({ size: +q.get('size') === 2 ? 2 : 1, draft: q.get('draft') === '1', auto: +q.get('auto') || 0, level: 2, sim: true, send: (id, m) => { const s = this.socks.get(id); if (s) try { s.send(JSON.stringify(m)); } catch { } } }); this.room.code = q.get('code'); this.room.tick(Date.now()); } this.talk(ws, no); }
    return new Response(null, { status: 101, webSocket: client });
  }
  talk(ws, no) {
    let id = null, budget = 40, last = Date.now(); const bye = () => { if (id && this.socks.get(id) === ws) { this.socks.delete(id); this.room && this.room.leave(id); if (!this.socks.size) this.close(); } };
    ws.addEventListener('message', e => {
      if (e.data === 'p') { ws.send('q'); return; } if (typeof e.data !== 'string' || e.data.length > 400 || !this.room) return; const now = Date.now(); budget = Math.min(40, budget + (now - last) * .02); last = now; if (--budget < 0) return; // at most 20 messages per second
      let m; try { m = JSON.parse(e.data); } catch { return; } if (!m || typeof m !== 'object') return;
      if (m.k === 'hello') { if (id || typeof m.id !== 'string' || !/^[0-9a-f]{24}$/.test(m.id)) return; const old = this.socks.get(m.id); id = m.id; this.socks.set(id, ws); if (old && old !== ws) { this.room.leave(id); try { old.close(1000, 'moved'); } catch { } } if (!this.room.join(id, String(m.name || '').replace(/[^\p{L}\p{N} _.\-]/gu, '').trim() || 'Sailor', m.side === 0 || m.side === 1 ? m.side : undefined)) { this.socks.delete(id); id = null; no('This room is full.'); return; } this.run(); return; }
      if (!id) return; if (m.k === 'bye') { ws.close(1000, 'bye'); bye(); id = null; return; } this.room.act(id, m);
    }); ws.addEventListener('close', bye); ws.addEventListener('error', bye);
  }
  run() { if (this.timer) return; this.born = Date.now(); this.timer = setInterval(() => { if (!this.room) return this.close(); this.room.tick(Date.now()); const idle = this.room.phase === 'lobby' || this.room.phase === 'end'; if (!idle) this.born = Date.now(); else if (Date.now() - this.born > 600000) this.close(); }, 50); } // rooms nobody starts close after ten minutes
  close() { clearInterval(this.timer); this.timer = null; for (const s of this.socks.values()) try { s.send(JSON.stringify({ k: 'no', why: 'The room was closed.' })); s.close(1000, 'closed'); } catch { } this.socks.clear(); this.room = null; }
}
