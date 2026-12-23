// Verbindung zum Host: lokal (Einzelspieler), WebSocket-Server oder Claude-Raum (ein Mitspieler hostet).
import { RoomHost, type ClientMsg, type HostMsg, type HostOpts } from '../shared/host.ts';
export interface Link { kind: 'local' | 'ws' | 'room'; pid: string; msg: HostMsg | null; at: number; send(m: ClientMsg): void; tick(dt: number): void; close(): void; onClose?: (why: string) => void; ping: number; code: string }
export class LocalLink implements Link {
  kind = 'local' as const; pid = 'ich'; msg: HostMsg | null = null; at = 0; host: RoomHost; ping = 0; code = '';
  constructor(o: HostOpts, m: ClientMsg) { this.host = new RoomHost({ ...o, solo: true }); this.host.join(this.pid); this.host.input(this.pid, m); this.host.startRace(o.track); this.msg = this.host.snapshot(); this.at = performance.now(); }
  send(m: ClientMsg) { this.host.input(this.pid, m); }
  tick(dt: number) { this.host.tick(dt); this.msg = this.host.snapshot(); this.at = performance.now(); }
  close() {}
}
export class WsLink implements Link {
  kind = 'ws' as const; pid = ''; msg: HostMsg | null = null; at = 0; ping = 0; code = ''; onClose?: (why: string) => void; private ws: WebSocket; private last = 0; private closed = false;
  constructor(url: string, room: string, public ready: () => void) {
    this.ws = new WebSocket(url); this.ws.onopen = () => this.ws.send(JSON.stringify({ t: 'join', room })); const pi = setInterval(() => { if (this.ws.readyState === 1) this.ws.send(JSON.stringify({ t: 'ping', at: performance.now() })); }, 2000);
    this.ws.onmessage = e => { const d = JSON.parse(e.data); if (d.t === 'hi') { this.pid = d.pid; this.code = d.code; this.ready(); } else if (d.t === 'pong') this.ping = performance.now() - d.at; else if (d.t === 'err') { this.closed = true; this.onClose?.(d.m); this.ws.close(); } else if (d.t === 's') { this.msg = d.s; this.at = performance.now(); } };
    this.ws.onclose = () => { clearInterval(pi); if (!this.closed) { this.closed = true; this.onClose?.(this.pid ? 'Verbindung zum Server verloren.' : 'Kein Spielserver erreichbar.'); } };
  }
  send(m: ClientMsg) { const n = performance.now(); if (n - this.last < 40 || this.ws.readyState !== 1) return; this.last = n; this.ws.send(JSON.stringify({ t: 'm', m })); }
  tick() {} close() { this.closed = true; this.ws.close(); }
}
/** Mehrspieler ohne eigenen Server: alle treten einem benannten Raum bei, der am längsten Anwesende hostet. */
export class RoomLink implements Link {
  kind = 'room' as const; pid = ''; msg: HostMsg | null = null; at = 0; ping = 0; code: string; onClose?: (why: string) => void; private room: any; private host: RoomHost | null = null; private hostPeer = ''; private acc = 0; private since = Date.now(); private off: (() => void)[] = []; private cl = 0; private known = new Set<string>(); private last = 0; private seen = 0; private wait = 0;
  private constructor(room: any, code: string) { this.room = room; this.code = code; }
  static async open(code: string): Promise<RoomLink> {
    const lobby = await (globalThis as any).claude.use('room'); if (!lobby) throw new Error('Hier ist kein Online-Raum verfügbar. Dafür musst du angemeldet sein.'); const room = await lobby.join('gp-' + code.toLowerCase()); const l = new RoomLink(room, code);
    room.presence({ j: l.since }); const vis = () => { if (document.hidden && l.host) room.presence({ j: (l.since = Date.now()), s: null }).catch(() => {}); }; document.addEventListener('visibilitychange', vis); l.off.push(() => document.removeEventListener('visibilitychange', vis)); l.off.push(room.onPeers((c: any) => l.peers(c.peers), () => l.onClose?.('Der Raum wurde geschlossen.'))); return l;
  }
  private peers(ps: any[]) {
    const V = ps.filter(p => p.kind === 'viewer'); const me = V.find(p => p.sameTab); if (!me) return; this.pid = me.peer;
    const ord = V.filter(p => typeof p.presence.j === 'number').sort((a, b) => a.presence.j - b.presence.j || (a.peer < b.peer ? -1 : 1)); const h = ord[0]?.peer ?? ''; if (h !== this.hostPeer) { this.hostPeer = h; if (h !== this.pid) this.host = null; }
    if (this.hostPeer === this.pid) { if (this.wait < 1.2) return; if (!this.host) { this.host = this.msg && this.msg.ph !== 'lobby' && performance.now() - this.at < 8000 ? RoomHost.adopt(this.msg, this.code) : new RoomHost({ code: this.code }); this.known.clear(); const here = new Set(V.map(p => p.peer)); for (const r of this.host.racers) if (r.pid && !here.has(r.pid)) this.host.leave(r.pid); } const now = new Set(V.map(p => p.peer)); for (const id of this.known) if (!now.has(id)) { this.host.leave(id); this.known.delete(id); } for (const p of V) { if (!this.known.has(p.peer) && this.host.join(p.peer)) this.known.add(p.peer); if (!p.sameTab && p.presence.m) this.host.input(p.peer, p.presence.m); } }
    else { const p = V.find(q => q.peer === this.hostPeer), s = p?.presence.s as HostMsg | undefined; if (s && typeof s === 'object' && Array.isArray(s.k) && s !== this.msg) { this.msg = s; this.at = performance.now(); this.seen = this.at; } }
  }
  get isHost() { return !!this.host; }
  send(m: ClientMsg) { if (this.host) { this.host.input(this.pid, m); return; } const n = performance.now(); if (n - this.last < 45) return; this.last = n; this.room.presence({ m }).catch(() => {}); }
  tick(dt: number) { this.wait += dt; this.cl += dt; if (this.cl > 0.25) { this.cl = 0; this.peers(this.room.peers()); } if (!this.host) return; this.host.tick(dt); this.msg = this.host.snapshot(); this.at = performance.now(); this.acc += dt; if (this.acc > 0.05) { this.acc = 0; this.room.presence({ s: this.msg, m: null }).catch(() => {}); } }
  close() { this.off.forEach(f => f()); this.room.leave?.().catch?.(() => {}); }
}
