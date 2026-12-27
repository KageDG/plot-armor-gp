// Dauerhafter Fortschritt im Browser. Alles in try/catch, weil Speicher fehlen kann.
import { CHARS, type Build } from '../shared/content.ts';
import { T as _t, type Lang } from '../shared/lang.ts';
export interface CharSave { xp: number; pts: [number, number, number, number]; tal: number }
export interface Settings { quality: number; music: number; sfx: number; drift: 'knopf' | 'auto'; assist: boolean; sens: number; fps: boolean; lang: Lang }
export interface SaveData { v: 1; name: string; char: number; coins: number; total: number; chars: Record<string, CharSave>; owned: number[]; wins: number; races: number; cup: number; set: Settings; seen: boolean; diff: number; track: number }
const KEY = 'plot-armor-gp';
const fresh = (): SaveData => ({ v: 1, name: _t('Player', 'Spieler') + Math.floor(Math.random() * 900 + 100), char: 0, coins: 100, total: 0, chars: {}, owned: [0], wins: 0, races: 0, cup: 0, set: { quality: -1, music: 0.55, sfx: 0.8, drift: 'knopf', assist: true, sens: 1, fps: false, lang: 'en' }, seen: false, diff: 0, track: 0 });
export let save: SaveData = fresh();
export function load() { try { const r = localStorage.getItem(KEY); if (r) { const d = JSON.parse(r), f = fresh(); save = { ...f, ...d, set: { ...f.set, ...d.set } }; } } catch { /* ohne Speicher weiterspielen */ } }
export function store() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* egal */ } }
export const cs = (ci: number): CharSave => (save.chars[CHARS[ci].id] ??= { xp: 0, pts: [0, 0, 0, 0], tal: 0 });
export const xpFor = (lvl: number) => Math.round(90 * Math.pow(lvl - 1, 1.35));
export function level(xp: number) { let l = 1; while (l < 30 && xp >= xpFor(l + 1)) l++; return l; }
export const freePts = (ci: number) => level(cs(ci).xp) - 1 - cs(ci).pts.reduce((a, b) => a + b, 0);
export const build = (ci: number): Build => { const c = cs(ci); return [...c.pts, c.tal] as Build; };
const R: [number, string][] = [[0, _t('E Rank', 'E-Rang')], [250, _t('D Rank', 'D-Rang')], [700, _t('C Rank', 'C-Rang')], [1500, _t('B Rank', 'B-Rang')], [3000, _t('A Rank', 'A-Rang')], [5500, _t('S Rank', 'S-Rang')], [9000, _t('SS Rank', 'SS-Rang')], [14000, _t('Final Boss', 'Endgegner')]];
export const rank = (t = save.total) => R.filter(r => t >= r[0]).pop()![1];
export const PLACE_XP = [120, 95, 80, 65, 55, 45, 38, 30], PLACE_COIN = [60, 45, 35, 28, 22, 18, 14, 10], CUP_PTS = [15, 12, 10, 8, 6, 4, 2, 1];
export function reward(place: number, diff: number, lvl: number) { const f = [1, 1.25, 1.5][diff] ?? 1.25, xp = Math.round(PLACE_XP[place - 1] * f + lvl * 6), coins = Math.round(PLACE_COIN[place - 1] * f); const c = cs(save.char), before = level(c.xp); c.xp += xp; save.total += xp; save.coins += coins; save.races++; if (place === 1) save.wins++; store(); return { xp, coins, up: level(c.xp) - before }; }
