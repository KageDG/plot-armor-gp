// Verbindung zum Host: lokal (Einzelspieler), WebSocket-Server oder Claude-Raum (ein Mitspieler hostet).
import { GRID, RoomHost, cleanHost, type ClientMsg, type HostMsg, type HostOpts } from '../shared/host.ts';
import { T as _t } from '../shared/lang.ts';
export interface Link { kind: 'local' | 'ws' | 'room' | 'p2p'; pid: string; msg: HostMsg | null; at: number; send(m: ClientMsg): void; tick(dt: number): void; close(): void; onClose?: (why: string) => void; ping: number; code: string; isHost?: boolean }
export class LocalLink implements Link {
  kind = 'local' as const; pid = 'ich'; msg: HostMsg | null = null; at = 0; host: RoomHost; ping = 0; code = '';
  constructor(o: HostOpts, m: ClientMsg) { this.host = new RoomHost({ ...o, solo: true }); this.host.join(this.pid); this.host.input(this.pid, m); this.host.startRace(o.track); this.msg = this.host.snapshot(); this.at = performance.now(); }
  send(m: ClientMsg) { this.host.input(this.pid, m); }
  tick(dt: number) { this.host.tick(dt); this.msg = this.host.snapshot(); this.at = performance.now(); }
  close() {}
}
const ERR: Record<string, string> = { full: _t('The room is full.', 'Der Raum ist voll.'), busy: _t('The server is full.', 'Der Server ist voll.'), gone: _t('This room does not exist (any more).', 'Diesen Raum gibt es nicht (mehr).') };
export class WsLink implements Link {
  kind = 'ws' as const; pid = ''; msg: HostMsg | null = null; at = 0; ping = 0; code = ''; onClose?: (why: string) => void; private ws: WebSocket; private last = 0; private closed = false;
  constructor(url: string, room: string, public ready: () => void) {
    this.ws = new WebSocket(url); this.ws.onopen = () => this.ws.send(JSON.stringify({ t: 'join', room })); const pi = setInterval(() => { if (this.ws.readyState === 1) this.ws.send(JSON.stringify({ t: 'ping', at: performance.now() })); }, 2000);
    this.ws.onmessage = e => { const d = JSON.parse(e.data); if (d.t === 'hi') { this.pid = d.pid; this.code = d.code; this.ready(); } else if (d.t === 'pong') this.ping = performance.now() - d.at; else if (d.t === 'err') { this.closed = true; this.onClose?.(ERR[d.m] ?? String(d.m).slice(0, 80)); this.ws.close(); } else if (d.t === 's') { const s = cleanHost(d.s); if (s) { this.msg = s; this.at = performance.now(); } } };
    this.ws.onclose = () => { clearInterval(pi); if (!this.closed) { this.closed = true; this.onClose?.(this.pid ? _t('Lost connection to the server.', 'Verbindung zum Server verloren.') : _t('No game server reachable.', 'Kein Spielserver erreichbar.')); } };
  }
  send(m: ClientMsg) { const n = performance.now(); if (n - this.last < 40 || this.ws.readyState !== 1) return; this.last = n; this.ws.send(JSON.stringify({ t: 'm', m })); }
  tick() {} close() { this.closed = true; this.ws.close(); }
}
/** Mehrspieler ohne eigenen Server: alle treten einem benannten Raum bei, der am längsten Anwesende hostet. */
export class RoomLink implements Link {
  kind = 'room' as const; pid = ''; msg: HostMsg | null = null; at = 0; ping = 0; code: string; onClose?: (why: string) => void; private room: any; private host: RoomHost | null = null; private hostPeer = ''; private acc = 0; private since = Date.now(); private off: (() => void)[] = []; private cl = 0; private known = new Set<string>(); private last = 0; private seen = 0; private wait = 0; private rawS: unknown = null;
  private constructor(room: any, code: string) { this.room = room; this.code = code; }
  static async open(code: string): Promise<RoomLink> {
    const lobby = await (globalThis as any).claude.use('room'); if (!lobby) throw new Error(_t('No online room available here. You need to be signed in for that.', 'Hier ist kein Online-Raum verfügbar. Dafür musst du angemeldet sein.')); const room = await lobby.join('gp-' + code.toLowerCase()); const l = new RoomLink(room, code);
    room.presence({ j: l.since }); const vis = () => { if (document.hidden && l.host) room.presence({ j: (l.since = Date.now()), s: null }).catch(() => {}); }; document.addEventListener('visibilitychange', vis); l.off.push(() => document.removeEventListener('visibilitychange', vis)); l.off.push(room.onPeers((c: any) => l.peers(c.peers), () => l.onClose?.(_t('The room was closed.', 'Der Raum wurde geschlossen.')))); return l;
  }
  private peers(ps: any[]) {
    const V = ps.filter(p => p.kind === 'viewer'); const me = V.find(p => p.sameTab); if (!me) return; this.pid = me.peer;
    const ord = V.filter(p => typeof p.presence.j === 'number').sort((a, b) => a.presence.j - b.presence.j || (a.peer < b.peer ? -1 : 1)); const h = ord[0]?.peer ?? ''; if (h !== this.hostPeer) { this.hostPeer = h; if (h !== this.pid) this.host = null; }
    if (this.hostPeer === this.pid) { if (this.wait < 1.2) return; if (!this.host) { this.host = this.msg && this.msg.ph !== 'lobby' && performance.now() - this.at < 8000 ? RoomHost.adopt(this.msg, this.code) : new RoomHost({ code: this.code }); this.known.clear(); const here = new Set(V.map(p => p.peer)); for (const r of this.host.racers) if (r.pid && !here.has(r.pid)) this.host.leave(r.pid); } const now = new Set(V.map(p => p.peer)); for (const id of this.known) if (!now.has(id)) { this.host.leave(id); this.known.delete(id); } for (const p of V) { if (!this.known.has(p.peer) && this.host.join(p.peer)) this.known.add(p.peer); if (!p.sameTab && p.presence.m) this.host.input(p.peer, p.presence.m); } }
    else { const p = V.find(q => q.peer === this.hostPeer), raw = p?.presence.s, s = raw && raw !== this.rawS ? cleanHost(raw) : null; if (s) { this.rawS = raw; this.msg = s; this.at = performance.now(); this.seen = this.at; } }
  }
  get isHost() { return !!this.host; }
  send(m: ClientMsg) { if (this.host) { this.host.input(this.pid, m); return; } const n = performance.now(); if (n - this.last < 45) return; this.last = n; this.room.presence({ m }).catch(() => {}); }
  tick(dt: number) { this.wait += dt; this.cl += dt; if (this.cl > 0.25) { this.cl = 0; this.peers(this.room.peers()); } if (!this.host) return; this.host.tick(dt); this.msg = this.host.snapshot(); this.at = performance.now(); this.acc += dt; if (this.acc > 0.05) { this.acc = 0; this.room.presence({ s: this.msg, m: null }).catch(() => {}); } }
  close() { this.off.forEach(f => f()); this.room.leave?.().catch?.(() => {}); }
}

/**
 * Echtes Peer-to-Peer (WebRTC): Der Host rechnet im Browser, alle anderen sind direkt mit ihm verbunden.
 * Ein öffentlicher PeerJS-Vermittler hilft nur beim Finden: Wer die "Tür" mit dem Raumcode als Kennung besitzt, ist Host.
 * Geht der Host, übernimmt der Nächste in der Reihe das laufende Rennen und öffnet die Tür neu.
 */
export class PeerLink implements Link {
  kind = 'p2p' as const; pid = ''; msg: HostMsg | null = null; at = 0; ping = 0; code = ''; onClose?: (why: string) => void;
  private Peer: any; private cfg: any; private me: any; private door: any; private host: RoomHost | null = null; private conns = new Map<string, any>(); private up: any = null; private order: string[] = []; private acc = 0; private last = 0; private quiet = 0; private dead = false; private moving = false; private grace = 0; private doorT = 0; private offs: (() => void)[] = [];
  get isHost() { return !!this.host; }
  static async open(code: string, server?: string): Promise<PeerLink> {
    const { Peer } = await import('peerjs'), l = new PeerLink(); l.Peer = Peer; if (server) { const [host, port] = server.split(':'); l.cfg = { host, port: Number(port) || 443, path: '/', secure: location.protocol === 'https:', config: { iceServers: [] } }; }
    l.me = await l.mk(undefined, 12000); l.pid = l.me.id; l.me.on('connection', (c: any) => l.accept(c)); l.me.on('disconnected', () => { if (!l.dead) setTimeout(() => { try { l.me.reconnect(); } catch { /* */ } }, 1500); });
    const want = code ? [code] : ['OFFEN1', 'OFFEN2', 'OFFEN3', 'OFFEN4', 'OFFEN5'];
    try { for (const c of want) { l.code = c; const r = await l.enter(c); if (r === 'ok') { l.watch(); return l; } if (r === 'voll' && code) throw new Error(_t('The room is full.', 'Der Raum ist voll.')); } throw new Error(_t('No room is free right now. Try again in a moment.', 'Gerade ist kein Raum frei. Versuch es gleich noch einmal.')); } catch (e) { l.close(); throw e; }
  }
  private id(c: string) { return 'plot-armor-gp-' + c.toLowerCase(); }
  private mk(id: string | undefined, ms: number): Promise<any> { return new Promise((ok, no) => { const p = id ? new this.Peer(id, this.cfg ?? {}) : new this.Peer(this.cfg ?? {}); const t = setTimeout(() => { p.destroy(); no(new Error(_t('The matchmaker isn’t answering. Are you online?', 'Der Vermittler antwortet nicht. Bist du online?'))); }, ms); p.once('open', () => { clearTimeout(t); ok(p); }); p.on('error', (e: any) => { if (p.open) return; clearTimeout(t); p.destroy(); no(Object.assign(new Error(e?.type === 'unavailable-id' ? 'belegt' : _t('The matchmaker is unreachable. Please try again later.', 'Der Vermittler ist nicht erreichbar. Bitte später noch einmal versuchen.')), { type: e?.type })); }); }); }
  /** Raum betreten: zuerst anklopfen, sonst selbst Host werden */
  private async enter(c: string): Promise<'ok' | 'voll'> {
    for (let i = 0; i < 4; i++) { const r = await this.dial(this.id(c), 7000); if (r === 'ok' || r === 'voll') return r; if (r === 'weg') { try { await this.openDoor(); this.become(new RoomHost({ code: c })); return 'ok'; } catch (e: any) { if (e?.type !== 'unavailable-id') throw e; } } await new Promise(f => setTimeout(f, 700 + Math.random() * 900)); }
    throw new Error(_t('No direct connection possible. It often helps if everyone is on Wi-Fi.', 'Keine direkte Verbindung möglich. Oft hilft es, wenn alle im WLAN sind.'));
  }
  private dial(id: string, ms: number): Promise<'ok' | 'voll' | 'weg' | 'zeit'> {
    return new Promise(done => {
      let end = false; const c = this.me.connect(id, { reliable: false, serialization: 'json' }); const fin = (r: 'ok' | 'voll' | 'weg' | 'zeit') => { if (end) return; end = true; clearTimeout(t); this.me.off('error', err); if (r !== 'ok') try { c?.close(); } catch { /* */ } done(r); }; const t = setTimeout(() => fin('zeit'), ms); const err = (e: any) => { if (e?.type === 'peer-unavailable') fin('weg'); else if (e?.type === 'network' || e?.type === 'server-error') fin('zeit'); }; this.me.on('error', err); if (!c) return fin('zeit');
      let hi: ReturnType<typeof setInterval>; c.on('open', () => { c.send({ t: 'hi' }); hi = setInterval(() => (end ? clearInterval(hi) : c.open && c.send({ t: 'hi' })), 400); });
      c.on('data', (d: any) => { if (d?.t === 'voll') return fin('voll'); if (d?.t !== 's') return; if (!end) { this.up?.close?.(); this.up = c; this.quiet = 0; fin('ok'); } if (this.up !== c) return; const s = cleanHost(d.s); if (!s) return; this.msg = s; this.at = performance.now(); this.quiet = 0; if (Array.isArray(d.o)) this.order = d.o.slice(0, GRID).map(String); if (d.bye) this.hostGone(); });
      c.on('close', () => { if (this.up === c) this.hostGone(); });
    });
  }
  private async openDoor() { const d = await this.mk(this.id(this.code), 9000); this.door?.destroy(); this.door = d; d.on('connection', (c: any) => this.accept(c)); d.on('disconnected', () => { if (this.door === d && this.host) setTimeout(() => { try { d.reconnect(); } catch { /* */ } }, 1500); }); d.on('error', (e: any) => { if (e?.type === 'unavailable-id' && this.door === d) { this.door = null; d.destroy(); if (this.host && !this.conns.size) this.stepDown(this.id(this.code)); } }); }
  private become(h: RoomHost) { this.host = h; this.moving = false; this.up = null; h.join(this.pid); this.order = [this.pid]; this.grace = 8; this.msg = h.snapshot(); this.at = performance.now(); }
  private accept(c: any) {
    c.on('data', (d: any) => { if (!d || typeof d !== 'object') return; if (d.t === 'hi') { if (!this.host) return; if (this.conns.get(c.peer) !== c) { if (this.conns.size >= GRID - 1 || !this.host.join(c.peer)) { c.send({ t: 'voll' }); setTimeout(() => c.close(), 400); return; } this.conns.get(c.peer)?.close(); this.conns.set(c.peer, c); if (!this.order.includes(c.peer)) this.order.push(c.peer); } this.push(c); } else if (d.t === 'm' && this.conns.get(c.peer) === c) this.host?.input(c.peer, d.m); });
    c.on('close', () => { if (this.conns.get(c.peer) !== c) return; this.conns.delete(c.peer); this.order = this.order.filter(p => p !== c.peer); this.host?.leave(c.peer); });
  }
  private push(c: any, bye = false) { if (!c.open || (c.dataChannel?.bufferedAmount ?? 0) > 48000) return; try { c.send({ t: 's', s: this.msg, o: this.order, ...(bye ? { bye: 1 } : {}) }); } catch { /* beim nächsten Mal */ } }
  /** Host ist weg: Der Nächste in der Reihe übernimmt, alle anderen verbinden sich mit ihm. */
  private async hostGone() {
    if (this.dead || this.moving || this.host) return; this.moving = true; const old = this.up; this.up = null; try { old?.close(); } catch { /* */ } const q = this.order.slice(1);
    for (let i = 0; i < q.length && !this.dead; i++) { if (q[i] === this.pid) { const m = this.msg; this.become(m && m.ph !== 'lobby' ? RoomHost.adopt(m, this.code) : new RoomHost({ code: this.code })); this.doorT = 0.1; return; } for (let n = 0; n < 3; n++) { const r = await this.dial(q[i], 5000); if (r === 'ok') { this.moving = false; return; } if (r === 'weg') break; } }
    if (this.dead) return; try { const r = await this.enter(this.code); if (r === 'ok') { this.moving = false; return; } } catch { /* */ } this.onClose?.(_t('Lost connection to the room.', 'Die Verbindung zum Raum ist abgerissen.'));
  }
  /** Als Host zurücktreten, etwa wenn das Handy in den Hintergrund geht */
  private async stepDown(to?: string) { if (!this.host) return; const o = this.order.filter(p => p !== this.pid); for (const c of this.conns.values()) this.push(c, true); this.host = null; const cs = [...this.conns.values()]; this.conns.clear(); setTimeout(() => cs.forEach(c => c.close()), 300); this.door?.destroy(); this.door = null; this.order = [this.pid, ...o, this.pid]; if (to) { this.moving = true; const r = await this.dial(to, 6000); this.moving = false; if (r !== 'ok') this.hostGone(); } else this.away = true; }
  private away = false;
  private watch() {
    const vis = () => { if (document.hidden) { if (this.host && this.conns.size) this.stepDown(); } else if (this.away) { this.away = false; this.hostGone(); } else if (!this.host) this.quiet = Math.max(this.quiet, 5); }; document.addEventListener('visibilitychange', vis); const bye = () => { if (this.host) for (const c of this.conns.values()) this.push(c, true); }; addEventListener('pagehide', bye); this.offs.push(() => document.removeEventListener('visibilitychange', vis), () => removeEventListener('pagehide', bye));
  }
  send(m: ClientMsg) { if (this.host) { this.host.input(this.pid, m); return; } const n = performance.now(); if (!this.up?.open || n - this.last < 40 || (this.up.dataChannel?.bufferedAmount ?? 0) > 16000) return; this.last = n; try { this.up.send({ t: 'm', m }); } catch { /* */ } }
  tick(dt: number) {
    if (this.dead) return; if (!this.host) { if (this.moving || this.away || !this.up) return; this.quiet += Math.min(dt, 0.25); if (this.quiet > 8) { this.quiet = 0; this.hostGone(); } return; } // nur aktive Zeit zählen: Beim Laden der Strecke steht der Browser kurz still
    this.host.tick(dt); this.msg = this.host.snapshot(); this.at = performance.now(); if (this.grace > 0) { this.grace -= dt; if (this.grace <= 0) for (const r of this.host.racers) if (r.pid && r.pid !== this.pid && !this.conns.has(r.pid)) this.host.leave(r.pid); }
    if (!this.door && this.doorT > 0) { this.doorT -= dt; if (this.doorT <= 0) { this.doorT = -1; this.openDoor().catch(() => { this.doorT = 3; }); } }
    this.acc += dt; if (this.acc >= (this.host.ph === 'lobby' ? 0.2 : 0.045)) { this.acc = 0; for (const c of this.conns.values()) this.push(c); }
  }
  close() { if (this.dead) return; if (this.host) for (const c of this.conns.values()) this.push(c, true); this.dead = true; this.offs.forEach(f => f()); setTimeout(() => { this.door?.destroy(); this.me?.destroy(); }, 250); }
}
