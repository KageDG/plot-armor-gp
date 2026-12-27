// Pixel-Puffer und Rasterizer: Formen mit Licht, Tonstufen, Umriss und Schraffur
export const rgb=(r,g,b,a=255)=>((a<<24|b<<16|g<<8|r)>>>0);
export const un=c=>[c&255,c>>>8&255,c>>>16&255];
export function hsl(h,s,l){h=((h%360)+360)%360;s=Math.min(1,Math.max(0,s));l=Math.min(1,Math.max(0,l));
  const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>Math.round(255*(l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1))));return rgb(f(0),f(8),f(4))}
export const css=c=>{const[r,g,b]=un(c);return`rgb(${r},${g},${b})`};
const toward=(h,t,m)=>{let d=((t-h+540)%360)-180;return h+Math.max(-m,Math.min(m,d))};
// 6 Tonstufen: Umriss, tiefer Schatten, Schatten, Grundton, Licht, Glanz. Schatten kippen ins Violette, Licht ins Gelbe
const rc=new Map();
export function ramp(h,s,l=.55){const key=(h|0)+'_'+s.toFixed(2)+'_'+l.toFixed(2);let r=rc.get(key);if(r)return r;
  r=[hsl(toward(h,268,46),s*.75+.12,.09),hsl(toward(h,268,34),s*.9,l*.36),hsl(toward(h,268,18),s,l*.62),hsl(h,s,l),hsl(toward(h,55,14),s*1.02,l+(1-l)*.38),hsl(toward(h,55,24),s*.9,l+(1-l)*.78)];
  if(rc.size>4000)rc.clear();rc.set(key,r);return r}
export class Pix{
  constructor(w,h){this.w=w;this.h=h;this.d=new Uint32Array(w*h)}
  set(x,y,c){x|=0;y|=0;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c}
  get(x,y){x|=0;y|=0;return x>=0&&y>=0&&x<this.w&&y<this.h?this.d[y*this.w+x]:0}
  rect(x,y,w,h,c){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)this.set(i,j,c)}
  line(x0,y0,x1,y1,c){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(;;){this.set(x0,y0,c);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}
  ell(cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry;if(a*a+b*b<=1)this.set(x,y,typeof c==='function'?c(a,b,x,y):c)}}
  poly(p,c){let y0=1e9,y1=-1e9,x0=1e9,x1=-1e9;for(const[a,b]of p){y0=Math.min(y0,b);y1=Math.max(y1,b);x0=Math.min(x0,a);x1=Math.max(x1,a)}
    for(let y=Math.floor(y0);y<=y1;y++)for(let x=Math.floor(x0);x<=x1;x++)if(inside(p,x+.5,y+.5))this.set(x,y,typeof c==='function'?c(x,y):c)}
  blit(q,dx,dy,flip){for(let y=0;y<q.h;y++)for(let x=0;x<q.w;x++){const c=q.d[y*q.w+x];if(c)this.set(dx+(flip?q.w-1-x:x),dy+y,c)}}
  outline(c){const s=this.d.slice(),w=this.w,h=this.h;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!s[y*w+x]&&((x&&s[y*w+x-1])||(x<w-1&&s[y*w+x+1])||(y&&s[y*w+x-w])||(y<h-1&&s[y*w+x+w])))this.d[y*w+x]=c;return this}
  canvas(cv){cv=cv||document.createElement('canvas');if(cv.width!==this.w||cv.height!==this.h){cv.width=this.w;cv.height=this.h}
    cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(this.d.buffer),this.w,this.h),0,0);return cv}
}
export function inside(p,x,y){let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r}
const tone=l=>l>.93?5:l>.62?4:l>.22?3:l>-.22?2:1;
export class Raster{
  constructor(w,h,ox,oy,S=1,flip=1){this.p=new Pix(w,h);this.id=new Uint16Array(w*h);this.w=w;this.h=h;this.ox=ox;this.oy=oy;this.S=S;this.flip=flip;this.n=0;this.rs=[null];this.edge=[0];this.alpha=1}
  reset(flip=1){this.p.d.fill(0);this.id.fill(0);this.n=0;this.rs.length=1;this.edge.length=1;this.flip=flip}
  X(x){return this.ox+x*this.S*this.flip} Y(y){return this.oy+y*this.S}
  begin(R,o){this.n++;this.rs[this.n]=R;this.edge[this.n]=o&&o.noedge?0:1;return this.n}
  put(x,y,l,R,o,h,s){const i=y*this.w+x;let r=R;if(o&&o.pat){const q=o.pat(h,s*this.flip,x,y);if(q===null)return;if(q)r=q}
    let k=o&&o.flat!==undefined?o.flat:tone(l+(o&&o.b||0));
    if(this.S>1.7&&k===2&&((x+y)&3)===0)k=1;                    // Schraffur im Schatten, nur in groß
    this.p.d[i]=r[k];this.id[i]=this.n;if(r!==R)this.rs[this.n]=this.rs[this.n]}
  cap(x1,y1,x2,y2,r1,r2,R,o){const S=this.S;x1=this.X(x1);x2=this.X(x2);y1=this.Y(y1);y2=this.Y(y2);r1*=S;r2*=S;this.begin(R,o);
    const m=Math.max(r1,r2),dx=x2-x1,dy=y2-y1,L=dx*dx+dy*dy||1e-6,ln=Math.sqrt(L),box=o&&o.box;
    const xa=Math.max(0,Math.floor(Math.min(x1,x2)-m)),xb=Math.min(this.w-1,Math.ceil(Math.max(x1,x2)+m)),ya=Math.max(0,Math.floor(Math.min(y1,y2)-m)),yb=Math.min(this.h-1,Math.ceil(Math.max(y1,y2)+m));
    for(let y=ya;y<=yb;y++)for(let x=xa;x<=xb;x++){const px=x+.5-x1,py=y+.5-y1;let h=(px*dx+py*dy)/L;if(box&&(h<0||h>1))continue;h=h<0?0:h>1?1:h;const r=r1+(r2-r1)*h;if(r<.3)continue;
      const qx=px-dx*h,qy=py-dy*h,d2=qx*qx+qy*qy;if(d2>r*r)continue;const s=(px*dy-py*dx)/ln/r;let nx=qx/r,ny=qy/r;if(box){const f=s<-.25?-.8:s>.35?.85:0;nx=dy/ln*f;ny=-dx/ln*f}
      const nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny));this.put(x,y,-.5*nx-.62*ny+.6*nz,R,o,h,s)}}
  ell(cx,cy,rx,ry,R,o){cx=this.X(cx);cy=this.Y(cy);rx*=this.S;ry*=this.S;if(rx<.4||ry<.4)return;this.begin(R,o);const a=(o&&o.rot||0)*this.flip,c=Math.cos(a),s=Math.sin(a),m=Math.max(rx,ry),hole=o&&o.hole||0;
    for(let y=Math.max(0,Math.floor(cy-m));y<=Math.min(this.h-1,cy+m);y++)for(let x=Math.max(0,Math.floor(cx-m));x<=Math.min(this.w-1,cx+m);x++){const px=x+.5-cx,py=y+.5-cy,u=(px*c+py*s)/rx,v=(-px*s+py*c)/ry,q=u*u+v*v;if(q>1||q<hole*hole)continue;
      const nx=u*c-v*s,ny=u*s+v*c;this.put(x,y,-.5*nx-.62*ny+.6*Math.sqrt(1-q),R,o,v*.5+.5,u*this.flip)}}
  poly(pts,R,o){const p=pts.map(([x,y])=>[this.X(x),this.Y(y)]);this.begin(R,o);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[a,b]of p){x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
    const cx=(x0+x1)/2,cy=(y0+y1)/2,hw=(x1-x0)/2||1,hh=(y1-y0)/2||1,l=o&&o.l;
    for(let y=Math.max(0,Math.floor(y0));y<=Math.min(this.h-1,y1);y++)for(let x=Math.max(0,Math.floor(x0));x<=Math.min(this.w-1,x1);x++)if(inside(p,x+.5,y+.5)){const u=(x+.5-cx)/hw,v=(y+.5-cy)/hh;this.put(x,y,l!==undefined?l-v*.12:.42-.38*u-.42*v,R,o,v*.5+.5,u*this.flip)}}
  px(x,y,c,w=1,h=1){const s=this.S,W=Math.max(1,Math.round(w*s)),H=Math.max(1,Math.round(h*s)),X=Math.round(this.X(x)-W/2),Y=Math.round(this.Y(y)-H/2);this.n++;this.rs[this.n]=null;this.edge[this.n]=0;
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){const a=X+i,b=Y+j;if(a>=0&&b>=0&&a<this.w&&b<this.h){this.p.d[b*this.w+a]=c;this.id[b*this.w+a]=this.n}}}
  line(x1,y1,x2,y2,c,w=1){const n=Math.ceil(Math.hypot(x2-x1,y2-y1)*this.S)+1;for(let i=0;i<=n;i++)this.px(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,c,w,w)}
  finish(o={}){const{w,h,id}=this,d=this.p.d,src=d.slice();
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,a=id[i];if(!a){continue}
      let m=0;if(x&&id[i-1]>a&&this.edge[id[i-1]])m=1;else if(x<w-1&&id[i+1]>a&&this.edge[id[i+1]])m=1;else if(y&&id[i-w]>a&&this.edge[id[i-w]])m=1;else if(y<h-1&&id[i+w]>a&&this.edge[id[i+w]])m=1;
      if(m&&this.rs[a])d[i]=this.rs[a][1]}
    if(o.rim)for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(id[i]&&(x===w-1||!id[i+1])&&this.rs[id[i]])d[i]=o.rim}
    if(o.out!==null){const c=o.out||rgb(24,10,38);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!id[i]&&((x&&id[i-1])||(x<w-1&&id[i+1])||(y&&id[i-w])||(y<h-1&&id[i+w])))d[i]=c}}
    return this.p}
}
