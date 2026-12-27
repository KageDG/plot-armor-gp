// Aufbau einer Reise: Kapitel, Orte, Belohnungen
import {rng} from './rng.js';import {newSpirit,drift,awaken,TK,THEMES,STARTERS,offerMuts,applyMut} from './spirit.js';import {startAttacks,awakenAttacks,evolve,need,maxHp,mods,RELICS} from './attacks.js';import {FOES,BOSSES} from './enemies.js';import {EVENTS} from './events.js';import {makeMap} from './world.js';
export const CH=['hafen','duene','bahn'];
export function newRun(starter,seed,hard=0){const r=rng(seed);const g=newSpirit(starter,seed);const h={spirit:g,atks:startAttacks(STARTERS[starter].atk,r),relics:[],coin:25,hpx:0,hp:0,puls0:0};h.hp=maxHp(h);
  const R={v:2,seed,rs:r.i(1,1e9),hard,ch:0,step:0,h,seenEv:[],seenFoe:[],impr:0,awake:false,log:[],kills:0,map:null,t0:0,cards:[]};enterPlace(R,{kind:'normal'});return R}
export const R_=R=>{const r=rng(0);r.set(R.rs);R.rs=(R.rs+0x9E3779B1)>>>0;return r};
export const PLACES={normal:{n:'Side Street',t:'1 encounter, 2 fights'},elite:{n:'Blood-Red Alley',t:'1 encounter, 2 fights, one of them against a blood-red enemy with a keepsake'},ruhe:{n:'Guesthouse',t:'1 encounter, a bed and a trader, 1 fight'},boss:{n:'The Road Ends Here',t:'A boss fight'}};
export function enterPlace(R,to){const r=R_(R),ch=R.ch,b=CH[ch];const kind=to.kind;let pois=[];
  const ev=n=>{let p=EVENTS.filter(e=>(e.ch===undefined||e.ch===ch)&&!R.seenEv.includes(e.id));if(p.length<n)p=EVENTS.filter(e=>e.ch===undefined||e.ch===ch);return r.shuffle(p).slice(0,n).map(e=>{R.seenEv.push(e.id);return{t:'ev',ev:e.id,prop:e.prop,hs:r.i(1,9999)}})};
  if(kind==='normal'||kind==='elite'){pois=ev(R.ch===0&&R.step===0?2:1);if(r.chance(.4))pois.push({t:'truhe',prop:'truhe'})}if(kind==='ruhe')pois=[...ev(1),{t:'bett',prop:'bett'},{t:'shop',prop:'stall'}];
  const Q=[],one=el=>{let p=FOES.filter(f=>f.ch===ch&&!R.seenFoe.includes(f.id));if(!p.length)p=FOES.filter(f=>f.ch===ch&&!Q.some(q=>q.id===f.id));const id=r.pick(p).id;R.seenFoe.push(id);Q.push({id,elite:el,seed:r.i(1,1e6)})};
  if(kind==='boss')Q.push({id:BOSSES[ch].id,seed:r.i(1,1e6)});else{one(false);if(kind!=='ruhe')one(kind==='elite')}
  let ex=[];if(kind==='boss')ex=[{kind:'next'}];else if(R.step===0){const k=r.shuffle(['normal','elite','ruhe']);ex=k.slice(0,2).map(kind=>({kind}))}else ex=[{kind:'boss'}];
  R.map=makeMap(r.i(1,1e9),b,kind==='boss'?'boss':'normal',pois,ex);R.map.place=kind;R.map.foeDef=Q.shift();R.map.queue=Q;R.map.done=false;R.map.at=[...R.map.start];return R.map}
export function leave(R,ex){if(ex.kind==='next'){R.ch++;R.step=0;if(R.ch>2)return'win';enterPlace(R,{kind:'normal'})}else{R.step++;enterPlace(R,ex)}return'ok'}
// Eindruck: jede Begegnung prägt den Ferngeist
export function impress(R,imp,r){const g=R.h.spirit;g.imp[imp]=(g.imp[imp]||0)+1;R.impr++;drift(g,r,imp,1);if(!g.stage){const k=r.pick(['horn','halo','auge','baender','feder','krone','adern']);g.f[k]=Math.min(1,g.f[k]+.22)}}
export const readyToWake=R=>!R.awake&&R.impr>=3;
export function wakeOptions(R){const g=R.h.spirit,r=R_(R);const w=k=>(g.imp[k]||0)*3+(STARTERS[g.starter].lean.includes(k)?1.2:0)+.05;const s=[...TK].map(k=>[k,w(k)+r()*.6]).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>x[0]);return s.map(t=>{const n=awaken(g,t,r.i(1,1e9));return{theme:t,spirit:n,atks:awakenAttacks(R.h.atks,t,r)}})}
export function wake(R,o){R.awake=true;const old=maxHp(R.h);R.h.spirit=o.spirit;R.h.atks=o.atks;R.h.atks.forEach(a=>delete a.neu);const s=o.spirit.st;s.kraft++;s.ausd++;R.h.hp=Math.min(maxHp(R.h),R.h.hp+maxHp(R.h)-old+12)}
export function growAttacks(R,atks){const r=R_(R),o=[];atks.forEach((a,i)=>{const b=R.h.atks[i];b.uses=a.uses;b.xp=a.xp;if(b.form==='finale')return;if(b.xp>=need(b,R.h.spirit.st.potz)){b.xp=0;o.push({i,...evolve(b,r)})}});return o}
export function addMut(R,k){const o=maxHp(R.h);applyMut(R.h.spirit,k,R_(R));R.h.hp=Math.min(maxHp(R.h),R.h.hp+Math.max(0,maxHp(R.h)-o))}
export function statUp(R,k,n=1){const o=maxHp(R.h);R.h.spirit.st[k]=Math.max(1,Math.min(6,R.h.spirit.st[k]+n));R.h.hp=Math.max(1,Math.min(maxHp(R.h),R.h.hp+Math.max(0,maxHp(R.h)-o)))}
export function relicPick(R,n=1){const r=R_(R),p=r.shuffle(Object.keys(RELICS).filter(k=>!R.h.relics.includes(k)));return p.slice(0,n)}
export function addRelic(R,k){const o=maxHp(R.h);R.h.relics.push(k);R.h.hp=Math.min(maxHp(R.h),R.h.hp+Math.max(0,maxHp(R.h)-o))}
// Nach einem Sieg tritt der nächste Gegner hervor, falls noch einer wartet
export function nextFoe(R){const m=R.map;if(!m.queue||!m.queue.length){m.foe=null;m.done=true;return}m.foeDef=m.queue.shift();const bl=new Set();for(const p of m.props)bl.add(p.y*9+p.x);for(const p of m.pois)if(!(p.gone&&p.prop==='npc'))bl.add(p.y*9+p.x);for(const e of m.exits)bl.add(e.y*9+e.x);
  const d={},q=[[...m.at]];d[m.at[1]*9+m.at[0]]=0;let best=m.at,bs=-1;while(q.length){const[x,y]=q.shift(),n=d[y*9+x];const v=Math.min(n,5)+(x>2?1:0)+((x*7+y*3)%5)*.1;if(n>1&&v>bs){bs=v;best=[x,y]}for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){const X=x+a,Y=y+b,k=Y*9+X;if(X<0||Y<0||X>8||Y>8||bl.has(k)||d[k]!==undefined)continue;d[k]=n+1;q.push([X,Y])}}m.foe={x:best[0],y:best[1]};m.fresh=1}
export function winFight(R,b,defs){const h=R.h,M=mods(h),e=defs.some(d=>d.elite),bo=defs.some(d=>d.boss);R.kills++;nextFoe(R);{const im=defs[0].theme;if(im)impress(R,im,R_(R))}const c=Math.round((bo?42:e?28:15)*(1+M.coin));h.coin+=c;h.hp=Math.max(1,b.u[0].hp);if(M.revive&&b.revived)h.relics=h.relics.filter(k=>k!=='karte');h.hp=Math.min(maxHp(h),h.hp+M.heal+(bo?Math.round(maxHp(h)*.5):Math.round(maxHp(h)*.12)));return{coin:c,relic:e||bo?relicPick(R,bo?3:1):[],muts:offerMuts(h.spirit,R_(R),h.spirit.st.potz>=5?4:3),evo:growAttacks(R,b.atks)}}
