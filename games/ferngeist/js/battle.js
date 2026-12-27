// Kampf-Logik ohne Darstellung. Zustand ist reines JSON, Aktionen hängen Ereignisse an b.ev an
import {rng,clamp} from './rng.js';
import {mods,reachOf,moveOf,maxHp,FORMS} from './attacks.js';
export const N=9;const D4=[[1,0],[0,1],[-1,0],[0,-1]];
export const inb=(x,y)=>x>=0&&y>=0&&x<N&&y<N, dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y), k_=(x,y)=>y*N+x;
export const at=(b,x,y)=>b.u.find(u=>!u.gone&&u.x===x&&u.y===y), U=(b,id)=>b.u.find(u=>u.id===id);
const rnd=b=>{const r=rng(0);r.set(b.rs);const v=r();b.rs=r.state();return v};
export const hero=b=>b.u[0], hs=b=>b.u[1];
export const foes=b=>b.u.filter(u=>u.side===1&&!u.gone), foeUsers=b=>foes(b).filter(u=>u.kind==='user');
const solid=(b,x,y)=>!inb(x,y)||!!b.ob[k_(x,y)];
export const free=(b,x,y)=>!solid(b,x,y)&&!at(b,x,y);
const E=(b,t,o)=>b.ev.push({t,...o});

export function newBattle({map,hero:h,defs,seed,start}){const M=mods(h);const b={rs:seed>>>0,turn:0,ob:new Array(N*N).fill(0),tl:{},u:[],ev:[],int:[],echo:[],img:[],en:0,mv:0,puls:M.puls0,used:{},over:0,M,atks:structuredClone(h.atks),theme:h.spirit.theme,reach:reachOf(h),move:moveOf(h),st:{...h.spirit.st},counter:0,swapB:0,first:M.first,shade:M.shade,zunder:M.zunder,still:0,last:null,seen:{},exit:map.exits||[],stat:{dmg:0,taken:0}};
  for(const p of map.props)b.ob[k_(p.x,p.y)]=p.k==='kiste'||p.k==='koffer'?'kiste':p.k==='fass'?'fass':'solid';for(const p of map.pois)if(!(p.gone&&p.prop==='npc'))b.ob[k_(p.x,p.y)]='solid';
  const pm=3+(h.spirit.st.ausd>=4?1:0)+M.poise;b.u.push({id:0,side:0,kind:'user',x:start[0],y:start[1],hp:h.hp,max:maxHp(h),s:{}});b.u.push({id:1,side:0,kind:'spirit',user:0,x:0,y:0,poise:pm,pm,down:0,s:{}});placeNear(b,b.u[1],b.u[0]);
  let id=2,spots=[[map.foe.x,map.foe.y]];defs.forEach((d,i)=>{let p=spots[0];if(i||!free(b,...p))p=near(b,map.foe.x,map.foe.y,3);const usr={id:id++,side:1,kind:'user',x:p[0],y:p[1],hp:d.hp,max:d.hp,def:d.id,di:i,s:{}};b.u.push(usr);const n=d.spirits||1;for(let k=0;k<n;k++){const s={id:id++,side:1,kind:'spirit',user:usr.id,poise:d.poise||3,pm:d.poise||3,down:0,di:i,sub:k,refl:d.refl??.5,s:{},x:0,y:0};b.u.push(s);placeNear(b,s,usr,true)}
    if(d.abil.includes('mirage'))for(let k=0;k<2;k++){const q=near(b,p[0],p[1],5);b.u.push({id:id++,side:1,kind:'user',fake:1,real:usr.id,x:q[0],y:q[1],hp:1,max:1,def:d.id,di:i,s:{}})}});
  b.defs=defs;if(M.zunder);declare(b);startTurn(b);return b}
function near(b,x,y,R){for(let r=1;r<=R+4;r++){const c=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(Math.abs(i-x)+Math.abs(j-y)===r&&free(b,i,j))c.push([i,j]);if(c.length)return c[Math.floor(rnd(b)*c.length)]}return[x,y]}
function placeNear(b,s,u,sil){let best=null,bd=1e9;const o=hero(b);for(let r=1;r<5&&!best;r++)for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(Math.abs(i-u.x)+Math.abs(j-u.y)===r&&free(b,i,j)){let d;if(s.side===0){const f=foes(b)[0];d=f?Math.abs(i-f.x)+Math.abs(j-f.y):-i;for(const it of b.int)for(const[x,y]of intentTiles(b,it))if(x===i&&y===j)d+=3}else d=Math.abs(i-o.x)+Math.abs(j-o.y);if(d<bd){bd=d;best=[i,j]}}if(best){s.x=best[0];s.y=best[1]}}

function startTurn(b){b.turn++;b.en=3+(b.turn===1?b.M.en0:0)-(b.enMalus||0);b.enMalus=0;b.mv=b.move;b.used={};b.counter=0;b.stagUsed=0;b.still=0;b.posed=0;b.refl=0;const s=hs(b);if(s.down){s.down=0;s.gone=0;s.poise=s.pm;placeNear(b,s,hero(b));E(b,'back',{id:1,x:s.x,y:s.y})}E(b,'turn',{n:b.turn})}

// ---------- Schaden ----------
export const guarded=(b,u)=>u.kind==='user'&&b.u.some(s=>s.user===u.id&&!s.gone&&!s.down&&dist(s,u)===1);
export const power=(b)=>{const d=dist(hero(b),hs(b));return d<=2?1.25:d===3||b.theme==='schatten'?1:.75};
function lose(b,u,n,o={}){if(!u||u.gone||n<=0)return;n=Math.round(n);if(u.side===0){if(b.shade){b.shade--;n=Math.ceil(n/2);E(b,'txt',{id:u.id,s:'Tinted'})}b.stat.taken+=n;addPuls(b,n*.9)}else b.stat.dmg+=n;u.hp-=n;E(b,'hp',{id:u.id,n,hp:u.hp,...o});
  if(u.hp<=0){if(u.side===0){if(b.M.revive&&!b.revived){b.revived=1;u.hp=20;E(b,'revive',{id:u.id,hp:20})}else{b.over=-1;E(b,'lose',{})}}
    else if(!u.fake){u.gone=1;for(const s of b.u)if(s.user===u.id||s.real===u.id)s.gone=1;b.int=b.int.filter(i=>!U(b,i.id)||!U(b,i.id).gone);E(b,'ko',{id:u.id});if(!foeUsers(b).length){b.over=1;E(b,'win',{})}}}}
const addPuls=(b,n)=>{b.puls=clamp(b.puls+n*(1+b.M.puls),0,100)};
export function hit(b,u,n,o={}){if(!u||u.gone||b.over)return;const s=u.s;
  if(u.fake){u.gone=1;E(b,'fake',{id:u.id,x:u.x,y:u.y});b.seen.mirage=1;if(o.by===0)lose(b,hero(b),4,{why:'mirage'});return}
  const d=u.side===1?b.defs[u.di]:null;
  if(o.by===0&&d){if(s.rost)n+=s.rost;if(b.theme==='schatten'&&!foes(b).some(v=>v!==u&&dist(u,v)<=1))n*=1.5;if(d.abil.includes('spiegelhaut')&&!b.refl&&!o.env){b.refl=1;b.seen.spiegelhaut=1;E(b,'reflect',{id:u.id});lose(b,hero(b),n*.35);return}
    if(d.abil.includes('panzer')&&!o.env&&n<=4){b.seen.panzer=1;n=1}if(d.abil.includes('blutrausch')&&!o.env){if((d.rage||0)<8)d.rage=(d.rage||0)+1;b.seen.blutrausch=1}}
  if(!o.quiet)addPuls(b,o.by===0&&u.side===1?Math.min(n,14)*.75:0);
  if(u.kind==='spirit'){const m=o.by===0&&b.M.stag&&!b.stagUsed;if(m)b.stagUsed=1;if(!u.im){u.poise-=(o.po??1)+(m?1:0)}const r=u.side===0?.5-b.M.reflect:u.refl;const usr=U(b,u.user);E(b,'hit',{id:u.id,n:Math.round(n),crit:o.crit,guard:0,poise:Math.max(0,u.poise)});if(u.side===0&&b.M.thorn&&o.src!==undefined&&o.src>1)thorn(b,o.src);
    if(r>0)lose(b,usr,Math.max(1,n*r),{via:u.id});if(u.poise<=0&&!u.im&&!u.gone&&!b.over)breakStand(b,u)}
  else{const g=!o.pierce&&guarded(b,u);if(g)n*=u.side===0?.5-b.M.guard:.5;const usr=b.u.find(v=>v.user===u.id);if(!g&&usr&&usr.down)n*=1.25;E(b,'hit',{id:u.id,n:Math.max(1,Math.round(n)),crit:o.crit,guard:g?1:0});if(u.side===0&&b.M.thorn&&o.src>1)thorn(b,o.src);lose(b,u,Math.max(1,n),{direct:1})}
  if(o.by===0&&s.link&&!o.linked)for(const v of foes(b))if(v!==u&&v.s.link)hit(b,v,n*.4,{by:0,linked:1,quiet:1,env:1});
  if(d&&d.abil.includes('wechsler')&&u.kind==='user'&&!b.swapped&&!u.gone&&o.by===0){const st=b.u.find(v=>v.user===u.id&&!v.gone);if(st){b.swapped=1;b.seen.wechsler=1;[u.x,u.y,st.x,st.y]=[st.x,st.y,u.x,u.y];E(b,'swap',{a:u.id,b:st.id,ax:u.x,ay:u.y,bx:st.x,by:st.y})}}}
function thorn(b,id){const v=U(b,id);if(v&&!v.gone){const usr=v.kind==='spirit'?U(b,v.user):v;lose(b,usr,b.M.thorn)}}
function breakStand(b,u){u.down=1;u.gone=1;b.int=b.int.filter(i=>i.id!==u.id);E(b,'break',{id:u.id,x:u.x,y:u.y});if(u.side===0){b.enMalus=1;b.counter=0}else addPuls(b,12)}
function boom(b,x,y){b.ob[k_(x,y)]=0;E(b,'boom',{x,y});for(const u of b.u.slice())if(!u.gone&&Math.abs(u.x-x)+Math.abs(u.y-y)<=1)hit(b,u,10+b.M.bump,{by:u.side===1?0:1,env:1});for(const[a,c]of D4)if(inb(x+a,y+c)&&b.ob[k_(x+a,y+c)]==='fass')boom(b,x+a,y+c)}
function smash(b,x,y){if(!inb(x,y))return;const o=b.ob[k_(x,y)];if(o==='kiste'){b.ob[k_(x,y)]=0;E(b,'crate',{x,y})}else if(o==='fass')boom(b,x,y)}
function setTile(b,x,y,k,v){if(!inb(x,y)||b.ob[k_(x,y)]==='solid')return;const o=b.tl[k_(x,y)]||{};o[k]=v;b.tl[k_(x,y)]=o;E(b,'tile',{x,y,k})}
function enter(b,u){const t=b.tl[k_(u.x,u.y)];if(!t||u.gone)return;if(t.mine&&t.mine.side!==u.side){const m=t.mine;delete t.mine;E(b,'mine',{x:u.x,y:u.y,side:m.side});hit(b,u,m.dmg,{by:m.side,atk:m.el?1:0});if(m.side===0&&m.el)rule(b,u,u.x,u.y)}if(t.fire&&u.kind==='user'&&!u.gone){E(b,'burn',{id:u.id});hit(b,u,4,{by:u.side?0:1,env:1,quiet:1,pierce:1})}}
export function shove(b,u,dx,dy,n,by){if(!u||u.gone)return;const bump=(5+b.M.bump)*(by===0&&b.theme==='wucht'?2:1);let slid=0;
  while(n>0&&!u.gone&&!b.over){const x=u.x+dx,y=u.y+dy;if(inb(x,y)&&free(b,x,y)){u.x=x;u.y=y;E(b,'push',{id:u.id,x,y});enter(b,u);const t=b.tl[k_(x,y)];if(!(t&&t.ice&&slid<8))n--;else slid++}
    else{const o=inb(x,y)?b.ob[k_(x,y)]:'rand',v=inb(x,y)&&at(b,x,y);E(b,'bump',{id:u.id,x,y});hit(b,u,bump,{by,env:1});if(v)hit(b,v,bump,{by:v.side===1?0:1,env:1});else if(o==='fass'||o==='kiste')smash(b,x,y);break}}}
// Regel der Identität nach einem Treffer
function rule(b,u,x,y){const t=b.theme;if(!t||b.over)return;
  if(t==='glut')setTile(b,x,y,'fire',2);if(t==='frost'){setTile(b,x,y,'ice',3);if(u&&!u.gone)u.s.kalt=1}if(t==='takt')b.echo.push({x,y,n:Math.max(2,Math.round(b.lastN*.5))});
  if(!u||u.gone||u.side===0)return;if(t==='rost')u.s.rost=Math.min(9,(u.s.rost||0)+1);if(t==='faden')u.s.link=1;
  if(t==='bluete'){u.s.sam=(u.s.sam||0)+1;if(u.s.sam>=3){u.s.sam=0;E(b,'bloom',{id:u.id});heal(b,4);hit(b,u,7,{by:0,env:1})}}
  if(t==='magnet'){if(u.s.pol)for(const v of foes(b))if(v!==u&&v.s.pol&&!v.gone){const dx=u.x-v.x,dy=u.y-v.y;if(Math.abs(dx)>=Math.abs(dy))shove(b,v,Math.sign(dx),0,1,0);else shove(b,v,0,Math.sign(dy),1,0)}if(!u.gone)u.s.pol=1}
  E(b,'mark',{id:u.id})}
export function heal(b,n){const h=hero(b);n=Math.min(n,h.max-h.hp);if(n>0){h.hp+=n;E(b,'heal',{id:0,n,hp:h.hp})}}

// ---------- Spieleraktionen ----------
export function walk(b){const h=hero(b),d=new Int16Array(N*N).fill(-1),from={},q=[[h.x,h.y]];d[k_(h.x,h.y)]=0;while(q.length){const[x,y]=q.shift();if(d[k_(x,y)]>=b.mv)continue;for(const[a,c]of D4){const X=x+a,Y=y+c;if(!inb(X,Y)||d[k_(X,Y)]>=0||b.ob[k_(X,Y)])continue;const u=at(b,X,Y);if(u&&u.side===1)continue;d[k_(X,Y)]=d[k_(x,y)]+1;from[k_(X,Y)]=[x,y];q.push([X,Y])}}
  const o=[];for(let i=0;i<N*N;i++)if(d[i]>0){const x=i%N,y=Math.floor(i/N),u=at(b,x,y);if(!u||u.id===1)o.push({x,y,d:d[i]})}return{o,from}}
export function doMove(b,x,y){const{o,from}=walk(b),t=o.find(p=>p.x===x&&p.y===y);if(!t)return false;const h=hero(b),path=[];let c=[x,y];while(c[0]!==h.x||c[1]!==h.y){path.unshift(c);c=from[k_(...c)]}const s=hs(b);const ox=h.x,oy=h.y;
  E(b,'walk',{id:0,path});for(const p of path){if(s.x===p[0]&&s.y===p[1]&&!s.gone&&p===path[path.length-1]){s.x=ox;s.y=oy;E(b,'back',{id:1,x:ox,y:oy})}h.x=p[0];h.y=p[1];enter(b,h);if(b.over)return true}b.mv-=t.d;return true}
export const costOf=(b,i)=>{const a=b.atks[i];if(a.form==='finale')return 0;return Math.max(0,a.cost+(b.used[i]||0)-(b.first?a.cost:0))};
export const canUse=(b,i)=>{const s=hs(b);if(b.over||s.down)return false;return b.atks[i].form==='finale'?b.puls>=100:b.en>=costOf(b,i)&&!(b.atks[i].form==='konter'&&b.counter)};
const dirOf=(dx,dy)=>Math.abs(dx)>=Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)];
// Welche Ziele gibt es? Jedes Ziel: {x,y,froms:[[x,y]...]} bei Nahformen, sonst nur Feld
export function targets(b,i){const a=b.atks[i],h=hero(b),s=hs(b),o=[],aim=FORMS[a.form].aim,R=b.reach;const inR=(x,y)=>Math.abs(x-h.x)+Math.abs(y-h.y)<=R;
  if(aim==='melee'){const T=foes(b).map(u=>[u.x,u.y]);for(let j=0;j<N*N;j++)if(b.ob[j]==='kiste'||b.ob[j]==='fass')T.push([j%N,Math.floor(j/N)]);for(const[x,y]of T){const f=D4.map(([p,q])=>[x-p,y-q]).filter(([p,q])=>inR(p,q)&&inb(p,q)&&!b.ob[k_(p,q)]&&(!at(b,p,q)||at(b,p,q)===s)).sort((p,q)=>(Math.abs(p[0]-h.x)+Math.abs(p[1]-h.y))-(Math.abs(q[0]-h.x)+Math.abs(q[1]-h.y))||(p[0]-s.x)**2+(p[1]-s.y)**2-(q[0]-s.x)**2-(q[1]-s.y)**2);if(f.length)o.push({x,y,froms:f,soft:!at(b,x,y)})}}
  else if(aim==='line')for(const d of D4)for(let n=1;n<=a.len;n++){const x=s.x+d[0]*n,y=s.y+d[1]*n;if(!inb(x,y)||b.ob[k_(x,y)]==='solid')break;const u=at(b,x,y);if((u&&u.side===1)||b.ob[k_(x,y)])o.push({x,y,dir:d,soft:!u});if(b.ob[k_(x,y)])break}
  else if(aim==='tile'){for(let j=0;j<N*N;j++){const x=j%N,y=Math.floor(j/N);if(!inR(x,y)||b.ob[j]==='solid')continue;const hitn=[[0,0],...D4].filter(([p,q])=>{const u=inb(x+p,y+q)&&at(b,x+p,y+q);return u&&u.side===1}).length;o.push({x,y,soft:!hitn,w:hitn})}}
  else if(aim==='far')for(const u of foes(b)){if(Math.abs(u.x-h.x)+Math.abs(u.y-h.y)<=R+2&&dist(u,s)>1)o.push({x:u.x,y:u.y})}
  else if(aim==='empty'){for(let j=0;j<N*N;j++){const x=j%N,y=Math.floor(j/N);if(inR(x,y)&&free(b,x,y)&&!(b.tl[j]&&b.tl[j].mine))o.push({x,y})}}
  else if(aim==='swap'){for(const u of b.u)if(!u.gone&&u!==h&&inR(u.x,u.y))o.push({x:u.x,y:u.y,soft:u.side===0})}
  else if(aim==='self')o.push({x:s.x,y:s.y});else o.push({x:s.x,y:s.y,auto:1});return o}
export function areaOf(b,i,t,from){const a=b.atks[i],s=hs(b),f=FORMS[a.form].aim;if(a.form==='schnitt'){const p=from||t.froms[0],d=[t.x-p[0],t.y-p[1]];return[[t.x,t.y],[t.x+d[1],t.y+d[0]],[t.x-d[1],t.y-d[0]]].filter(q=>inb(...q))}if(f==='line'){const o=[];for(let n=1;n<=a.len;n++){const X=s.x+t.dir[0]*n,Y=s.y+t.dir[1]*n;if(!inb(X,Y)||b.ob[k_(X,Y)]==='solid')break;o.push([X,Y]);if(b.ob[k_(X,Y)])break}return o}if(f==='tile')return[[t.x,t.y],...D4.map(([p,q])=>[t.x+p,t.y+q])].filter(q=>inb(...q));return[]}
function strike(b,a,u,o={}){const M=b.M,h=hero(b),near=dist(h,hs(b))<=2;let n=a.dmg*(1+(b.st.kraft-3)*.1)*(o.flat?1:power(b));if(a.form==='schnitt'||a.form==='strahl')n+=M.cut;if(near&&['hagel','stoss','schnitt'].includes(a.form))n+=M.near/(a.form==='hagel'?2:1);if(['haken','falle','konter'].includes(a.form))n+=M.trick;if(M.rage&&h.hp<h.max/2)n*=1+M.rage;if(b.swapB){n+=4;b.swapB=0}if(a.form==='finale')n*=1+M.fin;
  const c=!b.sim&&rnd(b)<a.crit+M.crit+b.st.praez*.03;if(c)n*=1.5;b.lastN=n;hit(b,u,n,{by:0,crit:c,pierce:o.pierce,po:o.po});return n}
export function doAttack(b,i,x,y,from){const a=b.atks[i];if(!canUse(b,i))return false;const T=targets(b,i).find(t=>t.x===x&&t.y===y);if(!T)return false;const s=hs(b),h=hero(b),M=b.M;b.en-=costOf(b,i);b.used[i]=(b.used[i]||0)+1;if(b.first)b.first=0;a.uses++;a.xp++;addPuls(b,a.puls);const ox=s.x,oy=s.y;const zu=b.zunder&&a.dmg>0;if(zu)b.zunder=0;
  const f=FORMS[a.form].aim;let tiles=[[x,y]],dir=[0,0];
  if(f==='melee'){const p=from&&T.froms.some(q=>q[0]===from[0]&&q[1]===from[1])?from:T.froms[0];s.x=p[0];s.y=p[1];dir=[x-p[0],y-p[1]];if(a.form==='schnitt')tiles=[[x,y],[x+dir[1],y+dir[0]],[x-dir[1],y-dir[0]]].filter(q=>inb(...q))}
  else if(f==='line'){dir=T.dir;tiles=[];for(let n=1;n<=a.len;n++){const X=s.x+dir[0]*n,Y=s.y+dir[1]*n;if(!inb(X,Y)||b.ob[k_(X,Y)]==='solid')break;tiles.push([X,Y]);if(b.ob[k_(X,Y)])break}}
  else if(f==='tile'){if(free(b,x,y)){s.x=x;s.y=y}else{const c=D4.map(([p,q])=>[x+p,y+q]).filter(([p,q])=>inb(p,q)&&(free(b,p,q)||at(b,p,q)===s)).sort((p,q)=>Math.abs(p[0]-h.x)+Math.abs(p[1]-h.y)-Math.abs(q[0]-h.x)-Math.abs(q[1]-h.y))[0];if(c){s.x=c[0];s.y=c[1]}}tiles=[[x,y],...D4.map(([p,q])=>[x+p,y+q])].filter(q=>inb(...q))}
  const imgs=b.img.slice();
  if(a.form==='finale'){b.puls=0;finale(b,a);addAfter();return true}
  E(b,'atk',{i,x,y,from:[s.x,s.y],old:[ox,oy],dir,tiles});
  if(a.form==='tausch'){const u=at(b,x,y);const hx=h.x,hy=h.y;h.x=u.x;h.y=u.y;u.x=hx;u.y=hy;b.swapB=1;E(b,'swap',{a:0,b:u.id,ax:h.x,ay:h.y,bx:u.x,by:u.y});enter(b,u);enter(b,h);if(u.side===1)rule(b,u,u.x,u.y);addAfter();return true}
  if(a.form==='konter'){b.counter=1;E(b,'stance',{id:1});addAfter();return true}
  if(a.form==='falle'){setTile(b,x,y,'mine',{side:0,dmg:(a.dmg+M.trick)*(1+(b.st.kraft-3)*.1),el:1});b.lastN=a.dmg;addAfter();return true}
  const hitU=[];for(const[X,Y]of tiles){const u=at(b,X,Y);if(u&&u.side===1)hitU.push(u);else if(!u)smash(b,X,Y);if(zu)setTile(b,X,Y,'fire',2)}
  b.last=[x,y];
  const H=a.form==='hagel'?a.hits+M.hits:1;for(let k=0;k<H;k++)for(const u of hitU)if(!u.gone&&!b.over){strike(b,a,u,{po:a.form==='hagel'?(k===0?(H>=6?3:2):0):a.form==='stoss'?2:1})}
  if(b.theme==='spiegel')for(const im of imgs)for(const u of hitU)if(!u.gone&&Math.abs(im.x-u.x)+Math.abs(im.y-u.y)===1&&!b.over){E(b,'image',{x:im.x,y:im.y,tx:u.x,ty:u.y});hit(b,u,(b.lastN||a.dmg)*(H>1?H:1)*.4,{by:0,env:1})}
  for(const[X,Y]of tiles){const u=hitU.find(v=>v.x===X&&v.y===Y);rule(b,u,X,Y)}
  const pp=a.push?a.push+M.push+(b.theme==='wucht'?1:0):0;
  if(pp)for(const u of hitU){if(u.gone)continue;let d=dir;if(a.form==='feld')d=u.x===x&&u.y===y?[0,0]:[Math.sign(u.x-x),Math.sign(u.y-y)];if(d[0]||d[1])shove(b,u,d[0],d[1],pp,0)}
  if(a.pull)for(const u of hitU){let n=a.pull+M.pull;while(n-->0&&!u.gone&&dist(u,s)>1&&!b.over){const d=dirOf(s.x-u.x,s.y-u.y),px=u.x,py=u.y;shove(b,u,d[0],d[1],1,0);if(u.x===px&&u.y===py)break}}
  if(b.theme==='spiegel'&&(ox!==s.x||oy!==s.y)&&!at(b,ox,oy)&&!b.ob[k_(ox,oy)]){b.img=b.img.filter(m=>m.x!==ox||m.y!==oy);b.img.push({x:ox,y:oy});if(b.img.length>2)b.img.shift();E(b,'mirror',{x:ox,y:oy})}
  addAfter();return true;
  function addAfter(){if(a.heal)heal(b,a.heal)}}
function finale(b,a){const s=hs(b),h=hero(b),t=b.theme||'roh';E(b,'fin',{th:t});const F=foes(b).filter(u=>!u.fake),R=(u,r)=>dist(u,s)<=r,go=(l,k=1,o={})=>{const q={...a,dmg:a.dmg*k};for(const u of l)if(!u.gone&&!b.over){strike(b,q,u,{flat:1,...o})}};b.puls=b.M.keep;
  const away=(l,n)=>{for(const u of l)if(!u.gone){const d=dirOf(u.x-s.x,u.y-s.y);if(d[0]||d[1])shove(b,u,d[0],d[1],n,0)}};b.last=[s.x,s.y];
  if(t==='roh'){const l=F.filter(u=>R(u,3)||dist(u,h)<=3);go(l);away(l,2)}
  if(t==='magnet'){F.sort((p,q)=>dist(p,s)-dist(q,s));for(const u of F)for(let i=0;i<6&&!u.gone&&dist(u,s)>1;i++){const d=dirOf(s.x-u.x,s.y-u.y),px=u.x,py=u.y;shove(b,u,d[0],d[1],1,0);if(px===u.x&&py===u.y)break}go(F,.9);F.forEach(u=>u.s.pol=1)}
  if(t==='takt'){b.en+=4;b.mv=b.move;b.used={};b.still=1;E(b,'still',{})}
  if(t==='wucht'){const l=F.filter(u=>R(u,3));go(l,1.1);away(l,3)}
  if(t==='glut'){for(let i=0;i<N;i++){setTile(b,i,s.y,'fire',3);setTile(b,s.x,i,'fire',3)}go(F.filter(u=>u.x===s.x||u.y===s.y||R(u,1)),1.5)}
  if(t==='frost'){go(F,.8);b.int=b.int.filter(i=>i.env);F.forEach(u=>u.s.kalt=1);E(b,'freeze',{})}
  if(t==='faden'){F.forEach(u=>u.s.link=1);go(F,.75)}
  if(t==='spiegel'){const u=F.filter(u=>u.kind==='user').sort((p,q)=>p.hp-q.hp)[0]||F[0];for(let i=0;i<4;i++)if(u&&!u.gone){E(b,'image',{x:u.x+D4[i][0],y:u.y+D4[i][1],tx:u.x,ty:u.y});go([u],.62)}}
  if(t==='schatten'){const u=F.filter(u=>u.kind==='user').sort((p,q)=>p.hp-q.hp)[0];if(u){const c=D4.map(([p,q])=>[u.x+p,u.y+q]).find(([p,q])=>inb(p,q)&&(free(b,p,q)||at(b,p,q)===s));if(c){s.x=c[0];s.y=c[1];E(b,'back',{id:1,x:s.x,y:s.y})}go([u],1.35,{pierce:1})}}
  if(t==='rost'){F.forEach(u=>u.s.rost=Math.min(9,(u.s.rost||0)+3));for(const u of F)if(!u.gone)go([u],.55+u.s.rost*.06)}
  if(t==='bluete'){const v=b.stat.dmg;go(F,.85);heal(b,Math.round((b.stat.dmg-v)/2))}}
export function doPose(b){if(b.en<1||b.posed||hs(b).down)return false;b.en--;b.posed=1;const s=hs(b),h=hero(b);const ox=s.x,oy=s.y;s.x=-9;s.y=-9;placeNear(b,s,h);if(s.x<0){s.x=ox;s.y=oy}E(b,'pose',{x:s.x,y:s.y});addPuls(b,18+(b.M.pose?12:0));if(b.M.pose)heal(b,2);if(b.M.heal>=3&&b.M.heal!==6)heal(b,1);return true}
export function preview(b,fn){const c=structuredClone(b);c.sim=1;c.ev=[];fn(c);const o={hp:{},pos:{},brk:[],ko:[]};for(const u of b.u){const v=U(c,u.id);if(!u.gone){if(v.hp!==undefined&&v.hp!==u.hp)o.hp[u.id]=Math.round(v.hp-u.hp);if(v.x!==u.x||v.y!==u.y)o.pos[u.id]=[v.x,v.y];if(v.gone&&u.kind==='spirit'&&v.down)o.brk.push(u.id);if(v.gone&&u.kind==='user')o.ko.push(u.id)}}o.c=c;return o}

// ---------- Gegnerzug ----------
export function intentTiles(b,it){const s=it.id===undefined?null:U(b,it.id);if(it.k==='abs')return it.tiles;if(!s||s.gone)return[];const[dx,dy]=it.dir||[0,0];
  if(it.k==='slam')return[[s.x+dx,s.y+dy]].filter(q=>inb(...q));if(it.k==='sweep')return[[s.x+dx,s.y+dy],[s.x+dx+dy,s.y+dy+dx],[s.x+dx-dy,s.y+dy-dx]].filter(q=>inb(...q));
  if(it.k==='beam'||it.k==='pull'){const o=[];for(let n=1;n<=(it.len||6);n++){const x=s.x+dx*n,y=s.y+dy*n;if(!inb(x,y)||b.ob[k_(x,y)]==='solid')break;o.push([x,y]);if(b.ob[k_(x,y)])break}return o}
  if(it.k==='nova'){const o=[];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if((i||j)&&inb(s.x+i,s.y+j))o.push([s.x+i,s.y+j]);return o}
  if(it.k==='bomb')return[[0,0],...D4].map(([p,q])=>[it.x+p,it.y+q]).filter(q=>inb(...q));if(it.k==='mines')return it.tiles;
  if(it.k==='track'){const u=U(b,it.to);return u&&!u.gone&&dist(u,s)<=it.r?[[u.x,u.y]]:[]}return[]}
// Schläge setzen nach: ein Schritt, neue Richtung, wenn der Mensch dadurch erreichbar wird
export function chase(b,it,t){const s=U(b,it.id);if(!s||dist(s,t)>2)return null;for(const p of[[0,0],...D4]){const x=s.x+p[0],y=s.y+p[1];if((p[0]||p[1])&&!free(b,x,y))continue;const dx=t.x-x,dy=t.y-y;if(Math.abs(dx)+Math.abs(dy)===1)return[x,y,[dx,dy]]}return null}
export function chaseTiles(b,it){const s=U(b,it.id),o=[];if(!s||s.gone||!it.fol)return o;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++){const n=Math.abs(i)+Math.abs(j);if(!n||n>2||!inb(s.x+i,s.y+j)||b.ob[k_(s.x+i,s.y+j)])continue;if(chase(b,it,{x:s.x+i,y:s.y+j}))o.push([s.x+i,s.y+j])}return o}
export function endTurn(b){if(b.over)return;b.refl=1;
  for(const e of b.echo){const u=at(b,e.x,e.y);E(b,'echo',{x:e.x,y:e.y});if(u&&u.side===1)hit(b,u,e.n,{by:0,env:1});if(b.over)return}b.echo=[];
  if(!b.still)for(const it of b.int.slice()){if(b.over)return;if(!b.int.includes(it))continue;resolve(b,it)}else E(b,'txt',{id:0,s:'Everything holds still'});
  if(b.over)return;b.int=[];
  for(const u of b.u)if(!u.gone&&u.kind==='user'){const t=b.tl[k_(u.x,u.y)];if(t&&t.fire){E(b,'burn',{id:u.id});hit(b,u,4,{by:u.side?0:1,env:1,quiet:1,pierce:1});if(b.over)return}}
  for(const k in b.tl){const t=b.tl[k];if(t.fire&&--t.fire<=0)delete t.fire;if(t.ice&&--t.ice<=0)delete t.ice;if(!t.fire&&!t.ice&&!t.mine)delete b.tl[k]}
  for(const u of b.u){if(u.side===1&&u.kind==='spirit'&&u.down){const usr=U(b,u.user);if(usr.gone)continue;u.down=0;u.gone=0;u.poise=u.pm;placeNear(b,u,usr);E(b,'back',{id:u.id,x:u.x,y:u.y})}}
  b.swapped=0;declare(b);startTurn(b)}
function resolve(b,it){const s=it.id!==undefined?U(b,it.id):null;if(s&&s.gone)return;const h=hero(b),st=hs(b);let T=intentTiles(b,it);
  if(it.fol&&!T.some(([x,y])=>x===h.x&&y===h.y)){const c=chase(b,it,h);if(c){s.x=c[0];s.y=c[1];it.dir=c[2];E(b,'step',{id:s.id,x:s.x,y:s.y,quick:1});enter(b,s);if(b.over||s.gone)return;T=intentTiles(b,it)}}const d=s?b.defs[s.di]:null;let n=it.dmg+(d&&d.rage||0);if(s&&s.s.kalt){n*=.67;s.s.kalt=0}
  if(it.k==='mines'){E(b,'eatk',{id:it.id,it,tiles:T});for(const[x,y]of T)if(free(b,x,y))setTile(b,x,y,'mine',{side:1,dmg:it.dmg});b.seen.fallen=1;return}
  if(it.k==='track'&&!T.length){E(b,'miss',{id:it.id});return}
  E(b,'eatk',{id:it.id,it,tiles:T,dir:it.dir});
  const V=T.map(([x,y])=>at(b,x,y)).filter(u=>u&&u!==s&&!(it.env&&u.side===1));
  for(const im of b.img.slice())if(T.some(([x,y])=>x===im.x&&y===im.y)){b.img=b.img.filter(m=>m!==im);E(b,'shatter',{x:im.x,y:im.y});for(const u of foes(b))if(Math.abs(u.x-im.x)+Math.abs(u.y-im.y)<=1)hit(b,u,7,{by:0,env:1})}
  for(const[x,y]of T)if(!at(b,x,y)&&(it.k!=='abs'))smash(b,x,y);
  let mine=0;for(const u of V){if(b.over)return;if(u.side===0&&b.counter&&!it.env){b.counter=0;const a=b.atks.find(a=>a.form==='konter');E(b,'counter',{id:it.id,x:s.x,y:s.y});if(a){strike(b,a,s,{flat:1});if(!b.over)rule(b,s,s.x,s.y);const dx=dirOf(s.x-u.x,s.y-u.y);if(!s.gone)shove(b,s,dx[0],dx[1],1+b.M.push,0)}return}
    if(u.side===0)mine=1;hit(b,u,u.side===1?n*.8:n,{by:u.side===1?0:1,src:it.id,env:u.side===1});
    if(!u.gone&&it.push&&(it.dir||it.k==='nova')){const q=it.dir&&(it.dir[0]||it.dir[1])?it.dir:dirOf(u.x-s.x,u.y-s.y);shove(b,u,q[0],q[1],it.push,u.side===1?0:1)}
    if(it.k==='pull'&&!u.gone)for(let i=0;i<3&&dist(u,s)>1;i++)shove(b,u,...dirOf(s.x-u.x,s.y-u.y),1,1)}
  if(mine&&d){if(d.abil.includes('dieb')){b.enMalus=Math.min(2,(b.enMalus||0)+1);b.seen.dieb=1;E(b,'txt',{id:0,s:'Energy stolen'})}}
  if(!V.length)E(b,'miss',{id:it.id})}
function declare(b){const h=hero(b),st=hs(b);b.int=[];
  for(const usr of foeUsers(b)){if(usr.fake)continue;const d=b.defs[usr.di],ab=d.abil,S=b.u.filter(s=>s.user===usr.id&&!s.gone&&!s.down),low=usr.hp<usr.max/2;
    if(d.phase2&&low&&!d.p2){d.p2=1;d.moves=d.moves.concat(d.phase2);E(b,'phase',{id:usr.id})}
    if(ab.includes('mirage')&&b.turn>0&&b.turn%3===0){const all=b.u.filter(u=>u.real===usr.id);for(const f of all){f.gone=0}for(const u of[usr,...all]){const q=near(b,Math.floor(rnd(b)*7)+1,Math.floor(rnd(b)*8),6);u.x=q[0];u.y=q[1]}E(b,'mirage',{list:[usr,...all].map(u=>[u.id,u.x,u.y])})}
    // Mensch bewegt sich
    const keep=d.keep??3;{const seen={},q=[[usr.x,usr.y,0]];seen[k_(usr.x,usr.y)]=1;let best=[usr.x,usr.y],bs=-1e9;while(q.length){const[x,y,n]=q.shift();const t=b.tl[k_(x,y)],dh=Math.abs(x-h.x)+Math.abs(y-h.y),ds=st.gone?9:Math.abs(x-st.x)+Math.abs(y-st.y);const sc=-Math.abs(dh-keep)*1.5+Math.min(ds,4)*1.2-(t&&t.fire?8:0)-n*.4+rnd(b)*1.6-((x===0||y===0||x===8||y===8)?.8:0);if(sc>bs){bs=sc;best=[x,y]}if(n<(d.step??2))for(const[a,c]of D4){const X=x+a,Y=y+c;if(inb(X,Y)&&!seen[k_(X,Y)]&&free(b,X,Y)){seen[k_(X,Y)]=1;q.push([X,Y,n+1])}}}
      if(best[0]!==usr.x||best[1]!==usr.y){usr.x=best[0];usr.y=best[1];E(b,'step',{id:usr.id,x:usr.x,y:usr.y});enter(b,usr);if(b.over)return;if(usr.gone)continue}}
    const cl=b.clock=(b.clock||0)+(ab.includes('zeitsprung')?1:0);
    S.forEach((s,si)=>{if(s.gone||s.down)return;const T=d.tether||4;
      if(ab.includes('automat')){s.im=1;const L=b.last||[h.x,h.y];let best=null,bs=1e9;for(let x=0;x<N;x++)for(let y=0;y<N;y++)if(free(b,x,y)||(x===s.x&&y===s.y)){const v=Math.abs(x-L[0])+Math.abs(y-L[1]);if(v<bs&&v>0){bs=v;best=[x,y]}}if(best){s.x=best[0];s.y=best[1];E(b,'step',{id:s.id,x:s.x,y:s.y})}b.int.push({id:s.id,k:'nova',dmg:d.moves[0].dmg,n:d.moves[0].n});if(b.last)b.seen.automat=1;return}
      // beste Kombination aus Platz, Angriff und Richtung
      const RC=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(Math.abs(i-h.x)+Math.abs(j-h.y)<=2&&(free(b,i,j)||(i===st.x&&j===st.y)))RC.push([i,j]);let best=null,bs=-1e9;const spd=d.speed??4;const mv=d.moves.filter(m=>!(m.cd&&(b.turn+si)%m.cd));
      const pl=[];for(let x=0;x<N;x++)for(let y=0;y<N;y++)if(Math.abs(x-usr.x)+Math.abs(y-usr.y)<=T&&Math.abs(x-s.x)+Math.abs(y-s.y)<=spd&&(free(b,x,y)||(x===s.x&&y===s.y)))pl.push([x,y]);
      const sx=s.x,sy=s.y;for(const[x,y]of pl){s.x=x;s.y=y;const g=Math.abs(x-usr.x)+Math.abs(y-usr.y)===1?(d.guard??1.6):0;for(const m of mv){const cand=m.k==='bomb'?[[0,0]]:m.k==='track'||m.k==='nova'||m.k==='mines'?[[0,0]]:D4;for(const dir of cand){const it={...m,id:s.id,dir};if(m.k==='slam'||m.k==='sweep')it.fol=1;if(m.k==='bomb'){it.x=h.x;it.y=h.y;if(m.off){it.x=clamp(h.x+Math.floor(rnd(b)*3)-1,0,8);it.y=clamp(h.y+Math.floor(rnd(b)*3)-1,0,8)}if(Math.abs(it.x-x)+Math.abs(it.y-y)>(m.r||5))continue}if(m.k==='track')it.to=0;if(m.k==='mines'){it.tiles=[];for(let q=0;q<12&&it.tiles.length<3;q++){const a=clamp(h.x+Math.floor(rnd(b)*5)-2,0,8),c=clamp(h.y+Math.floor(rnd(b)*5)-2,0,8);if(free(b,a,c)&&!it.tiles.some(t=>t[0]===a&&t[1]===c))it.tiles.push([a,c])}}
          const tt=intentTiles(b,it);let v=rnd(b)*3+(m.w||0)+g;const hu=tt.some(t=>t[0]===h.x&&t[1]===h.y),hst=!st.gone&&tt.some(t=>t[0]===st.x&&t[1]===st.y);v+=hu?m.dmg*.8:0;v+=hst?m.dmg*.35:0;{const al=it.fol?chaseTiles(b,it):tt;let c=0;for(const r of RC)if(al.some(t=>t[0]===r[0]&&t[1]===r[1]))c++;v+=c/(RC.length||1)*m.dmg*1.3}if(m.k==='mines')v+=7;if(hu&&guarded(b,h))v-=1;if(tt.some(t=>t[0]===usr.x&&t[1]===usr.y))v-=12;if(m.n===s.lastm)v-=3;if(!hu&&!hst&&m.k!=='mines')v-=4+(Math.abs(x-h.x)+Math.abs(y-h.y))*.5;const tl=b.tl[k_(x,y)];if(tl&&tl.mine&&tl.mine.side===0&&b.seen.f0)v-=4;if(b.int.some(o=>o.id!==s.id&&o.k==='slam'&&intentTiles(b,o).some(t=>tt.some(z=>z[0]===t[0]&&z[1]===t[1]))))v-=2;if(v>bs){bs=v;best={x,y,it}}}}}
      s.x=sx;s.y=sy;if(best){if(best.x!==sx||best.y!==sy){s.x=best.x;s.y=best.y;E(b,'step',{id:s.id,x:s.x,y:s.y});enter(b,s);if(b.over||s.gone)return}s.lastm=best.it.n;b.int.push(best.it);
        if((ab.includes('doppel')||(d.p2&&ab.includes('eile'))||(d.elite&&b.turn%2))&&si===0){const m=d.moves.find(m=>m.k==='bomb')||d.moves[0];b.int.push({...m,id:s.id,k:'bomb',x:clamp(h.x+Math.floor(rnd(b)*3)-1,0,8),y:clamp(h.y+Math.floor(rnd(b)*3)-1,0,8),dmg:Math.round(m.dmg*.75),n:'Rearguard'});b.seen.doppel=1}}});
    if(b.over||usr.gone)return;
    if(d.own&&(d.ch===2||(b.turn+usr.di)%2===0)){const m=d.own,it={...m,id:usr.id};let ok=1;if(m.k==='bomb'){it.x=h.x;it.y=h.y}else if(m.k==='track'){it.to=0}else{it.dir=dirOf(h.x-usr.x,h.y-usr.y);ok=intentTiles(b,it).some(([x,y])=>(x===h.x&&y===h.y)||(x===st.x&&y===st.y));if(!ok){it.k='bomb';it.x=h.x;it.y=h.y;it.dmg=Math.round(m.dmg*.7);ok=1}}if(ok)b.int.push(it)}
    if(ab.includes('gezeiten')){const t=[],p=b.turn%3;for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(j%3===p)t.push([i,j]);b.int.push({k:'abs',env:1,tiles:t,dmg:low?11:8,n:'Tide',flut:1});b.seen.gezeiten=1}
    if(ab.includes('zeitsprung')&&cl%3===0&&S.some(s=>!s.gone)){b.int.push({id:S[0].id,k:'track',to:0,r:99,dmg:d.zs||22,n:'Stolen Minute',zeit:1});b.seen.zeitsprung=1}
    if(ab.includes('sog')&&b.turn>0&&S[0]&&!S[0].gone&&dist(h,S[0])>1){b.seen.sog=1;E(b,'sog',{id:S[0].id});shove(b,h,...dirOf(S[0].x-h.x,S[0].y-h.y),1,1)}}
  E(b,'declare',{})}
export function rewards(b){return b.stat}
