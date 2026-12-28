// Everything you can find, meet or become.
export const TILE = 24;
export const RAR = ['Common', 'Uncommon', 'Rare', 'Legendary'], RARC = ['#8a7a86', '#2f8a5a', '#2f66d0', '#c8641c'];

// ---------- Burst: which tiles a shell reaches. r = rarity, max = how often it can be taken
export const STARS = {
  comet: { n: 'Comet', r: 0, max: 5, t: 'All four arms grow by 1.' },
  sky: { n: 'Skyrocket', r: 0, max: 3, t: 'Up and down grow by 2.' },
  broad: { n: 'Broadside', r: 0, max: 3, t: 'Left and right grow by 2.' },
  peony: { n: 'Peony', r: 0, max: 4, t: 'Diagonals grow by 1.' },
  stray: { n: 'Stray Stars', r: 0, max: 4, t: 'Five loose tiles somewhere nearby. No two shells are packed alike.' },
  lance: { n: 'Lance', r: 0, max: 3, t: 'Reaches 3 further in the direction you face.' },
  willow: { n: 'Willow', r: 1, max: 2, t: 'The tip of every arm bends to both sides.' },
  palm: { n: 'Palm', r: 1, max: 2, t: 'Diagonals grow by 2.' },
  knight: { n: 'Horsetail', r: 1, max: 1, t: 'Adds the eight tiles a chess knight could jump to.' },
  crossette: { n: 'Crossette', r: 1, max: 1, t: 'Four small crosses in the corners.' },
  core: { n: 'Heavy Core', r: 1, max: 3, t: '+40% damage right next to the shell.' },
  fish: { n: 'Fish', r: 1, max: 3, t: 'Two stars swim off after every blast and chase enemies.' },
  halo: { n: 'Halo', r: 2, max: 1, t: 'A complete ring, two tiles out.' },
  egg: { n: 'Dragon Egg', r: 2, max: 2, t: 'The tips crackle a second time for 60% damage.' },
  kaleido: { n: 'Kaleidoscope', r: 2, max: 1, t: 'Stray Stars and Lance are mirrored in all four directions.', need: ['stray', 'lance'] },
  bang: { n: 'Big Bang', r: 3, max: 1, t: 'Fills everything within two and a half tiles. All arms grow by 1.' },
};
/** all tiles of a burst, relative to the shell. dir: 0 down 1 right 2 up 3 left */
export const DIRS = [[0, 1], [1, 0], [0, -1], [-1, 0]];
export function pattern(R, dir = 2, more = {}) {
  const c = k => (R.stars[k] || 0) + (more[k] || 0), a = R.arm + c('comet') + c('bang') + (R.tmpArm || 0), v = a + c('sky') * 2, h = a + c('broad') * 2, dg = c('peony') + c('palm') * 2, S = new Map(), MAXR = 7;
  const put = (x, y) => { if (Math.abs(x) <= MAXR && Math.abs(y) <= MAXR) S.set(x + ',' + y, [x, y]); }; put(0, 0); const arm = [v, h, v, h].map(n => Math.min(MAXR, n));
  DIRS.forEach(([x, y], i) => { for (let n = 1; n <= arm[i]; n++) put(x * n, y * n); for (let w = 0; w < c('willow'); w++) { const n = arm[i] - w; if (n > 0) { put(x * n + y, y * n + x); put(x * n - y, y * n - x); } } });
  for (let n = 1; n <= dg; n++) for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) put(x * n, y * n);
  if (c('knight')) for (const [x, y] of [[1, 2], [2, 1]]) for (const p of [1, -1]) for (const q of [1, -1]) put(x * p, y * q);
  if (c('crossette')) for (const p of [1, -1]) for (const q of [1, -1]) for (const [x, y] of [[3, 3], [2, 3], [3, 2], [4, 3], [3, 4]]) put(x * p, y * q);
  if (c('halo')) for (let i = -2; i <= 2; i++) for (const q of [-2, 2]) { put(i, q); put(q, i); }
  if (c('bang')) for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) if (x * x + y * y <= 6.3) put(x, y);
  const loose = [], [fx, fy] = DIRS[dir], base = arm[dir]; for (let n = 1; n <= c('lance') * 3; n++) loose.push([fx * (base + n), fy * (base + n)]); const st = R.strays || []; for (let i = 0; i < Math.min(st.length, c('stray') * 5); i++) loose.push(st[i]);
  for (const [x, y] of loose) { put(x, y); if (c('kaleido')) { put(-y, x); put(-x, -y); put(y, -x); } }
  return [...S.values()];
}

// ---------- Powders: up to three at once, three levels each
export const POWDERS = {
  ember: { n: 'Ember Powder', c: '#ff7a2c', l: [1, .45, .12], t: ['Blasts leave flames on the floor and set enemies on fire.', 'Flames burn longer and hotter.', 'Flames burn much longer and hotter.'] },
  frost: { n: 'Frost Powder', c: '#6ad0ff', l: [.3, .75, 1], t: ['Blasts freeze enemies. Frozen enemies take 30% more damage.', 'Freezes for longer.', 'Freezes for much longer.'] },
  spark: { n: 'Spark Powder', c: '#ffd83c', l: [1, .85, .3], t: ['Every hit jumps to 2 more enemies for 40% damage.', 'Jumps to 3 enemies for 50%.', 'Jumps to 4 enemies for 60%.'] },
  toxic: { n: 'Toxic Powder', c: '#94dc34', l: [.55, 1, .2], t: ['Blasts poison. Poison stacks.', 'Stronger poison.', 'Much stronger poison.'] },
  hush: { n: 'Hush Powder', c: '#a868ff', l: [.65, .35, 1], t: ['Just before the blast, the shell pulls enemies in.', 'Pulls from further away, +15% damage.', 'Pulls from very far away, +30% damage.'] },
  gold: { n: 'Gold Powder', c: '#ffc83c', l: [1, .75, .25], t: ['Enemies killed by a blast drop an extra coin.', 'Two extra coins.', 'Three extra coins, +1% damage per 5 coins you own.'] },
  confetti: { n: 'Confetti Powder', c: '#ff5aa0', l: [1, .3, .6], t: ['Every blast throws 4 paper darts for 40% damage.', '6 darts.', '8 darts that fly through enemies.'] },
};
export const RECIPES = [
  ['ember', 'frost', 'Thermal Shock', 'Blasting a frozen enemy cracks it for double damage.'],
  ['ember', 'toxic', 'Swamp Gas', 'Poisoned enemies explode when they die.'],
  ['ember', 'confetti', 'Burning Paper', 'Darts are on fire and leave flames where they land.'],
  ['frost', 'spark', 'Superconductor', 'Sparks hit frozen enemies three times as hard.'],
  ['frost', 'hush', 'Cold Snap', 'Enemies pulled in by a shell freeze before the blast.'],
  ['spark', 'hush', 'Ball Lightning', 'Lit shells zap a nearby enemy twice a second.'],
  ['toxic', 'hush', 'Black Cloud', 'Every blast leaves a poison cloud for 3 seconds.'],
  ['gold', 'spark', 'Alchemy', 'Enemies killed by sparks drop twice the coins.'],
  ['gold', 'confetti', 'Ticker Tape', 'Every fourth dart that hits turns into a coin.'],
];

// ---------- Supplies: plain and useful
export const SUPPLIES = {
  shell: { n: 'Extra Shell', r: 1, t: 'Place one more shell at a time.', max: 5 },
  power: { n: 'Black Powder', r: 0, t: '+15% damage.' },
  fuse: { n: 'Shorter Fuse', r: 0, t: 'Shells go off 12% sooner.', max: 4 },
  boots: { n: 'New Soles', r: 0, t: '+8% walking speed.', max: 4 },
  wax: { n: 'Coat of Wax', r: 1, t: '+1 maximum health, and heal 1.' },
  bandage: { n: 'Dry Matchbox', r: 0, t: 'Heal 2.', hurt: 1 },
};

// ---------- Trinkets
export const RELICS = {
  toes: { n: 'Steel Toes', r: 0, t: 'Walk into a shell to kick it.' },
  sole: { n: 'Rubber Soles', r: 0, t: '+12% walking speed.' },
  wick: { n: 'Quick Wick', r: 0, t: 'Shells go off 20% sooner.' },
  slow: { n: 'Slow Match', r: 0, t: 'Shells burn 35% longer and hit 40% harder.' },
  horseshoe: { n: 'Horseshoe', r: 0, t: 'Coins and pickups fly to you.' },
  piggy: { n: 'Piggy Bank', r: 0, t: 'Entering a room pays 1 coin for every 10 you own, up to 8.' },
  lunch: { n: 'Packed Lunch', r: 0, t: 'Heal 2 now, and 1 after every boss.' },
  scissors: { n: 'Box Cutter', r: 0, t: 'Crates hold coins twice as often.' },
  nail: { n: 'Rusty Nail', r: 0, t: 'Broken crates throw splinters at their neighbours.' },
  marble: { n: 'Loaded Marble', r: 0, t: 'Kicked and thrown shells deal +60% damage. Walk into a shell to kick it.' },
  salt: { n: 'Pinch of Salt', r: 0, t: '+45% damage to enemies next to the shell.' },
  lens: { n: 'Magnifying Glass', r: 0, t: '+45% damage at three tiles or more from the shell.' },
  sticky: { n: 'Flypaper', r: 0, t: 'Enemies near your shells walk at half speed.' },
  globe: { n: 'Snow Globe', r: 0, t: 'Enemies are frozen for 3 seconds when you enter a room.' },
  tea: { n: 'Hot Tea', r: 0, t: 'Your skill recharges 30% faster.' },
  clover: { n: 'Four-Leaf Wick', r: 0, t: 'Rare finds are noticeably less rare.' },
  redfilter: { n: 'Red Filter', r: 0, t: '+20% damage. At 1 health: +100%.' },
  pocket: { n: 'Extra Pocket', r: 1, t: 'Place one more shell at a time.' },
  glove: { n: "Juggler's Glove", r: 1, t: 'Press the shell button again while standing on a shell to throw it.' },
  ash: { n: 'Ash Coat', r: 1, t: 'The first time each room your own blast would hurt you, it does not.' },
  brolly: { n: 'Paper Umbrella', r: 1, t: 'Blocks the first hit in every room.' },
  drum: { n: 'Drum Skin', r: 1, t: 'Blasts push surviving enemies away and stun them briefly.' },
  snapcap: { n: 'Snap Cap', r: 1, t: 'Shells go off as soon as an enemy touches them.' },
  daisy: { n: 'Daisy Chain', r: 1, t: 'Every link in a chain of shells adds 30% damage instead of 15%.' },
  ghost: { n: 'Ghost Paper', r: 1, t: 'Walk straight through crates.' },
  feather: { n: 'Crane Feather', r: 1, t: 'Walk over water and pits. Ice and belts leave you alone.' },
  silver: { n: 'Silver Fuse', r: 1, t: '+2% damage for every 10 coins you own, up to 40%.' },
  needle: { n: 'Needle Stars', r: 1, t: 'Blasts go through crates.' },
  smoke: { n: 'Smoke Trail', r: 1, t: 'After a hit nobody sees you for 3 seconds.' },
  embers: { n: 'Sparkling Step', r: 1, t: 'You leave little flames behind that hurt enemies.' },
  satellite: { n: 'Pocket Comet', r: 1, t: 'A small comet circles you and burns whatever it touches.' },
  dud: { n: 'Lucky Dud', r: 1, t: 'One in eight shells is a mega shell: double damage, one tile further.' },
  mirror: { n: 'Mirror Shard', r: 1, t: 'Half of all shots bounce off you and fly back.' },
  crown: { n: 'Paper Crown', r: 1, t: '+8% damage for every room without a scratch, up to 48%.' },
  pepper: { n: 'Pepper Sack', r: 1, t: 'Using your skill also drops a free shell where you stand.' },
  shooting: { n: 'Shooting Star', r: 1, t: 'Every third kill sends a star after the next enemy.' },
  ticket: { n: 'Season Ticket', r: 1, t: 'Everything at the kiosk costs 30% less.' },
  catalogue: { n: 'Catalogue', r: 1, t: 'One more card to choose from, every time.' },
  waxheart: { n: 'Wax Heart', r: 1, t: 'Heal 1 for every 30 enemies.' },
  echo: { n: 'Echo', r: 2, t: 'Every third shell goes off twice.' },
  twin: { n: 'Twin Fuse', r: 2, t: 'Every third shell places a free twin behind you.' },
  after: { n: 'Aftershock', r: 2, t: 'After each blast the middle erupts again, three tiles wide, for half damage.' },
  drill: { n: 'Drill Stars', r: 2, t: 'Blasts go through crates and one solid block.' },
  birthday: { n: 'Birthday Candle', r: 2, t: 'Once per run: when you burn out, you light up again with 2 health.' },
  widow: { n: 'Hidden Shell', r: 2, t: 'One enemy in five leaves a lit shell behind. It cannot hurt you.' },
  phoenix: { n: 'Phoenix Feather', r: 3, t: 'Your own blasts never hurt you. They heal 1 once per room.' },
  sun: { n: 'Second Sun', r: 3, t: 'Every blast stays for a full second.' },
  finale: { n: 'Grand Finale', r: 3, t: 'Chain four shells and the whole room goes up.' },
  perpetual: { n: 'Perpetual Fuse', r: 3, t: 'Place two more shells at a time. Fuses are 25% shorter.' },
};

// ---------- Skills, one at a time
export const SKILLS = {
  skip: { n: 'Skip', cd: 4, r: 0, t: 'Hop two tiles ahead, over anything. Nothing can hit you on the way.' },
  snap: { n: 'Snap', cd: 2.5, r: 0, t: 'Set off all your shells right now.' },
  toss: { n: 'Toss', cd: 4.5, r: 0, t: 'Throw a free shell three tiles ahead.' },
  flare: { n: 'Flare', cd: 11, r: 1, t: 'A blinding flash stuns every enemy for 2 seconds.' },
  wall: { n: 'Wax Wall', cd: 5, r: 0, t: 'Pour a wall in front of you. It stops enemies and shots.' },
  swap: { n: 'Swap', cd: 4, r: 1, t: 'Trade places with your newest shell.' },
  drum: { n: 'Kettledrum', cd: 7, r: 1, t: 'A beat pushes enemies and shells away from you.' },
  candle: { n: 'Roman Candle', cd: 8, r: 1, t: 'Five fireballs straight ahead.' },
  cloak: { n: 'Smoke Bomb', cd: 11, r: 1, t: 'Nobody sees you for 3 seconds, and you are faster.' },
  again: { n: 'Second Strike', cd: 18, r: 2, t: 'Go back to where you were 3 seconds ago, with the health you had then.' },
};

// ---------- Who you can be
export const CHARS = {
  pip: { n: 'Pip', k: 'Strike-anywhere match', cost: 0, fl: 'orange', hp: 5, shells: 2, arm: 2, dmg: 1, spd: 1, skill: 'skip', t: 'The last one in the box. Small, quick and a bit too confident.' },
  tilda: { n: 'Tilda', k: 'Fireplace match', cost: 25, fl: 'orange', hp: 6, shells: 2, arm: 3, dmg: 1, spd: .92, skill: 'flare', t: 'Longer than everybody else and used to big rooms. Walks as if she had all evening.' },
  twins: { n: 'Tick & Tock', k: 'Double-headed match', cost: 50, fl: 'violet', hp: 5, shells: 3, arm: 2, dmg: .8, spd: 1, skill: 'swap', t: 'Two heads, one stick, no agreement. More shells, each a little weaker.' },
  gale: { n: 'Gale', k: 'Storm match', cost: 80, fl: 'green', hp: 4, shells: 2, arm: 2, dmg: 1, spd: 1, skill: 'drum', own: 1, t: 'Burns in rain, wind and nonsense. Her own blasts cannot hurt her.' },
  fizz: { n: 'Fizz', k: 'Sparkler', cost: 110, fl: 'white', hp: 4, shells: 2, arm: 2, dmg: 1, spd: 1.1, skill: 'candle', powder: 'spark', t: 'Technically not a match. Starts with Spark Powder and a short attention span.' },
  dotty: { n: 'Dotty', k: 'Birthday candle', cost: 140, fl: 'pink', hp: 6, shells: 1, arm: 2, dmg: 1.5, spd: .96, skill: 'wall', stars: { halo: 1 }, t: 'One shell at a time, but what a shell. Expects a song.' },
  soggy: { n: 'Soggy', k: 'Wet match', cost: 180, fl: 'blue', hp: 3, shells: 2, arm: 2, dmg: 1, spd: 1, fuse: 1.25, skill: 'again', luck: 3, relics: 2, t: 'Fell into a puddle in 1987. Fragile and slow to light, starts with two trinkets and absurd luck.' },
};

// ---------- Enemies. hp is multiplied by the floor's strength
export const FOES = {
  boxling: { n: 'Boxling', w: 1, hp: 1, sp: 1.5, ai: 'wander', coin: 1, t: 'Returned to sender. Took it personally.' },
  snail: { n: 'Tape Snail', w: 1, hp: 1.6, sp: .9, ai: 'wander', trail: 'tape', coin: 1, t: 'Leaves tape wherever it goes. You will get stuck.' },
  popper: { n: 'Popper', w: 1, hp: 1, sp: 1.1, ai: 'shoot', shot: 'confetti', cd: 2.6, coin: 2, t: 'Shoots when you stand in line with it. Thinks it is being festive.' },
  snapper: { n: 'Snapper', w: 1, hp: 1.3, sp: 1.2, ai: 'charge', csp: 6.5, coin: 2, t: 'A stapler that sees you, clicks twice and comes running.' },
  soot: { n: 'Soot Sprite', w: 2, hp: .9, sp: 1.35, ai: 'chase', ghost: 1, coin: 1, t: 'Drifts straight through crates. Leaves stains.' },
  keg: { n: 'Keg Crab', w: 2, hp: 1.3, sp: 1.2, ai: 'wander', boom: 1, coin: 2, t: 'Lives in a full powder keg. Mind the last goodbye.' },
  pestle: { n: 'Pestle', w: 2, hp: 1.7, sp: 1, ai: 'hop', slam: 1, coin: 2, t: 'Jumps, lands, grinds everything next to it.' },
  worm: { n: 'Fuse Worm', w: 2, hp: 1.5, sp: 2.1, ai: 'wander', len: 3, coin: 2, t: 'Only the head counts. The rest is rope and attitude.' },
  moth: { n: 'Shell Thief', w: 3, hp: .8, sp: 2.2, ai: 'thief', fly: 1, coin: 2, t: 'Cannot resist a lit fuse. Picks it up and brings it to you.' },
  jelly: { n: 'Lantern Jelly', w: 3, hp: 1.2, sp: 1, ai: 'chase', fly: 1, trail: 'fire', coin: 2, t: 'Floats over water and crates and drips fire.' },
  crane: { n: 'Paper Crane', w: 3, hp: .8, sp: 1.2, ai: 'swoop', fly: 1, coin: 2, t: 'Folds its wings, aims, and crosses the room in one line.' },
  frog: { n: 'Pond Frog', w: 3, hp: 1.3, sp: 1, ai: 'leap', swim: 1, coin: 2, t: 'Two tiles per jump, usually onto your toes.' },
  cube: { n: 'Ice Imp', w: 4, hp: 1.2, sp: 5.2, ai: 'slide', coin: 2, t: 'Slides until something stops it. Usually you.' },
  snuffling: { n: 'Snuffling', w: 4, hp: 1.1, sp: 1.6, ai: 'snuff', coin: 2, t: 'Waddles to your shells and puts them out.' },
  wisp: { n: 'Chill Wisp', w: 4, hp: 1, sp: 1.1, ai: 'cross', fly: 1, shot: 'ice', cd: 3.2, coin: 2, t: 'Shoots in four directions and pretends it was aiming.' },
  roller: { n: 'Snow Roller', w: 4, hp: 1.8, sp: 1.5, ai: 'chase', split: 1, coin: 2, t: 'Breaks into two smaller problems.' },
  cloud: { n: 'Grumble', w: 5, hp: 1.2, sp: 1.25, ai: 'rain', fly: 1, coin: 2, t: 'Follows you and rains. Shells underneath go out.' },
  rocket: { n: 'Stray Rocket', w: 5, hp: 1, sp: 1.2, ai: 'mortar', coin: 3, t: 'Goes up. Comes down where you were standing.' },
  sweep: { n: 'Night Sweep', w: 5, hp: 1.6, sp: 1.3, ai: 'shoot', shot: 'brush', n3: 1, cd: 2.8, coin: 3, t: 'Brings luck. Not to you.' },
  cuckoo: { n: 'Cuckoo', w: 5, hp: 1.6, sp: 0, ai: 'turret', shot: 'fire', cd: 3.4, coin: 3, t: 'Only gets hurt while the door is open. A blast is a way of knocking.' },
};
export const BOSSES = {
  carton: { n: 'King Carton', w: 1, hp: 80, size: 1.45, t: 'Ruler of everything that was ever marked fragile.' },
  millstone: { n: 'The Millstone', w: 2, hp: 210, size: 1.05, t: 'Has been grinding powder for ninety years and never took a day off.' },
  dragon: { n: 'The Parade', w: 3, hp: 440, size: .95, t: 'Eight dancers were inside once. Nobody has seen them leave.' },
  snowman: { n: 'Three-Storey Snowman', w: 4, hp: 700, size: 1.3, t: 'Knock out a floor and he gets angrier.' },
  snuffer: { n: 'The Snuffer', w: 5, hp: 1250, size: 1.15, t: 'Wants one quiet, dark, perfectly silent night. Forever.' },
};
export const ELITES = { swift: { n: 'Swift', c: '#7ad8ff', t: 'Faster.' }, stout: { n: 'Stout', c: '#ff9a5c', t: 'More health.' }, volatile: { n: 'Volatile', c: '#ff4a5c', t: 'Explodes.' }, shielded: { n: 'Shielded', c: '#ffe66a', t: 'First hit does nothing.' }, mending: { n: 'Mending', c: '#94dc34', t: 'Heals.' } };

// ---------- Floors of the factory. amb = light without lamps
export const WORLDS = [
  { id: 'w1', n: 'Packing Hall', time: '19:00', foes: ['boxling', 'snail', 'popper', 'snapper'], boss: 'carton', amb: [.76, .69, .72], acc: '#e08c1c', feat: ['belt'], str: 1, dust: '#e9bf7c' },
  { id: 'w2', n: 'Powder Mill', time: '20:15', foes: ['soot', 'keg', 'pestle', 'worm'], boss: 'millstone', amb: [.64, .54, .70], acc: '#e8a02c', feat: ['fuse', 'vent'], str: 1.75, dust: '#ff9a3c' },
  { id: 'w3', n: 'Lantern Garden', time: '21:30', foes: ['moth', 'jelly', 'crane', 'frog'], boss: 'dragon', amb: [.54, .62, .74], acc: '#ff6a9c', feat: ['water'], str: 2.8, dust: '#ffa8c8' },
  { id: 'w4', n: 'Frost Cellar', time: '22:40', foes: ['cube', 'snuffling', 'wisp', 'roller'], boss: 'snowman', amb: [.58, .66, .84], acc: '#6ad0ff', feat: ['ice', 'hole'], str: 4.2, dust: '#e4f2ff' },
  { id: 'w5', n: 'The Rooftops', time: '23:45', foes: ['cloud', 'rocket', 'sweep', 'cuckoo'], boss: 'snuffer', amb: [.56, .58, .86], acc: '#ffd060', feat: ['hole', 'vent', 'ice'], str: 6, dust: '#ffffff' },
];
export const ROOMS = { star: ['Burst', 'Choose a new shape for your blasts'], powder: ['Powder', 'Choose a powder'], relic: ['Trinket', 'Choose a trinket'], supply: ['Supplies', 'Choose something useful'], coins: ['Coins', 'A heap of coins'], skill: ['Skill', 'Learn another skill'], heart: ['Wax', '+1 maximum health'], elite: ['Elite', 'Dangerous. A better trinket and more coins'], shop: ['Kiosk', 'Old Flint sells things'], event: ['Odd Corner', 'Who knows'], bench: ['Workbench', 'Heal or improve'], vault: ['Vault', 'Twenty seconds, many coins'], boss: ['Boss', ''] };

// ---------- Heat: optional trouble, everything adds up
export const HEAT = ['No extra trouble.', 'Enemies have 20% more health.', 'Elites show up in ordinary rooms.', 'The kiosk is 30% more expensive.', 'Enemies are 12% faster.', 'You start with 1 health less.', 'Bosses are angrier.', 'Fewer hearts, and the workbench heals 1 less.', 'The Snuffer has already turned off most of the lights.'];

// ---------- The matchbox: permanent upgrades, paid with phosphor
export const BOX = {
  hp: { n: 'Thicker Stick', t: '+1 maximum health', cost: [25, 70] }, dmg: { n: 'Better Powder', t: '+4% damage', cost: [10, 20, 35, 55, 80] }, coin: { n: 'Pocket Money', t: 'Start with 15 more coins', cost: [8, 20, 40] }, reroll: { n: 'Second Look', t: 'One more reroll per run', cost: [15, 35, 70] },
  luck: { n: 'Lucky Streak', t: 'Better chance for rare finds', cost: [15, 40, 80] }, speed: { n: 'Waxed Boots', t: '+4% walking speed', cost: [20, 45] }, start: { n: 'Head Start', t: 'Choose a burst card before the first room', cost: [50] }, heal: { n: 'Deep Breath', t: 'Heal 1 after every boss', cost: [30, 75] }, shop: { n: 'Regular Customer', t: 'One more item at the kiosk', cost: [25, 60] }, revive: { n: 'Spare Flame', t: 'Light up again once per run', cost: [130] },
};

// ---------- Milestones
export const FEATS = {
  first: { n: 'First Spark', t: 'Clear a room.', p: 3 }, carton: { n: 'Recycled', t: 'Beat King Carton.', p: 5 }, millstone: { n: 'Day Off', t: 'Beat the Millstone.', p: 8 }, dragon: { n: 'Parade Over', t: 'Beat the Parade.', p: 10 }, snowman: { n: 'Early Spring', t: 'Beat the Three-Storey Snowman.', p: 12 }, snuffer: { n: 'Happy New Year', t: 'Beat the Snuffer before midnight.', p: 20 },
  chain5: { n: 'Domino', t: 'Set off 5 shells in one chain.', p: 6 }, multi5: { n: 'Oooh!', t: 'Take out 5 enemies with one blast.', p: 6 }, big40: { n: 'Pyrotechnician', t: 'Own a burst with 40 tiles.', p: 8 }, recipe: { n: 'Chemistry', t: 'Discover a recipe.', p: 5 }, rich: { n: 'Deep Pockets', t: 'Hold 150 coins.', p: 6 }, clean: { n: 'Untouched', t: 'Beat a boss without being hit.', p: 10 },
  relics12: { n: 'Collector', t: 'Carry 12 trinkets.', p: 8 }, heat4: { n: 'Warm in Here', t: 'Win on heat 4.', p: 20 }, heat8: { n: 'Strike Anywhere', t: 'Win on heat 8.', p: 50 }, loop: { n: 'After Midnight', t: 'Keep going after the finale and clear another floor.', p: 15 }, k1000: { n: 'Crowd Control', t: 'Defeat 1000 enemies in total.', p: 15 }, soggywin: { n: 'Still Damp', t: 'Win as Soggy.', p: 25 },
};
export const pick = (r, a) => a[Math.floor(r() * a.length)];
export const rng = s => { const f = () => { f.s = f.s + 0x6D2B79F5 | 0; let t = Math.imul(f.s ^ f.s >>> 15, 1 | f.s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f.s = s | 0; return f; };
export const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
