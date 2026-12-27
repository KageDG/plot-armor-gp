// Everything the night is made of: toys, parts, track pieces, gadgets, heats.
export const CARS = {
  dash: { name: 'Dash', line: 'Peaked in the shop window.', top: 1, acc: 1, turn: 1, mass: 1, perk: 'Showroom start', about: 'The perfect moment at the start is twice as long, and the first wind-up of each lap counts one stage higher.', mod: { perfect: 1 } },
  quackers: { name: 'Quackers', line: 'Has never lost a bath.', top: .985, acc: 1.05, turn: 1.04, mass: .95, perk: 'Floats', about: 'Slime does nothing to a duck. Air time winds the spring.', mod: { float: 1, airCharge: .5 } },
  timber: { name: 'Timber', line: 'Solid beech. Solid opinions.', top: .985, acc: .92, turn: .95, mass: 1.7, perk: 'Hardwood', about: 'Nobody pushes Timber. Bumping a rival spins them.', mod: { ram: 1 } },
  ticktock: { name: 'Tick-Tock', line: 'Wound a little too tight.', top: .97, acc: 1.02, turn: 1.02, mass: 1, perk: 'Mainspring', about: 'Has a fourth wind-up stage from the start.', mod: { stages: 1 }, unlock: ['Survive the bedroom', s => s.best >= 3] },
  blocko: { name: 'Blocko', line: 'Painful to step on.', top: .99, acc: .98, turn: .97, mass: 1.25, perk: 'Snaps together', about: 'Starts every night with a random rare part.', mod: {}, unlock: ['Collect 12 parts over all nights', s => s.parts >= 12] },
  boo: { name: 'Boo', line: 'Just wants company.', top: 1, acc: 1.02, turn: 1.05, mass: .8, perk: 'Boo!', about: 'Using a gadget turns Boo see-through for three seconds. Nothing can touch a ghost.', mod: { ghost: 3 }, unlock: ['Survive the kitchen', s => s.best >= 6] },
  rexy: { name: 'Rexy', line: 'Extinct, but busy.', top: .995, acc: 1, turn: 1, mass: 1.35, perk: 'Always hungry', about: 'Every glass bead adds a little top speed for the rest of the race.', mod: { hungry: 1 }, unlock: ['Win 10 heats', s => s.wins >= 10] },
  orbit: { name: 'Orbit', line: 'One small step for a toy.', top: 1.005, acc: 1, turn: .98, mass: .9, perk: 'Low gravity', about: 'Jumps go much further and flips are quicker.', mod: { air: .4, flip: .35 }, unlock: ['Watch the sun come up', s => s.dawns >= 1] },
};
export const PIECES = {
  loop: { name: 'Loop', text: 'Up, over and out the other side.', tag: 'twist' }, twist: { name: 'Corkscrew', text: 'The road turns around itself. So do you.', tag: 'twist' },
  jump: { name: 'Big jump', text: 'A gap. Be fast or be floor.', tag: 'air' }, jelly: { name: 'Jelly', text: 'Throws you high. There are beads up there.', tag: 'air' },
  boost: { name: 'Zoom machine', text: 'Two rubber wheels that spit you out.', tag: 'boost' }, domino: { name: 'Dominoes', text: 'Each one you knock over drops a bead, but slows you down.', tag: 'smash' },
  marble: { name: 'Marble run', text: 'Big glass marbles roll across the road.', tag: 'smash', mean: 1 }, xylo: { name: 'Xylophone', text: 'Every bar you hit plays a note and winds your spring.', tag: 'music' },
  sock: { name: 'Sock tunnel', text: 'Warm, fast and safe from gadgets.', tag: 'draft' }, slime: { name: 'Slime', text: 'Sticky. Drive around it. Or don’t.', tag: 'slime', mean: 1 }, yoyo: { name: 'Yo-yo', text: 'Swings over the road. Mind the timing.', tag: 'smash', mean: 1 },
};
// r: 0 common, 1 rare, 2 legendary. mod: numbers that add up in the race. at: where the part sits on the car
export const PARTS = {
  wings: { name: 'Paper wings', r: 0, text: 'Stay in the air longer, and air time winds your spring.', mod: { air: .22, airCharge: .7 }, tags: ['air'], at: 'side' },
  battery: { name: 'Fresh battery', r: 0, text: '+4% top speed.', mod: { top: .04 }, tags: [], at: 'tail' },
  stripes: { name: 'Racing stripes', r: 0, text: '+2% top speed and quicker off the line. Science.', mod: { top: .02, acc: .18 }, tags: [] },
  oilcan: { name: 'Oil can', r: 0, text: 'Your spring winds 25% faster.', mod: { charge: .25 }, tags: [], at: 'tail' },
  bullbar: { name: 'Bull bar', r: 0, text: 'Smashing dominoes, marbles and yo-yos speeds you up instead.', mod: { smash: 1 }, tags: ['smash'], at: 'nose' },
  straw: { name: 'Bendy straw', r: 0, text: 'Slipstream reaches twice as far and pulls harder.', mod: { slip: 1 }, tags: ['draft'], at: 'tail' },
  bubblewrap: { name: 'Bubble wrap', r: 0, text: 'Soaks up the first hit of every lap.', mod: { wrap: 1 }, tags: ['smash'], at: 'roof' },
  piggy: { name: 'Piggy bank', r: 0, text: 'Beads on the road are worth double.', mod: { bead: 1 }, tags: ['smash'], at: 'roof' },
  fork: { name: 'Tuning fork', r: 0, text: 'Xylophone bars wind your spring three times as much.', mod: { music: 2 }, tags: ['music'], at: 'roof' },
  boots: { name: 'Rubber boots', r: 0, text: 'Slime gives you a boost instead of slowing you down.', mod: { slime: 1 }, tags: ['slime'], at: 'tail' },
  kite: { name: 'Kite', r: 0, text: 'Landing a flip boosts one stage higher.', mod: { flipBoost: 1, air: .08 }, tags: ['air'], at: 'tail' },
  gyro: { name: 'Gyroscope', r: 0, text: 'Slides are tighter and walls cost no speed.', mod: { turn: .12, wall: 1 }, tags: ['twist'], at: 'roof' },
  eraser: { name: 'Eraser', r: 0, text: 'Spins and falls are over twice as fast.', mod: { recover: 1 }, tags: ['smash'], at: 'tail' },
  horn: { name: 'Bike horn', r: 0, text: 'Every boost honks the rivals ahead out of your way.', mod: { honk: 1 }, tags: [], at: 'nose' },
  bigkey: { name: 'Bigger key', r: 1, text: 'Adds one more wind-up stage, with a much longer boost.', mod: { stages: 1 }, tags: [], at: 'key' },
  magnet: { name: 'Magnet wheels', r: 1, text: 'Loops and corkscrews fling you out with a huge boost.', mod: { twist: 1 }, tags: ['twist'], at: 'roof' },
  spring: { name: 'Double spring', r: 1, text: 'Every wind-up boost fires a second time.', mod: { again: 1 }, tags: [], at: 'tail' },
  ninevolt: { name: '9-volt', r: 1, text: 'Zoom machines are twice as strong and give you a shield.', mod: { volt: 1, top: .015 }, tags: ['boost'], at: 'tail' },
  pogo: { name: 'Pogo axle', r: 1, text: 'Landings knock rivals away and throw you forward.', mod: { pogo: 1 }, tags: ['air'], at: 'tail' },
  gumball: { name: 'Gumball machine', r: 1, text: 'Start every lap with a gadget.', mod: { gum: 1 }, tags: [] },
  pocket: { name: 'Extra pocket', r: 1, text: 'Carry one more gadget.', mod: { slots: 1 }, tags: [] },
  glowstick: { name: 'Glow stick', r: 1, text: '+9% top speed on the last lap, and always with the lights out.', mod: { late: .09 }, tags: [], at: 'side' },
  rocket: { name: 'Bottle rocket', r: 2, text: 'All boosts are 35% stronger. You are on fire, but in a good way.', mod: { power: .35 }, tags: ['boost', 'twist'], at: 'roof' },
  snooze: { name: 'Snooze button', r: 2, text: 'Get hit, and everyone else nods off for four seconds. Once per lap.', mod: { snooze: 1 }, tags: ['smash'], at: 'roof' },
  dice: { name: 'Loaded dice', r: 2, text: 'Every gadget goes off twice, and packs hold better parts.', mod: { twice: 1, luck: 1 }, tags: [], at: 'nose' },
};
export const GADGETS = {
  marbles: { name: 'Marbles', text: 'Dropped behind you.', w: [3, 2, 1] }, plane: { name: 'Paper plane', text: 'Finds the car ahead.', w: [0, 3, 3] }, band: { name: 'Rubber band', text: 'Slings you forward, drags them back.', w: [0, 2, 3] },
  balloon: { name: 'Balloon', text: 'A shield for eight seconds.', w: [3, 2, 1] }, popper: { name: 'Party popper', text: 'Blows everyone near you aside.', w: [2, 2, 2] }, soda: { name: 'Fizzy soda', text: 'Shaken. A very long boost.', w: [0, 2, 4] },
};
// The night, hour by hour. goal: worst place that still counts
export const ROOMS = { kid: { name: 'The bedroom', bad: [[0, 5], [5, 5]] }, kitchen: { name: 'The kitchen', bad: [[0, 0]], low: [-54, -8, 54, 88, 4.5] }, garden: { name: 'The garden', bad: [] } };
export const HEATS = [
  { h: '21:00', room: 'kid', goal: 5 }, { h: '22:00', room: 'kid', goal: 5 }, { h: '23:00', room: 'kid', goal: 4, boss: 'train' },
  { h: '00:00', room: 'kitchen', goal: 4 }, { h: '01:00', room: 'kitchen', goal: 4 }, { h: '02:00', room: 'kitchen', goal: 4, boss: 'vacuum' },
  { h: '04:00', room: 'garden', goal: 3 }, { h: '05:00', room: 'garden', goal: 2 }, { h: '06:00', room: 'garden', goal: 1, boss: 'cat' },
];
export const BOSSES = { train: { name: 'The 23:05 express', text: 'It is on time. You are on its track.' }, vacuum: { name: 'The robot vacuum', text: 'It starts behind you and gets faster. Whatever it reaches is dust.' }, cat: { name: 'The cat', text: 'It is awake, and you move like prey. Watch for the shadow of the paw. Only first place sees the sunrise.' } };
export const RULES = {
  plain: { name: 'A quiet heat', text: 'Nothing special.', gift: 'Extra beads', give: { beads: 80 } },
  dark: { name: 'Lights out', text: 'Someone hit the switch. Headlights only.', gift: 'A rare pack', give: { rare: 1 }, dark: 1 },
  marbles: { name: 'Spilled marbles', text: 'They are everywhere, and they roll.', gift: 'Double beads', give: { double: 1 }, spill: 1 },
  sugar: { name: 'Sugar rush', text: 'Everybody is 12% faster.', gift: 'Two packs', give: { packs: 2 }, speed: 1.12 },
  dream: { name: 'Half asleep', text: 'Gravity went to bed early.', gift: 'A rare pack', give: { rare: 1 }, grav: .55 },
  crowd: { name: 'Gadget party', text: 'Twice as many capsules for everyone.', gift: 'Two packs', give: { packs: 2 }, caps: 2 },
  strict: { name: 'Heavy sleepers', text: 'One creak and it is over: the goal is a place higher.', gift: 'A battery', give: { battery: 1 }, goal: -1 },
};
export const START = ['jump', 'boost'], LIVES = 3;
export const colors = { kid: ['#e06a1a', '#ffbe3a', '#6a3df0', '#fff3dc', '#7a2440'], kitchen: ['#e82f58', '#ffa0ba', '#1fb8c8', '#fff3dc', '#5a1c5c'], garden: ['#3d90f2', '#c4ecff', '#ff7a3c', '#ffffff', '#2349b4'] };
