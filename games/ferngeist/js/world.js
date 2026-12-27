// Orte: Himmel, isometrischer Boden, Fassaden, Requisiten, Kartenaufbau
import {rng,hash2,clamp,lerp} from './rng.js';
import {Pix,Raster,ramp,hsl,rgb,un} from './pix.js';
import {starPts} from './spirit.js';
export const N=9,TW=16,TH=8,MW=372,MH=286,OX=186,OY=92;
export const iso=(x,y)=>[OX+(x-y)*TW,OY+(x+y)*TH+TH];            // Tile-Mitte in Kartenpixeln
export const unIso=(X,Y)=>{const a=(X-OX)/TW,b=(Y-OY)/TH;return[(a+b)/2,(b-a)/2]};
const INK=rgb(24,10,38),BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const bay=(x,y)=>(BAY[(y&3)*4+(x&3)]+.5)/16;
const noise=(x,y,s)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,f=t=>t*t*(3-2*t);return lerp(lerp(hash2(a,b,s),hash2(a+1,b,s),f(u)),lerp(hash2(a,b+1,s),hash2(a+1,b+1,s),f(u)),f(v))};

export const BIOMES={
  hafen:{n:'Saltreach',sub:'Harbor town, just before sunset',sky:[[322,.55,.42],[340,.7,.56],[14,.85,.64],[38,.95,.68],[50,.95,.78]],props:['laterne','stall','statue','poller','kisten'],soft:['kiste','kiste','fass'],tint:[255,214,160],shift:.42,music:0},
  duene:{n:'Glass Dune',sub:'Desert, noon, no shadow fits',sky:[[176,.6,.42],[172,.55,.56],[150,.4,.68],[58,.75,.74],[44,.9,.78]],props:['saeule','kaktus','fels','wrack','zapf'],soft:['kiste','fass','fass'],tint:[255,240,200],shift:.6,music:1},
  bahn:{n:'Midnight Station',sub:'End of the line. Every clock tells a different time.',sky:[[252,.55,.13],[262,.55,.22],[286,.5,.32],[318,.5,.42],[338,.6,.52]],props:['automat','pfeiler','bank','neon','uhr'],soft:['koffer','kiste','fass'],tint:[200,180,255],shift:.3,music:2},
};
// ---------- Himmel ----------
export function paintSky(b,w,h,seed){const B=BIOMES[b],p=new Pix(w,h),r=rng(seed),st=B.sky.map(c=>hsl(...c)),hz=Math.round(h*.66),n=st.length-1;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const t=clamp(y/hz,0,.999)*n,i=Math.floor(t);p.d[y*w+x]=st[(t-i)>bay(x,y)?i+1:i]}
  const sx=Math.round(w*(b==='bahn'?.8:.72)),sy=Math.round(h*(b==='hafen'?.46:.2)),R=b==='duene'?30:b==='bahn'?24:34;
  const sc=b==='bahn'?ramp(88,.55,.78):ramp(48,.95,.72);p.ell(sx,sy,R,R,(u,v,x,y)=>b==='hafen'&&v>.05&&((y-sy)%5<1+(v*4|0))?p.get(x,y):b==='bahn'&&((u+.3)**2+(v-.2)**2<.05||(u-.35)**2+(v+.3)**2<.03)?sc[3]:u*-.6-v*.6>.35?sc[5]:sc[4]);
  if(b==='bahn')for(let i=0;i<w*h/900;i++){const x=r.i(0,w),y=r.i(0,hz*.8|0);p.set(x,y,hsl(60,.6,.85));if(r.chance(.12)){p.set(x+1,y,hsl(300,.6,.7));p.set(x-1,y,hsl(300,.6,.7));p.set(x,y-1,hsl(300,.6,.7));p.set(x,y+1,hsl(300,.6,.7))}}
  // Wolken mit Kringeln
  const cl=b==='hafen'?[ramp(330,.6,.62),ramp(12,.8,.72)]:b==='duene'?[ramp(320,.45,.74),ramp(180,.3,.86)]:[ramp(276,.45,.3),ramp(310,.45,.38)];
  for(let i=0;i<Math.round(w/70)+2;i++){const C=cl[i%2],x=r.i(-20,w),y=r.i(8,hz*.7|0),L=r.i(26,62),bl=[];for(let j=0;j<6;j++)bl.push([x+j*L/6,y-r.f(0,7)-Math.sin(j/5*3.14)*7,r.f(5,10)+Math.sin(j/5*3.14)*5]);
    for(const[a,c,q]of bl)for(let Y=Math.floor(c-q);Y<=y+3;Y++)for(let X=Math.floor(a-q);X<=a+q;X++){const d=((X-a)**2+(Y-c)**2)/(q*q);if(d<=1)p.set(X,Y,Y>y?C[2]:d>.72&&Y<c?C[5]:d<.2&&d>.1?C[3]:(Y-c)/q>.35?C[3]:C[4])}}
  if(b==='hafen'){const S=ramp(188,.5,.42);for(let y=hz;y<h;y++)for(let x=0;x<w;x++){const v=(y-hz)/(h-hz),q=noise(x/(7+v*20),y*.8,3);p.d[y*w+x]=q>.72?S[4]:q>.6&&Math.abs(x-sx)<R*(1.2-v)?hsl(46,.95,.75):q<.28?S[2]:S[3]}
    for(let i=0;i<4;i++){const x=r.i(10,w-30),y=hz+r.i(-1,5),W=r.i(12,22);p.poly([[x,y],[x+W,y],[x+W-4,y+4],[x+3,y+4]],hsl(290,.4,.24));p.line(x+W/2,y,x+W/2,y-13,hsl(290,.4,.24));p.poly([[x+W/2+1,y-13],[x+W/2+9,y-2],[x+W/2+1,y-2]],hsl(16,.8,.86));p.poly([[x+W/2-1,y-10],[x+W/2-7,y-2],[x+W/2-1,y-2]],hsl(340,.6,.7))}}
  else if(b==='duene'){for(let k=0;k<3;k++){const C=ramp([28,20,300][k%3],[.55,.6,.35][k],[.66,.56,.44][k]);for(let x=0;x<w;x++){const t=hz-10+k*16+Math.sin(x/(38-k*7)+seed+k*2)*9+Math.sin(x/17+k)*2;for(let y=Math.max(0,t|0);y<h;y++)p.d[y*w+x]=y-t<1.5?C[5]:(y-t)/30>bay(x,y)?C[2]:Math.cos(x/(38-k*7)+seed+k*2)>0?C[3]:C[4]}}
    for(let i=0;i<3;i++){const x=r.i(0,w),H=r.i(16,34);p.poly([[x,hz-2],[x+H*.8,hz-2],[x+H*.4,hz-H]],(X)=>X<x+H*.42?hsl(20,.5,.62):hsl(300,.3,.42))}}
  else{for(let k=0;k<3;k++){let x=-5;while(x<w){const W=r.i(9,24),H=r.i(18,64)-k*9,y=hz-H+k*14,c=hsl(262+k*12,.45,[.2,.15,.1][k]);p.rect(x,y,W,h-y,c);if(r.chance(.3))p.line(x+W/2,y,x+W/2,y-9,c);for(let a=x+2;a<x+W-2;a+=3)for(let c2=y+3;c2<h;c2+=4)if(r.chance(.32))p.set(a,c2,r.chance(.15)?hsl(330,.9,.66):hsl(48,.85,.66-k*.1));x+=W+r.i(0,3)}}}
  return p}

// ---------- Boden, Kante, Wände ----------
const FL={
  hafen(u,v,X,Y,bo){const C=ramp(18,.34,.62),W=ramp(28,.46,.5);if(bo||v>6.55){const q=(bo?u:v)*3.4,i=Math.floor(q),f=q-i,l=(bo?v:u)*1.1+i*.37,g=hash2(i,Math.floor(l),4);if(f<.1)return W[1];if(l%1<.03)return W[1];return noise(u*3,v*22,8)>.68?W[2]:g>.55?W[4]:W[3]}
    if(v>6.4)return C[1];const row=Math.floor(v*3),q=u*3+(row%2)*.5,i=Math.floor(q),a=q-i,b=v*3-row,g=hash2(i,row,1);if(a<.1||b<.12)return C[1];return a<.26&&b<.34?C[4]:g>.8?ramp(340,.3,.6)[3]:g>.45?C[3]:g<.12?C[2]:ramp(26,.36,.66)[3]},
  duene(u,v,X,Y,bo){if(bo){const M=ramp(44,.35,.76),T=ramp(176,.5,.45),d=Math.hypot(u-4.5,v-4.5),a=Math.floor(u*1)+Math.floor(v*1),e=Math.min(u%1,v%1);if(e<.05)return M[2];if(Math.abs(d-2.6)<.14||Math.abs(d-3.9)<.08)return T[3];if(d<2.5&&Math.floor((Math.atan2(v-4.5,u-4.5)+3.15)*2.55)%2===0&&d>.8)return T[noise(u*4,v*4,2)>.6?2:4];return noise(u*3,v*3,6)>.72?ramp(36,.6,.7)[3]:a%2?M[3]:M[4]}
    const S=ramp(36,.66,.68),A=ramp(276,.16,.42),e=v-4+Math.sin(u*1.7)*.18+noise(u*4,v*4,5)*.3;if(Math.abs(e)<1.15){if(Math.abs(v-3.95)<.07&&(u*1.2%1)<.55)return hsl(48,.9,.62);return noise(u*7,v*7,9)>.7?A[2]:hash2(X,Y,3)>.93?A[4]:A[3]}
    const q=Math.sin(u*5+v*9+Math.sin(v*3+u)*1.5);return Math.abs(e)<1.35?S[2]:q>.82?S[5]:q>.55?S[4]:q<-.86?ramp(20,.5,.6)[3]:hash2(X,Y,7)>.985?S[1]:S[3]},
  bahn(u,v,X,Y,bo){const A=ramp(262,.32,.36),B=ramp(312,.26,.46);if(bo){const x=u-4.5,y=v-4.5,d=Math.hypot(x,y),a=(Math.atan2(y,x)/Math.PI*6+12)%1,G=ramp(44,.6,.62),D=ramp(256,.4,.24);if(Math.abs(d-4.25)<.1||Math.abs(d-3.1)<.05)return G[3];if(d<4.2&&d>3.2&&(a<.09||a>.91))return G[4];if(d<.3)return G[4];if(d<2.7&&Math.abs(x*.6-y)<.09&&x>0)return G[3];if(d<1.9&&Math.abs(x*2+y)<.2&&y>0)return G[2];if(d<4.2)return noise(u*3,v*3,5)>.66?ramp(44,.24,.72)[3]:ramp(44,.26,.76)[3];return(Math.floor(u*2)+Math.floor(v*2))%2?D[3]:D[2]}
    if(v>8.05&&v<8.5)return(Math.floor(u*5)%2)?hsl(48,.9,.6):A[1];const i=Math.floor(u*2),j=Math.floor(v*2),a=u*2-i,b=v*2-j,C=(i+j)%2?A:B;if(a<.07||b<.07)return C[2];if(a<.17&&b<.6)return C[4];return noise(u*2,v*2,3)>.74?ramp(200,.4,.5)[(X+Y)%4?3:4]:hash2(i,j,5)>.85?C[2]:C[3]},
};
const FAC={
  hafen(p,h,A,s){const i=Math.floor(p/48),x=p-i*48,H=[56,46,62,50,58,44][(i+(A?0:3)+s)%6],hue=[40,352,186,24,320,58][(i+(A?0:2)+s)%6],C=ramp(hue,.52,A?.66:.5),T=ramp(hue+170,.45,A?.45:.34),k=s+i*7+(A?0:31);if(h>=H)return 0;if(h>H-4)return h>H-2?C[5]:C[2];if(x<1)return C[1];
    if(h<3)return ramp(280,.15,.4)[A?3:2];const dr=(i+s)%3;
    if(h<20){if(x>8&&x<18&&h<17)return x===9||x===17||h===16?C[1]:x===15&&h===8?hsl(48,.9,.7):T[A?2:1];if(x>23&&x<44){if(h>15)return Math.floor((x-23)/4)%2?hsl(40,.5,A?.92:.75):T[3];if(h>5)return x===24||x===43||x===33?C[1]:hash2(k,1)>.4?((x+h)%9<3?hsl(46,1,.86):hsl(44,.95,.68)):ramp(200,.4,.4)[(x+h)%7<2?4:2]}}
    for(let r=0;r<2;r++){const y=24+r*17;if(y+11>H-4)break;for(let c=0;c<3;c++){const a=6+c*14;if(x>=a-2&&x<a+9&&h>=y&&h<y+11){const lit=hash2(k,c,r)>.5;if(x<a||x>=a+7)return h%2?T[3]:T[2];if(h===y)return C[5];return x===a+3||h===y+6?C[2]:lit?(h-y>6?hsl(48,1,.84):hsl(38,.95,.66)):ramp(262,.4,.36)[(x+h)%6<2?3:2]}if(h===y-1&&x>=a-1&&x<a+8){return ramp(120,.4,.4)[hash2(x,k)>.5?3:4]}}}
    return hash2(p,h,k)>.95?C[2]:noise(p/9,h/7,k)>.7?C[4]:C[3]},
  duene(p,h,A,s){const C=ramp(32,.45,A?.68:.52),n=noise(p/15,s+(A?0:9),2),H=16+n*40+((p>>2)%3);if(h>=H)return 0;const i=Math.floor(p/36),x=p%36;if(x>10&&x<26){const d=Math.hypot(x-18,Math.max(0,h-22));if(d<7&&h>1)return hash2(i,s)>.35?0:C[1];if(d<9.5)return C[h%4===0?2:4]}
    if(x<7&&h<H-1){return h>H-5||h<4?C[5]:x<2?C[4]:x>4?C[2]:C[3]}if(h>H-2)return C[5];const r=Math.floor(h/7),q=(p+(r%2)*8)%16;if(h%7===0||q===0)return C[2];return hash2(Math.floor((p+(r%2)*8)/16),r,s)>.75?C[4]:noise(p/6,h/6,s)>.72?ramp(320,.25,.5)[3]:C[3]},
  bahn(p,h,A,s){const C=ramp(196,.36,A?.36:.27),V=ramp(284,.4,A?.34:.24),H=58;if(h>=H)return 0;const x=p%48,i=Math.floor(p/48);if(h>H-6)return h>H-2?hsl(44,.7,.6):h===H-6?V[1]:V[3];if(x<6)return x<1?V[1]:x<3?V[4]:x>4?V[2]:V[3];
    if((i+(A?0:1))%2){const d=Math.hypot(x-27,Math.max(0,h-30));if(d<15&&h>6){if(d>13)return hsl(44,.6,.58);if((x-27)%7===0||h%12===0)return V[2];const g=h/50+noise(x/8,h/9,s)*.2;return g>bay(p,h)?hsl(318,.55,.5):hsl(338,.8,.66)}}
    else{if(h>34&&h<46&&x>9&&x<45){const e=h===35||h===45||x===10||x===44;if(e)return hsl([330,170,50][(i+s)%3],1,.72);const q=(x-12)%6;return q<4&&h>37&&h<43&&(hash2(Math.floor((x-12)/6),h%3+q,s+i)>.36)?hsl([330,170,50][(i+s)%3],.95,.62):V[1]}
      for(let c=0;c<2;c++){const a=11+c*17;if(x>=a&&x<a+13&&h>9&&h<29){const u=x-a-6,v=h-19,k=hash2(i,c,s)*360;if(x===a||x===a+12||h===10||h===28)return hsl(44,.3,.82);const d=Math.hypot(u,v);return d<3.6?hsl(k+160,.8,.6):(Math.floor(Math.atan2(v,u)*2.6)&1)?hsl(k,.7,.52):hsl(k+30,.8,.66)}}}
    if(h<8)return h===7?C[1]:V[2];return h%6===0||(p+(Math.floor(h/6)%2)*5)%10===0?C[2]:hash2(p>>3,Math.floor(h/6),s)>.86?C[4]:C[3]},
};
export function paintGround(m){const p=new Pix(MW,MH),b=m.biome,bo=m.kind==='boss',s=m.seed%50,W=N*TW,fl=FL[b],fc=FAC[b];
  // Rückwände
  for(let q=0;q<W;q++)for(const A of[1,0]){const X=A?OX+q:OX-1-q,base=OY+(q>>1);for(let h=0;h<66;h++){const c=fc(q,h,A,s);if(c)p.set(X,base-h,c)}}
  for(let Y=OY;Y<OY+W;Y++)for(let X=OX-W;X<OX+W;X++){const[u,v]=unIso(X+.5,Y+.5);if(u<0||v<0||u>=N||v>=N)continue;let c=fl(u,v,X,Y,bo);const sh=Math.min(u*1.6,v*2.4+.2);if(sh<bay(X,Y)*1.3){const[r,g,bb]=un(c);c=rgb(r*.62,g*.52,bb*.74)}p.set(X,Y,c)}
  // Sockel
  const D={hafen:ramp(276,.2,.42),duene:ramp(24,.5,.54),bahn:ramp(256,.3,.26)}[b];
  for(let q=0;q<W;q++)for(const L of[1,0]){const X=L?OX-W+q:OX+W-1-q,t=OY+W/2+(q>>1);for(let h=0;h<34;h++){const d=1-h/34;if(h>14&&d<bay(X,h)*.8)continue;let c;if(h<2)c=D[L?5:4];else if(b==='duene'){const z=Math.sin(q/14+h/3)*1.5+h;c=D[(Math.floor(z/4)%3)+(L?1:0)+1]}else{const r=Math.floor(h/6);c=h%6===2||(q+(r%2)*7)%14===0?D[1]:D[L?3:2];if(b==='hafen'&&h>14&&noise(q/5,h/4,2)>.55)c=ramp(150,.4,.36)[L?3:2]}p.set(X,t+h,c)}}
  return p}
export function tileMask(){const p=new Pix(32,16);for(let y=0;y<16;y++)for(let x=0;x<32;x++)if(Math.abs(x+.5-16)/16+Math.abs(y+.5-8)/8<=1)p.set(x,y,0xffffffff);return p}

// ---------- Requisiten ----------
const PW=72,PH=96,PX=36,PY=80;export const PROP={w:PW,h:PH,ox:PX,oy:PY};
const cr=(u,v)=>[(u-v)*16,(u+v)*8];
function box(R,eu,ev,h,C,o={}){const z=o.z||0,x=o.x||0,y=o.y||0,k=(u,v,q)=>{const[a,b]=cr(u,v);return[a+x,b+y-z-q]};
  R.poly([k(-eu,ev,0),k(eu,ev,0),k(eu,ev,h),k(-eu,ev,h)],C,{flat:o.fl??3,pat:o.pl});R.poly([k(eu,ev,0),k(eu,-ev,0),k(eu,-ev,h),k(eu,ev,h)],C,{flat:o.fr??2,pat:o.pr||o.pl});R.poly([k(-eu,ev,h),k(eu,ev,h),k(eu,-ev,h),k(-eu,-ev,h)],o.T||C,{flat:o.ft??4,pat:o.pt})}
const wood=ramp(26,.5,.5),metal=ramp(220,.16,.56),gold=ramp(44,.75,.56),stone=ramp(36,.2,.7),red=ramp(354,.7,.5),dark=ramp(262,.3,.26);
const slat=(h,q,x,y)=>y%5===0?dark:undefined;
export const PROPS={
  kiste(R){box(R,.34,.34,16,wood,{pl:(h,q,x,y)=>y%5===0?ramp(26,.5,.3):undefined});R.line(-9,1,0,-11,wood[1],1)},
  koffer(R){box(R,.36,.2,13,ramp(12,.5,.42),{pl:(h,q)=>Math.abs(Math.abs(q)-.5)<.1?gold:undefined});R.poly([[-4,-9],[2,-6],[2,-4],[-4,-7]],gold,{l:.6})},
  fass(R){R.cap(0,-2,0,-17,8,8,red,{box:1,pat:h=>Math.abs(h-.25)<.07||Math.abs(h-.78)<.07?gold:Math.abs(h-.5)<.12?ramp(48,.9,.6):undefined});R.ell(0,-17,8,3.6,red,{flat:4});R.ell(0,-17,5.5,2.2,red,{flat:2});R.ell(0,-1.6,8,3.4,red,{flat:2,noedge:1});R.poly(starPts(-1,-9.5,3.4,4),dark,{flat:0})},
  laterne(R){R.ell(0,0,5,2.6,metal);R.cap(0,0,0,-44,1.6,1.2,dark);R.cap(0,-40,9,-46,1,1,dark);R.poly([[5,-46],[13,-46],[11,-37],[7,-37]],ramp(46,1,.72),{flat:4});R.poly([[4,-46],[14,-46],[9,-50]],dark,{l:.4})},
  stall(R){box(R,.42,.42,10,wood,{pl:slat});for(let i=0;i<9;i++)R.ell(-9+(i%5)*4.4,-13-(i%3)*1.6,2.3,2.1,ramp([18,120,350,50][i%4],.75,.52));const C=ramp(346,.7,.55),D=ramp(44,.4,.9);for(const[x,y]of[[-13,1],[13,1],[0,8]])R.cap(x,y-4,x,y-34,.9,.9,wood);for(let i=0;i<7;i++){const x=-15+i*4.4,n=x+4.4,f=q=>-31+Math.abs(q)*-.0+(8-Math.abs(q)*.5);R.poly([[x,f(x)-8],[n,f(n)-8],[n,f(n)+2],[x,f(x)+2]],i%2?C:D,{l:x<0?.45:.05,noedge:1})}R.poly([[-16,-31],[0,-39],[16,-31],[0,-23]],C,{l:.7})},
  statue(R){box(R,.34,.34,11,stone);R.cap(-2.5,-11,-2,-24,2.6,2.4,stone);R.cap(3,-11,2,-24,2.6,2.4,stone);R.cap(0,-24,0,-33,4,6,stone);R.cap(-5.5,-35,-9,-27,2.2,1.8,stone);R.cap(-9,-27,-4,-24,1.8,1.6,stone);R.cap(5.5,-35,10,-44,2.2,1.8,stone);R.cap(10,-44,6,-52,1.8,1.6,stone);R.ell(0,-41,3,3.6,stone)},
  poller(R){for(const[x,y]of[[-8,0],[8,0]]){R.cap(x,y,x,y-10,3.6,3,metal);R.ell(x,y-11,4.6,2.8,metal)}for(let i=0;i<9;i++)R.px(-7+i*1.8,-8+Math.sin(i/8*3.14)*5,wood[i%2?4:2],1.6,1.6)},
  kisten(R){box(R,.42,.42,15,wood,{pl:slat});box(R,.3,.3,13,ramp(38,.5,.52),{z:15,x:-2,pl:slat});R.poly([[-12,-22],[2,-29],[5,-24],[-8,-17]],ramp(180,.4,.5),{l:.6})},
  saeule(R){box(R,.4,.4,5,stone);R.cap(0,-4,0,-46,7.4,6.4,stone,{box:1,pat:(h,q)=>Math.floor((q+1)*4)%2?ramp(32,.3,.6):undefined});R.poly([[-7,-46],[-4,-52],[0,-47],[3,-54],[7,-46],[0,-43]],stone,{l:.6})},
  kaktus(R){const G=ramp(158,.42,.4),q={pat:(h,s)=>Math.abs(Math.abs(s)-.4)<.12?ramp(158,.42,.3):undefined};R.cap(0,0,0,-36,5.6,4.8,G,q);R.cap(-5,-15,-12,-17,2.6,2.6,G);R.cap(-12,-17,-12,-28,2.8,2.4,G,{noedge:1});R.cap(5,-20,11,-22,2.4,2.4,G);R.cap(11,-22,11,-31,2.5,2.2,G,{noedge:1});R.ell(0,-41,2.6,2,ramp(330,.8,.62));R.ell(-12,-31,1.8,1.5,ramp(330,.8,.62))},
  fels(R){const C=ramp(14,.42,.52);R.poly([[-14,0],[-11,-14],[-3,-22],[1,-6],[0,5]],C,{l:.5});R.poly([[-3,-22],[7,-17],[13,-4],[8,4],[0,5],[1,-6]],C,{l:0});R.poly([[-3,-22],[7,-17],[1,-9]],C,{l:.8})},
  wrack(R){const C=ramp(186,.42,.46);box(R,.46,.28,8,C,{z:3});box(R,.24,.25,8,ramp(260,.25,.34),{z:11,T:C,x:-2,y:-1});for(const[x,y]of[[-8,3],[4,6],[13,0]])R.ell(x,y-2,3,3.6,dark);R.px(6,-4,hsl(50,.9,.7),2,2);R.px(12,-7,hsl(20,.6,.4),3,2)},
  zapf(R){box(R,.26,.2,26,red,{pl:(h,q)=>h>.12&&h<.4&&Math.abs(q)<.65?ramp(44,.3,.9):undefined});R.cap(7,-14,10,-4,.9,.9,dark);R.ell(0,-33,6,6,ramp(44,.4,.9));R.poly(starPts(0,-33,4.4,5),red,{l:.5})},
  automat(R){box(R,.32,.28,34,ramp(338,.65,.46),{pl:(h,q,x,y)=>h>.1&&h<.62&&Math.abs(q)<.72?(y%5<2?dark:[ramp(180,.8,.62),ramp(50,.9,.62),ramp(120,.6,.55)][(x>>1)%3]):undefined,pr:()=>undefined})},
  pfeiler(R){const C=ramp(284,.34,.36);box(R,.36,.36,6,C);box(R,.26,.26,46,C,{z:6,pl:(h,q,x,y)=>Math.abs(q)<.2?ramp(320,.9,.62):undefined});box(R,.36,.36,5,gold,{z:52})},
  bank(R){const C=ramp(168,.44,.4);box(R,.46,.16,4,C,{z:6});for(const x of[-9,5])R.cap(x,x*.5+3,x,x*.5-5,1.2,1.2,dark);R.poly([[-10,-12],[5,-5],[5,-17],[-10,-24]],C,{l:.4,pat:(h,q,x,y)=>y%4===0?dark:undefined})},
  neon(R){R.ell(0,0,5,2.6,dark);R.cap(0,0,0,-30,1.5,1.2,metal);const G=[0,0,0,0,0,0].map((_,i)=>hsl(172,1,.5+i*.08));R.ell(0,-37,10,9,dark);R.ell(0,-37,8.4,7.5,G,{hole:.76,noedge:1});R.poly([[-2,-42],[4,-37],[-2,-32]],G,{flat:4})},
  uhr(R){R.ell(0,0,6,3,dark);R.cap(0,0,0,-36,2,1.6,dark,{pat:h=>Math.floor(h*8)%4===0?gold:undefined});R.ell(0,-43,9.5,9.5,gold);R.ell(0,-43,7.6,7.6,ramp(44,.3,.92),{flat:4});for(let i=0;i<12;i++)R.px(Math.sin(i*.5236)*6,-43-Math.cos(i*.5236)*6,INK);R.line(0,-43,0,-48,INK,1);R.line(0,-43,3.6,-41,INK,1)},
  truhe(R,o){const C=ramp(284,.45,.42);box(R,.34,.24,9,C,{pl:(h,q)=>Math.abs(Math.abs(q)-.55)<.1?gold:undefined});if(o)R.poly([[-10,-16],[5,-9],[9,-24],[-6,-31]],C,{l:.5});else box(R,.34,.24,4,C,{z:9,pl:()=>undefined});R.px(-1,-7,gold[5],3,4);if(!o)for(const[x,y]of[[8,-20],[-9,-16]])R.poly(starPts(x,y,2.4,4),gold,{flat:5})},
  telefon(R){const C=ramp(352,.72,.48);box(R,.34,.34,40,C,{pl:(h,q,x,y)=>h>.14&&h<.84&&Math.abs(q)<.74?(Math.abs(q)<.06||y%10===0?C:ramp(186,.5,.62)):undefined});box(R,.38,.38,4,C,{z:40});R.px(0,-24,INK,3,6)},
  spiegel(R){R.ell(0,1,8,3,dark);R.ell(0,-22,11,19,gold);R.ell(0,-22,8.6,16.4,ramp(196,.45,.68),{pat:(h,q)=>Math.abs(h-q*.4-.42)<.09?ramp(196,.3,.92):undefined});R.poly(starPts(0,-42,4.6,5),gold,{l:.6})},
  grammophon(R){box(R,.26,.26,13,wood,{pl:(h,q)=>h>.3&&h<.8&&Math.abs(q)<.6?ramp(26,.5,.32):undefined});R.ell(0,-14,7,3.4,dark);R.cap(2,-15,5,-24,1.2,1.8,gold);R.cap(5,-24,-3,-31,1.8,7,gold);R.ell(-5,-33,7.4,6.6,gold,{flat:2,rot:.7});R.ell(-5,-33,4,3.6,dark,{flat:1,rot:.7,noedge:1})},
  brunnen(R){R.ell(0,-1,14,7,stone,{flat:2});R.cap(0,-1,0,-7,13,13,stone,{box:1,pat:(h,q,x,y)=>y%4===0||(x+(y>>2)*3)%7===0?ramp(36,.2,.5):undefined});R.ell(0,-8,13,6,stone,{flat:4});R.ell(0,-8,10,4.4,ramp(196,.6,.4),{flat:2,noedge:1});R.px(-3,-9,rgb(255,255,255),3,1);R.cap(-11,-8,-11,-28,1.2,1.2,wood);R.cap(11,-8,11,-28,1.2,1.2,wood);R.poly([[-14,-27],[0,-37],[14,-27]],ramp(12,.6,.46),{l:.4})},
  katze(R){const C=ramp(266,.3,.24);box(R,.24,.24,9,stone);R.cap(-1,-12,1,-18,4.4,3.2,C);R.ell(2.4,-22,3.6,3.3,C);R.poly([[0,-24],[.4,-28.5],[2.4,-25]],C,{l:.4});R.poly([[3,-25],[5.4,-28.5],[5.6,-23.6]],C,{l:.1});R.cap(-4,-10,-10,-14,1.5,1.1,C);R.cap(-10,-14,-9,-20,1.1,.8,C);R.px(2,-22,hsl(60,1,.65));R.px(4.4,-22,hsl(60,1,.65))},
  altar(R){box(R,.42,.42,6,stone);box(R,.3,.3,9,stone,{z:6});const G=[0,0,0,0,0,0].map((_,i)=>hsl(300,.9,.4+i*.1));R.poly([[-4,-22],[0,-38],[5,-24],[0,-16]],G,{l:.4});R.poly([[0,-38],[5,-24],[0,-16]],G,{l:-.1});for(const x of[-9,9]){R.cap(x,-6,x,-12,1.3,1.3,ramp(44,.3,.9));R.px(x,-14,hsl(40,1,.65),1.4,2.4)}},
  ausgang(R){const G=ramp(48,.95,.6);R.cap(0,0,0,-24,1.4,1.4,wood);R.poly([[-10,-33],[8,-33],[14,-27],[8,-21],[-10,-21]],G,{l:.5});R.poly([[-5,-29],[3,-29],[3,-31],[8,-27],[3,-23],[3,-25],[-5,-25]],dark,{flat:0})},
  bett(R){box(R,.4,.4,3,ramp(352,.5,.46),{pt:(h,q,x,y)=>(x+y)%8<4?ramp(44,.4,.86):undefined});R.cap(3,-4,3,-10,3,3.6,metal);R.ell(3,-11,3.6,1.6,dark);R.cap(-6,-4,-6,-9,1.6,1.8,ramp(44,.4,.9));for(let i=0;i<3;i++)R.ell(-6+i,-13-i*3,1.5-i*.3,1.4,ramp(40,.1,.95),{noedge:1})},
};
const pc=new Map();
export function propCanvas(k,v=0){const key=k+v;let c=pc.get(key);if(!c){const R=new Raster(PW,PH,PX,PY,1);PROPS[k](R,v);c=R.finish().canvas();pc.set(key,c)}return c}
export const LIGHT={laterne:[9,-41,46,20],neon:[0,-37,172,24],automat:[-6,-22,340,18],altar:[0,-26,300,20],uhr:[0,-43,46,16],pfeiler:[0,-28,320,18]};

// ---------- Kartenaufbau ----------
const reach=(bl,s)=>{const d=new Int16Array(N*N).fill(-1),q=[s];d[s[1]*N+s[0]]=0;while(q.length){const[x,y]=q.shift();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=N||Y>=N||d[Y*N+X]>=0||bl[Y*N+X])continue;d[Y*N+X]=d[y*N+x]+1;q.push([X,Y])}}return d};
export function makeMap(seed,biome,kind,pois,exits){const r=rng(seed),B=BIOMES[biome];
  for(let tr=0;tr<200;tr++){const bl=new Uint8Array(N*N),occ=new Set(),m={seed,biome,kind,props:[],pois:[],exits:[],start:[0,r.i(5,7)],foe:null};const key=(x,y)=>y*N+x;occ.add(key(...m.start));
    const free=(x0,x1,y0,y1,gap=1)=>{for(let i=0;i<60;i++){const x=r.i(x0,x1),y=r.i(y0,y1);let ok=!occ.has(key(x,y))&&Math.abs(x-m.start[0])+Math.abs(y-m.start[1])>1;if(gap)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(m.pois.concat(m.foe?[m.foe]:[]).some(p=>p.x===x+a&&p.y===y+b))ok=false;if(ok)return[x,y]}return null};
    const ex=exits.length===1?[[8,3]]:exits.length===2?[[8,1],[8,5]]:[];ex.forEach((e,i)=>{m.exits.push({x:e[0],y:e[1],to:exits[i]});occ.add(key(...e))});
    if(kind!=='ruhe'){const f=kind==='boss'?[6,4]:free(5,7,2,6);if(!f)continue;m.foe={x:f[0],y:f[1]};occ.add(key(...f))}
    let bad=false;pois.forEach((p,i)=>{const z=[[1,4,0,3],[2,5,5,8],[4,7,0,2],[3,6,7,8]][i%4],f=free(...z);if(!f){bad=true;return}m.pois.push({x:f[0],y:f[1],...p});occ.add(key(...f));bl[key(...f)]=1});if(bad)continue;
    const nP=kind==='boss'?4:r.i(5,7),nS=kind==='boss'?4:r.i(3,5);let last='';
    for(let i=0;i<nP+nS;i++){const f=free(1,7,0,8,1);if(!f)continue;const soft=i>=nP;let k=r.pick(soft?B.soft:B.props);if(k===last)k=r.pick(soft?B.soft:B.props);last=k;m.props.push({x:f[0],y:f[1],k,soft});occ.add(key(...f));bl[key(...f)]=1}
    const d=reach(bl,m.start);let open=0;for(let i=0;i<N*N;i++)if(d[i]>=0)open++;const adj=p=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const X=p.x+a,Y=p.y+b;return X>=0&&Y>=0&&X<N&&Y<N&&d[Y*N+X]>=0});
    if(open<56-m.pois.length||!m.pois.every(adj)||(m.foe&&d[key(m.foe.x,m.foe.y)]<0)||!m.exits.every(e=>d[key(e.x,e.y)]>=0))continue;return m}
  throw new Error('Map')}
