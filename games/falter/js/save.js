const KEY = 'falter.v1'; const def = () => ({ silk: 0, owned: ['luna'], sp: 'luna', perks: {}, cab: [], seen: {}, gifts: {}, night: 0, nightMax: 0, best: 0, runs: 0, wins: 0, set: { mv: .7, sv: .8, L: 0, nums: true, shake: true, q: 'auto', left: false }, told: 0, daily: {} });
export const save = (() => { const d = def(); try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) return { ...d, ...s, set: { ...d.set, ...s.set } }; } catch { /* private mode: play without saving */ } return d; })();
export const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* same */ } };
export const wipe = () => { try { localStorage.removeItem(KEY); } catch { /* same */ } Object.assign(save, def()); };
