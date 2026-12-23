// Eingaben: Ein-Daumen-Touch, Tastatur, Gamepad.
import { clamp } from '../shared/math.ts';
import { save } from './save.ts';
export class Controls {
  keys = new Set<string>(); steer = 0; drift = false; brake = false; item = false; ult = false; pick = -1; touched = false; padEl!: HTMLElement; knob!: HTMLElement; private sid = -1; private ox = 0; private oy = 0; private raw = 0; private autoT = 0; private auto = false; private tDrift = false; private tBrake = false; private gp = [false, false, false]; private ks = 0; onPause = () => {};
  constructor() {
    addEventListener('keydown', e => { if ((e.target as HTMLElement)?.tagName === 'INPUT') return; if (e.repeat) return; this.keys.add(e.code); if (e.code === 'KeyE' || e.code === 'ShiftLeft' || e.code === 'ArrowUp' && e.ctrlKey) this.item = true; if (e.code === 'KeyQ' || e.code === 'KeyF') this.ult = true; if (/^(Digit|Numpad)[123]$/.test(e.code)) this.pick = +e.code.slice(-1) - 1; if (e.code === 'Escape' || e.code === 'KeyP') this.onPause(); if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); });
    addEventListener('keyup', e => this.keys.delete(e.code)); addEventListener('blur', () => { this.keys.clear(); this.release(); });
  }
  bind(zone: HTMLElement, pad: HTMLElement, knob: HTMLElement, driftB: HTMLElement, brakeB: HTMLElement) {
    this.padEl = pad; this.knob = knob;
    zone.addEventListener('pointerdown', e => { if (this.sid >= 0) return; e.preventDefault(); this.touched = true; this.sid = e.pointerId; this.ox = e.clientX; this.oy = e.clientY; this.raw = 0; try { zone.setPointerCapture(e.pointerId); } catch { /* */ } pad.style.left = e.clientX + 'px'; pad.style.top = Math.min(innerHeight - 56, e.clientY) + 'px'; pad.classList.add('on'); this.draw(); });
    zone.addEventListener('pointermove', e => { if (e.pointerId !== this.sid) return; const R = 58 / save.set.sens, d = e.clientX - this.ox; this.raw = clamp(d / R, -1, 1); if (Math.abs(d) > R * 1.25) this.ox = e.clientX - Math.sign(d) * R * 1.25; this.draw(); });
    const end = (e: PointerEvent) => { if (e.pointerId === this.sid) this.release(); }; zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end); zone.addEventListener('lostpointercapture', end);
    const hold = (el: HTMLElement, f: (v: boolean) => void) => { el.addEventListener('pointerdown', e => { e.preventDefault(); this.touched = true; try { el.setPointerCapture(e.pointerId); } catch { /* */ } f(true); el.classList.add('dn'); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, () => { f(false); el.classList.remove('dn'); }); }; hold(driftB, v => (this.tDrift = v)); hold(brakeB, v => (this.tBrake = v));
  }
  private release() { this.sid = -1; this.raw = 0; this.auto = false; this.padEl?.classList.remove('on'); this.draw(); }
  private draw() { if (this.knob) this.knob.style.transform = `translate(calc(-50% + ${this.raw * 44}px), -50%)`; }
  /** curve: Kurvenstärke voraus, für automatischen Drift */
  update(dt: number, curve: number, drifting: boolean) {
    const K = this.keys; let s = 0; if (K.has('ArrowLeft') || K.has('KeyA')) s -= 1; if (K.has('ArrowRight') || K.has('KeyD')) s += 1; this.ks += clamp(s - this.ks, -dt * 7, dt * 7); if (s === 0 && Math.abs(this.ks) < 0.05) this.ks = 0;
    s = Math.abs(this.ks) > 0.001 ? this.ks : Math.sign(this.raw) * Math.pow(Math.abs(this.raw), 1.25); let dr = K.has('Space') || this.tDrift, br = K.has('ArrowDown') || K.has('KeyS') || this.tBrake;
    const g = navigator.getGamepads?.()?.find(p => p?.connected); if (g) { const a = g.axes[0] ?? 0; if (Math.abs(a) > 0.12) s = a; if (g.buttons[14]?.pressed) s = -1; if (g.buttons[15]?.pressed) s = 1; dr ||= !!(g.buttons[5]?.pressed || g.buttons[7]?.pressed || g.buttons[0]?.pressed); br ||= !!(g.buttons[6]?.pressed || g.buttons[1]?.pressed); [2, 3, 9].forEach((b, i) => { const p = !!g.buttons[b]?.pressed; if (p && !this.gp[i]) { if (i === 0) this.item = true; if (i === 1) this.ult = true; if (i === 2) this.onPause(); } this.gp[i] = p; }); }
    if (save.set.drift === 'auto' && this.sid >= 0) { const a = Math.abs(this.raw); if (a > 0.86 && curve > 0.01) this.autoT += dt; else this.autoT = 0; if (this.autoT > 0.16) this.auto = true; if (a < 0.3 || (drifting && this.raw * this.steer < 0 && a > 0.75)) this.auto = false; dr ||= this.auto; }
    this.steer = s; this.drift = dr; this.brake = br;
  }
  take() { const r = { item: this.item, ult: this.ult, pick: this.pick }; this.item = this.ult = false; this.pick = -1; return r; }
}
