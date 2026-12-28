// Every sound is made on the spot: sea, music and effects. No files.
let ac, out, mus, sfx, nb, last = {}, vol = { music: .5, sfx: .7 }, mood = 0, want = 0, step = 0, next = 0, timer;
const f = n => 440 * 2 ** ((n - 69) / 12);
export function wake() {
  if (ac) { if (ac.state !== 'running') ac.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; comp.connect(ac.destination); out = comp; mus = ac.createGain(); sfx = ac.createGain(); mus.connect(out); sfx.connect(out);
  nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; volume(vol.music, vol.sfx);
  const sea = ac.createBufferSource(), lp = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); sea.buffer = nb; sea.loop = true; lp.type = 'lowpass'; lp.frequency.value = 420; g.gain.value = .05; l.frequency.value = .11; lg.gain.value = .03; l.connect(lg).connect(g.gain); sea.connect(lp).connect(g).connect(mus); sea.start(); l.start(); next = ac.currentTime + .1; timer = setInterval(play, 60);
}
export function volume(m, s) { vol = { music: m, sfx: s }; if (!ac) return; mus.gain.setTargetAtTime(m * .9, ac.currentTime, .05); sfx.gain.setTargetAtTime(s, ac.currentTime, .02); }
/** 0 = menu, 1 = early match, 2 = busy, 3 = the light is in danger. */
export const setMood = m => { want = m; };
export function sleep(on) { if (ac) on ? ac.suspend() : ac.resume(); }
function env(g, t, a, v, d) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
function tone(type, a, b, v, d, { t = ac.currentTime, to = sfx, at = .004, pan = 0, lp } = {}) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(a, t); if (b !== a) o.frequency.exponentialRampToValueAtTime(Math.max(20, b), t + d); env(g, t, at, v, d); let n = o.connect(g); if (lp) { const q = ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = lp; n = n.connect(q); } if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; n = n.connect(p); } n.connect(to); o.start(t); o.stop(t + at + d + .05); }
function hiss(type, a, b, v, d, { t = ac.currentTime, to = sfx, q = 1, pan = 0 } = {}) { const s = ac.createBufferSource(), bf = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; bf.type = type; bf.Q.value = q; bf.frequency.setValueAtTime(a, t); bf.frequency.exponentialRampToValueAtTime(Math.max(30, b), t + d); env(g, t, .003, v, d); let n = s.connect(bf).connect(g); if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; n = n.connect(p); } n.connect(to); s.start(t, Math.random()); s.stop(t + d + .1); }
const GAP = { fire: .05, hit: .06, saw: .12, die: .05, toll: .09, pulse: .16, chain: .07, coin: .06, soak: .12, boom: .06 };
export function sound(k, id, x) {
  if (!ac || ac.state !== 'running' || vol.sfx <= 0) return; const now = ac.currentTime, key = k + (k === 'fire' ? id : ''); if (now - (last[key] || 0) < (GAP[k] || .03)) return; last[key] = now; const pan = typeof x === 'number' ? Math.max(-.7, Math.min(.7, (x - 4.5) / 7)) : 0, o = { pan }, r = .94 + Math.random() * .12;
  switch (k) {
    case 'fire': if (id === 'swivel') { hiss('bandpass', 2600 * r, 900, .09, .05, o); } else if (id === 'moths') tone('sine', 900 * r, 1500, .05, .12, o); else if (id === 'net' || id === 'buoy' || id === 'ballast') { hiss('bandpass', 700 * r, 300, .16, .1, o); tone('triangle', 260 * r, 140, .1, .08, o); } else if (id === 'longtom') { hiss('lowpass', 3800, 200, .5, .4, o); tone('square', 160, 40, .2, .25, o); } else if (id === 'kiln' || id === 'rockets') hiss('bandpass', 500 * r, 1600, .16, .24, o); else { hiss('lowpass', 1900 * r, 260, .24, .13, o); tone('triangle', 170 * r, 55, .2, .12, o); } break;
    case 'hit': hiss('highpass', 2400 * r, 3600, .05, .04, o); break;
    case 'boom': hiss('lowpass', 1100 * r, 70, .42, .38, o); tone('sine', 110 * r, 34, .34, .3, o); break;
    case 'line': id === 'mirror' ? (tone('sawtooth', 1300, 420, .07, .34, { ...o, lp: 3000 }), tone('sine', 640, 1280, .1, .3, o)) : (hiss('bandpass', 1500 * r, 500, .2, .13, o), tone('triangle', 420 * r, 120, .13, .1, o)); break;
    case 'cone': id === 'oil' ? hiss('bandpass', 900, 1900, .13, .26, o) : hiss('lowpass', 3200 * r, 300, .34, .18, o); break;
    case 'pulse': hiss('bandpass', id === 'aurora' ? 1900 : 520, id === 'aurora' ? 2600 : 900, .06, .3, o); break; case 'saw': hiss('bandpass', 3400 * r, 2600, .06, .1, { ...o, q: 5 }); break;
    case 'chain': hiss('highpass', 1800, 5200, .13, .12, { ...o, q: 3 }); tone('square', 1400 * r, 300, .05, .1, o); break; case 'hook': tone('sawtooth', 300, 700, .07, .16, { ...o, lp: 1600 }); break;
    case 'die': tone('triangle', 380 * r, 120, .1, .12, o); hiss('bandpass', 900 * r, 400, .1, .12, o); break; case 'raise': tone('sine', 220, 660, .12, .4, o); break;
    case 'toll': tone('sine', f([72, 74, 77, 81][id] || 72), f([72, 74, 77, 81][id] || 72), .1, .22, o); break; case 'coin': tone('square', 1180, 1180, .04, .05, o); tone('square', 1570, 1570, .04, .12, { ...o, t: now + .05 }); break;
    case 'soak': hiss('lowpass', 1600, 260, .22, .3, o); break; case 'bell': tone('sine', 311, 309, .22, 1.4, o); tone('sine', 746, 740, .1, .9, o); break;
    case 'bite': tone('sawtooth', 130, 48, .3, .4, { lp: 900 }); hiss('lowpass', 900, 90, .3, .3); break; case 'build': hiss('lowpass', 900, 200, .3, .1, o); tone('triangle', 190, 110, .2, .1, o); break;
    case 'up': [0, 4, 7, 12].forEach((n, i) => tone('square', f(67 + n), f(67 + n), .05, .12, { ...o, t: now + i * .05 })); break; case 'break': hiss('lowpass', 2200, 200, .34, .24, o); break; case 'snap': hiss('highpass', 1800, 900, .22, .06, o); tone('square', 210, 90, .12, .09, o); break;
    case 'cast': tone('sawtooth', 260, 900, .08, .34, { lp: 2200 }); hiss('bandpass', 700, 2600, .12, .36); break; case 'power': tone('sawtooth', 82, 164, .2, .8, { lp: 900, at: .03 }); hiss('bandpass', 300, 2400, .2, .8); [0, 7, 12].forEach((n, i) => tone('triangle', f(50 + n), f(50 + n), .14, .9, { t: now + i * .07 })); break;
    case 'send': tone('triangle', 240 * r, 420, .12, .09); hiss('bandpass', 700, 1300, .08, .1); break; case 'tap': tone('square', 620, 620, .035, .03); break; case 'no': tone('square', 170, 130, .07, .12); break; case 'tier': [0, 5, 9, 12].forEach((n, i) => tone('triangle', f(62 + n), f(62 + n), .14, .4, { t: now + i * .09 })); break; case 'roll': tone('square', 480 + Math.random() * 200, 480, .04, .03); break;
    case 'end': (id === 'win' ? [0, 4, 7, 12, 16] : [0, -2, -5, -9]).forEach((n, i) => { tone('triangle', f(62 + n), f(62 + n), .2, .7, { t: now + i * .16 }); tone('square', f(50 + n), f(50 + n), .06, .7, { t: now + i * .16 }); }); break;
  }
}
// music: a slow shanty in D minor, six eighths to the bar
const CH = [[50, 'm'], [48, 'M'], [46, 'M'], [45, 'm'], [50, 'm'], [53, 'M'], [43, 'm'], [45, 'M']], MEL = [[0, 74], [2, 77], [3, 76], [5, 74], [6, 72], [9, 69], [12, 70], [14, 74], [15, 72], [17, 70], [18, 69], [21, 67], [24, 69], [26, 72], [27, 74], [30, 77], [33, 76], [35, 74], [36, 74], [39, 70], [41, 67], [42, 69], [45, 73], [47, 76]];
function play() { if (ac.state !== 'running') return; const sp = [.25, .215, .19, .165][mood]; while (next < ac.currentTime + .2) { note(step, next); step++; if (step % 6 === 0) mood = want; next += sp; } }
function note(s, t) {
  const bar = Math.floor(s / 6), i = s % 6, [root, q] = CH[bar % 8], pass = Math.floor(bar / 8), third = q === 'm' ? 3 : 4, o = { to: mus, t }; if (i === 0 || (i === 3 && mood)) tone('triangle', f(root - 12 + (i ? 7 : 0)), f(root - 12 + (i ? 7 : 0)), .3, .34, o);
  if (i === 0) for (const n of [0, third, 7]) tone('sawtooth', f(root + 12 + n), f(root + 12 + n) * 1.002, mood ? .028 : .035, mood ? .9 : 1.3, { ...o, lp: 760 + mood * 260, at: .09 }); if (mood > 0 && (i === 2 || i === 5)) for (const n of [12, 12 + third]) tone('square', f(root + 12 + n), f(root + 12 + n), .017, .09, { ...o, lp: 1800 });
  if (mood > 0 && (i === 0 || i === 3)) i ? hiss('highpass', 3000, 2000, .05 + mood * .02, .06, o) : tone('sine', 120, 44, .3, .14, o); if (mood > 1) hiss('highpass', 7000, 8000, .025, .03, o); if (mood > 2 && i % 2 === 0) tone('sawtooth', f(root - 12), f(root - 12), .07, .1, { ...o, lp: 500 });
  if (pass % 3 !== 1 || mood > 1) { const m = MEL.find(m => m[0] === s % 48); if (m) { tone('triangle', f(m[1] + (pass % 4 === 3 ? 12 : 0)), f(m[1] + (pass % 4 === 3 ? 12 : 0)), .1, .42, { ...o, at: .02 }); tone('square', f(m[1]), f(m[1]), .018, .3, { ...o, lp: 1500, at: .02 }); } }
}
