// Remembers the toy shelf, the options and a night that was interrupted.
const KEY = 'past-bedtime', base = { best: 0, dawns: 0, wins: 0, parts: 0, nights: 0, level: 0, reach: 0, car: 'dash', seen: {}, run: null, opt: { sound: 1, music: 1, quality: -1, auto: 0, left: 0, shake: 1 }, told: {} };
let S; try { S = { ...base, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; S.opt = { ...base.opt, ...S.opt }; S.told = S.told || {}; } catch { S = structuredClone(base); }
export const save = S; export const store = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* private window */ } };
