// One run from the first match to midnight: what you own, which doors open, what lies on the table.
import { STARS, POWDERS, SUPPLIES, RELICS, SKILLS, CHARS, WORLDS, FOES, BOSSES, BOX, pattern, rng, hash, pick } from './data.js';

export const has = (R, id) => R.relics.includes(id);
export function newRun({ char = 'pip', seed = Math.random() * 1e9 | 0, heat = 0, daily = '', box = {} }) {
  const c = CHARS[char], R = { v: 1, char, seed, heat, daily, world: 1, room: 1, type: 'star', maxHp: Math.max(1, c.hp + (box.hp || 0) - (heat >= 5 ? 1 : 0)), coins: (box.coin || 0) * 15, shells: c.shells, arm: c.arm, stars: { ...(c.stars || {}) }, strays: [], powders: c.powder ? { [c.powder]: 1 } : {}, relics: [], sup: {}, skill: c.skill, rerolls: box.reroll || 0, luck: (c.luck || 0) + (box.luck || 0) * .7, bDmg: box.dmg || 0, bSpd: box.speed || 0, bHeal: box.heal || 0, bShop: box.shop || 0, revive: box.revive || 0, permDmg: 0, permFuse: 0, clean: 0, kills: 0, blasts: 0, maxChain: 0, best: 0, rooms: 0, time: 0, bosses: [], recipes: [], hits: 0, waxk: 0, lastSafe: '', head: box.start ? 1 : 0, rs: 0 };
  R.hp = R.maxHp; const r = rand(R, 'start'); for (let i = 0; i < 20; i++) R.strays.push(stray(r)); if (c.relics) for (let i = 0; i < c.relics; i++) { const o = roll(R, r, RELICS, k => !has(R, k)); if (o) R.relics.push(o); } return R;
}
const stray = r => { for (;;) { const x = Math.round((r() - .5) * 8), y = Math.round((r() - .5) * 8), d = Math.max(Math.abs(x), Math.abs(y)); if (d > 1 && d < 5 && x && y) return [x, y]; } };
/** a dice cup of its own for every purpose, so that a daily run is the same for everybody */
export const rand = (R, what) => rng(hash(R.seed + ':' + what + ':' + R.world + ':' + R.room));

// ---------- Numbers that follow from what you own
export const maxShells = R => R.shells + (R.sup.shell || 0) + (has(R, 'pocket') ? 1 : 0) + (has(R, 'perpetual') ? 2 : 0) + (R.tmpShell || 0);
export const fuseTime = R => 2.1 * (CHARS[R.char].fuse || 1) * Math.pow(.88, (R.sup.fuse || 0) + R.permFuse) * (has(R, 'wick') ? .8 : 1) * (has(R, 'slow') ? 1.35 : 1) * (has(R, 'perpetual') ? .75 : 1);
export const speed = R => 4.1 * CHARS[R.char].spd * (1 + .08 * (R.sup.boots || 0) + .04 * R.bSpd + (has(R, 'sole') ? .12 : 0) + (R.tmpSpd || 0) * .15);
export function damage(R) {
  let m = CHARS[R.char].dmg * (1 + .15 * (R.sup.power || 0) + .04 * R.bDmg + R.permDmg); if (has(R, 'slow')) m *= 1.4; if (has(R, 'redfilter')) m *= R.hp <= 1 ? 2 : 1.2; if (has(R, 'silver')) m *= 1 + Math.min(.4, Math.floor(R.coins / 10) * .02); if (has(R, 'crown')) m *= 1 + Math.min(6, R.clean) * .08;
  if (R.powders.hush > 1) m *= 1 + .15 * (R.powders.hush - 1); if (R.powders.gold > 2) m *= 1 + Math.floor(R.coins / 5) * .01; for (const k in R.powders) m *= 1 + .05 * R.powders[k]; return 10 * m;
}
export const recipe = (R, a, b) => R.powders[a] && R.powders[b];
export const heal = (R, n) => { const h = Math.min(R.maxHp, R.hp + n), d = h - R.hp; R.hp = h; return d; };

// ---------- Cards
const W = [60, 28, 9, 1.6];
function roll(R, r, table, ok = () => true, boost = 0) { const l = R.luck + (has(R, 'clover') ? 2 : 0) + boost, ids = Object.keys(table).filter(ok), w = ids.map(k => { const q = table[k].r || 0; return W[q] * (q === 0 ? Math.max(.25, 1 - l * .12) : q === 1 ? 1 + l * .06 : 1 + l * .32 + (R.world - 1) * .18) / ids.filter(i => (table[i].r || 0) === q).length * 10; }); let s = r() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < ids.length; i++) if ((s -= w[i]) < 0) return ids[i]; return ids[ids.length - 1]; }
export const starOk = (R, k) => (R.stars[k] || 0) < STARS[k].max && (!STARS[k].need || STARS[k].need.some(n => R.stars[n])) && (['core', 'fish', 'egg'].includes(k) || pattern(R, 2, { [k]: 1 }).length > pattern(R, 2).length || k === 'kaleido');
const powderOk = (R, k) => (R.powders[k] || 0) < 3 && (R.powders[k] || Object.keys(R.powders).length < 3);
export const canPowder = R => Object.keys(POWDERS).some(k => powderOk(R, k));
const OK = { star: starOk, powder: powderOk, relic: (R, k) => !has(R, k) && !(k === 'glove' && R.skill === 'toss' && false), supply: (R, k) => !(SUPPLIES[k].hurt && R.hp >= R.maxHp) && (!SUPPLIES[k].max || (R.sup[k] || 0) < SUPPLIES[k].max), skill: (R, k) => k !== R.skill };
export const TABLE = { star: STARS, powder: POWDERS, relic: RELICS, supply: SUPPLIES, skill: SKILLS };
export function cards(R, kind, n = 3, r = rand(R, 'cards' + kind + R.rs), boost = 0) { const out = []; n += has(R, 'catalogue') && n > 1 ? 1 : 0; for (let i = 0; i < n; i++) { const id = roll(R, r, TABLE[kind], k => OK[kind](R, k) && !out.some(o => o.id === k), boost); if (id) out.push({ kind, id }); } return out; }
export function take(R, { kind, id }) {
  if (kind === 'star') R.stars[id] = (R.stars[id] || 0) + 1; else if (kind === 'powder') R.powders[id] = Math.min(3, (R.powders[id] || 0) + 1); else if (kind === 'skill') R.skill = id;
  else if (kind === 'supply') { if (id === 'bandage') heal(R, 2); else { R.sup[id] = (R.sup[id] || 0) + 1; if (id === 'wax') { R.maxHp++; heal(R, 1); } } } else if (kind === 'relic') { R.relics.push(id); if (id === 'lunch') heal(R, 2); }
}
export const describe = (R, { kind, id }) => { const o = TABLE[kind][id]; return kind === 'powder' ? { n: o.n + (R.powders[id] ? ' ' + 'I'.repeat(R.powders[id] + 1) : ''), t: o.t[Math.min(2, R.powders[id] || 0)], r: Math.min(2, (R.powders[id] || 0) + 1) } : { n: o.n, t: o.t, r: o.r || 0 }; };
export const icon = ({ kind, id }) => kind === 'skill' && id === 'drum' ? 'i.kettle' : 'i.' + id;

// ---------- Doors
const CALM = ['shop', 'event', 'bench', 'vault'];
export const isFight = t => !CALM.includes(t);
export function doors(R) { // for the room after this one
  const next = R.room + 1; if (next === 6) return ['boss']; const r = rand(R, 'doors'), late = next >= 3, w = { star: 26, relic: 20, supply: 14, coins: 8, skill: 7, heart: 5 }; if (canPowder(R)) w.powder = Object.keys(R.powders).length ? 16 : 26; if (next > 1) w.elite = 13; if (next > 1 && !CALM.includes(R.type)) { w.event = 12; w.bench = R.hp < R.maxHp ? 13 : 7; w.vault = 6; w.shop = R.lastSafe === 'w' + R.world ? 0 : late ? 30 : 12; }
  delete w[R.type]; const n = r() < .45 ? 3 : 2, out = []; if (next === 5 && R.lastSafe !== 'w' + R.world && !CALM.includes(R.type)) { out.push('shop'); for (const k of CALM) delete w[k]; }
  while (out.length < n) { const ks = Object.keys(w); let s = r() * ks.reduce((a, k) => a + w[k], 0), k = ks[0]; for (const q of ks) if ((s -= w[q]) < 0) { k = q; break; } out.push(k); if (CALM.includes(k)) for (const q of CALM) delete w[q]; delete w[k]; } return out;
}
export function go(R, type) { if (R.room >= 6 || R.type === 'boss') { R.world++; R.room = 1; } else R.room++; R.type = type; R.rs = 0; if (type === 'shop') R.lastSafe = 'w' + R.world; R.tmpShell = R.tmpArm = R.tmpSpd = 0; }
export const world = R => WORLDS[(R.world - 1) % 5];
export const strength = R => world(R).str * (R.heat >= 1 ? 1.2 : 1) + (R.world > 5 ? 6.5 * Math.floor((R.world - 1) / 5) : 0) + (R.room - 1) * .06 * world(R).str;

// ---------- Old Flint's kiosk
const PRICE = { star: [16, 26, 42, 75], relic: [20, 32, 52, 90], powder: [28, 34, 46, 46], supply: [14, 24, 30, 40], skill: [20, 26, 38, 50] };
export const price = (R, it) => Math.max(1, Math.round((it.kind === 'heal' ? 12 : PRICE[it.kind][describe(R, it).r]) * (1 + .1 * (Math.min(6, R.world) - 1)) * (has(R, 'ticket') ? .7 : 1) * (R.heat >= 3 ? 1.3 : 1)));
export function stock(R) { const r = rand(R, 'shop' + R.rs), o = [...cards(R, 'star', 1, r, 1), ...cards(R, 'relic', 2 + (R.bShop > 0 ? 1 : 0) - (has(R, 'catalogue') ? 1 : 0), r, 1), ...cards(R, 'supply', 1, r), { kind: 'heal', id: 'bandage' }]; if (canPowder(R)) o.splice(1, 0, ...cards(R, 'powder', 1, r)); if (R.bShop > 1) o.push(...cards(R, 'skill', 1, r)); return o; }

// ---------- Odd corners. Every option returns what happened
const rnd = (R, kind, r, b = 0) => { const c = cards(R, kind, 1, r, b)[0]; if (c) take(R, c); return c; }, name = (R, c) => c ? describe(R, c).n : 'nothing', hurt = (R, n) => { R.hp = Math.max(1, R.hp - n); };
export const EVENTS = {
  parcel: { n: 'A lost parcel', who: 'postbird', t: 'A post bird sits on a parcel. The address is smudged. It could be yours. It could be anybody’s.', o: [['It is mine', 'Get a random trinket, lose 1 health', (R, r) => { hurt(R, 1); return ['The bird bites, but you keep it: ' + name(R, rnd(R, 'relic', r)) + '.']; }, R => R.hp > 1], ['Help it deliver', 'Get 25 coins', R => { R.coins += 25; return ['Two floors up, somebody is very happy. The bird shares the tip.']; }]] },
  machine: { n: 'Vending machine', t: 'It hums. It blinks. Behind the glass, a trinket hangs at an angle.', o: [['Pay', '20 coins for a random trinket', (R, r) => { R.coins -= 20; return ['Clonk. ' + name(R, rnd(R, 'relic', r)) + '.']; }, R => R.coins >= 20], ['Kick it', 'Half the time 40 coins, half the time 1 damage', (R, r) => { if (r() < .5) { R.coins += 40; return ['It coughs up its whole day’s earnings.']; } hurt(R, 1); return ['It was bolted to the wall. Your foot was not.']; }]] },
  fusebox: { n: 'Old fuse box', t: 'One lever, no label. Somebody scratched “DO” into the paint and then stopped.', o: [['Pull it', '+1 shell, -1 maximum health', R => { R.shells++; R.maxHp--; R.hp = Math.min(R.hp, R.maxHp); return ['Everything flickers, including you. You can carry one more shell.']; }, R => R.maxHp > 1], ['Warm your hands', 'Heal 1', R => { heal(R, 1); return ['Cosy, in a slightly dangerous way.']; }]] },
  jar: { n: 'Unlabelled jar', t: 'Powder. Some kind of powder. It smells of birthdays and lightning.', o: [['Add it to the mix', 'A random powder, one level', (R, r) => { const c = rnd(R, 'powder', r); return [c ? 'It is ' + POWDERS[c.id].n + '. Probably.' : 'Your pouch is full.']; }, canPowder], ['Sell it', '20 coins', R => { R.coins += 20; return ['A shadow in the corridor buys it without a word.']; }]] },
  watchman: { n: 'The night watchman', t: 'Asleep on a stack of rockets, keys on his belly, a cash box under his chair.', o: [['Take the cash box', '45 coins, but he switches off the light in the next room', R => { R.coins += 45; R.dark = 1; return ['The chair creaks. Somewhere a switch goes click.']; }], ['Wake him politely', 'Choose a supply', () => ['He is embarrassed and lets you into the storeroom.', 'supply']]] },
  range: { n: 'Test range', t: 'A row of sandbags and a sign: “Bring one, take one.”', o: [['Swap a trinket', 'Trade your oldest trinket for a better one', (R, r) => { const old = R.relics.shift(), c = rnd(R, 'relic', r, 6); return [RELICS[old].n + ' goes in, ' + name(R, c) + ' comes out.']; }, R => R.relics.length > 0], ['Practise', '+5% damage', R => { R.permDmg += .05; return ['Nine out of ten sandbags would not recommend you.']; }]] },
  mirror: { n: 'Hall mirror', t: 'Your reflection holds a shell, too. It looks more confident.', o: [['Reach in', 'Copy a random burst card you own, lose 1 health', (R, r) => { const ks = Object.keys(R.stars).filter(k => R.stars[k] && starOk(R, k)); if (!ks.length) { R.coins += 15; return ['The glass is just glass. There are 15 coins behind it, though.']; } hurt(R, 1); const k = pick(r, ks); R.stars[k]++; return ['Cold fingers. Another ' + STARS[k].n + '.']; }, R => R.hp > 1], ['Fix your hair', 'Rare finds become less rare', R => { R.luck += 1; return ['Better. People like that get luckier.']; }]] },
  gambler: { n: 'A moth in a waistcoat', t: '“Double or nothing? I never cheat. I do not have thumbs.”', o: [['Bet half your coins', 'Double them or lose them', (R, r) => { const b = Math.floor(R.coins / 2); if (r() < .52) { R.coins += b; return ['Heads. ' + b + ' coins for you, and one very quiet moth.']; } R.coins -= b; return ['Tails. The moth tips a hat it does not have.']; }, R => R.coins >= 10], ['Bet your scarf', 'Half the time a trinket, half the time nothing', (R, r) => r() < .5 ? ['You win. It pays with ' + name(R, rnd(R, 'relic', r)) + '.'] : ['You lose. It gives the scarf back. Too short.']]] },
  candle: { n: 'A cold candle', t: 'It burnt for ninety New Year’s Eves in a row. Tonight somebody put it out.', o: [['Give it your flame', 'Lose 2 health, +20% damage', R => { hurt(R, 2); R.permDmg += .2; return ['It remembers. For a moment the whole corridor is gold.']; }, R => R.hp > 2], ['Sit with it', 'Heal 2', R => { heal(R, 2); return ['You talk about old times. Neither of you was there.']; }]] },
  clock: { n: 'A clock running backwards', t: 'It is a quarter to nine. Now it is twenty to.', o: [['Climb in', 'Shells go off 12% sooner', R => { R.permFuse++; return ['You come out a little ahead of yourself.']; }], ['Wind it', 'Learn another skill', () => ['The cuckoo has a suggestion.', 'skill']]] },
  auction: { n: 'Warehouse auction', t: '“Lot 88! Two sealed crates, contents unknown, one of them is ticking!”', o: [['Bid 35 coins', 'Two random trinkets', (R, r) => { R.coins -= 35; const a = name(R, rnd(R, 'relic', r)), b = name(R, rnd(R, 'relic', r)); return ['Sold! ' + a + ' and ' + b + '.']; }, R => R.coins >= 35], ['Bid the ticking one', '10 coins: a rare trinket or 1 damage', (R, r) => { R.coins -= 10; if (r() < .45) return ['It was a clock. And ' + name(R, rnd(R, 'relic', r, 8)) + '.']; hurt(R, 1); return ['It was not a clock.']; }, R => R.coins >= 10], ['Just watch', 'Nothing happens', () => ['Somebody pays 400 for an umbrella stand.']]] },
  choir: { n: 'Choir of sparklers', t: 'Seven sparklers hum in seven keys. They could use an eighth voice.', o: [['Sing along', '+1 maximum health', R => { R.maxHp++; heal(R, 1); return ['You are terrible. They love you.']; }], ['Ask for a solo', 'Choose a burst card', () => ['The third from the left explodes beautifully. You take notes.', 'star']]] },
};
export const eventFor = R => { const r = rand(R, 'event'), left = Object.keys(EVENTS).filter(k => !(R.seen || []).includes(k)); return pick(r, left.length ? left : Object.keys(EVENTS)); };
