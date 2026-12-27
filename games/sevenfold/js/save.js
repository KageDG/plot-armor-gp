// Progress lives in localStorage, finished plates (pictures) in IndexedDB. Everything still works if neither is allowed.
const KEY = 'sevenfold.v1', RUN = 'sevenfold.run.v1';
const fresh = () => ({ tut: false, runs: 0, wins: 0, plates: 0, burst: 0, folds: 0, voids: 0, soaks: 0, eclipses: 0, dead: 0, gold: 0, one: 0, last: 0, early: 0, fever: 0, laws: [], open: [], news: [], seen: {}, met: {}, papers: ['plate'], paper: 'plate', daily: {}, best: { session: 1, plate: 0, fold: 0, meet: 0, burst: 0, left: 0, gold: 0, total: 0 }, opt: { music: .7, sound: .9, buzz: true, calm: false, fine: 'auto' } });
export let M = fresh();
export function load() { try { const o = JSON.parse(localStorage.getItem(KEY)); if (o) { const f = fresh(); M = { ...f, ...o, best: { ...f.best, ...o.best }, opt: { ...f.opt, ...o.opt } }; } } catch (e) { } return M; }
export function store() { try { localStorage.setItem(KEY, JSON.stringify(M)); } catch (e) { } }
export function wipe() { M = { ...fresh(), opt: M.opt }; store(); keepRun(null); tx('readwrite', s => s.clear()); }
export function keepRun(S) { try { S ? localStorage.setItem(RUN, JSON.stringify(S)) : localStorage.removeItem(RUN); } catch (e) { } }
export function lastRun() { try { const s = JSON.parse(localStorage.getItem(RUN)); return s && s.v === 1 && !s.over ? s : null; } catch (e) { return null; } }
let db = null, mem = [];
const open = () => db ||= new Promise((ok, no) => { try { const r = indexedDB.open('sevenfold', 1); r.onupgradeneeded = () => r.result.createObjectStore('plates', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = no; } catch (e) { no(e); } });
async function tx(mode, f) { try { const d = await open(); return await new Promise((ok, no) => { const t = d.transaction('plates', mode), q = f(t.objectStore('plates')); t.oncomplete = () => ok(q?.result); t.onerror = no; }); } catch (e) { return null; } }
export async function addPlate(p) { mem.unshift(p); if (mem.length > 60) mem.pop(); await tx('readwrite', s => s.put(p)); const all = await plates(); for (const o of all.slice(60)) tx('readwrite', s => s.delete(o.id)); }
export async function plates() { const a = await tx('readonly', s => s.getAll()); return (a || mem).slice().sort((x, y) => y.id - x.id); }
