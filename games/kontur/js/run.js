// Aufbau eines Runs: Gegner, Fundstücke, Stationen.
import { RNG } from './util.js';
import { enemySpirit, MOTIFS } from './genome.js';
import { randomHuman } from './body.js';
import { ENEMY_RULES, PENALTY, PROPS } from './rules.js';

export const RELICS = {
  herz: ['Second Heart', '+12 maximum life.'], tinte: ['Thick Ink', '+1 maximum Will.'], kaffee: ['Cold Coffee', 'You start fights with 1 more Will.'], narbe: ['Old Scar', 'You start fights with 30 pressure.'],
  mantel: ['Lined Coat', 'You start fights with shield 8.'], brille: ['Pink Sunglasses', 'Hidden panels are revealed more often.'], ring: ['Signet Ring', 'Attacks that cost no Will deal +2 damage.'], feder: ['Liar\'s Quill', 'Guile attacks deal +2 damage.'],
  schlag: ['Knuckle Duster', 'Force attacks deal +2 damage.'], schuh: ['Patent Shoes', 'Haste attacks deal +2 damage.'], stern: ['Lopsided Medal', 'Splash panels deal even more damage.'], tee: ['Thermos', 'Guarding gives 1 more Will.'],
  spieluhr: ['Music Box', 'Pressure rises 30% faster.'], foto: ['Family Photo', 'Once per fight you survive a deadly hit.'], werkzeug: ['Toolbox', 'Objects around you work twice as well.'], verband: ['First-Aid Kit', 'After every fight you heal 6 life.'],
  boerse: ['Someone\'s Wallet', '50% more coins from fights.'], notiz: ['Notebook', 'Against every enemy, one suspicion is already crossed out.'],
};
const FIRST = ['Nando', 'Silke', 'Ottavio', 'Ravi', 'Mirela', 'Casimir', 'Yuna', 'Bruno', 'Delphine', 'Oskar', 'Imani', 'Lazlo', 'Fiore', 'Hector', 'Noor', 'Tibor', 'Celeste', 'Jun', 'Amara', 'Valentin', 'Greta', 'Santo'];
const LAST = ['Brancusi', 'Vantablanca', 'Okoro', 'Lindqvist', 'Marlowe', 'Zanetti', 'Kestrel', 'Morimoto', 'Duval', 'Petrescu', 'Achterberg', 'Salgado', 'Winterbottom', 'Calloway', 'Sforza', 'Nakamura', 'Ferreira', 'Pfeffer'];
const JOBS = ['Ticket Inspector', 'Ice-Cream Vendor', 'Dentist', 'Croupier', 'Tango Teacher', 'Lighthouse Keeper', 'Barber', 'Violin Maker', 'Taxi Driver', 'Bellhop', 'Pigeon Breeder', 'Opera Singer', 'Postal Clerk', 'Butcher', 'Fortune Teller', 'Tailor'];
const TAUNT = ['“You lost the moment you sat down.”', '“Nice and slow. I want you to understand it.”', '“Your next move? I\'ve known it since breakfast.”', '“I have nothing against you. That\'s what makes this so pleasant.”', '“You breathe too loudly for someone with a plan.”', '“Three steps. That\'s all I\'m giving you.”', '“Don\'t touch that cup. Really, don\'t.”', '“I\'ll count to three, and by two you\'ll be tired.”', '“Everyone looks for the trick. Nobody looks for the mistake.”', '“They told me you\'d be taller.”'];

export const ARENAS = [['hafen', 'gasse', 'markt'], ['bahnhof', 'zug', 'bruecke'], ['museum', 'theater', 'dach']];
export const CHAPTERS = [{ name: 'The Harbor', sub: 'Porto Cenere, just after noon' }, { name: 'The Night Train', sub: 'Somewhere between two borders' }, { name: 'The Studio', sub: 'The city that only exists on paper' }];
export const BOSSES = [
  { name: 'The Curator', full: 'Ignaz Montefiore, the Curator', spirit: 'Gallery of Mirrors', motif: 'glas', ess: 'splitter', gimmick: 'swap', phase2: null, gtxt: 'He rehangs your page: two marked panels swap places when the round starts.', line: '“What you had planned is hanging elsewhere now.”', h: { hair: 2, hat: 0, coat: 0, pal: [[24, 40, 84], [330, 60, 30], [48, 90, 62], [260, 50, 18]] } },
  { name: 'The Conductor', full: 'Odile Sørensen, the Conductor', spirit: 'Last Train Lullaby', motif: 'uhr', ess: 'faden', gimmick: 'tear', phase2: 'swap', gtxt: 'She voids panels: in a torn panel you can\'t attack, only guard, move or use the surroundings.', line: '“Your ticket. Or your left arm.”', h: { hair: 5, hat: 1, coat: 0, pal: [[20, 50, 60], [215, 70, 32], [45, 95, 58], [215, 50, 16]] } },
  { name: 'The Illustrator', full: 'Auguste Nil, the Illustrator', spirit: 'Final Draft', motif: 'papier', ess: 'echo', gimmick: 'erase', phase2: 'tear', gtxt: 'He erases: the panel in which you last hit hardest is wiped on the next page.', line: '“I drew you on page one. And on the last one, you\'re gone.”', h: { hair: 1, hat: 0, coat: 0, pal: [[25, 25, 90], [0, 0, 94], [345, 85, 52], [250, 40, 12]] } },
];

export function makeFoe(r, ch, step, kind, diff = 0) {
  const boss = kind === 'boss' ? BOSSES[ch] : null, elite = kind === 'elite', early = ch === 0 && step < 2;
  const depth = ch * 5 + step * .7 + (elite ? 3 : 0) + (boss ? 5 : 0), spirit = enemySpirit(r, Math.round(depth), boss ? { motif: boss.motif, ess: boss.ess, name: boss.spirit } : { formless: early });
  const motif = spirit.motif; let human = randomHuman(r); if (boss) Object.assign(human, boss.h, { pal: boss.h.pal, collar: 1.2, acc: 3 }); human.pose = r.int(6);
  const hpBase = [46, 80, 122][ch] + step * [4, 5, 6][ch], rule = r.pick(early ? ['wucht', 'hast', 'list', 'near', 'first', 'last'] : ENEMY_RULES);
  const pens = early ? ['thorn'] : ['thorn', 'heal', 'void', 'will', 'bleed'];
  const name = boss ? boss.name : r.pick(FIRST) + ' ' + r.pick(LAST);
  return { kind, name, full: boss ? boss.full : `${name}, ${r.pick(JOBS)}`, line: boss ? boss.line : r.pick(TAUNT), human, spirit, motif, rule, pen: r.pick(pens), penN: Math.round(([4, 6, 9][ch] + (elite ? 2 : 0) + (boss ? 2 : 0)) * (1 + diff * .08)),
    hp: Math.round((boss ? [112, 182, 240][ch] : hpBase * (elite ? 1.4 : 1)) * (1 + diff * .1)), dmgK: ([.46, .56, .66][ch] + step * .01 + (elite ? .08 : 0) + (boss ? .04 : 0)) * (1 + diff * .08), hidden: boss ? 1 + (ch > 0) : early ? 0 : elite ? 2 : 1, nSusp: boss || elite ? 4 : 3, gimmick: boss?.gimmick, phase2: boss?.phase2, gtxt: boss?.gtxt, prop: r.pick(Object.keys(PROPS)), arena: r.pick(ARENAS[ch]), startDist: 2, coins: boss ? 40 : elite ? 26 : 14 + r.int(6) };
}

// Stationen: pro Kapitel 6 Schritte und ein Boss
export const STEPS = 6;
export function stationChoices(r, run) {
  const { ch, step } = run;
  if (step === STEPS) return [{ kind: 'boss' }];
  if (ch === 0 && step === 0) return [{ kind: 'event' }, { kind: 'event' }];
  if (ch === 0 && step === 1) return [{ kind: 'kampf' }, { kind: 'kampf' }];
  if (ch === 0 && step === 2) return [{ kind: 'event' }, { kind: 'kampf' }, { kind: 'event' }];
  if (step === STEPS - 1) return [{ kind: 'rast' }, { kind: 'laden' }, { kind: 'event' }];
  const w = { kampf: 4.2, event: 3, elite: step > 1 || ch > 0 ? 1.5 : 0, rast: step > 2 ? 1 : 0, laden: step > 1 ? 1.1 : 0 }, out = []; const n = 3;
  const wantFight = run.sinceFight >= 1; if (wantFight) out.push({ kind: 'kampf' });
  while (out.length < n) { const k = r.weighted(Object.keys(w), x => w[x]); if (out.filter(o => o.kind === k).length >= (k === 'kampf' || k === 'event' ? 2 : 1)) continue; out.push({ kind: k }); }
  return r.shuffle(out);
}
