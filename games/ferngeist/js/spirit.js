// Der Ferngeist: Erbgut, formlose Anfänge, Erwachen, Mutationen und seine Zeichnung
import {rng,clamp,lerp} from './rng.js';
import {ramp,hsl,rgb,Raster} from './pix.js';

// ---------- Themen: jedes ist eine Identität mit eigener Regel im Kampf ----------
export const THEMES={
  magnet:{n:'Polarity',A:[356,.72,.5],B:[216,.55,.5],C:[48,.8,.62],G:350,rule:'Targets you hit become charged. Hit a charged one and all other charged targets are yanked one tile toward it. If they collide, both take damage.',w1:['Copper','Polar','Iron','Crimson','Twin'],w2:['Compass','Needle','North','Attraction','Current'],plans:['titan','maschine','schlank']},
  takt:{n:'Aftershock',A:[42,.78,.54],B:[178,.5,.4],C:[285,.45,.5],G:48,rule:'Every hit strikes the same tile again at the end of the round with half its force. No matter who is standing there by then.',w1:['Slow','Midnight','Golden','Second','Borrowed'],w2:['Minute','Encore','Pendulum','Waltz','Tomorrow'],plans:['maschine','schlank','gespenst']},
  wucht:{n:'Gravity',A:[264,.5,.46],B:[82,.62,.52],C:[320,.6,.55],G:80,rule:'You push one tile further, and whoever hits something takes double collision damage.',w1:['Heavy','Falling','Dead','Low','Marble'],w2:['Orbit','Anchor','Cathedral','Weight','Horizon'],plans:['titan','bestie','maschine']},
  glut:{n:'Ember',A:[16,.85,.52],B:[338,.35,.32],C:[50,.92,.58],G:36,rule:'Tiles you hit burn for two rounds. Whoever stands on them or walks through gets burned.',w1:['Ember','Burning','Red','August','Cinder'],w2:['Parade','Sermon','Letters','Avenue','Kiss'],plans:['titan','bestie','gespenst']},
  frost:{n:'Hoarfrost',A:[196,.62,.62],B:[322,.5,.6],C:[226,.45,.42],G:185,rule:'Targets you hit strike a third weaker. Tiles you hit freeze over: anyone pushed there slides to the next obstacle.',w1:['Glacier','White','Quiet','Winter','Pale'],w2:['Telephone','Ballroom','Season','Silence','Choir'],plans:['schlank','gespenst','insekt']},
  faden:{n:'Link',A:[338,.68,.48],B:[42,.5,.76],C:[162,.5,.4],G:340,rule:'Targets you hit become linked. Whatever hurts one hurts all the others for 40 percent.',w1:['Red','Silk','Loose','Tangled','Velvet'],w2:['Thread','Stitches','Affair','Puppet','Ribbon'],plans:['insekt','schlank','gespenst']},
  spiegel:{n:'Reflection',A:[216,.2,.7],B:[312,.62,.5],C:[182,.68,.55],G:300,rule:'When your Ferngeist attacks from a new tile, a reflection stays behind. It joins in if the target is next to it, and shatters when hit.',w1:['Glass','Silver','Double','Hollow','Mirror'],w2:['Saints','Masquerade','Twins','Vanity','Window'],plans:['schlank','titan','insekt']},
  schatten:{n:'Lone Wolf',A:[250,.42,.3],B:[62,.85,.52],C:[290,.5,.42],G:64,rule:'Distance doesn\'t weaken you. Targets with no ally right beside them take half as much damage again.',w1:['Black','Late','Hidden','Nocturne','Velour'],w2:['Alibi','Stranger','Corridor','Curtain','Hour'],plans:['schlank','bestie','gespenst']},
  rost:{n:'Decay',A:[20,.52,.42],B:[170,.52,.48],C:[44,.35,.68],G:168,rule:'Every hit makes the target rust. For each patch of rust it takes one more damage from every further hit, for the whole fight.',w1:['Rusted','Salt','Old','Drowned','Broken'],w2:['Harbor','Machine','Promise','Chapel','Rail'],plans:['maschine','titan','bestie']},
  bluete:{n:'Sowing',A:[142,.42,.42],B:[334,.7,.62],C:[52,.8,.6],G:330,rule:'Hits plant seeds. On the third seed the target bursts into bloom: extra damage for it, healing for you.',w1:['Wild','Sleeping','Garden','Poison','April'],w2:['Orchid','Reverie','Fever','Bloom','Thorns'],plans:['insekt','gespenst','schlank']},
};
export const TK=Object.keys(THEMES);
const SYL=['ZA','RA','DO','KA','GI','TO','VA','SHA','NO','BA','RI','ZO','HA','MU','DE','GO','WRE','PA','KO','JI'];

// ---------- Anfänge: formlos, aber jeder will schon etwas anderes ----------
export const STARTERS={
  rauch:{n:'Smoke',d:'Rises as soon as you breathe out. Dodges and strikes from the side.',st:{kraft:2,tempo:4,reich:3,ausd:2,praez:3,potz:3},c:[262,.24,.6],G:285,lean:['schatten','glut','takt'],atk:['schnitt','hagel','tausch']},
  tropfen:{n:'Drop',d:'Clings to your shoulder and trembles when danger is near. Can take a lot.',st:{kraft:3,tempo:2,reich:3,ausd:5,praez:2,potz:2},c:[190,.5,.52],G:182,lean:['frost','rost','bluete'],atk:['stoss','feld','konter']},
  funke:{n:'Spark',d:'A flicker between your fingers. Hits from afar, burns out quickly.',st:{kraft:3,tempo:3,reich:4,ausd:1,praez:4,potz:2},c:[44,.85,.56],G:50,lean:['glut','magnet','takt'],atk:['strahl','hagel','haken']},
  schemen:{n:'Shade',d:'Always stands close behind you. Hits hardest when you stay near.',st:{kraft:5,tempo:2,reich:1,ausd:4,praez:2,potz:2},c:[232,.34,.4],G:210,lean:['schatten','wucht','spiegel'],atk:['hagel','stoss','konter']},
  knoten:{n:'Knot',d:'Something that keeps winding around itself. Grabs, pulls, swaps.',st:{kraft:2,tempo:3,reich:5,ausd:3,praez:2,potz:3},c:[334,.5,.54],G:335,lean:['faden','magnet','bluete'],atk:['schnitt','haken','falle']},
  scherbe:{n:'Shard',d:'Seven splinters that never quite fit together. Unpredictable, grows the fastest.',st:{kraft:3,tempo:3,reich:2,ausd:2,praez:3,potz:5},c:[168,.4,.6],G:300,lean:['spiegel','frost','rost'],atk:['stoss','strahl','falle']},
};
export const STAT={kraft:'Power',tempo:'Speed',reich:'Reach',ausd:'Grit',praez:'Focus',potz:'Growth'};
export const FEAT=['horn','krone','halo','feder','auge','pads','stachel','platten','klinge','rohre','fluegel','cape','schweif','ketten','adern','dial','baender','arme','emblem','maske'];

export function newSpirit(starter,seed){const s=STARTERS[starter],r=rng(seed);const f={};FEAT.forEach(k=>f[k]=0);
  return{seed,starter,stage:0,clarity:0,theme:null,plan:null,name:'',cry:cry(r),imp:{},hist:[],muts:[],st:{...s.st},
    c:{A:[...s.c],B:[s.c[0]+40,s.c[1]*.8,s.c[2]*.8],C:[s.G,.7,.62],G:s.G},f,
    b:{H:46,sh:8,wa:4.6,hi:5,arm:18,thk:2.7,leg:20,hd:4.2},head:0,pat:{t:0,f:3},v:{a:r(),b:r(),c:r()}}}
function cry(r){const a=r.pick(SYL),b=r.pick(SYL.filter(x=>x!==a)),c=a+b;return/DORA|MURA|KORA/.test(c)?cry(r):c}
export function spiritName(theme,r){const t=THEMES[theme];return r.pick(t.w1)+' '+r.pick(t.w2)}

// kleine, unbenannte Drift: Farbe Richtung Thema, Maße, Gelenke
export function drift(g,r,theme,amt=1){const t=THEMES[theme]||(g.theme&&THEMES[g.theme]);
  if(t){const tow=(k,T,m)=>{let d=((T[0]-g.c[k][0]+540)%360)-180;g.c[k][0]+=d*m;g.c[k][1]=lerp(g.c[k][1],T[1],m);g.c[k][2]=lerp(g.c[k][2],T[2],m)};
    const m=(g.stage?.1:.2)*amt;if(!g.stage)tow('A',t.A,m);else if(theme&&theme!==g.theme){tow('C',t.A,.35);tow('B',t.B,.12)}else tow('A',t.A,.05);
    tow('C',t.C,m);let d=((t.G-g.c.G+540)%360)-180;g.c.G+=d*(g.stage?.12:.4)}
  g.c.A[0]+=r.f(-5,5)*amt;g.c.B[0]+=r.f(-9,9)*amt;g.c.A[2]=clamp(g.c.A[2]+r.f(-.02,.02),.26,.74);
  if(g.stage){const b=g.b;b.sh=clamp(b.sh+r.f(-.25,.4),6,12.5);b.arm=clamp(b.arm+r.f(-.3,.5),16,25);b.thk=clamp(b.thk+r.f(-.08,.14),2,4.4);b.H=clamp(b.H+r.f(-.3,.7),44,57);b.wa=clamp(b.wa+r.f(-.2,.2),3,7)}
  else g.clarity=clamp(g.clarity+.3*amt,0,.95)}

export function awaken(g,theme,seed,plan){const r=rng(seed),t=THEMES[theme];const n=structuredClone(g);n.stage=1;n.clarity=1;n.theme=theme;n.plan=plan||r.pick(t.plans);n.name=spiritName(theme,r);
  const mix=(T)=>[T[0]+r.f(-14,14),clamp(T[1]+r.f(-.08,.08),0,1),clamp(T[2]+r.f(-.05,.05),.2,.8)];n.c={A:mix(t.A),B:mix(t.B),C:mix(t.C),G:t.G};
  if(r.chance(.3))[n.c.A,n.c.B]=[n.c.B,n.c.A];
  const P={titan:{H:51,sh:10.8,wa:6,hi:5.4,arm:20,thk:3.6,leg:21,hd:4},schlank:{H:53,sh:8.2,wa:3.8,hi:4.6,arm:21.5,thk:2.5,leg:25,hd:3.9},gespenst:{H:50,sh:9,wa:4.4,hi:4.4,arm:20,thk:2.7,leg:22,hd:4.4},maschine:{H:49,sh:10,wa:5.4,hi:5.8,arm:19.5,thk:3.2,leg:20,hd:4.5},bestie:{H:46,sh:10.6,wa:5.2,hi:5,arm:22,thk:3.3,leg:18,hd:4.6},insekt:{H:52,sh:7.6,wa:3.2,hi:4.8,arm:21,thk:2.2,leg:25,hd:4.2}}[n.plan];
  n.b={};for(const k in P)n.b[k]=P[k]*r.f(.95,1.06);
  n.head=r.i(0,6);n.pat={t:r.i(0,5),f:r.i(2,5)};n.v={a:r(),b:r(),c:r()};
  const sig={magnet:['horn','rohre','emblem'],takt:['dial','halo','emblem'],wucht:['pads','platten','krone'],glut:['feder','adern','stachel'],frost:['krone','cape','stachel'],faden:['baender','arme','ketten'],spiegel:['halo','platten','maske'],schatten:['cape','horn','klinge'],rost:['ketten','rohre','platten'],bluete:['krone','feder','baender']}[theme];
  FEAT.forEach(k=>n.f[k]*=.7);sig.forEach((k,i)=>n.f[k]=Math.max(n.f[k],r.f(.5,.75)-i*.1));const ex=r.pick(FEAT);n.f[ex]=Math.max(n.f[ex],.4);
  if(n.plan==='insekt')n.f.arme=Math.max(n.f.arme,.6);if(n.plan==='bestie')n.f.schweif=Math.max(n.f.schweif,.6);if(!n.f.pads)n.f.pads=r.f(.2,.5);
  return n}

// ---------- Mutationen: sichtbar UND spürbar ----------
export const MUTS={
  horn:{n:'Horns',t:'Thrusts push 1 tile further',e:'push'},krone:{n:'Crown of Thorns',t:'Finale 25% stronger',e:'fin'},halo:{n:'Halo',t:'Fights start with 30 pulse',e:'puls0'},
  feder:{n:'Mane',t:'Your first attack each fight is free',e:'first'},auge:{n:'Third Eye',t:'Critical chance +10%',e:'crit'},pads:{n:'Shoulder Shells',t:'Max HP +8',e:'hp'},
  stachel:{n:'Spikes',t:'Whoever hits you or your spirit takes 3 damage',e:'thorn'},platten:{n:'Armor Plates',t:'Your spirit withstands 1 more hit',e:'poise'},klinge:{n:'Arm Blades',t:'Slashes and beams deal +2 damage',e:'cut'},
  rohre:{n:'Back Pipes',t:'25% more pulse',e:'puls'},fluegel:{n:'Wing Stubs',t:'You walk 1 tile further',e:'move'},cape:{n:'Cape',t:'Protection beside your spirit blocks 10% more',e:'guard'},
  schweif:{n:'Tail',t:'Hooks, traps and counters deal +3 damage',e:'trick'},ketten:{n:'Chains',t:'Range +1',e:'reach'},adern:{n:'Glowing Veins',t:'Below half HP +25% damage',e:'rage'},
  dial:{n:'Clock Face',t:'First round: +1 energy',e:'en0'},baender:{n:'Ribbons',t:'Heals 3 HP after every fight and 1 per pose',e:'heal'},arme:{n:'New Pair of Arms',t:'Hail hits 1 more time',e:'hits'},
  emblem:{n:'Chest Emblem',t:'Close hits (up to 2 tiles) deal +2 damage',e:'near'},maske:{n:'Second Mask',t:'Damage to your spirit hurts you 10% less',e:'reflect'},
};
export function offerMuts(g,r,n=3){const pool=Object.keys(MUTS).filter(k=>g.f[k]<.98);const w=k=>{const s=g.f[k];return s>0?1.6:1};const out=[];while(out.length<n&&out.length<pool.length){const k=r.weighted(pool,w);if(!out.includes(k))out.push(k)}return out}
export function applyMut(g,k,r){g.f[k]=clamp(Math.max(g.f[k],.28)+.27+r.f(0,.08),0,1);g.muts.push(k);drift(g,r,null,.8);
  if(k==='pads')g.b.sh=clamp(g.b.sh+.5,6,12.5);if(k==='ketten')g.b.arm=clamp(g.b.arm+.7,16,25);if(k==='platten')g.b.thk=clamp(g.b.thk+.2,2,4.4)}
export const mutCount=(g,k)=>g.muts.reduce((n,x)=>n+(x===k?1:0),0);

export function lerpSpirit(a,b,t){const n=structuredClone(t<.5?a:b);const L=(x,y)=>lerp(x,y,t);for(const k in n.f)n.f[k]=L(a.f[k],b.f[k]);for(const k in n.b)n.b[k]=L(a.b[k],b.b[k]);
  for(const k of'ABC')n.c[k]=[0,1,2].map(i=>i?L(a.c[k][i],b.c[k][i]):a.c[k][0]+(((b.c[k][0]-a.c[k][0]+540)%360)-180)*t);n.clarity=L(a.clarity,b.clarity);return n}

// ---------- Posen ----------
const P=(lean,hip,cr,hd,na,nf,fa,ff,nt,ns,ft,fs)=>({lean,hip,cr,hd,na,nf,fa,ff,nt,ns,ft,fs});
export const POSES={
  idle:P(1.5,0,1,0,-34,38,38,98,-14,-3,18,3),idle2:P(2,0,2,.5,-30,46,42,104,-17,-1,21,1),cross:P(0,0,0,0,14,118,20,-112,-10,-4,12,4),point:P(-2,1,1,0,-46,64,93,91,-12,-6,24,4),
  wind:P(-5,-1,3,-1,-105,-10,58,120,-34,-8,32,8),hit1:P(8,2,3,1.5,90,91,-50,60,-40,-34,42,2),hit2:P(8,2,3,1.5,-60,52,91,91,-40,-34,42,2),sweep:P(6,1,3,1,118,96,-70,-20,-36,-26,38,0),low:P(7,1,6,1,55,60,-80,-30,-44,-20,52,8),
  up:P(-3,1,0,-1,158,172,146,176,-8,-4,16,4),cast:P(-1,0,1,0,62,140,98,120,-14,-8,20,6),hurt:P(-7,-2,4,-3,-70,-95,60,22,-24,-30,20,-18),
  posA:P(-6,3,0,-1.5,48,172,-34,40,-4,2,30,-10),posB:P(4,-3,2,2,152,-138,-60,28,-32,-2,26,30),posC:P(-4,4,3,1,-70,60,128,-160,-20,8,44,-6),posD:P(7,-4,1,-2,-126,-60,100,170,-2,-4,34,10),
};
export const lerpPose=(a,b,t)=>{const o={};for(const k in a)o[k]=lerp(a[k],b[k],t);return o};
const pt=(p,a,l)=>[p[0]+Math.sin(a*Math.PI/180)*l,p[1]+Math.cos(a*Math.PI/180)*l];

// ---------- Zeichnung ----------
const INK=rgb(24,10,38);
export const glow=g=>hsl(g.c.G,.95,.62), glow2=g=>hsl(g.c.G,1,.84);
const ramps=g=>({A:ramp(...g.c.A),B:ramp(...g.c.B),C:ramp(...g.c.C),G:(()=>{const h=g.c.G;return[hsl(h,.8,.2),hsl(h,.85,.38),hsl(h,.9,.5),hsl(h,.95,.62),hsl(h,1,.76),hsl(h,1,.92)]})()});
export function drawStand(R,g,pose,t){return g.stage?drawBody(R,g,pose,t):drawBlob(R,g,pose,t)}

function balls(g,t,pose){const c=g.clarity,k=g.starter,o=[],s=Math.sin,q=Math.cos;const L=pose.lean||0;
  const sk=[[L*.7,-42,5],[L*.4,-31,8],[0,-20,6],[pt([-8,-34],pose.na,15)[0],pt([-8,-34],pose.na,15)[1],3.6],[pt([8,-34],pose.fa,15)[0],pt([8,-34],pose.fa,15)[1],3.6],[0,-9,4]];
  const B={rauch:i=>[s(t*1.7+i*1.1)*(2+i*1.1),-7-i*7.4,[4,6.4,8,7,5.2,3.4][i]],tropfen:i=>[[0,s(t*2)*2,-7,8,3,-3][i],[-40+s(t*2.2)*1.5,-24,-14,-15,-30,-8-s(t*3)*2][i],[4.4,10.5,5,4.6,6,3][i]],
    funke:i=>[s(t*5+i*2.1)*5*(i?1:0),-26+q(t*4.3+i*1.7)*6*(i?1:0),[8,4,4,3.4,3.4,3][i]],schemen:i=>[s(t*1.1+i*.5)*1.2,[-41,-32,-22,-13,-12,-6][i],[5,7,7.6,6.5,5,6][i]],
    knoten:i=>[s(t*1.5+i*1.05)*11,-26+s(t*2.1+i*2.1)*12,[4.8,4.8,4.4,4.6,4.2,4.2][i]],scherbe:i=>[s(t*.9+i*1.05)*9,-26+q(t*.8+i*1.9)*13,[3.4,3.4,3,3.2,3,3][i]]}[k];
  for(let i=0;i<6;i++){const a=B(i),b=sk[i],m=c*.82;o.push([lerp(a[0],b[0],m),lerp(a[1],b[1],m),lerp(a[2],b[2],m*.8)])}return o}
function drawBlob(R,g,pose,t){const S=R.S,{A,B,C,G}=ramps(g),bs=balls(g,t,pose),k=g.starter,b=bs.map(([x,y,r])=>[R.X(x),R.Y(y),r*S]);const head=bs[0];
  backGear(R,g,t,{ch:[bs[1][0],-32],sh:7});
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[x,y,r]of b){x0=Math.min(x0,x-r*2);x1=Math.max(x1,x+r*2);y0=Math.min(y0,y-r*2);y1=Math.max(y1,y+r*2)}
  R.begin(A);const spike=k==='funke'?(1-g.clarity*.7):0,tt=Math.floor(t*8);
  for(let y=Math.max(0,y0|0);y<=Math.min(R.h-1,y1);y++)for(let x=Math.max(0,x0|0);x<=Math.min(R.w-1,x1);x++){let f=0,nx=0,ny=0;
    for(const[bx,by,r]of b){let dx=x+.5-bx,dy=y+.5-by;let rr=r;if(spike){const a=Math.atan2(dy,dx);rr*=1+.55*spike*Math.pow(Math.abs(Math.sin(a*2.5+t*3)),3)}const d2=dx*dx+dy*dy+.01,w=rr*rr/d2;f+=w;nx+=w*dx/d2;ny+=w*dy/d2}
    if(f<1.15)continue;if(f<1.5&&(k==='rauch'||k==='schemen')&&((x+y+tt)&1)&&y>R.Y(k==='rauch'?-60:-14))continue;
    const n=Math.hypot(nx,ny)||1,e=clamp(1.9-f*.5,0,1);const l=(-.5*nx-.62*ny)/n*e+.6*Math.sqrt(1-e*e);const i=y*R.w+x;let kk=l>.93?5:l>.62?4:l>.22?3:l>-.22?2:1;if(k==='funke'&&f>4)kk=5;
    if(S>1.7&&kk===2&&((x+y)&3)===0)kk=1;R.p.d[i]=(f>5&&k!=='funke'?B:A)[kk];R.id[i]=R.n}
  if(k==='scherbe')for(let i=0;i<7;i++){const a=t*.9+i*.9,m=1-g.clarity*.35,x=Math.sin(a)*13*m,y=-26+Math.cos(a*.8+i)*17*m,z=2.4+(i%3)*1.1,q=a*1.3;R.poly([0,1,2].map(j=>[x+Math.sin(q+j*2.1)*z*(j?1:1.9),y+Math.cos(q+j*2.1)*z*(j?1:1.9)]),i%2?B:A,{l:Math.sin(q)*.7})}
  if(k==='knoten')for(let i=0;i<26;i++){const a=t*1.2+i*.26,x=Math.sin(a*2)*13*(1-g.clarity*.4),y=-27+Math.sin(a*3)*14;R.px(x,y,Math.cos(a*2)>0?G[4]:C[2],1,1)}
  if(k==='tropfen')for(let i=0;i<3;i++){const p=(t*.7+i*.37)%1;R.ell(-5+i*5.5,-10+p*11,1.5*(1-p*.6),2.1*(1-p*.5),A)}
  if(k==='rauch')for(let i=0;i<4;i++){const p=(t*.45+i*.25)%1;R.ell(Math.sin(t*2+i*2)*8,-40-p*16,2.8*(1-p),2.6*(1-p),i%2?A:B)}
  if(k==='funke')for(let i=0;i<6;i++){const p=(t*1.3+i*.17)%1,a=i*2.4+t;R.px(Math.cos(a)*(8+p*12),-26+Math.sin(a)*(8+p*12),G[4+(i&1)])}
  const hx=head[0],hy=head[1];face0(R,g,hx,hy,G,t,k);headGear(R,g,hx,hy,4.6,t,{A,B,C,G})}
function face0(R,g,x,y,G,t,k){const bl=(t%3.7)<.12;if(bl)return;const w=G[5],o=INK;if(k==='funke'){R.ell(x+1,y+3,2.8,2.2,[o,o,o,o,o,o],{flat:0});R.px(x+1.4,y+3,w,2,2);return}
  const s=k==='schemen'?[1.2,3]:k==='tropfen'?[1.9,1.9]:[2,1.4],dy=k==='tropfen'?8*(1-g.clarity):k==='knoten'||k==='scherbe'?4*(1-g.clarity):0;for(const q of[-1.2,3.2]){R.px(x+q,y+dy,o,s[0]+1.4,s[1]+1.4);R.px(x+q,y+dy,w,s[0],s[1])}
  if(k==='knoten')R.px(x+1,y+dy-3,w,1.4,1.4)}

function backGear(R,g,t,k){const f=g.f,{A,B,C,G}=ramps(g),[cx,cy]=k.ch,sh=k.sh,s=Math.sin;
  if(f.dial>.05){const r=6+f.dial*11;R.ell(cx-1,cy-1,r,r,C);R.ell(cx-1,cy-1,r-1.8,r-1.8,ramp(44,.35,.8));for(let i=0;i<12;i++){const a=i*Math.PI/6;R.px(cx-1+s(a)*(r-3),cy-1-Math.cos(a)*(r-3),INK,1,1)}R.line(cx-1,cy-1,cx-1+s(t*.8)*(r-4),cy-1-Math.cos(t*.8)*(r-4),INK,1)}
  if(f.fluegel>.05){const z=6+f.fluegel*17,w=s(t*3)*2;for(const d of[-1,1])for(let i=0;i<3;i++){const a=i*.42;R.poly([[cx+d*2,cy+i*2],[cx+d*(z*(1-i*.16)),cy-z*(.75-a*.8)+w],[cx+d*(z*.62),cy+3+i*3-z*.1*(2-i)]],i%2?B:C,{l:d<0?.5:-.05})}}
  if(f.cape>.05){const l=16+f.cape*22,w=s(t*1.8)*2,w2=s(t*1.8+1)*3;R.poly([[cx-sh*.9,cy-5],[cx+sh*.9,cy-5],[cx+sh*1.1+w,cy+l*.6],[cx+sh*.7+w2,cy+l],[cx+1+w,cy+l*.86],[cx-sh*.8+w2,cy+l*1.04],[cx-sh*1.35+w,cy+l*.6]],B,{pat:(h,q)=>h>.86?C:undefined,b:-.22})}
  if(f.rohre>.05){const z=5+f.rohre*10;for(const d of[-1,1])for(let i=0;i<(f.rohre>.6?2:1);i++){const x=cx+d*(sh*.55+i*3.4);R.cap(x,cy,x+d*(2+i*1.5),cy-z+i*3,1.9,1.9,C,{box:1});R.ell(x+d*(2+i*1.5),cy-z+i*3,2.2,1.3,[INK,INK,INK,INK,INK,INK]);const p=(t*1.1+i*.4+(d>0?.5:0))%1;R.ell(x+d*3,cy-z-2-p*7,2*(1-p),2*(1-p),G,{noedge:1})}}
  if(f.baender>.05){const l=10+f.baender*20;for(let j=0;j<2+(f.baender>.6?1:0);j++){let x=cx-3+j*2,y=cy-3;for(let i=0;i<8;i++){const nx=x-l/8,ny=y+s(t*3+i*.9+j*2)*2.2+j*.9-.4;R.cap(x,y,nx,ny,1.5-i*.1,1.4-i*.1,j%2?C:B,{noedge:i>0});x=nx;y=ny}}}
}
function headGear(R,g,x,y,r,t,{A,B,C,G}){const f=g.f,s=Math.sin;
  if(f.halo>.05){const z=r+2+f.halo*4;R.ell(x-.5,y-r-2-f.halo*2,z,z*.34,G,{hole:.72,noedge:1})}
  if(f.horn>.05){const z=2+f.horn*9,b=g.v.a>.5?1:-1;for(const d of[-1,1]){const p=[x+d*r*.75,y-r*.55],q=[p[0]+d*z*.55,p[1]-z*.45],e=[q[0]+(b>0?-d*z*.12:d*z*.4),q[1]-z*.62];R.cap(...p,...q,1.7+f.horn*.6,1.3,C);R.cap(...q,...e,1.3,.35,C,{noedge:1})}}
  if(f.krone>.05){const z=1.6+f.krone*4.6,n=5;for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*2;R.poly([[x+a*r-1.2,y-r*.62-(1-a*a)*1.4],[x+a*r+1.2,y-r*.62-(1-a*a)*1.4],[x+a*r*1.45,y-r*.7-z-(1-a*a)*2]],C,{l:.5-a*.5})}}
  if(f.feder>.05){const z=4+f.feder*13;for(let i=0;i<4;i++){const a=i*.34+s(t*2.4+i)*.1;R.cap(x-1,y-r*.7,x-1-s(a+.35)*z,y-r*.7-Math.cos(a+.35)*z*.85,1.9,.5,i%2?B:C,{noedge:i>0})}}
}
function drawBody(R,g,pose,t){const col=ramps(g),{A,B,C,G}=col,f=g.f,b=g.b,pl=g.plan,mech=pl==='maschine',o=mech?{box:1}:undefined,s=Math.sin;const hov=pl==='gespenst'?-3+s(t*2)*1.2:0;
  const hipY=-b.leg-(pl==='bestie'?-1:1)+pose.cr+hov,hip=[pose.hip,hipY],up=b.H-b.leg-b.hd*2.1,lean=pose.lean+(pl==='bestie'?4:0);
  const ch=[hip[0]+lean*.62,hipY-up*.62],nk=[hip[0]+lean*.86,hipY-up*.98],hd=[nk[0]+1+pose.hd*.4,nk[1]-b.hd*.75+(pl==='bestie'?2.4:0)];
  const sN=[ch[0]-b.sh*.92,ch[1]-3+pose.lean*.12],sF=[ch[0]+b.sh*.84,ch[1]-3.4-pose.lean*.08],k=b.thk;
  const PT=g.pat.t,F=g.pat.f,pat=PT===1?(h=>Math.floor(h*F)%2?B:undefined):PT===2?((h,q)=>Math.abs(q)<.34?C:undefined):PT===3?((h,q)=>(Math.floor(h*F*1.4)+(q>0?1:0))%2?B:undefined):PT===4?(h=>h>.72?C:undefined):PT===5?((h,q)=>Math.floor(h*F*1.6+q*.9)%3===0?B:undefined):undefined;
  const oA={...o,pat},ad=f.adern>.05;
  backGear(R,g,t,{ch,sh:b.sh});
  // Schweif
  if(f.schweif>.05){let p=[hip[0]-1,hip[1]+1],a=-62;const n=7,l=(12+f.schweif*20)/n;for(let i=0;i<n;i++){const q=pt(p,a,l);R.cap(...p,...q,2.3-i*.26,2.1-i*.26,i%2?B:A,{noedge:i>0});p=q;a-=13+s(t*2.2+i*.6)*13}R.ell(...p,1.4+f.schweif*1.6,1.4+f.schweif*1.6,C)}
  const arm=(sp,a1,a2,near,scale=1,z=0)=>{const up=b.arm*.47*scale,fo=b.arm*.5*scale,e=pt(sp,a1,up),h=pt(e,a2,fo),K=k*scale;const big=pl==='bestie'?1.35:pl==='titan'?1.14:1;
    R.cap(...sp,...e,K*1.12,K*.82,near?A:A,{...oA,b:near?0:-.16});
    if(f.ketten>.05&&!z){for(let i=0;i<5;i++)R.px(...[lerp(sp[0],e[0],i/4)+s(i*2)*1.4,lerp(sp[1],e[1],i/4)+2+Math.sin(i/4*3.1)*(2+f.ketten*5)],i%2?C[4]:C[2],1,1)}
    R.cap(...e,...h,K*.9*big,K*1.06*big,B,{...o,b:near?0:-.16,pat:h=>h>.62?C:undefined});
    if(f.klinge>.05&&!z){const l=5+f.klinge*12,q=pt(h,a2,l*.45),w=pt(e,a2+180,l*.55),d=[Math.cos(a2*Math.PI/180)*-1.6,Math.sin(a2*Math.PI/180)*1.6];R.poly([[h[0]-d[0]*1.6,h[1]-d[1]*1.6],[q[0]-d[0],q[1]-d[1]],[w[0]-d[0]*3.4,w[1]-d[1]*3.4],[e[0]-d[0]*1.2,e[1]-d[1]*1.2]],ramp(g.c.C[0],.3,.72),{l:near?.6:.1})}
    R.ell(...e,K*.72,K*.72,C);R.ell(...pt(h,a2,K*.7),K*1.16*big,K*1.1*big,C);if(R.S>1.7){const q=pt(h,a2,K*.9);for(let i=-1;i<2;i++)R.line(q[0]+i*K*.6-.5,q[1]-K*.5,q[0]+i*K*.6+.3,q[1]+K*.7,C[1],.5)}
    if(ad)R.line(...pt(sp,a1,2),...pt(e,a2,fo*.5),G[4],.8);return h};
  const leg=(x,a1,a2,near)=>{const l=b.leg*.5,p=[hip[0]+x,hip[1]],kn=pt(p,a1,l),ft=pt(kn,a2,l*.92),K=k*1.12,be=pl==='bestie';const kk=be?[kn[0]+3,kn[1]-1]:kn;R.cap(...p,...kk,K*1.22,K*.86,A,{...oA,b:near?0:-.2});R.cap(...kk,...ft,K*.92,K*.74,B,{...o,b:near?0:-.2,pat:h=>h>.7?C:undefined});R.ell(...kk,K*.8,K*.8,C);
    R.poly([[ft[0]-K*.9,ft[1]-1.2],[ft[0]+K*.7,ft[1]-1.4],[ft[0]+K*2.1,ft[1]+1.6],[ft[0]-K*1.1,ft[1]+1.6]],C,{l:near?.4:.05});if(f.stachel>.3)R.poly([[kk[0]+1,kk[1]-1.6],[kk[0]+3+f.stachel*4,kk[1]-2],[kk[0]+1,kk[1]+1.4]],C,{l:.6})};
  const ex=f.arme>.05;
  if(ex){const z=.55+f.arme*.35;arm([sF[0]-1.5,sF[1]+4.5],pose.fa*.7+52+s(t*2.3)*7,pose.ff*.6+76+s(t*2.3+1)*9,false,z,1)}
  arm(sF,pose.fa+s(t*2)*2,pose.ff+s(t*2+.6)*3,false);
  if(f.pads>.05){const z=k*1.1+f.pads*3;R.ell(sF[0]+.6,sF[1]-.4,z*.9,z*.8,C,{b:-.2})}
  // Unterkörper
  if(pl==='gespenst'){let p=[hip[0],hip[1]-1],a=-6;const n=7;for(let i=0;i<n;i++){const q=pt(p,a+s(t*2.4+i*.8)*10,b.leg*.17);R.cap(...p,...q,b.hi*1.2*(1-i/n*.9),b.hi*1.2*(1-(i+1)/n*.9),i%2&&PT%2?B:A,{noedge:1,pat:PT===4&&i===5?()=>C:undefined});p=q;a-=7}}
  else{leg(b.hi*.55,pose.ft,pose.fs,false);leg(-b.hi*.5,pose.nt,pose.ns,true)}
  // Rumpf
  R.cap(hip[0],hip[1]-1,ch[0],ch[1]+3,b.hi*1.02,b.wa,B,o);R.ell(hip[0],hip[1],b.hi*1.12,2.6,C,{pat:(h,q)=>Math.abs(q)<.28?B:undefined});
  R.cap(ch[0]-b.sh*.42,ch[1]-.4,ch[0]+b.sh*.42,ch[1]-.8,b.sh*.6,b.sh*.56,A,{...o,pat:PT===2?((h,q)=>Math.abs(h-.5)<.16?C:undefined):PT===3?((h,q)=>h>.5?B:undefined):undefined});
  if(pl!=='maschine'&&pl!=='insekt'){R.ell(ch[0]-b.sh*.36,ch[1]-.2,b.sh*.44,b.sh*.38,A,{b:.1});R.ell(ch[0]+b.sh*.4,ch[1]-.4,b.sh*.42,b.sh*.37,A)}
  if(R.S>1.7){for(let i=0;i<2;i++)R.line(lerp(ch[0],hip[0],.45+i*.25)-b.wa*.6,lerp(ch[1],hip[1],.55+i*.2),lerp(ch[0],hip[0],.45+i*.25)+b.wa*.6,lerp(ch[1],hip[1],.55+i*.2)-.3,B[1],.5)}
  if(f.platten>.05){const z=.5+f.platten*.6;for(let i=0;i<(f.platten>.6?3:2);i++){const y=ch[1]+1+i*3.6,w=b.sh*z*(1-i*.17);R.poly([[ch[0]-w,y-2],[ch[0]+w*.95,y-2.3],[ch[0]+w*.6,y+1.8],[ch[0],y+3],[ch[0]-w*.65,y+1.9]],i%2?B:C,{b:.1})}}
  if(ad){R.line(ch[0]-b.sh*.6,ch[1]-2,ch[0]-1,ch[1]+4,G[4],.8);R.line(ch[0]+b.sh*.6,ch[1]-3,ch[0]+1,ch[1]+3,G[4],.8);R.line(ch[0],ch[1]+3,hip[0],hip[1]-2,G[3],.8)}
  if(f.emblem>.05){const z=1.4+f.emblem*2.5;R.poly(starPts(ch[0]+.3,ch[1]+.6,z*1.25,g.v.b>.5?4:5+(g.v.c>.5?1:0),t*.3),G,{l:.7})}
  // Kopf
  R.cap(nk[0],nk[1]+2,hd[0],hd[1]+1,2.2,2.2,B);headGearBack();headShape();
  function headGearBack(){if(f.feder>.05||f.halo>.05||f.horn>.05){}}
  function headShape(){const[x,y]=hd,r=b.hd,H=g.head,bl=(t%4.1)<.1,ey=bl?B[1]:G[5];
    if(H===0){R.ell(x,y,r,r*1.12,A);R.poly([[x-r*.5,y-.4],[x+r*1.02,y-1],[x+r*.92,y+1.6],[x-r*.4,y+1.7]],[INK,INK,INK,INK,INK,INK]);R.px(x+r*.05,y+.5,ey,1.5,1.2);R.px(x+r*.68,y+.4,ey,1.3,1.2)}
    else if(H===1){R.ell(x,y-.6,r*1.04,r*.95,A);R.poly([[x-r*.62,y+.6],[x+r*.9,y+.4],[x+r*.62,y+r*1.25],[x+.2,y+r*1.4],[x-r*.4,y+r*1.1]],C);for(const q of[-.2,.62]){R.px(x+r*q,y+.1,INK,2.2,2.2);R.px(x+r*q+.2,y+.1,ey,1.1,1.1)}for(let i=0;i<3;i++)R.px(x-r*.1+i*1.3,y+r*.98,INK,.6,1.4)}
    else if(H===2){R.ell(x-.4,y,r,r*1.05,A);R.poly([[x+r*.1,y-1.6],[x+r*1.05,y-.6],[x+r*1.95,y+2.4],[x+r*.5,y+2.4]],C,{l:.4});R.px(x+r*.25,y-.8,INK,2.3,2);R.px(x+r*.3,y-.8,ey,1.3,1)}
    else if(H===3){R.ell(x,y+.2,r*.92,r*1.22,B);R.cap(x-r*.2,y-r*.7,x+r*.5,y-r*.7,r*.7,r*.5,A);R.line(x+r*.35,y-r*.1,x+r*.35,y+r*.95,ey,.9);R.line(x-r*.35,y+.2,x+r*.85,y,ey,.9)}
    else if(H===4){R.cap(x,y-r,x,y+r*1.02,r*.95,r*.95,A,{box:1});R.poly([[x-r*.7,y-1.2],[x+r*.92,y-1.2],[x+r*.92,y+1.2],[x-r*.7,y+1.2]],[INK,INK,INK,INK,INK,INK]);const q=s(t*2)*.4;R.px(x+r*(.1+q),y,ey,2,1.4);R.px(x,y+r*.72,C[4],r*1.1,.8)}
    else if(H===5){R.poly([[x-r*.8,y+r*.7],[x-r,y-r*.2],[x-r*.5,y-r*1.1],[x-r*1.1,y-r*2],[x+r*.1,y-r*1.4],[x+r*.8,y-r*.8],[x+r*1.02,y+r*.2],[x+r*.4,y+r*1.15]],A);R.poly([[x-r*.4,y-.8],[x+r*.94,y-1.2],[x+r*.8,y+r*.8],[x+r*.25,y+r]],B);R.px(x+.2,y,ey,1.5,1.1);R.px(x+r*.68,y-.2,ey,1.2,1.1)}
    else{R.poly(starPts(x,y,r*1.55,4,.0),A);R.ell(x+.3,y,r*.7,r*.7,B);R.ell(x+.8,y,r*.42,r*.42,[INK,INK,INK,INK,INK,INK]);R.px(x+1,y,ey,1.5,1.5)}
    if(f.maske>.05){const z=f.maske;R.poly([[x+r*.45,y-r*(.5+z*.5)],[x+r*1.15,y-r*.4],[x+r*1.05,y+r*.6],[x+r*.5,y+r*(.6+z*.5)]],ramp(44,.2,.86),{l:.5});R.px(x+r*.82,y+.2,INK,1,1.6)}
    if(f.auge>.05){R.px(x+r*.3,y-r*.62,INK,1.4+f.auge*1.6,1.2+f.auge*1.1);R.px(x+r*.34,y-r*.62,G[5],.8+f.auge,.8+f.auge*.6)}
    headGear(R,g,x,y,r,t,col)}
  if(ex){const z=.55+f.arme*.35;arm([sN[0]+1.5,sN[1]+5],pose.na*.7-22+s(t*2.1)*7,pose.nf*.6+44+s(t*2.1+1)*9,true,z,1)}
  arm(sN,pose.na+s(t*2+1)*2,pose.nf+s(t*2+1.6)*3,true);
  if(f.pads>.05){const z=k*1.15+f.pads*3.4;R.ell(sN[0]-.6,sN[1]-.4,z,z*.86,C,{pat:(h,q)=>h>.72?B:undefined});if(f.stachel>.05)for(let i=-1;i<2;i++){const l=2+f.stachel*6,a=180-28*i+22;const q=pt([sN[0]-.6,sN[1]-.6],a+20,z*.7),e=pt(q,a+20,l);R.cap(...q,...e,1.3,.3,C,{b:.2})}}
  else if(f.stachel>.05)for(let i=-1;i<2;i++){const l=2+f.stachel*6,q=[sN[0]+i*2,sN[1]-2];R.cap(...q,q[0]-l*.4+i,q[1]-l,1.3,.3,C,{b:.2})}
}
export function starPts(x,y,r,n,rot=0){const o=[];for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n-Math.PI/2,q=i%2?r*.45:r;o.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}return o}

// Sprite mit Wiederverwendung
export class SpiritSprite{constructor(S=1,w=96,h=88){this.S=S;this.w=Math.round(w*S);this.h=Math.round(h*S);this.ox=Math.round(this.w/2);this.oy=Math.round(this.h-8*S);this.R=new Raster(this.w,this.h,this.ox,this.oy,S)}
  render(g,pose,t,flip=1,o={}){this.R.reset(flip);drawStand(this.R,g,pose,t);const p=this.R.finish({rim:o.rim===undefined?glow(g):o.rim,out:o.out});if(typeof document!=='undefined'||o.cv)this.cv=p.canvas(this.cv||o.cv);return this}}
export function fistSprite(g,S=1){const R=new Raster(Math.round(26*S),Math.round(14*S),13*S,7*S,S),{A,B,C}=ramps(g),k=g.b.thk*1.15;if(!g.stage){R.cap(-9,0,3,0,1,3,A);R.ell(5,0,3.6,3.4,A)}else{R.cap(-11,0,3,0,k*.5,k,B,{pat:h=>h>.7?C:undefined});R.ell(5.5,0,k*1.25,k*1.15,C)}return R.finish()}
