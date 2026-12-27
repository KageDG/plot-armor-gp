// Reproduzierbarer Zufall
export function rng(seed){
  let a=(typeof seed==='string'?[...seed].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619),2166136261):seed)>>>0;
  const r=()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
  r.i=(lo,hi)=>lo+Math.floor(r()*(hi-lo+1)); r.f=(lo,hi)=>lo+r()*(hi-lo);
  r.pick=a=>a[Math.floor(r()*a.length)]; r.chance=p=>r()<p;
  r.shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  r.weighted=(a,w)=>{const s=a.reduce((n,x)=>n+w(x),0);let v=r()*s;for(const x of a){v-=w(x);if(v<=0)return x}return a[a.length-1]};
  r.state=()=>a; r.set=v=>{a=v>>>0}; return r;
}
export const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
export const hash2=(x,y,s=0)=>{let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(s|0,1274126177);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
