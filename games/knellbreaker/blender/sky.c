// Ray-marched cloud sea at golden hour, written as an equirectangular float panorama.
// gcc -O3 -march=native -ffast-math -fopenmp sky.c -o sky -lm && ./sky 3072 1536 out.f32
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#define N 128
typedef struct{float x,y,z;}v3; static float vol[N][N][N],bil[N][N][N];
static inline v3 V(float a,float b,float c){v3 r={a,b,c};return r;} static inline v3 add(v3 a,v3 b){return V(a.x+b.x,a.y+b.y,a.z+b.z);} static inline v3 mul(v3 a,float s){return V(a.x*s,a.y*s,a.z*s);} static inline float dot(v3 a,v3 b){return a.x*b.x+a.y*b.y+a.z*b.z;} static inline v3 nrm(v3 a){return mul(a,1/sqrtf(dot(a,a)));} static inline v3 mix(v3 a,v3 b,float t){return add(mul(a,1-t),mul(b,t));}
static inline float cl(float x){return x<0?0:x>1?1:x;} static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a));return x*x*(3-2*x);}
static unsigned h3(int x,int y,int z,int s){unsigned n=x*374761393u+y*668265263u+z*2147483647u+s*974634777u;n=(n^(n>>13))*1274126177u;n^=n>>16;n*=2654435761u;return n^(n>>15);}
static float worley(float x,float y,float z,int p,int s){int xi=floorf(x),yi=floorf(y),zi=floorf(z);float d=9;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){int a=xi+i,b=yi+j,c=zi+k;unsigned h=h3((a%p+p)%p,(b%p+p)%p,(c%p+p)%p,s);float fx=a+(h&1023)/1023.f-x,fy=b+((h>>10)&1023)/1023.f-y,fz=c+((h>>20)&1023)/1023.f-z,q=fx*fx+fy*fy+fz*fz;if(q<d)d=q;}return sqrtf(d);}
static float vn(float x,float y,float z,int p,int s){int xi=floorf(x),yi=floorf(y),zi=floorf(z);float f=x-xi,g=y-yi,h=z-zi;f=f*f*(3-2*f);g=g*g*(3-2*g);h=h*h*(3-2*h);float r=0;for(int i=0;i<8;i++){int a=i&1,b=i>>1&1,c=i>>2;r+=(h3((xi+a)%p,(yi+b)%p,(zi+c)%p,s)&65535)/65535.f*(a?f:1-f)*(b?g:1-g)*(c?h:1-h);}return r;}
static float smp(float t[N][N][N],float x,float y,float z){x-=floorf(x);y-=floorf(y);z-=floorf(z);x*=N;y*=N;z*=N;int a=(int)x&(N-1),b=(int)y&(N-1),c=(int)z&(N-1),A=(a+1)&(N-1),B=(b+1)&(N-1),C=(c+1)&(N-1);float f=x-(int)x,g=y-(int)y,h=z-(int)z;
 float p=t[a][b][c]*(1-f)+t[A][b][c]*f,q=t[a][B][c]*(1-f)+t[A][B][c]*f,r=t[a][b][C]*(1-f)+t[A][b][C]*f,s=t[a][B][C]*(1-f)+t[A][B][C]*f;return (p*(1-g)+q*g)*(1-h)+(r*(1-g)+s*g)*h;}
static v3 sun;
typedef struct{float x,y,z,r;}ball; static ball B[512]; static int nB=0;
typedef struct{int n,i[96];float near;}hits; // puffs a ray can touch
static void puffs(void){srand(41);
  #define RF(a,b) ((a)+((b)-(a))*(rand()/(float)RAND_MAX))
  for(int c=0;c<21;c++){float az=c/21.f*6.2832f+RF(-.11,.11),d=RF(620,1750),s=RF(.55,1.25)*(d/1000)*(c%4==0?1.35f:1);float cx=sinf(az)*d,cz=-cosf(az)*d;int n=9+rand()%9;for(int k=0;k<n&&nB<500;k++){float h=k/(float)n,R=s*(150-92*h)*RF(.75,1.2),q=RF(0,6.28),sp=s*(215*(1-h*.85f))*RF(.2,1);B[nB++]=(ball){cx+cosf(q)*sp,-60+s*h*430*RF(.8,1.1),cz+sinf(q)*sp,R};}}}
static float dens(v3 p,int lod,const hits*H){
  float r=sqrtf(p.x*p.x+p.z*p.z),big=smp(vol,p.x/900+.31,.17,p.z/900+.6),mid=smp(vol,p.x/260,.62,p.z/260);
  float sea=-78+34*(mid-.5f)*2+30*(big-.5f)*2,d=(sea-p.y)/24,m=-9;
  for(int k=0;k<H->n;k++){const ball*b=&B[H->i[k]];float x=p.x-b->x,y=(p.y-b->y)*(p.y<b->y?1.5f:1.f),z=p.z-b->z,q=(1-sqrtf(x*x+y*y+z*z)/b->r)*2.6f;if(q>m)m=q;}
  float tw=ss(-.9f,.2f,m); if(m>d)d=m; if(d<-1.f)return 0; float s1=1+1.5f*tw; float b=smp(bil,p.x/(210*s1),p.y/(170*s1),p.z/(210*s1)); d+=(b-.55f)*(1.35f+.75f*tw); if(d<-.4f)return 0;
  d-=(1-smp(bil,p.x/(58*s1),p.y/(52*s1),p.z/(58*s1)))*.46f*cl(1.3f-d); if(lod==0&&d<.8f)d-=(1-smp(bil,p.x/(19*s1),p.y/(17*s1),p.z/(19*s1)))*.20f; return cl(d*1.6f)*.055f;}
static void cull(v3 o,v3 d,hits*H){H->n=0;for(int i=0;i<nB&&H->n<96;i++){v3 c=V(B[i].x-o.x,B[i].y-o.y,B[i].z-o.z);float t=dot(c,d);if(t<-B[i].r)continue;float q=dot(c,c)-t*t,R=B[i].r*1.5f;if(q<R*R)H->i[H->n++]=i;}}
static v3 skyc(v3 d){float y=d.y,s=cl(dot(d,sun)),h=ss(-.12f,.62f,y);v3 zen=V(.055,.130,.36),midc=V(.30,.36,.60),hor=V(1.05,.52,.30);v3 c=mix(mix(hor,midc,ss(.0,.22,y+.03f*s)),zen,h);float a=.5f+.5f*(d.x*sun.x+d.z*sun.z)/sqrtf((d.x*d.x+d.z*d.z+1e-6f)*(sun.x*sun.x+sun.z*sun.z));c=mix(c,add(mul(c,.62),V(.20,.12,.22)),(1-a)*.55f*(1-h));
  c=add(c,mul(V(1.3,.60,.22),powf(s,6)*.42f));c=add(c,mul(V(2.6,1.7,.9),powf(s,70)*.9f));return c;}
int main(int c,char**v){puffs();int W=atoi(v[1]),H=atoi(v[2]);sun=nrm(V(-.66,.335,.52));
  #pragma omp parallel for
  for(int i=0;i<N;i++)for(int j=0;j<N;j++)for(int k=0;k<N;k++){float x=i/(float)N,y=j/(float)N,z=k/(float)N,s=0,a=.5,t=0;for(int o=0,p=4;o<4;o++,p*=2){s+=a*vn(x*p,y*p,z*p,p,o);t+=a;a*=.5;}vol[i][j][k]=cl((s/t-.5f)*1.7f+.5f);s=0;a=.6;t=0;for(int o=0,p=4;o<3;o++,p*=2){s+=a*(1-worley(x*p,y*p,z*p,p,o+9)*1.05f);t+=a;a*=.45;}bil[i][j][k]=cl(s/t*1.25f);}
  float*o=malloc(W*H*12);
  #pragma omp parallel for schedule(dynamic,8)
  for(int j=0;j<H;j++)for(int i=0;i<W;i++){float th=(j+.5f)/H*M_PI,ph=((i+.5f)/W-.5f)*2*M_PI;v3 d=V(sinf(ph)*sinf(th),cosf(th),-cosf(ph)*sinf(th));v3 S=skyc(d),col=V(0,0,0);hits H1;cull(V(0,0,0),d,&H1);float T=1,t=20+30*((h3(i,j,1,3)&255)/255.f)*.3f,mu=dot(d,sun),ph1=.55f+.45f*mu*mu+1.6f*powf(cl(mu),14);
    if(d.y<.62f)for(int k=0;k<220&&T>.01f&&t<9000;k++){v3 p=mul(d,t);float st=fmaxf(4,t*.017f);if(d.y>0&&p.y>700)break;if(d.y>=-.02f&&p.y<-150)break;if(p.y<-260)break;float q=dens(p,t>900,&H1);if(q>.0008f){float od=0,ls=8;v3 l=p;hits H2;cull(p,sun,&H2);for(int m=0;m<6;m++){l=add(l,mul(sun,ls));od+=dens(l,1,&H2)*ls;ls*=1.9f;}float be=exp(-od*1.0f)*.78f+exp(-od*.20f)*.15f,pw=1-exp(-q*60);float hy=ss(-120,160,p.y);
        v3 lit=mul(V(2.05,1.16,.62),be*ph1*(.30f+.70f*pw)),amb=mix(V(.17,.135,.27),V(.27,.29,.50),hy);v3 cc=add(lit,mul(amb,.52f));float fog=1-exp(-t/4200);v3 hz=skyc(nrm(V(d.x,.035f,d.z)));cc=mix(cc,mul(hz,.92f),fog);float a=1-exp(-q*st);col=add(col,mul(cc,a*T));T*=1-a;st=fmaxf(3,st*.6f);}t+=st;}
    // thin high cirrus
    if(d.y>.02f){float u=d.x/(d.y+.12f),w=d.z/(d.y+.12f),n=smp(vol,u*.10+w*.03,.3,w*.26)*.6f+smp(vol,u*.27,.7,w*.75)*.4f,a=ss(.52,.86,n)*ss(.03,.3,d.y)*.55f;S=mix(S,V(1.05,.60,.46),a);}
    else if(T>.01f){S=mix(S,mul(skyc(nrm(V(d.x,.03f,d.z))),.8f),1);}
    col=add(col,mul(S,T));float*q=o+(j*W+i)*3;q[0]=col.x;q[1]=col.y;q[2]=col.z;}
  FILE*f=fopen(v[3],"wb");fwrite(o,12,W*H,f);fclose(f);return 0;}
