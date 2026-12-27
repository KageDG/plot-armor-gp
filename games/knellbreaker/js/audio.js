// Sound sprite and looped music. Everything starts after the first touch or key, as browsers require.
export class Sound {
  constructor(base) { this.base = base; this.vol = { music: .6, sfx: .9 }; this.last = {}; this.ready = false; }
  async unlock() {
    if (this.cx) { if (this.cx.state !== 'running') this.cx.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.cx = new C({ latencyHint: 'interactive' }); this.out = c.createDynamicsCompressor(); this.out.threshold.value = -10; this.out.ratio.value = 5; this.out.attack.value = .003; this.out.release.value = .14; this.out.connect(c.destination);
    this.gm = c.createGain(); this.gs = c.createGain(); this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 20000; this.gm.connect(this.lp).connect(this.out); this.gs.connect(this.out); this.setVol(); c.resume();
    try { this.meta = await fetch(this.base + 'audio.json').then(r => r.json()); this.sp = await this.buf('sfx'); { const d = this.sp.getChannelData(0), r = this.sp.sampleRate; let b = 0, at = .05; for (let i = 0; i < r * .14; i++) if (Math.abs(d[i]) > b) { b = Math.abs(d[i]); at = i / r; } this.lag = at - .05; } this.ready = true; if (this.want) this.music(this.want); } catch (e) { console.warn('audio', e); }
  }
  setVol() { if (!this.cx) return; this.gm.gain.value = this.vol.music * .75; this.gs.gain.value = this.vol.sfx; }
  async buf(n) { const a = await fetch(this.base + n + '.mp3').then(r => r.arrayBuffer()); return new Promise((ok, no) => this.cx.decodeAudioData(a, ok, no)); }
  play(n, { vol = 1, rate = 1, gap = .03, delay = 0 } = {}) { if (!this.ready) return; const m = this.meta.sfx[n]; if (!m) return; const t = this.cx.currentTime; if (this.last[n] && t - this.last[n] < gap) return; this.last[n] = t; const s = this.cx.createBufferSource(), g = this.cx.createGain(); s.buffer = this.sp; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g).connect(this.gs); s.start(t + delay, Math.max(0, m[0] + this.lag), m[1] + .01); }
  note(i, vol = .8) { const mi = this.cur === 'boss' ? [0, 3, 5, 7, 10] : [2, 5, 7, 9, 12]; const n = mi[i % 5] + 12 * Math.min(2, i / 5 | 0); this.play('bell', { vol, rate: Math.pow(2, n / 12) * .75, gap: 0 }); }
  async music(n, fade = .8) {
    this.want = n; if (!this.ready || this.cur === n) return; this.cur = n; const c = this.cx, o = this.ms; if (o) { o.g.gain.cancelScheduledValues(c.currentTime); o.g.gain.setValueAtTime(o.g.gain.value, c.currentTime); o.g.gain.linearRampToValueAtTime(0, c.currentTime + fade); o.s.stop(c.currentTime + fade + .1); this.ms = null; } if (!n) return;
    this.bufs ||= {}; const b = this.bufs[n] ||= await this.buf(n); if (this.cur !== n) return; const s = c.createBufferSource(), g = c.createGain(), m = this.meta[n]; s.buffer = b; if (m) { s.loop = true; s.loopStart = m.start + this.lag; s.loopEnd = Math.min(m.end + this.lag, b.duration); } s.connect(g).connect(this.gm); g.gain.value = 1; s.start(); this.ms = { s, g };
  }
  duck(f, t = .1) { if (this.cx) this.lp.frequency.setTargetAtTime(f, this.cx.currentTime, t); }
}
