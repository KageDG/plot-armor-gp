// Geheime Regeln der Gegner (und die eigenen Fähigkeiten). Rein logisch, ohne Darstellung.
// c: {i, mv, atk, type, prev, prevAtk, dist, dealt, clash, miss, cost, guard, sameAsLast}
export const RULES = {
  first: { txt: 'Your first panel on every page', t: c => c.i === 0 && c.atk },
  mid: { txt: 'Your middle panel', t: c => c.i === 1 && c.atk },
  last: { txt: 'Your last panel on every page', t: c => c.i === 2 && c.atk },
  wucht: { txt: 'Every Force attack you make', t: c => c.type === 'W' },
  hast: { txt: 'Every Haste attack you make', t: c => c.type === 'H' },
  list: { txt: 'Every Guile attack you make', t: c => c.type === 'L' },
  same: { txt: 'Two of the same type in a row', t: c => c.atk && c.prevAtk && c.type === c.prev },
  diff: { txt: 'Changing type from the panel before', t: c => c.atk && c.prevAtk && c.type !== c.prev },
  near: { txt: 'When you attack from near', t: c => c.atk && c.dist === 1 },
  mitte: { txt: 'When you attack from mid distance', t: c => c.atk && c.dist === 2 },
  far: { txt: 'When you attack from far', t: c => c.atk && c.dist === 3 },
  habit: { txt: 'The same attack in the same panel as last page', t: c => c.atk && c.sameAsLast },
  guard: { txt: 'Every time you guard', t: c => c.guard },
  win: { txt: 'When you win a duel', t: c => c.clash === 'win' },
  lose: { txt: 'When you lose a duel', t: c => c.clash === 'lose' },
  miss: { txt: 'When your attack hits nothing', t: c => c.miss },
  cheap: { txt: 'Every attack that costs no Will', t: c => c.atk && c.cost === 0 },
  dear: { txt: 'Every attack that costs 2 or more Will', t: c => c.atk && c.cost >= 2 },
  afterG: { txt: 'An attack right after a move or a guard', t: c => c.atk && c.i > 0 && !c.prevAtk },
  hurt: { txt: 'When you deal damage without being hit yourself', t: c => c.dealt > 0 && !c.taken },
};
// Regeln, die auf einer normalen Seite oft genug auslösen, um spannend zu sein
export const ENEMY_RULES = ['first', 'last', 'wucht', 'hast', 'list', 'same', 'diff', 'near', 'mitte', 'far', 'win', 'cheap', 'dear', 'mid', 'afterG', 'habit'];
const FAMILY = { first: 'cheap,hast,far', last: 'dear,near,wucht,same', mid: 'diff,list,mitte', wucht: 'near,dear,last,win', hast: 'cheap,first,near,win', list: 'far,mid,mitte,win', same: 'last,near,habit', diff: 'mid,last,mitte', near: 'wucht,last,hast,same', mitte: 'list,mid,diff', far: 'list,first,cheap', win: 'wucht,hast,list', cheap: 'first,hast,near', dear: 'last,wucht,list', afterG: 'mid,last,near', habit: 'first,last,cheap' };
export function suspects(rule, r, n = 3) { const f = r.shuffle(FAMILY[rule].split(',')).slice(0, n - 1); return r.shuffle([rule, ...f]); }

// Was passiert, wenn du die Regel berührst
export const PENALTY = {
  thorn: { name: 'strikes back', vague: 'Something strikes back.' }, heal: { name: 'heals it', vague: 'Its wounds close.' }, void: { name: 'swallows the hit', vague: 'The hit simply disappears.' },
  will: { name: 'steals Will', vague: 'Suddenly you\'re out of breath.' }, bleed: { name: 'makes you bleed', vague: 'A wound that wasn\'t there a moment ago.' },
};

// Eigene Fähigkeiten, beim Erwachen wählbar
export const POWERS = {
  open: { name: 'Opening', txt: 'Your first panel deals +5 damage if it hits.', m: 'uhr papier radio' },
  final: { name: 'Final Chord', txt: 'Your last panel deals 50% more damage.', m: 'radio uhr glas' },
  triad: { name: 'Triad', txt: 'Three different types on one page: the last panel deals +8 damage and you gain 1 Will.', m: 'radio muenze papier' },
  stubborn: { name: 'Stubborn', txt: 'Same type as the panel before: +5 damage.', m: 'rost knochen last' },
  revenge: { name: 'Grudge', txt: 'Lose a duel and your next hit deals +7 damage.', m: 'knochen motte rost' },
  counter: { name: 'Headwind', txt: 'After a guard or a move, your next attack deals 60% more damage.', m: 'papier faden uhr' },
  sniper: { name: 'Wanderlust', txt: 'Hits from far deal +5 damage.', m: 'faden radio glas' },
  brawl: { name: 'Close Quarters', txt: 'Hits from near deal +4 damage.', m: 'rost knochen bluete' },
  blood: { name: 'Blood Trail', txt: 'Hits against bleeding or rifted enemies deal +4 damage.', m: 'glas rost knochen' },
  greed: { name: 'Greed', txt: 'Every duel you win heals you for 3.', m: 'motte muenze bluete' },
  last: { name: 'Last Word', txt: 'Once per fight you survive a deadly hit with 1 life and your pressure fills at once.', m: 'motte bluete papier' },
  risk: { name: 'All or Nothing', txt: 'Below half your life you deal 35% more damage.', m: 'muenze knochen glas' },
  loom: { name: 'Threatening', txt: 'Your pressure rises twice as fast.', m: 'faden uhr motte' },
};
export function powerOffers(g, r) { const k = Object.keys(POWERS), fit = k.filter(x => POWERS[x].m.includes(g.motif) || POWERS[x].m.includes(g.motif2)); return r.shuffle([...r.some(fit, 2), r.pick(k.filter(x => !fit.includes(x)))]); }

// Umgebung: ein Gegenstand pro Kampf, einmal benutzbar
export const PROPS = {
  hydrant: { name: 'Hydrant', txt: 'Fountain: its attack hits nothing and it lands far away.' },
  lamp: { name: 'Street Lamp', txt: 'Topples: 12 damage if it stands near or mid.' },
  steam: { name: 'Steam Pipe', txt: 'Steam: its attacks miss you in this panel and the next.' },
  mirror: { name: 'Mirror', txt: 'Throws all damage of this panel back at it.' },
  power: { name: 'Fuse Box', txt: 'Short circuit: its next panel is skipped.' },
  fruit: { name: 'Fruit Stall', txt: 'One bite: heals 9 and gives 1 Will.' },
  crate: { name: 'Stack of Crates', txt: 'Cover: shield 12.' },
  news: { name: 'Stack of Newspapers', txt: 'Paper cloud: reveals everything and causes Rift 3.' },
};
