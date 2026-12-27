// Attacken: Formen, Erbgut, Entwicklung durch Benutzung
import {rng,clamp} from './rng.js';
import {THEMES,mutCount} from './spirit.js';
export const FORMS={
  hagel:{n:'Hail',g:'m',cost:1,dmg:3,hits:3,aim:'melee',d:a=>`${a.hits} fast blows. Each one chips away at the enemy spirit's poise.`},
  stoss:{n:'Thrust',g:'m',cost:2,dmg:13,hits:1,push:2,aim:'melee',d:a=>`One heavy blow. Pushes ${a.push} tiles.`},
  schnitt:{n:'Slash',g:'m',cost:1,dmg:6,hits:1,aim:'melee',d:()=>'Hits three tiles side by side.'},
  strahl:{n:'Beam',g:'m',cost:1,dmg:6,hits:1,len:5,aim:'line',d:a=>`Straight line from your Ferngeist, ${a.len} tiles, pierces everything.`},
  feld:{n:'Quake',g:'n',cost:2,dmg:8,hits:1,aim:'tile',d:()=>'Hits one tile and all four next to it.'},
  haken:{n:'Hook',g:'m',cost:1,dmg:4,hits:1,pull:2,aim:'far',d:a=>`Pulls the target ${a.pull} tiles toward your Ferngeist.`},
  falle:{n:'Trap',g:'f',cost:1,dmg:12,hits:1,aim:'empty',d:()=>'Invisible. Goes off as soon as someone walks or is pushed into it.'},
  tausch:{n:'Swap',g:'m',cost:1,dmg:0,hits:0,aim:'swap',d:()=>'You swap places with a target in range. Your next hit deals +4.'},
  konter:{n:'Counter',g:'m',cost:1,dmg:11,hits:1,aim:'self',d:()=>'Waits. The first attack before your next round is caught and returned.'},
  finale:{n:'Finale',g:'n',cost:0,dmg:14,hits:1,aim:'auto',d:()=>''},
};
export const FIN={
  roh:{n:'Outcry',d:'Hits all enemies within 3 tiles and hurls them 2 tiles away.'},
  magnet:{n:'True North',d:'Yanks all enemies to your Ferngeist and slams them together there.'},
  takt:{n:'Standstill',d:'Everything holds still: 4 energy, fresh steps, and enemies don\'t attack this round.'},
  wucht:{n:'Event Horizon',d:'Crushes all enemies within 3 tiles of your Ferngeist and hurls them 3 tiles away.'},
  glut:{n:'Last August',d:'A cross of fire over the whole board with your Ferngeist at its center. Everything on it burns.'},
  frost:{n:'White Silence',d:'Hits all enemies. Their attacks this round freeze over.'},
  faden:{n:'Marionette',d:'Links all enemies and tugs on every thread at once.'},
  spiegel:{n:'Hall of Four',d:'Four reflections surround the enemy and strike one after another.'},
  schatten:{n:'No Alibi',d:'Your Ferngeist is suddenly standing next to the human. Protection and distance don\'t count.'},
  rost:{n:'Hundred Years',d:'All enemies rust 3 times, then every patch of rust hits them at once.'},
  bluete:{n:'Open Grave, Open Bloom',d:'Hits all enemies and heals you for half the damage.'},
};
export const PRE={magnet:'Polar',takt:'Second',wucht:'Heavy',glut:'Ember',frost:'Frost',faden:'Thread',spiegel:'Mirror',schatten:'Shadow',rost:'Rust',bluete:'Thorn'};
export function newAttack(form,r,theme=null){const f=FORMS[form];const a={form,cost:f.cost,dmg:f.dmg,hits:f.hits,push:f.push||0,pull:f.pull||0,len:f.len||0,crit:0,puls:0,heal:0,uses:0,xp:0,lvl:1,adj:'',theme,
  vis:{n:1,size:1,spin:r.f(-1,1),trail:r.i(0,3),hue:r.f(-20,20),mot:r.i(0,2),burst:r.i(0,3)}};a.name=attackName(a);return a}
export function attackName(a){if(a.form==='finale')return FIN[a.theme||'roh'].n;const f=FORMS[a.form],b=a.theme?PRE[a.theme]+' '+f.n:f.n;if(!a.adj)return b;return a.adj+' '+b}
const EV=[
  {k:'hits',adj:'Frantic',ok:a=>a.form==='hagel'&&a.hits<8,f:a=>{a.hits++;a.vis.n+=.35},t:'1 more blow'},
  {k:'dmg',adj:'Mighty',ok:a=>a.dmg>0&&a.form!=='hagel',f:a=>{a.dmg+=a.cost>1?4:3;a.vis.size+=.18},t:a=>`+${a.cost>1?4:3} damage`},
  {k:'dmgh',adj:'Hard',ok:a=>a.form==='hagel'&&a.dmg<6,f:a=>{a.dmg++;a.vis.size+=.15},t:'+1 damage per blow'},
  {k:'push',adj:'Charging',ok:a=>['stoss','schnitt','feld','strahl'].includes(a.form)&&a.push<4,f:a=>{a.push++;a.vis.trail=(a.vis.trail+1)%4},t:'pushes 1 tile further'},
  {k:'len',adj:'Long',ok:a=>a.form==='strahl'&&a.len<8||a.form==='haken'&&a.pull<4,f:a=>{if(a.len)a.len+=2;else a.pull++;a.vis.size+=.08},t:a=>a.len?'2 tiles longer':'pulls 1 tile further'},
  {k:'cost',adj:'Light',ok:a=>a.cost===2&&a.lvl>=2,f:a=>{a.cost=1;a.dmg=Math.round(a.dmg*.72);a.vis.spin+=1},t:'costs only 1 energy now, but deals less damage'},
  {k:'crit',adj:'Precise',ok:a=>a.dmg>0&&a.crit<.4,f:a=>{a.crit+=.15;a.vis.burst=(a.vis.burst+1)%4},t:'+15% critical hits'},
  {k:'puls',adj:'Singing',ok:a=>a.puls<24,f:a=>{a.puls+=8;a.vis.hue+=26},t:'+8 pulse on every use'},
  {k:'heal',adj:'Kind',ok:a=>a.heal<4&&a.form!=='falle',f:a=>{a.heal+=1;a.vis.mot=(a.vis.mot+1)%3},t:'heals 1 HP on every use'},
];
export const evolveOptions=a=>EV.filter(e=>e.ok(a));
export function evolve(a,r){const e=r.weighted(evolveOptions(a),e=>({puls:.6,heal:.6,crit:.8,cost:.7}[e.k]||1.2));const old=a.name,t=typeof e.t==='function'?e.t(a):e.t;e.f(a);a.lvl++;a.adj=e.adj;a.vis.hue+=r.f(-14,14);a.vis.spin+=r.f(-.5,.5);a.vis.n+=.1;a.name=attackName(a);return{old,now:a.name,t}}
export const need=(a,potz)=>Math.max(3,Math.round((2.5+a.lvl*1.6)*(1.25-potz*.09)));

// Ferngeist eines neuen Laufs samt vier Attacken
export function startAttacks(forms,r){return[...forms.map(f=>newAttack(f,r)),newAttack('finale',r)]}
const SIG={magnet:'haken',takt:'falle',wucht:'stoss',glut:'feld',frost:'strahl',faden:'haken',spiegel:'schnitt',schatten:'tausch',rost:'hagel',bluete:'falle'};
export function awakenAttacks(atks,theme,r){const out=atks.map(a=>({...structuredClone(a),theme})),forms=out.map(a=>a.form),s=SIG[theme];
  if(!forms.includes(s)){let i=[1,2,0].sort((a,b)=>out[a].uses-out[b].uses)[0];const strikes=['hagel','stoss','schnitt','strahl','feld'];if(!strikes.includes(s)&&strikes.includes(out[i].form)&&out.filter(a=>strikes.includes(a.form)).length<2)i=out.findIndex(a=>!strikes.includes(a.form)&&a.form!=='finale');if(i<0)i=2;const n=newAttack(s,r,theme);n.uses=out[i].uses;n.neu=1;out[i]=n}
  out.forEach(a=>{if(a.dmg&&a.form!=='hagel')a.dmg+=2;if(a.form==='hagel')a.hits++;if(a.form==='finale')a.dmg=20;a.vis.n+=.4;a.vis.size+=.12;a.name=attackName(a)});return out}

export const RELICS={
  muenze:{n:'Two-Headed Coin',t:'+12% critical hits',e:{crit:.12}},handschuh:{n:'Single Glove',t:'Hail hits 1 more time',e:{hits:1}},fahrkarte:{n:'Expired Ticket',t:'You walk 1 tile further',e:{move:1}},
  brille:{n:'Tinted Glasses',t:'The first hit of each fight deals only half damage',e:{shade:1}},gabel:{n:'Tuning Fork',t:'25% more pulse',e:{puls:.25}},kaugummi:{n:'Old Chewing Gum',t:'You push and pull 1 tile further',e:{push:1,pull:1}},
  karte:{n:'Queen of Hearts',t:'Once per journey you get back up with 20 HP',e:{revive:1}},stift:{n:'Lipstick',t:'Pose: +12 pulse and 2 HP',e:{pose:1}},schraube:{n:'Someone\'s Screw',t:'Collisions and explosions deal +4 damage',e:{bump:4}},
  uhr:{n:'Stopped Pocket Watch',t:'First round: +1 energy',e:{en0:1}},parfum:{n:'Heavy Perfume',t:'Your first hit each round takes 1 more poise',e:{stag:1}},zunder:{n:'Lighter',t:'Your first attack each fight sets the tiles on fire',e:{zunder:1}},
  seil:{n:'Sailor\'s Knot',t:'Range +1',e:{reach:1}},amulett:{n:'Warm Amulet',t:'Heals 6 HP after every fight',e:{heal:6}},kassette:{n:'Untitled Cassette',t:'35 pulse remain after the finale',e:{keep:35}},boerse:{n:'Fat Wallet',t:'50% more coins',e:{coin:.5}},
};
// Summe aller Boni aus Körper und Andenken
export function mods(h){const g=h.spirit,M={push:0,pull:0,fin:0,puls0:0,first:0,crit:0,hp:0,thorn:0,poise:0,cut:0,puls:0,move:0,guard:0,trick:0,reach:0,rage:0,en0:0,heal:0,hits:0,near:0,reflect:0,shade:0,revive:0,pose:0,bump:0,stag:0,zunder:0,keep:0,coin:0};
  const E={horn:['push',1],krone:['fin',.25],halo:['puls0',30],feder:['first',1],auge:['crit',.1],pads:['hp',8],stachel:['thorn',3],platten:['poise',1],klinge:['cut',2],rohre:['puls',.25],fluegel:['move',1],cape:['guard',.1],schweif:['trick',3],ketten:['reach',1],adern:['rage',.25],dial:['en0',1],baender:['heal',3],arme:['hits',1],emblem:['near',2],maske:['reflect',.1]};
  for(const k of g.muts){const[a,v]=E[k];M[a]+=v}for(const k of h.relics)for(const a in RELICS[k].e)M[a]+=RELICS[k].e[a];
  M.move=Math.min(M.move,3);M.reach=Math.min(M.reach,3);M.first=Math.min(M.first,1);M.guard=Math.min(M.guard,.3);M.reflect=Math.min(M.reflect,.3);return M}
export const maxHp=h=>50+h.spirit.st.ausd*6+mods(h).hp+(h.hpx||0);
export const reachOf=h=>[2,2,3,3,4,5,5][clamp(h.spirit.st.reich,0,6)]+mods(h).reach;
export const moveOf=h=>[1,2,2,2,3,3,4][clamp(h.spirit.st.tempo,0,6)]+mods(h).move;
