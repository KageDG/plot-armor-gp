// All rules and numbers. Pure data, shared by the page, the bots, the balance tool and the online server.
// Distances are tiles, times are seconds, speeds are tiles per second.
export const TPS = 20;
export const RULES = {
  hp: 1.5, bt: 1.5,       // all creature health and bites times this
  tide: .01,             // creatures get this much tougher per second: the tide rises
  dusk: 12,              // seconds to build before the gates open
  dawn: 285,             // keepers win when the clock gets here
  tiers: [0, 70, 150],   // when tier I, II and III unlock
  light: [100, 110],     // lighthouse HP in 1v1 and 2v2
  duo: .68,              // income of each keeper in 2v2, because their towers help each other
  purse: [150, 110],     // starting money: keepers, deep
  income: [[3.4, .0135], [3.6, .055]], // per second: base + growth * seconds
  bounty: .16,           // share of a creature's price paid to the keepers when it dies
  marks: [.2, .42, .64, .84], // where the tidemarks stand, as share of the lane
  toll: [.10, .13, .16, .20], // share of a creature's price paid to the deep for each mark
  bite: .45,             // same, for reaching the lighthouse
  up: [.9, 1.5],         // price of rank 2 and 3 as share of the price (keepers)
  upDmg: [1, 1.75, 2.9], upRange: [1, 1.06, 1.12],
  rank: [[70, 1.5], [170, 3.5]], // price of rank 2 and 3 of a card (deep): fixed part + share of the price
  rankHp: [1, 1.2, 1.45], rankBite: [1, 1.15, 1.35],
  sell: .7, gap: .42, maxUnits: 160,
};

// ---------------------------------------------------------------- keepers
// kind: tower | trap (on the lane) | wall (on the lane) | spell
// atk: bolt, lob, line, cone, beam, chain, pulse, hook   type: shot (blocked by shell), light (blocked by gloom), true
const battery = {
  id: 'battery', name: 'Battery', side: 0, tag: 'Iron, powder, patience', c: '#e8a13c',
  about: 'Cannons and gunpowder. Hits hard and far, struggles with thick shells until the harpoons arrive.',
  passive: ['Salvage', 'Every kill pays 35% more.'],
  power: { name: 'Broadside', cd: 40, r: 1.5, aim: 1, text: 'Six shells rain down on the spot you pick.' },
  cards: [
    { id: 'deckgun', name: 'Deck Gun', t: 1, cost: 50, kind: 'tower', atk: 'bolt', type: 'shot', dmg: 13, cd: .8, r: 2.6, ps: 9, text: 'Honest little cannon. Good everywhere.' },
    { id: 'swivel', name: 'Swivel Twins', t: 1, cost: 65, kind: 'tower', atk: 'bolt', type: 'shot', dmg: 5.6, cd: .2, r: 2, ps: 12, text: 'Two barrels, no pause. Shreds soft targets, hates shells.' },
    { id: 'harpoon', name: 'Harpoon Rack', t: 1, cost: 80, kind: 'tower', atk: 'line', type: 'shot', dmg: 24, cd: 1.7, r: 3, w: .34, pierce: 1, text: 'Goes through everything in a line and ignores shells.' },
    { id: 'keg', name: 'Powder Keg', t: 1, cost: 35, kind: 'trap', type: 'shot', dmg: 85, splash: 1.1, charges: 1, text: 'One big bang for whoever steps on it.' },
    { id: 'watch', name: 'Watch Post', t: 1, cost: 60, kind: 'wall', hp: 170, regen: 6, dmg: 14, text: 'Guards who hold the lane and hit back.' },
    { id: 'mortar', name: 'Mortar', t: 2, cost: 130, kind: 'tower', atk: 'lob', type: 'shot', dmg: 42, cd: 2.4, r: 4.4, min: 1.2, splash: 1, ground: 1, text: 'Lobs shells across half the harbor. Cannot hit floaters.' },
    { id: 'grape', name: 'Grape Cannon', t: 2, cost: 115, kind: 'tower', atk: 'cone', type: 'shot', dmg: 30, cd: 1.3, r: 1.9, arc: .55, text: 'A wall of pellets at close range.' },
    { id: 'nest', name: "Crow's Nest", t: 2, cost: 90, kind: 'tower', r: 2.6, aura: { range: .2, dmg: .1 }, reveal: 1, text: 'Towers nearby see farther, hit harder and spot submerged creatures.' },
    { id: 'chainshot', name: 'Chain Shot', t: 2, cost: 120, kind: 'tower', atk: 'bolt', type: 'shot', dmg: 24, cd: 1.1, r: 2.8, ps: 8, slow: [.4, 1.6], splash: .6, text: 'Tangles legs and fins. Slows by 40%.' },
    { id: 'mines', name: 'Shore Mines', t: 2, cost: 80, kind: 'trap', type: 'shot', dmg: 70, splash: 1, charges: 4, stun: .8, text: 'Four mines on one tile, each one stuns.' },
    { id: 'longtom', name: 'Long Tom', t: 3, cost: 240, kind: 'tower', atk: 'bolt', type: 'shot', dmg: 210, cd: 3, r: 5.5, ps: 22, pierce: 1, mode: 1, text: 'One shot, one problem less. Aims at the toughest target and ignores shells.' },
    { id: 'ironclad', name: 'Ironclad Turret', t: 3, cost: 280, kind: 'tower', atk: 'bolt', type: 'shot', dmg: 78, cd: 1.2, r: 3, ps: 10, splash: 1, text: 'Ship artillery on dry land.' },
    { id: 'rockets', name: 'Rocket Rack', t: 3, cost: 260, kind: 'tower', atk: 'bolt', type: 'shot', dmg: 34, cd: 2.6, burst: 6, r: 3.8, ps: 7, splash: .55, text: 'Six rockets per salvo, each finds its own target.' },
    { id: 'magazine', name: 'Powder Magazine', t: 3, cost: 200, kind: 'tower', r: 2.1, aura: { rate: .35 }, text: 'Towers nearby reload 35% faster.' },
    { id: 'flare', name: 'Red Flare', t: 3, cost: 90, kind: 'spell', r: 1.8, cd: 14, zone: ['mark', 7], text: 'Everything in the red light takes 45% more damage for 7 s.' },
  ],
};
const lamps = {
  id: 'lamps', name: 'Lamplighters', side: 0, tag: 'No shadow left standing', c: '#ffd76a',
  about: 'Light and fire. Ignores shells and finds everything that hides, but gloom swallows its beams.',
  passive: ['Nothing hides', 'All your towers reveal submerged creatures in range.'],
  power: { name: 'Great Sweep', cd: 45, text: 'The lighthouse beam crosses the whole map and burns every creature.' },
  cards: [
    { id: 'wick', name: 'Wick Lamp', t: 1, cost: 50, kind: 'tower', atk: 'beam', type: 'light', dmg: 13, ramp: .5, r: 2.3, text: 'A steady beam that gets hotter the longer it holds.' },
    { id: 'spark', name: 'Spark Jar', t: 1, cost: 70, kind: 'tower', atk: 'chain', type: 'light', dmg: 14, cd: 1, r: 2.3, jumps: 2, text: 'Lightning in a jar. Jumps to two more.' },
    { id: 'brazier', name: 'Brazier', t: 1, cost: 75, kind: 'tower', atk: 'pulse', type: 'light', dmg: 9, cd: .7, r: 1.55, text: 'Burns everyone around it. Best in a bend.' },
    { id: 'candles', name: 'Candle Row', t: 1, cost: 40, kind: 'trap', type: 'light', dmg: 6, dot: 1, burn: [5, 2.5], text: 'A tile full of candles. Sets every passer-by on fire, for good.' },
    { id: 'moths', name: 'Moth Cage', t: 1, cost: 60, kind: 'tower', atk: 'bolt', type: 'light', dmg: 9, cd: .75, r: 3, ps: 4.5, mark: 2.2, text: 'Glowing moths. Whoever they touch takes 20% more damage.' },
    { id: 'fresnel', name: 'Fresnel Lens', t: 2, cost: 140, kind: 'tower', atk: 'beam', type: 'light', dmg: 20, ramp: 2, r: 2.8, mode: 1, text: 'Starts gentle, ends white-hot. Made for giants.' },
    { id: 'oil', name: 'Oil Sprayer', t: 2, cost: 105, kind: 'tower', atk: 'cone', type: 'light', dmg: 12, cd: .9, r: 2, arc: .5, slow: [.3, 1.5], burn: [10, 2.5], text: 'Slippery, slow and on fire.' },
    { id: 'prism', name: 'Prism', t: 2, cost: 135, kind: 'tower', atk: 'beam', type: 'light', dmg: 17, ramp: .35, r: 2.6, multi: 3, text: 'Splits one beam into three.' },
    { id: 'fogl', name: 'Fog Lantern', t: 2, cost: 90, kind: 'tower', r: 2.2, chill: .22, strip: 1, reveal: 1, text: 'Slows by 22% and burns the gloom off everything in range.' },
    { id: 'signal', name: 'Signal Fire', t: 2, cost: 100, kind: 'tower', r: 2.2, aura: { dmg: .25 }, text: 'Towers nearby deal 25% more damage.' },
    { id: 'mirror', name: 'Sun Mirror', t: 3, cost: 270, kind: 'tower', atk: 'line', type: 'light', dmg: 92, cd: 1.9, r: 4.4, w: .42, text: 'Saves up daylight and lets it out in one line.' },
    { id: 'stormrod', name: 'Storm Rod', t: 3, cost: 260, kind: 'tower', atk: 'chain', type: 'light', dmg: 58, cd: 1.5, r: 3, jumps: 6, stun: .35, text: 'Real lightning. Seven targets, all of them twitch.' },
    { id: 'kiln', name: 'Phoenix Kiln', t: 3, cost: 250, kind: 'tower', atk: 'lob', type: 'light', dmg: 55, cd: 2.2, r: 3.8, splash: .95, pool: ['fire', 3, 22], text: 'Lobs fireballs that leave the lane burning.' },
    { id: 'aurora', name: 'Aurora Veil', t: 3, cost: 230, kind: 'tower', atk: 'pulse', type: 'light', dmg: 17, cd: .5, r: 2.4, slow: [.3, .7], text: 'A curtain of light. Slows and burns a whole block.' },
    { id: 'flash', name: 'Flash Powder', t: 3, cost: 85, kind: 'spell', r: 1.7, cd: 14, stunAll: 2, text: 'Stuns everything in the circle for 2 s.' },
  ],
};
const riggers = {
  id: 'riggers', name: 'Riggers', side: 0, tag: 'Rope solves most things', c: '#7fd06a',
  about: 'Nets, traps and winches. Controls the lane and earns money on the side.',
  passive: ['Spare parts', 'Selling refunds the full price and upgrades cost 15% less.'],
  power: { name: 'Haul Back', cd: 40, r: 1.7, aim: 1, text: 'Drags every creature in the circle three tiles back.' },
  cards: [
    { id: 'buoy', name: 'Buoy Slinger', t: 1, cost: 50, kind: 'tower', atk: 'bolt', type: 'shot', dmg: 13, cd: 1, r: 2.5, ps: 8, bounce: 1, text: 'Throws a buoy that bounces to a second target.' },
    { id: 'net', name: 'Net Caster', t: 1, cost: 60, kind: 'tower', atk: 'bolt', type: 'shot', dmg: 9, cd: 1.3, r: 2.4, ps: 8, slow: [.45, 1.8], splash: .7, text: 'Slows a small group by 45%.' },
    { id: 'crates', name: 'Barricade', t: 1, cost: 40, kind: 'wall', hp: 240, regen: 0, text: 'A pile of crates. They have to chew through it.' },
    { id: 'stall', name: 'Fish Stall', t: 1, cost: 75, kind: 'tower', r: 0, earn: 11, every: 8, max: 3, text: 'Pays 11 coins every 8 s. Three at most.' },
    { id: 'urchins', name: 'Urchin Strip', t: 1, cost: 30, kind: 'trap', type: 'true', dmg: 11, charges: 22, step: 1, text: 'Spikes for 22 feet. Shells do not help.' },
    { id: 'winch', name: 'Winch Hook', t: 2, cost: 115, kind: 'tower', atk: 'hook', type: 'shot', dmg: 30, cd: 3.4, r: 2.7, drag: 1.9, text: 'Grabs the leader and drags it two tiles back.' },
    { id: 'saw', name: 'Saw Rail', t: 2, cost: 130, kind: 'tower', atk: 'pulse', type: 'shot', dmg: 12.5, cd: .3, r: 1.3, pierce: 1, text: 'A saw blade on a rail. Cuts everything on the tiles beside it.' },
    { id: 'ballast', name: 'Ballast Drop', t: 2, cost: 125, kind: 'tower', atk: 'lob', type: 'shot', dmg: 105, cd: 2.8, r: 2.2, splash: .6, stun: .7, ground: 1, text: 'Drops a stone block. Flattens and stuns.' },
    { id: 'shed', name: 'Toolshed', t: 2, cost: 100, kind: 'tower', r: 2.2, aura: { rate: .15, dmg: .12 }, text: 'Towers nearby work faster and hit harder.' },
    { id: 'drain', name: 'Whirl Drain', t: 2, cost: 90, kind: 'trap', type: 'true', dmg: 22, splash: .8, rearm: 3, drag: 1.1, text: 'Sucks a group back one tile, every 3 s.' },
    { id: 'maw', name: 'Iron Maw', t: 3, cost: 200, kind: 'trap', type: 'true', dmg: 420, rearm: 6, text: 'A giant bear trap. Bites one creature for 420, then resets.' },
    { id: 'crane', name: 'Clockwork Crane', t: 3, cost: 240, kind: 'tower', atk: 'hook', type: 'true', dmg: 90, cd: 4.2, r: 3, drag: 6, mode: 1, text: 'Picks up the toughest creature and drops it six tiles back.' },
    { id: 'ballista', name: 'Galley Ballista', t: 3, cost: 250, kind: 'tower', atk: 'line', type: 'shot', dmg: 88, cd: 1.7, r: 4.2, w: .45, pierce: 1, slow: [.25, 1], text: 'A bolt as long as a boat. Pierces the whole line.' },
    { id: 'gate', name: 'Tide Gate', t: 3, cost: 170, kind: 'wall', hp: 1300, regen: 26, dmg: 20, text: 'Solid iron. Repairs itself.' },
    { id: 'shift', name: 'Double Shift', t: 3, cost: 100, kind: 'spell', cd: 16, shift: 7, text: 'For 7 s all your towers work 50% faster and every trap resets.' },
  ],
};

// ---------------------------------------------------------------- the deep
// shell: flat armor against shots   gloom: share of light damage swallowed   float: passes traps and walls
const shoal = {
  id: 'shoal', name: 'The Shoal', side: 1, tag: 'There is always one more', c: '#ff7a6b',
  about: 'Cheap, fast and many. Drowns single-target towers, fears fire and splash.',
  passive: ['Fast money', 'Tidemarks pay 20% more.'],
  power: { name: 'Feeding Frenzy', cd: 40, text: 'All your creatures move 70% faster for 5 s.' },
  cards: [
    { id: 'crabs', name: 'Skitter Crabs', t: 1, cost: 40, n: 4, hp: 40, spd: 1.05, bite: 1, shell: 1, text: 'Four crabs. Never a bad idea.' },
    { id: 'shrimp', name: 'Glass Shrimp', t: 1, cost: 35, n: 3, hp: 31, spd: 1.75, bite: 1, text: 'Very fast, very fragile.' },
    { id: 'hermit', name: 'Hermit', t: 1, cost: 45, n: 1, hp: 80, shield: 75, spd: .85, bite: 4, shell: 2, text: 'Its house soaks up the first 90 damage.' },
    { id: 'puffer', name: 'Puffer', t: 1, cost: 50, n: 1, hp: 132, spd: .95, bite: 4, death: { soak: [1.5, 2.2] }, text: 'Bursts when it dies and soaks towers nearby. Soaked towers cannot fire.' },
    { id: 'jelly', name: 'Drift Jellies', t: 1, cost: 50, n: 2, hp: 82, spd: .8, bite: 2, float: 1, gloom: .2, text: 'Float over traps and walls.' },
    { id: 'eels', name: 'Eel Pack', t: 2, cost: 90, n: 3, hp: 86, spd: 1.35, bite: 3, wake: 0.65, text: 'The more you hurt them, the faster they get.' },
    { id: 'brood', name: 'Brood Crab', t: 2, cost: 105, n: 1, hp: 305, spd: .75, bite: 5, shell: 3, death: { spawn: ['crablet', 6] }, text: 'Carries six little ones. They get out when she falls.' },
    { id: 'remora', name: 'Remora Choir', t: 2, cost: 85, n: 2, hp: 110, spd: 1, bite: 2, aura: { k: 'heal', r: 1.5, v: 11 }, text: 'Heals everyone around it.' },
    { id: 'cuttle', name: 'Cuttle Trickster', t: 2, cost: 90, n: 2, hp: 115, spd: 1.1, bite: 4, stealth: 1, text: 'Submerged: towers only see it up close or in lamplight.' },
    { id: 'redtide', name: 'Red Tide', t: 2, cost: 70, kind: 'spell', r: 1.9, cd: 12, zone: ['tide', 6], text: 'Your creatures in the red water heal and move 35% faster for 6 s.' },
    { id: 'emperor', name: 'Crab Emperor', t: 3, cost: 260, n: 1, hp: 1200, spd: .58, bite: 16, shell: 7, act: { k: 'spawn', cd: 3, u: 'crablet', n: 2 }, text: 'A fortress on legs that keeps dropping crablets.' },
    { id: 'manowar', name: "Man o' War", t: 3, cost: 230, n: 1, hp: 920, spd: .62, bite: 14, float: 1, gloom: .25, act: { k: 'soak', cd: 3.2, r: 2, n: 2, t: 1.6 }, text: 'Floats over everything and stings two towers at a time.' },
    { id: 'piranha', name: 'Piranha Cloud', t: 3, cost: 190, n: 12, hp: 108, spd: 1.35, bite: 1.6, text: 'Twelve sets of teeth.' },
    { id: 'sawfish', name: 'Sawfish', t: 3, cost: 180, n: 2, hp: 370, spd: 1.1, bite: 8, shell: 3, breaker: 8, trapRes: .7, text: 'Cuts through walls and shrugs off traps.' },
    { id: 'reef', name: 'Spawning Reef', t: 3, cost: 210, n: 1, hp: 950, spd: .8, bite: 6, shell: 4, root: 1, act: { k: 'spawn', cd: 2.6, u: 'crabs', n: 2, rooted: 1 }, text: 'Settles at the second tidemark and hatches crabs until someone breaks it.' },
  ],
};
const drowned = {
  id: 'drowned', name: 'The Drowned', side: 1, tag: 'They already died once', c: '#6fd6b4',
  about: 'Old sailors in rusty armor. Slow, tough and hard to keep down.',
  passive: ['Twice drowned', 'One in five gets up again with a third of its health.'],
  power: { name: 'All Hands', cd: 45, text: 'Up to eight sailors who fell in the last 12 s rise where they fell.' },
  cards: [
    { id: 'deckhand', name: 'Deckhands', t: 1, cost: 45, n: 2, hp: 92, spd: .85, bite: 2, shell: 1, text: 'Two steady sailors.' },
    { id: 'rats', name: 'Bilge Rats', t: 1, cost: 35, n: 5, hp: 25, spd: 1.4, bite: .8, text: 'Five rats from the lowest deck.' },
    { id: 'barnacle', name: 'Barnacle Brute', t: 1, cost: 60, n: 1, hp: 212, spd: .62, bite: 5, shell: 4, text: 'More barnacle than man. Shots bounce off.' },
    { id: 'lantern', name: 'Lantern Bearer', t: 1, cost: 55, n: 1, hp: 145, spd: .85, bite: 3, aura: { k: 'gloom', r: 1.6, v: .4 }, text: 'His dark lantern swallows 40% of light damage nearby.' },
    { id: 'gulls', name: 'Bone Gulls', t: 1, cost: 50, n: 3, hp: 52, spd: 1.35, bite: 1.4, float: 1, text: 'Fly over traps and walls.' },
    { id: 'bosun', name: 'Bosun', t: 2, cost: 95, n: 1, hp: 235, spd: .95, bite: 5, shell: 2, aura: { k: 'haste', r: 1.8, v: .25 }, text: 'His whistle makes everyone nearby 25% faster.' },
    { id: 'cannoneer', name: 'Cannoneer', t: 2, cost: 125, n: 1, hp: 310, spd: .7, bite: 6, shell: 3, act: { k: 'soak', cd: 4, r: 2.8, n: 1, t: 2.2 }, text: 'Shoots at the nearest tower and soaks it.' },
    { id: 'anchor', name: 'Anchor Dragger', t: 2, cost: 140, n: 1, hp: 535, spd: .55, bite: 9, shell: 3, heavy: 1, text: 'Cannot be slowed, stunned or dragged.' },
    { id: 'surgeon', name: 'Ship Surgeon', t: 2, cost: 100, n: 1, hp: 250, spd: .85, bite: 3, aura: { k: 'heal', r: 1.9, v: 17 }, text: 'Keeps the others on their feet. More or less.' },
    { id: 'coffin', name: 'Coffin Raft', t: 2, cost: 140, n: 1, hp: 300, spd: .8, bite: 6, shell: 3, death: { spawn: ['deckhand', 4] }, text: 'Four deckhands are inside. Breaking it lets them out.' },
    { id: 'captain', name: 'Captain', t: 3, cost: 240, n: 1, hp: 900, spd: .7, bite: 14, shell: 4, act: { k: 'raise', cd: 2.6, r: 2.4 }, text: 'Pulls fallen sailors nearby back onto their feet.' },
    { id: 'galleon', name: 'Ghost Galleon', t: 3, cost: 330, n: 1, hp: 1500, spd: .5, bite: 22, float: 1, shell: 3, act: { k: 'soak', cd: 2.8, r: 2.6, n: 2, t: 1.8 }, text: 'A whole ship. It does not need water anymore.' },
    { id: 'siren', name: 'Siren', t: 3, cost: 210, n: 1, hp: 560, spd: .8, bite: 9, aura: { k: 'jam', r: 2.4, v: .45 }, text: 'Towers near her listen instead of shooting. Fire rate drops by 45%.' },
    { id: 'bell', name: 'Dead Bell', t: 3, cost: 185, n: 1, hp: 700, spd: .62, bite: 8, shell: 3, act: { k: 'ward', cd: 4, r: 2.4, v: 85 }, text: 'Every toll gives a shield to all creatures around it.' },
    { id: 'flag', name: 'Black Flag', t: 3, cost: 90, kind: 'spell', r: 1.8, cd: 14, zone: ['flag', 7], text: 'Your creatures under the flag take 45% less damage for 7 s.' },
  ],
};
const abyss = {
  id: 'abyss', name: 'The Abyss', side: 1, tag: 'Do not look down', c: '#b98cff',
  about: 'Few, strange and expensive. Hides, blinds towers and swallows light.',
  passive: ['Pressure', 'Your creatures heal 12% of their health at every tidemark.'],
  power: { name: 'Blackout', cd: 40, r: 2.2, aim: 1, text: 'Towers in the circle go dark for 4 s.' },
  cards: [
    { id: 'lurker', name: 'Lurker', t: 1, cost: 50, n: 1, hp: 135, spd: 1, bite: 4, stealth: 1, gloom: 0.12, text: 'Submerged: towers only see it up close or in lamplight.' },
    { id: 'angler', name: 'Angler', t: 1, cost: 60, n: 1, hp: 240, spd: .75, bite: 4, taunt: 1, gloom: 0.12, text: 'Towers cannot look away from its light.' },
    { id: 'worms', name: 'Tube Worms', t: 1, cost: 45, n: 3, hp: 64, spd: .9, bite: 1.4, regen: 7, text: 'Heal all the time. Finish them quickly.' },
    { id: 'squid', name: 'Ink Squid', t: 1, cost: 50, n: 2, hp: 76, spd: 1.2, bite: 2, death: { ink: 2.6 }, text: 'Its last act: ink over the nearest tower.' },
    { id: 'isopod', name: 'Isopod', t: 1, cost: 55, n: 1, hp: 135, spd: 1.05, bite: 4, shell: 5, text: 'Rolls down the lane. Small shots do nothing.' },
    { id: 'gulper', name: 'Gulper', t: 2, cost: 110, n: 1, hp: 400, spd: .85, bite: 7, eat: 1, breaker: 3, gloom: 0.12, text: 'Swallows traps whole.' },
    { id: 'ray', name: 'Mirror Ray', t: 2, cost: 110, n: 2, hp: 165, spd: 1.05, bite: 4, float: 1, gloom: 0.5, text: 'Floats, and light slides right off.' },
    { id: 'nautilus', name: 'Void Nautilus', t: 2, cost: 125, n: 1, hp: 300, spd: .7, bite: 7, shell: 3, act: { k: 'blink', cd: 3.6, v: 1.8 }, text: 'Blinks almost two tiles forward every few seconds.' },
    { id: 'leech', name: 'Coin Leech', t: 2, cost: 100, n: 2, hp: 132, spd: 1.05, bite: 3, thief: 12, text: 'Steals 12 coins from the keepers at every tidemark.' },
    { id: 'pressure', name: 'Pressure Wave', t: 2, cost: 80, kind: 'spell', r: 1.7, cd: 13, soakAll: 3.2, text: 'Towers in the circle cannot fire for 3 s.' },
    { id: 'leviathan', name: 'Leviathan', t: 3, cost: 400, n: 1, hp: 2500, spd: .45, bite: 34, shell: 7, gloom: 0.12, heavy: 1, text: 'The reason sailors drink.' },
    { id: 'kraken', name: 'Kraken', t: 3, cost: 300, n: 1, hp: 1250, spd: .55, bite: 20, gloom: 0.12, act: { k: 'soak', cd: 2.4, r: 2.4, n: 2, t: 1.9 }, text: 'Wraps its arms around towers as it walks past.' },
    { id: 'rift', name: 'Rift Maw', t: 3, cost: 220, n: 1, hp: 620, spd: .9, bite: 6, gloom: 0.2, root: 1, gate: 1, text: 'Settles at the second tidemark. While it lives, your creatures come out of it.' },
    { id: 'dread', name: 'Dread Lantern', t: 3, cost: 190, n: 1, hp: 520, spd: .75, bite: 8, gloom: 0.2, aura: { k: 'cloak', r: 1.9 }, text: 'Submerges everyone around it.' },
    { id: 'twin', name: 'Hollow Twin', t: 3, cost: 200, n: 1, hp: 590, spd: .85, bite: 10, gloom: 0.2, death: { spawn: ['half', 2] }, text: 'Kill it and there are two.' },
  ],
};
export const TOKENS = {
  crablet: { id: 'crablet', name: 'Crablet', cost: 5, hp: 32, spd: 1.2, bite: .7, token: 1 },
  half: { id: 'half', name: 'Hollow Half', cost: 60, hp: 250, spd: 1.1, bite: 5, gloom: .2, token: 1 },
};
export const CLASSES = { battery, lamps, riggers, shoal, drowned, abyss };
export const SIDES = [['battery', 'lamps', 'riggers'], ['shoal', 'drowned', 'abyss']];
export const CARD = {}; // every card and token by id
const TUNE = { battery: 1.08, lamps: 1, riggers: .95, shoal: 1.24, drowned: 1.24, abyss: .88 }; // class-wide health or damage
for (const k in CLASSES) CLASSES[k].cards.forEach((c, i) => { for (const f of ['hp', 'dmg']) if (c[f] && c.kind !== 'wall') c[f] = Math.round(c[f] * TUNE[k] * 10) / 10; c.i = i; c.cls = k; c.side = CLASSES[k].side; if (c.side && !c.kind) c.kind = 'unit'; CARD[c.id] = c; });
for (const k in TOKENS) { TOKENS[k].kind = 'unit'; TOKENS[k].side = 1; TOKENS[k].n = 1; CARD[k] = TOKENS[k]; }

// ---------------------------------------------------------------- maps, 9 x 13 tiles
// . ground   x prop (not buildable)   ~ water   the lanes are drawn on top
export const W = 9, H = 13;
export const MAPS = [
  { id: 'harbor', name: 'Old Harbor', note: 'One long lane, room everywhere', pace: 1.08, core: [4, 11],
    lanes: [[[1, 0], [1, 2], [7, 2], [7, 5], [1, 5], [1, 8], [7, 8], [7, 11], [5, 11]]],
    t: ['~~~~~~~~~', '~.~~~~~~~', '~.......~', '....x....', '~........', '~.......~', '......x..', '...x.....', '........~', '...x.....', '.....x...', '~..xxx...', '~~~~~~~~~'] },
  { id: 'marsh', name: 'Salt Marsh', note: 'Two gates, one crossing', pace: .93, core: [4, 11],
    lanes: [[[1, 0], [1, 3], [4, 3], [4, 6], [1, 6], [1, 9], [7, 9], [7, 11], [5, 11]], [[7, 0], [7, 3], [4, 3], [4, 6], [1, 6], [1, 9], [7, 9], [7, 11], [5, 11]]],
    t: ['~~~~~~~~~', '~..~~~..~', '....~....', '.........', '.........', '......x..', '........~', '...x...~~', '.......~~', '........~', '...x.....', '~..xxx..~', '~~~~~~~~~'] },
  { id: 'shipyard', name: 'Shipyard', note: 'Two lanes that never meet', pace: .46, core: [4, 11],
    lanes: [[[1, 0], [1, 3], [3, 3], [3, 6], [0, 6], [0, 9], [2, 9], [2, 11], [3, 11]], [[7, 0], [7, 3], [5, 3], [5, 6], [8, 6], [8, 9], [6, 9], [6, 11], [5, 11]]],
    t: ['~~~~~~~~~', '...~~~...', '...~~~...', '.........', '....x....', '.........', '.........', '.........', '...x.....', '.........', '....x....', '...xxx...', '~~~~~~~~~'] },
  { id: 'chapel', name: 'Chapel Reef', note: 'A spiral around the light', pace: 1.36, core: [4, 6],
    lanes: [[[8, 0], [8, 11], [0, 11], [0, 3], [6, 3], [6, 9], [2, 9], [2, 6], [3, 6]]],
    t: ['~~~~~~~~~', '~..x..~..', '.........', '.........', '...x.....', '.........', '...xxx...', '.........', '...x.....', '.........', '.....x...', '.........', '~~~~~~~~~'] },
  { id: 'frost', name: 'Frost Quay', note: 'Three tight hairpins', pace: 1.2, core: [4, 11],
    lanes: [[[1, 0], [1, 9], [3, 9], [3, 2], [5, 2], [5, 8], [7, 8], [7, 11], [5, 11]]],
    t: ['~~~~~~~~~', '...~~~~~~', '........~', '.........', '.........', '.........', '.........', '.........', '.........', '.........', '...x.....', '~..xxx...', '~~~~~~~~~'] },
  { id: 'cannery', name: 'Cannery', note: 'Left or right, same last stretch', pace: .87, core: [4, 5],
    lanes: [[[4, 0], [4, 2], [0, 2], [0, 5], [2, 5], [2, 8], [0, 8], [0, 11], [4, 11], [4, 6]], [[4, 0], [4, 2], [8, 2], [8, 5], [6, 5], [6, 8], [8, 8], [8, 11], [4, 11], [4, 6]]],
    t: ['~~~~~~~~~', '..x~~~x..', '.........', '...xxx...', '...xxx...', '...xxx...', '.........', '.........', '.........', '.........', '.........', '.........', '~~~~~~~~~'] },
];
