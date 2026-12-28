// Connection to the online server. Speaks the same messages as the local room.
export class Net {
  constructor(url, on) { this.url = url.replace(/\/$/, ''); this.on = on; this.ws = null; }
  /** path: quick/<size>/<draft> or room/<code> */
  open(path, hello) { this.close(); this.stop = false; this.hello = hello; this.path = path; this.tries = 0; this.connect(); }
  connect() {
    const ws = this.ws = new WebSocket(this.url.replace(/^http/, 'ws') + '/' + this.path); let ok = false; const late = setTimeout(() => { if (!ok) ws.close(); }, 9000);
    ws.onopen = () => { ok = true; clearTimeout(late); this.tries = 0; ws.send(JSON.stringify({ k: 'hello', ...this.hello })); this.beat = setInterval(() => ws.readyState === 1 && ws.send('p'), 20000); };
    ws.onmessage = e => { if (e.data === 'q') return; let m; try { m = JSON.parse(e.data); } catch { return; } if (m.k === 'room' && m.code) this.path = 'room/' + m.code; if (m.k === 'no') { this.stop = true; } this.on(m); };
    ws.onclose = () => { clearTimeout(late); clearInterval(this.beat); if (this.stop || this.ws !== ws) return; if (this.tries++ < 5) { this.on({ k: 'wait', n: this.tries }); setTimeout(() => !this.stop && this.connect(), 700 * this.tries); } else this.on({ k: 'no', why: 'The server cannot be reached.' }); };
  }
  send(m) { if (this.ws && this.ws.readyState === 1) this.ws.send(JSON.stringify(m)); }
  close() { this.stop = true; if (this.ws) { const w = this.ws; this.ws = null; clearInterval(this.beat); try { w.close(); } catch { } } }
}
