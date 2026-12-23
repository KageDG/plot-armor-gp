// Musik (nahtlose Schleifen), Soundeffekte aus einem Sprite und Motorklang aus Oszillatoren.
import map from './audio-map.json';
import { save } from './save.ts';
import { clamp } from '../shared/math.ts';
const base = (import.meta as any).env?.BASE_URL ?? './';
class Audio {
  c?: AudioContext; private mg!: GainNode; private sg!: GainNode; private sfxB?: AudioBuffer; private bufs: Record<string, Promise<AudioBuffer>> = {}; private cur?: { s: AudioBufferSourceNode; g: GainNode; n: string }; private want = ''; private eng?: { o: OscillatorNode; o2: OscillatorNode; g: GainNode; f: BiquadFilterNode }; private dr?: { g: GainNode; f: BiquadFilterNode }; private lastT: Record<string, number> = {}; rate = 1;
  /** erst nach einer Berührung erlaubt */
  unlock() {
    if (this.c) { if (this.c.state === 'suspended') this.c.resume(); return; } try { const C = window.AudioContext ?? (window as any).webkitAudioContext; const c = (this.c = new C()); const cp = c.createDynamicsCompressor(); cp.threshold.value = -12; cp.ratio.value = 4; cp.connect(c.destination); this.mg = c.createGain(); this.sg = c.createGain(); this.mg.connect(cp); this.sg.connect(cp); this.vol(); this.get('sfx').then(b => (this.sfxB = b)).catch(() => {}); if (this.want) { const w = this.want; this.want = ''; this.music(w); } } catch { /* ohne Ton */ }
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.c?.suspend(); else this.c?.resume(); });
  }
  vol() { if (!this.c) return; this.mg.gain.value = save.set.music * 0.6; this.sg.gain.value = save.set.sfx; }
  private get(n: string) { return (this.bufs[n] ??= fetch(`${base}audio/${n}.mp3`).then(r => r.arrayBuffer()).then(b => this.c!.decodeAudioData(b))); }
  music(n: string) {
    if (this.want === n) return; this.want = n; const c = this.c; if (!c) return; const old = this.cur; if (old) { old.g.gain.setTargetAtTime(0, c.currentTime, 0.25); setTimeout(() => { try { old.s.stop(); } catch { /* */ } delete this.bufs[old.n]; }, 1200); this.cur = undefined; } if (!n) return;
    this.get(n).then(b => { if (this.want !== n || this.cur?.n === n) return; const s = c.createBufferSource(), g = c.createGain(), L = (map.loops as Record<string, number>)[n]; s.buffer = b; s.loop = true; s.loopStart = 0.12; s.loopEnd = 0.12 + L; s.playbackRate.value = 1; g.gain.value = 0; g.gain.setTargetAtTime(1, c.currentTime, 0.15); s.connect(g).connect(this.mg); s.start(0, 0.12); this.cur = { s, g, n }; }).catch(() => {});
  }
  tempo(r: number) { if (this.cur && this.c) this.cur.s.playbackRate.setTargetAtTime(r, this.c.currentTime, 0.3); }
  duck(t = 1) { if (this.cur && this.c) { this.cur.g.gain.setTargetAtTime(0.35, this.c.currentTime, 0.03); this.cur.g.gain.setTargetAtTime(1, this.c.currentTime + t, 0.3); } }
  play(n: string, v = 1, pan = 0, rate = 1) { const c = this.c; if (!c || !this.sfxB || v < 0.03) return; const e = (map.sfx as unknown as Record<string, [number, number]>)[n]; if (!e) return; const t = c.currentTime; if (t - (this.lastT[n] ?? -1) < 0.045) return; this.lastT[n] = t; const s = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner?.(); s.buffer = this.sfxB; s.playbackRate.value = rate; g.gain.value = v; s.connect(g); if (p) { p.pan.value = clamp(pan, -1, 1); g.connect(p).connect(this.sg); } else g.connect(this.sg); s.start(0, e[0] + 0.03 * 0, e[1] + 0.08); }
  engine(on: boolean, speed = 0, boost = 0, drift = 0, air = false) {
    const c = this.c; if (!c) return; if (!on) { if (this.eng) { this.eng.g.gain.setTargetAtTime(0, c.currentTime, 0.1); this.dr!.g.gain.setTargetAtTime(0, c.currentTime, 0.05); } return; }
    if (!this.eng) { const o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter(); o.type = 'sawtooth'; o2.type = 'square'; f.type = 'lowpass'; f.Q.value = 2; g.gain.value = 0; o.connect(f); const g2 = c.createGain(); g2.gain.value = 0.5; o2.connect(g2).connect(f); f.connect(g).connect(this.sg); o.start(); o2.start(); this.eng = { o, o2, g, f }; const n = c.createBuffer(1, c.sampleRate, c.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(); s.buffer = n; s.loop = true; const df = c.createBiquadFilter(), dg = c.createGain(); df.type = 'bandpass'; df.Q.value = 5; dg.gain.value = 0; s.connect(df).connect(dg).connect(this.sg); s.start(); this.dr = { g: dg, f: df }; }
    const t = c.currentTime, r = clamp(speed / 31, 0, 1.6), gear = (r * 3.2) % 1, f = 46 + r * 62 + gear * 26 + boost * 22; this.eng.o.frequency.setTargetAtTime(f, t, 0.05); this.eng.o2.frequency.setTargetAtTime(f * 0.501, t, 0.05); this.eng.f.frequency.setTargetAtTime(260 + r * 700 + boost * 900, t, 0.06); this.eng.g.gain.setTargetAtTime(0.05 + r * 0.045 + boost * 0.03, t, 0.08); this.dr!.f.frequency.setTargetAtTime(900 + drift * 420 + r * 300, t, 0.05); this.dr!.g.gain.setTargetAtTime(drift > 0 && !air ? 0.16 : 0, t, 0.05);
  }
}
export const audio = new Audio();
