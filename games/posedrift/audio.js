/* POSEDRIFT sound: everything synthesised, nothing sampled. */
'use strict';
const Snd = {
  ac: null, on: true, song: null, step: 0, next: 0, vol: .8,
  init() {
    if (this.ac) { if (this.ac.state !== 'running') this.ac.resume().catch(() => { }); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    try { const a = this.ac = new C(); this.master = a.createGain(); this.master.gain.value = this.on ? this.vol : 0; const c = a.createDynamicsCompressor(); this.master.connect(c); c.connect(a.destination); this.sfx = a.createGain(); this.sfx.gain.value = .9; this.sfx.connect(this.master); this.mf = a.createBiquadFilter(); this.mf.type = 'lowpass'; this.mf.frequency.value = 16000; this.mg = a.createGain(); this.mg.gain.value = .42; this.mf.connect(this.mg); this.mg.connect(this.master);
      const b = this.nb = a.createBuffer(1, a.sampleRate, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.eg = a.createGain(); this.eg.gain.value = 0; this.ef = a.createBiquadFilter(); this.ef.type = 'lowpass'; this.ef.frequency.value = 500; this.e1 = a.createOscillator(); this.e1.type = 'sawtooth'; this.e2 = a.createOscillator(); this.e2.type = 'square'; this.e1.connect(this.ef); this.e2.connect(this.ef); this.ef.connect(this.eg); this.eg.connect(this.sfx); this.e1.start(); this.e2.start();
      const n = a.createBufferSource(); n.buffer = b; n.loop = true; this.df = a.createBiquadFilter(); this.df.type = 'bandpass'; this.df.frequency.value = 1500; this.df.Q.value = 2; this.dg = a.createGain(); this.dg.gain.value = 0; n.connect(this.df); this.df.connect(this.dg); this.dg.connect(this.sfx); n.start(); } catch (e) { this.ac = null; }
  },
  mute(v) { this.on = !v; if (this.ac) this.master.gain.setTargetAtTime(v ? 0 : this.vol, this.ac.currentTime, .03); },
  engine(v, dr, tier, live) { if (!this.ac) return; const t = this.ac.currentTime, f = 48 + v * 2.7; this.e1.frequency.setTargetAtTime(f, t, .05); this.e2.frequency.setTargetAtTime(f * .503, t, .05); this.ef.frequency.setTargetAtTime(260 + v * 16, t, .06); this.eg.gain.setTargetAtTime(live ? .055 : 0, t, .06); this.dg.gain.setTargetAtTime(live && dr ? .05 + tier * .02 : 0, t, .04); this.df.frequency.setTargetAtTime(1200 + tier * 700, t, .08); },
  tone(f0, f1, d, type = 'square', g = .15, at = 0, out) { if (!this.ac) return; const a = this.ac, t = a.currentTime + at, o = a.createOscillator(), v = a.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(v); v.connect(out || this.sfx); o.start(t); o.stop(t + d + .02); },
  noise(d, f, g = .2, at = 0, type = 'lowpass', f1, out) { if (!this.ac) return; const a = this.ac, t = a.currentTime + at, s = a.createBufferSource(), q = a.createBiquadFilter(), v = a.createGain(); s.buffer = this.nb; s.loop = true; q.type = type; q.frequency.setValueAtTime(f, t); if (f1) q.frequency.exponentialRampToValueAtTime(f1, t + d); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(q); q.connect(v); v.connect(out || this.sfx); s.start(t, Math.random() * .8); s.stop(t + d + .02); },
  play(n) {
    if (!this.ac) return; const T = (...a) => this.tone(...a), N = (...a) => this.noise(...a); switch (n) {
      case 'ui': T(520, 780, .07, 'square', .07); break; case 'ok': T(392, 392, .08, 'square', .09); T(587, 587, .08, 'square', .09, .07); T(784, 784, .16, 'square', .09, .14); break;
      case 'count': T(330, 330, .22, 'square', .14); T(165, 165, .25, 'sawtooth', .1); break; case 'go': T(660, 660, .5, 'square', .14); T(990, 990, .5, 'sawtooth', .07); N(.3, 5000, .12, 0, 'highpass'); break;
      case 'hop': T(260, 420, .09, 'triangle', .14); break; case 'tier': T(700, 1200, .1, 'square', .07); break; case 'tier3': T(700, 1900, .16, 'square', .08); T(1050, 2400, .18, 'square', .05, .05); break;
      case 'boost': N(.5, 500, .3, 0, 'bandpass', 3800); T(120, 420, .4, 'sawtooth', .12); break; case 'drop': T(1180, 1180, .05, 'square', .05); T(1570, 1570, .1, 'square', .05, .05); break;
      case 'strike': for (let i = 0; i < 13; i++) { T(210 - i * 4, 55, .07, 'square', .13, i * .062); N(.05, 2400, .13, i * .062); } break;
      case 'hit': T(180, 40, .35, 'sawtooth', .28); N(.3, 1600, .35, 0, 'lowpass', 200); break; case 'pose': T(880, 880, .05, 'square', .08); T(1318, 1318, .22, 'square', .08, .05); N(.12, 6000, .08, 0, 'highpass'); break;
      case 'stumble': T(300, 90, .4, 'triangle', .2); break; case 'clash': T(1400, 300, .3, 'square', .12); N(.25, 7000, .25, 0, 'highpass'); T(90, 40, .3, 'sine', .4); break; case 'wall': N(.16, 900, .25); T(110, 50, .14, 'square', .12); break;
      case 'ult': T(80, 34, 1.0, 'sawtooth', .3); N(.9, 300, .3, 0, 'lowpass', 90); for (let i = 0; i < 3; i++) T([311, 415, 622][i], [311, 415, 622][i], .8, 'sawtooth', .06, .04 * i); break;
      case 'stop': T(1200, 60, .9, 'sine', .25); for (let i = 0; i < 6; i++) N(.03, 4200, .2, .9 + i * .4, 'highpass'); break; case 'unstop': T(60, 900, .4, 'sine', .22); break; case 'ring': T(95, 28, .8, 'sawtooth', .35); N(.6, 900, .3, 0, 'lowpass', 120); break;
      case 'cut': N(.06, 3000, .4); T(900, 200, .06, 'square', .2); break; case 'swap': T(300, 900, .18, 'triangle', .2); T(900, 300, .18, 'triangle', .2, .16); break; case 'free': T(200, 1400, .25, 'square', .12); N(.2, 5000, .2, 0, 'highpass'); break;
      case 'lap': T(784, 784, .1, 'square', .1); T(1046, 1046, .2, 'square', .1, .1); break; case 'win': [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => T(f, f, i === 6 ? .7 : .13, 'square', .1, i * .12)); break; case 'lose': [440, 415, 392, 330].forEach((f, i) => T(f, f, i === 3 ? .6 : .18, 'triangle', .16, i * .18)); break;
    }
  },
  music(s) { this.song = s; this.step = 0; if (this.ac) this.next = this.ac.currentTime + .1; },
  muffle(v) { if (this.ac) this.mf.frequency.setTargetAtTime(v ? 260 : 16000, this.ac.currentTime, v ? .08 : .3); },
  tick() {
    const s = this.song; if (!s || !this.ac || this.ac.state !== 'running') return; const a = this.ac; if (this.next < a.currentTime - .3) this.next = a.currentTime + .05; const sp = 60 / (s.bpm * (s.fast ? 1.1 : 1)) / 4, out = this.mf, hz = n => 55 * Math.pow(2, n / 12);
    while (this.next < a.currentTime + .14) {
      const at = this.next - a.currentTime, i = this.step % 16, bar = Math.floor(this.step / 16), root = s.key + [0, 0, -4, -2, 0, 3, -4, 7][bar % 8], sec = Math.floor(bar / 8) % 3, menu = s.menu, m = [0, 3, 7, 10, 14];
      const B = menu ? [0, null, null, 12, null, null, 10, null, 0, null, 7, null, null, 10, null, null] : [0, null, 0, 12, null, 0, null, 10, 0, null, 12, 7, null, 10, 12, null], b = B[i]; if (b != null) { this.tone(hz(root + b), hz(root + b), sp * 1.5, 'sawtooth', .24, at, out); this.tone(hz(root + b) / 2 * 2, hz(root + b), sp * 1.2, 'square', .1, at, out); }
      if (i % (menu ? 8 : 4) === 0) this.tone(150, 38, .16, 'sine', .75, at, out); if (i === 4 || i === 12) { this.noise(.13, 1800, .32, at, 'highpass', 0, out); this.tone(220, 130, .09, 'triangle', .22, at, out); } if (i % 2 === 0 || (!menu && i % 4 === 3)) this.noise(i % 4 === 2 ? .07 : .025, 8000, .1, at, 'highpass', 0, out);
      if ((sec > 0 || menu) && [3, 6, 11].includes(i)) for (const q of [0, 1, 2, 3]) this.tone(hz(root + 24 + m[q]), hz(root + 24 + m[q]), sp * 1.1, 'square', .04, at, out);
      const LD = [[0, , , 7, , 10, , 12, , , 10, , 7, , 3, ,], [5, , 3, , 0, , , -2, 0, , , , 3, , 5, ,], [12, , , 10, , 7, , 5, , 7, , , 10, , 12, ,], [15, , 14, , 12, , 10, , 7, , , , , , , ,]][bar % 4][i];
      if (sec === 2 && !menu && LD !== undefined) { this.tone(hz(s.key + 36 + LD), hz(s.key + 36 + LD) * 1.004, sp * 2.2, 'sawtooth', .075, at, out); this.tone(hz(s.key + 36 + LD) * 1.007, hz(s.key + 36 + LD), sp * 2.2, 'square', .04, at, out); }
      this.step++; this.next += sp;
    }
  }
};
