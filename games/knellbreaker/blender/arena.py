# Skybell Court: a floating plaza above the clouds. Geometry, textures and baked golden-hour light.
from kb import *
from foes import bell as foebell
import sys
OUT=os.environ.get('KB_OUT','/tmp/kb'); RNG=np.random.default_rng(11)
CR,CR2,NA,NA2,GO,TE,CO,SL,BZ,VE=[hexc(c) for c in ('#e9dcc6','#cbb79c','#27375e','#17213f','#d8a546','#2f9a98','#d8604a','#4a4f63','#8a5a30','#4c877c')]
SUN=norm(V(-.66,-.52,.335))   # Blender space: x, y=-z, z=y
def marble(x,y,seed=0,s=1.):
    w=fbm(x*.8*s,y*.8*s,4,seed); v=np.abs(fbm(x*.55*s+w*1.6,y*.55*s-w*1.4,5,seed+5)-.5)*2; return w,1-ss(0,.10,v)
# ---------------------------------------------------------------- floor
F=Atlas(2048); F.rect('floor',2048,2048); RF=17.2
def floor_mesh():
    M=Mesh(); rs=np.concatenate([[.0],np.linspace(.15,RF,46)]); k=12; W=8
    for w in range(W):
        a=np.linspace(w,w+1,k+1)/W*2*np.pi; P=np.array([[(math.sin(q)*r,math.cos(q)*r,0) for q in a] for r in rs]); F_=[];U=[]
        for i in range(len(rs)-1):
            for j in range(k):
                q=lambda i,j:(j/k,rs[i]/RF); f=[i*(k+1)+j,i*(k+1)+j+1,(i+1)*(k+1)+j+1,(i+1)*(k+1)+j]; t=[q(i,j),q(i,j+1),q(i+1,j+1),q(i+1,j)]; F_.append(f);U.append(t)
        M.add(P.reshape(-1,3),F_,U,0,[])
    return M
CB=[0,1.05,2.7,3.1,4.9,6.7,8.5,9.4,11.2,13.0,14.8,15.7,17.21]
def paint_floor(U,Vv,P):
    r=Vv*RF; a=U*math.pi/4; s=r*np.minimum(a,math.pi/4-a); x,y=r*np.sin(a),r*np.cos(a); w,ve=marble(x,y,1); w2,ve2=marble(x,y,9,1.7); c=np.zeros(U.shape+(3,),np.float32)+CR; h=np.zeros(U.shape); ro=.34+.22*w; me=np.zeros(U.shape); jo=np.zeros(U.shape)
    for i in range(len(CB)-1):
        a0,b0=CB[i],CB[i+1]; m=(r>=a0)&(r<b0); mid=(a0+b0)/2
        if i in (4-1,4,5,7,8,9):                       # cream courses with staggered tiles
            n=max(2,round(mid*math.pi/4/1.25)); st=.5 if i%2 else 0; t=U*n+st; idx=np.floor(t)%n; fr=(t%1); d=np.minimum(np.minimum(fr,1-fr)*r*math.pi/4/n,np.minimum(r-a0,b0-r)); rnd=_hh(idx,i); j=1-ss(.008,.016,d); col=mixc(CR,CR2,np.clip(.15+.55*rnd+.35*(w-.5),0,1))*(1-.10*ve*(rnd>.3))[...,None]*(.93+.12*rnd)[...,None]; pk=(rnd>.86); col=mixc(col,hexc('#dcae98'),pk*.55); c[m]=col[m]; jo=np.where(m,j,jo); h=np.where(m,ss(.0,.03,d)*2.2+(rnd-.5)*.5,h); ro=np.where(m,ro+.12*(rnd-.5),ro)
        elif i in (2,6,10):                            # navy bands with gold inlay
            col=mixc(NA,NA2,w*1.2)*(1+.35*ve2)[...,None]; q=(r-a0)/(b0-a0); n={2:4,6:8,10:14}[i]; fr=(U*n)%1-.5; al=fr*mid*math.pi/4/n; rr=r-mid; bw=(b0-a0)
            star=np.maximum(np.abs(al)*.35+np.abs(rr),np.abs(al)+np.abs(rr)*.35); g=(star<bw*.20)|((np.abs(np.hypot(al,rr)-bw*.33)<.014))|(np.abs(q-.10)<.03)|(np.abs(q-.90)<.03); c[m]=np.where((g)[...,None],GO,col)[m]; me=np.where(m&g,1.,me); ro=np.where(m,np.where(g,.28,.2+.1*w),ro); h=np.where(m,g*.6,h)
        elif i==0: col=mixc(CO,hexc('#8f2f35'),w); rr=r; g=(np.abs(rr-.93)<.045)|(np.abs(rr-.62)<.02)|((rr<.55)&(rr>.12)&(np.cos(a*16)>.2)); c[m]=np.where(g[...,None],GO,col)[m]; me=np.where(m&g,1.,me); ro=np.where(m,.28,ro); h=np.where(m,g*.8,h)
        elif i==1: # sunburst
            t=(r-a0)/(b0-a0); ray=np.abs(((U*2)%1)-.5)*2; k=ray>t*.98; col=np.where(k[...,None],mixc(GO,hexc('#b27a2c'),w),mixc(TE,hexc('#1d5f6a'),w)); e=np.abs(ray-t)*r*.3<.012; c[m]=np.where(e[...,None],CR,col)[m]; me=np.where(m&k&~e,.95,me); ro=np.where(m,.3,ro); h=np.where(m,k*.7,h)
        elif i==11: col=mixc(SL,hexc('#343849'),w); n=9; fr=(U*n)%1; d=np.minimum(np.minimum(fr,1-fr)*r*math.pi/4/n,np.minimum(r-a0,b0-r)); j=1-ss(.010,.02,d); c[m]=col[m]; jo=np.where(m,j,jo); h=np.where(m,ss(0,.03,d)*2.5,h); ro=np.where(m,.55+.2*w,ro)
    # compass star over the cream tiles: long points on the wedge edges, short ones between
    for ctr,L,wd in ((0,14.3,.78),(1,10.8,.52)):
        an=(np.minimum(a,math.pi/4-a) if ctr==0 else np.abs(a-math.pi/8)); al=r*np.sin(an); rr=r*np.cos(an); hw=wd*np.clip(1-(rr-3.1)/(L-3.1),0,1)*np.clip((rr-2.2)/1.6,0,1); inside=(al<hw)&(rr>3.1)&(rr<L)&~((r>8.5)&(r<9.4)); side=((a<math.pi/8) if ctr==0 else (a>math.pi/8)); A_,B_=(NA,mixc(CR,TE,.0)) if ctr==0 else (TE,CR); col=np.where(side[...,None],mixc(A_,np.asarray(A_)*.6,w),mixc(hexc('#c9b48f'),CR2,w)); e=inside&(al>hw-.03); mid_=inside&(al<.010); c=np.where(inside[...,None],col,c); c=np.where((e)[...,None],GO,c); me=np.where(e,1,np.where(inside,0,me)); ro=np.where(inside,.26+.1*w,ro); jo=np.where(inside,mid_*.7,jo); h=np.where(inside,1.6+e*.5,h)
    dirt=ss(.45,.75,fbm(x*.9,y*.9,5,21)); c=c*(1-.55*jo)[...,None]*(1-.10*dirt)[...,None]; ro=np.clip(ro+.18*dirt+.35*jo,0,1); h=h-jo*2.2+w*.5-ve*.2; return c,h,ro,me*(1-jo)
def _hh(a,b): return noise2(np.asarray(a,float)*7.13+3.1,np.asarray(a,float)*0+b*5.71+1.7,3)
# ---------------------------------------------------------------- tileable stone, rock, trim sheet
S=Atlas(1024); S.rect('stone',1024,1024); K=Atlas(1024); K.rect('rock',1024,1024); T=Atlas(1024)
for q in 'band 1024 128,cap 1024 192,panel 384 384,clothN 192 384,clothC 192 384,gold 64 64,navy 256 256,bronze 256 256,wood 128 256,lamp 64 64'.split(','): n_,w_,h_=q.split(); T.rect(n_,int(w_),int(h_))
def paint_stone(U,V_,P):
    w=fbm(U*4,V_*4,5,2,4,4); q=fbm(U*9,V_*9,5,8,9,9); v=np.abs(fbm(U*3+w*.8,V_*3-w*.8,4,12)-.5)*2; ve=(1-ss(0,.06,v))*.0; row=np.floor(V_*4); fr=(V_*4)%1; n=3; t=(U*n+.5*(row%2))%n; fu=t%1; idx=np.floor(t)+row*7; d=np.minimum(np.minimum(fu,1-fu)/n,np.minimum(fr,1-fr)/4)*2.; rn=_hh(idx,2); j=1-ss(.004,.012,d); pit=ss(.66,.78,fbm(U*40,V_*40,3,31,40,40)); c=mixc(CR*.98,CR2,.2+.5*w+.25*(rn-.5)); c=c*(1-.45*j)[...,None]*(1-.12*pit)[...,None]*(.92+.14*q)[...,None]; return c,ss(0,.02,d)*5+q*2.5-pit*2+(rn-.5)*1.2,np.clip(.62+.25*q,0,1),0*U
def paint_rock(U,V_,P):
    r=1-np.abs(fbm(U*5,V_*3,6,3,5,3)*2-1); q=fbm(U*12,V_*12,5,9,12,12); st=fbm(U*3,V_*14,4,6,3,14); c=mixc(hexc('#8d7a78'),hexc('#4c4457'),ss(.35,.85,st*.6+q*.5)); c=mixc(c,hexc('#c9a893'),ss(.75,.95,r)*.5); return c*(.75+.4*q)[...,None],r*14+q*9+st*10,.9,0*U
def paint_trim():
    fl=lambda col,ro,me,b=.5:(lambda U,V_,P:(col*(.85+.3*fbm(U*8,V_*8))[...,None],fbm(U*14,V_*14)*b,ro+.15*fbm(U*9,V_*9),me+0*U)); T.paint('gold',fl(GO,.26,1.),scale=(.5,.5)); T.paint('navy',lambda U,V_,P:(mixc(NA,NA2,fbm(U*5,V_*5))*(1+.4*marble(U*4,V_*4,3)[1])[...,None],0*U,.25,0*U)); T.paint('wood',lambda U,V_,P:(mixc(hexc('#5b3a2b'),hexc('#2c1a1c'),fbm(U*24,V_*3)),fbm(U*24,V_*3)*3,.7,0*U),scale=(.3,.6)); T.paint('lamp',lambda U,V_,P:(np.broadcast_to(hexc('#ffd9a0'),U.shape+(3,)),0*U,.4,0*U))
    def brz(U,V_,P): f=fbm(U*20,V_*12,5,4); g=ss(.48,.68,fbm(U*7,V_*3,4,6)*.75+f*.3); return mixc(mixc(BZ,BZ*.5,f),VE,g*.8),f*1.2,.35+.4*g,1-.7*g
    T.paint('bronze',brz,scale=(1.5,1.5))
    def bandp(U,V_,P):
        n=16; x=((U*n)%1-.5)*2; y=(V_-.5)*2; w=fbm(U*60,V_*8,4,2); r=np.hypot(x*.9,y*.95); pal=np.abs(np.hypot(x,(y+.35)*.8)-.55)<.09; pt=(np.abs(x)<.09*(1-y))&(y>-.4)&(y<.62); dots=np.hypot((np.abs(x)-.93)*.9,y*.8)<.16; g=(pal&(y<.55))|pt|dots; ed=np.abs(y)>.80; c=np.where(ed[...,None],CR,NA*(.8+.4*w)[...,None]); c=np.where(g[...,None]&~ed[...,None],GO,c); ln=np.abs(np.abs(y)-.80)<.03; c=np.where(ln[...,None],GO,c); return c,(g*5+ed*7+ln*4)*1.,np.where(g|ln,.3,.5),np.where(g|ln,1.,0)
    T.paint('band',bandp,scale=(12,.6))
    def capp(U,V_,P):
        n=8; x=np.abs(((U*n)%1-.5)*2); y=V_; leaf=ss(0,.10,(.92-.55*y**1.5-.0)-x)*(y<.96); rib=np.abs(x)<.05; ve=np.abs(((x*3-y*2.2)%1)-.5)<.08; w=fbm(U*40,V_*8,4,2); c=np.where((leaf>.5)[...,None],GO*(.8+.35*w)[...,None],mixc(CR2,SL,.55)); return c,leaf*14-rib*5*leaf-ve*3*leaf,np.where(leaf>.5,.34,.7),leaf*.95
    T.paint('cap',capp,scale=(2.6,.6))
    def panp(U,V_,P):
        x,y=(U-.5)*2,(V_-.5)*2; r=np.hypot(x,y); a=np.arctan2(y,x); w=marble(U*2,V_*2,5)[0]; ray=(r>.42)&(r<.80)&(np.cos(a*16)>1.6*(r-.42)/.38-.8); ring=(np.abs(r-.40)<.025)|(np.abs(r-.86)<.02); b=(np.abs(x)<.10+.12*ss(.18,-.2,y))&(np.abs(y)<.20)|(np.hypot(x,(y+.24))<.05)|(np.abs(np.hypot(x,(y-.22)*1.)-.05)<.018); ed=np.maximum(np.abs(x),np.abs(y))>.93; g=ray|ring|b|ed; return np.where(g[...,None],GO*(.85+.25*w)[...,None],mixc(NA,NA2,w)),g*8.,np.where(g,.3,.3),g*1.
    T.paint('panel',panp,scale=(2.,2.))
    def cl_(A_,B_):
        def f(U,V_,P): x=np.abs(U-.5)*2; w=fbm(U*5,V_*9,4,3); c=mixc(A_,B_,w); y=V_; r=np.hypot((U-.5),(y-.42)*2.); em=(np.abs(r-.27)<.018)|((r<.23)&(r>.10)&(np.cos(np.arctan2(y-.42,(U-.5)*.5)*8)>.3))|(r<.07); b=(np.abs(x-.86)<.03)|((np.abs(y-.06)<.008)|(np.abs(y-.93)<.008)|(np.abs(y-.95)<.004)); g=em|b; return np.where(g[...,None],GO,c),fbm(U*60,V_*120)*.6+g*1.,.85-.4*g,g*.7
        return f
    T.paint('clothN',cl_(NA,NA2),scale=(1.3,3)); T.paint('clothC',cl_(hexc('#c4473a'),hexc('#8d2432')),scale=(1.3,3))
# ---------------------------------------------------------------- props
ST,TR,RK=0,1,2
X=Mesh()   # stone, trim, rock in one mesh
def sgrid(P,mat=ST,scale=2.,closed=True,flip=False,sharp=None,v0=0,u0=0,capa=False,capb=False,Mx=None):
    """stone with world-size UVs"""
    M=Mx or X; R,C=P.shape[:2]; Q=np.concatenate([P,P[:,:1]],1) if closed else P; du=np.linalg.norm(np.diff(Q,axis=1),axis=2); u=np.concatenate([np.zeros((R,1)),np.cumsum(du,1)],1); u=u.mean(0)
    if closed: n=max(1,round(u[-1]/scale*3))/3; u=u/u[-1]*n
    else: u=u/scale
    dv=np.linalg.norm(np.diff(P,axis=0),axis=2).mean(1); v=np.r_[0,np.cumsum(dv)]/scale; F_=[];U=[]; cc=C if closed else C-1
    for i in range(R-1):
        for j in range(cc):
            k=(j+1)%C; f=[i*C+j,i*C+k,(i+1)*C+k,(i+1)*C+j]; t=[(u0+u[j],v0+v[i]),(u0+u[j+1],v0+v[i]),(u0+u[j+1],v0+v[i+1]),(u0+u[j],v0+v[i+1])]
            if flip: f=f[::-1];t=t[::-1]
            F_.append(f);U.append(t)
    P2=P.reshape(-1,3); ex=[]
    for on,i in ((capa,0),(capb,R-1)):
        if on:
            ci=len(P2)+len(ex); ex.append(P[i].mean(0))
            for j in range(cc):
                k=(j+1)%C; f=[ci,i*C+k,i*C+j] if i==0 else [ci,i*C+j,i*C+k]; 
                if flip: f=f[::-1]
                F_.append(f); q=[P[i].mean(0) if z==ci else P2[z] for z in f]; U.append([(p[0]/scale,p[1]/scale) for p in q])
    if ex: P2=np.vstack([P2,ex])
    M.add(P2,F_,U,mat,[],sharp)
def slab(c,ax,ay,az,hx,hy,hz,mat=ST,bev=.03,rect=None,nx=1,ny=1):
    """bevelled block with subdivided sides, so baked vertex light has something to hold on to"""
    c,ax,ay,az=[np.asarray(q,float) for q in (c,ax,ay,az)]; per=[]; 
    def side(a,b,n): return [a+(b-a)*t for t in np.linspace(0,1,n,endpoint=False)]
    co=[V(-1,-1),V(1,-1),V(1,1),V(-1,1)]; pts=[]
    for k in range(4): pts+=side(co[k],co[(k+1)%4],nx if k%2==0 else ny)
    rows=[]; zz=[(-hz,0,0),(-hz+bev,1,0)]+[(z,1,0) for z in np.linspace(-hz+bev,hz-bev,max(2,int(hz*2/1.)+2))[1:-1]]+[(hz-bev,1,0),(hz,0,0)]
    for z,full,_ in zz: b=0 if full else bev; rows.append([c+ax*p[0]*(hx-b)+ay*p[1]*(hy-b)+az*z for p in pts])
    P=np.array(rows)
    if rect: X.grid(P,rect,mat,[],capa=True,capb=True,sharp=30)
    else: sgrid(P,mat,sharp=30,capa=True,capb=True)
def lat(pr,o,n=20,mat=ST,rect=None,flute=0,sharp=40,ax=(0,0,1),fr=(1,0,0),capb=False,scale=2.):
    ax=norm(ax); f=norm(np.array(fr,float)-ax*(np.array(fr,float)@ax)); g=np.cross(ax,f); t=np.arange(n)/n*2*np.pi; P=np.array([[np.array(o)+ax*h+(f*math.cos(q)+g*math.sin(q))*(r*(1-(fl*.09*(math.cos(q*flute)*.5+.5)**2 if flute else 0))) for q in t] for r,h,fl in [(p+(1,))[:3] if len(p)==2 else p for p in pr]])
    if rect: X.grid(P,rect,mat,[],sharp=sharp,capb=capb)
    else: sgrid(P,mat,scale,sharp=sharp,capb=capb)
def pol(r,a,z=0): return V(math.sin(a)*r,math.cos(a)*r,z)
def column(a,r=18.7,Hh=5.2,z0=.28,broken=0,gold=True):
    p=pol(r,a,z0); o=norm(V(p[0],p[1],0)); t=V(o[1],-o[0],0); slab(p+V(0,0,.17),t,o,(0,0,1),.62,.62,.17,ST,.04); lat([(.55,.34),(.58,.40),(.55,.47),(.46,.50),(.45,.55),(.50,.59),(.50,.64),(.42,.68)],p,24,sharp=60)
    top=Hh if not broken else broken; hs=np.linspace(.68,top-(.55 if not broken else 0),12 if not broken else 7); pr=[(.40-.075*((h-.68)/Hh)**1.3,h,1) for h in hs]
    if broken:
        n=32; q=np.arange(n)/n*2*np.pi; P=np.array([[p+V(math.cos(k),math.sin(k),0)*(R*(1-.09*(math.cos(k*16)*.5+.5)**2))+V(0,0,h) for k in q] for R,h,_ in pr]); j=fbm(np.cos(q)*1.8+a*9,np.sin(q)*1.8+3,3,5); P[-1,:,2]+=(j-.5)*1.1+.25*np.cos(q-a*3); P=np.concatenate([P,(P[-1:]*.55+P[-1:].mean(1,keepdims=True)*.45)+[0,0,-.06],P[-1:].mean(1,keepdims=True).repeat(n,1)-[0,0,.10]]); sgrid(P,sharp=50); return
    lat(pr,p,32,flute=16,sharp=70); lat([(.335,Hh-.56),(.37,Hh-.54),(.37,Hh-.50),(.335,Hh-.48)],p,24,TR,T.r['gold'],sharp=60); lat([(.33,Hh-.48),(.34,Hh-.35),(.39,Hh-.20),(.50,Hh-.08),(.52,Hh-.04)],p,24,TR,T.r['cap'],sharp=80); slab(p+V(0,0,Hh+.05),t,o,(0,0,1),.60,.60,.09,ST,.03)
def arch(a0,a1,r=18.7,z=5.52,seg=22):
    """round arch with voussoirs between two columns, plus the wall and cornice above it"""
    p0,p1=pol(r,a0),pol(r,a1); d=norm(p1-p0); L=np.linalg.norm(p1-p0); o=norm(np.cross(V(0,0,1),d)); o=o if o@(p0+p1)>0 else -o; mid=(p0+p1)/2; R=L/2-.40; wd=.38; top=2.95
    an=np.linspace(math.pi,0,seg+1); inn=[mid+d*(math.cos(q)*R)+V(0,0,z+math.sin(q)*R*.82) for q in an]
    for s in (1,-1): # wall face from the arch curve up to the cornice
        P=np.array([[i+o*s*wd,(i*.5+V(*(mid+d*np.clip((i-mid)@d*1.17,-L/2,L/2))[:2],z+top)*.5)+o*s*wd,V(*(mid+d*np.clip((i-mid)@d*1.17,-L/2,L/2))[:2],z+top)+o*s*wd] for i in inn]).transpose(1,0,2); sgrid(P,closed=False,flip=s<0)
        Q=np.array([[i+o*s*(wd+.05),i+(i-mid-V(0,0,z))*.16/1.+o*s*(wd+.05)] for i in inn]).transpose(1,0,2); X.grid(Q,T.r['band'],TR,[],closed=False,flip=s<0)
        E=np.array([[i+o*s*(wd+.05) for i in inn],[i+o*s*(wd-.02) for i in inn]]); X.grid(E,T.r['gold'],TR,[],closed=False,flip=s>0)
    P=np.array([[i-o*wd,i,i+o*wd] for i in inn]).transpose(1,0,2); sgrid(P,closed=False,flip=True)
    for h,w,t,m in ((z+top+.06,.50,.09,None),(z+top+.36,.46,.22,'band'),(z+top+.66,.62,.10,None)): slab(mid+V(0,0,h),d,o,(0,0,1),L/2+(.0 if m else .02),w,t,TR if m else ST,.03,T.r[m] if m else None,nx=6)
    slab(mid+V(0,0,z+R*.82+.17)+o*0,d,o,(0,0,1),.20,wd+.12,.30,TR,.04,T.r['gold'])
def balustrade(a0,a1,r=18.7,n=9,z0=.28):
    aa=np.linspace(a0,a1,9)[None]; m=(a0+a1)/2
    for z,h,w in ((z0+.06,.06,.20),(z0+.92,.07,.22)):
        prof=[(-w,-h),(-w,h*.4),(-w*.75,h),(w*.75,h),(w,h*.4),(w,-h)]; P=np.array([[pol(r+x,a,z+y) for a in np.linspace(a0,a1,9)] for x,y in prof+prof[:1]]); sgrid(P,closed=False,flip=False,sharp=40)
    for a in np.linspace(a0,a1,n+2)[1:-1]: lat([(.10,.12),(.10,.17),(.055,.21),(.095,.36),(.105,.44),(.06,.62),(.05,.70),(.09,.76),(.10,.80),(.10,.86)],pol(r,a,z0),8,sharp=None)
def ring(prof,a0=0,a1=2*math.pi,n=96,mat=ST,rect=None,sharp=35,flip=False):
    cl_=abs(a1-a0-2*math.pi)<1e-6; aa=np.linspace(a0,a1,n+(0 if cl_ else 1),endpoint=not cl_); P=np.array([[pol(r,a,z) for a in aa] for r,z in prof]); 
    if rect: X.grid(P,rect,mat,[],closed=cl_,sharp=sharp,flip=not flip)
    else: sgrid(P,mat,closed=cl_,sharp=sharp,flip=not flip)
def lantern(p,h=2.9):
    lat([(.24,.0),(.24,.10),(.13,.16),(.10,.22),(.055,.30),(.05,h-.4),(.08,h-.36),(.05,h-.32),(.045,h-.10)],p,10,TR,T.r['bronze'],sharp=50); lat([(.05,h-.12),(.17,h-.08),(.19,h-.03),(.15,h)],p,8,TR,T.r['gold'],sharp=30); lat([(.13,h),(.17,h+.12),(.17,h+.30),(.13,h+.42)],p,8,TR,T.r['lamp'],sharp=30); lat([(.15,h+.42),(.22,h+.44),(.18,h+.54),(.07,h+.64),(.03,h+.74),(.001,h+.80)],p,8,TR,T.r['gold'],sharp=30); LAMPS.append(p+V(0,0,h+.21))
LAMPS=[];CLOTH=[];TREES=[];SHAFT=[]
def build():
    A_=math.radians; N=20; st=2*math.pi/N
    # rim walk: one step up from the floor
    ring([(17.18,-.02),(17.18,.20),(17.22,.25),(17.55,.28),(20.3,.28),(20.35,.24),(20.40,.05),(20.4,-.4)],n=120); ring([(17.60,.284),(17.60,.292),(17.95,.292),(17.95,.284)],n=160,mat=TR,rect=T.r['band'])
    ang=[(k+.5)*st for k in range(N)]; north=[a for a in ang if min(a,2*math.pi-a)<A_(100)]
    s=lambda a:(a+math.pi)%(2*math.pi)-math.pi
    full=set(); 
    for a in ang:
        q=s(a); d=abs(math.degrees(q)); 
        if d<12: continue
        if d<102:
            column(a); full.add(round(q,3)); p=pol(18.7,a); o=norm(p); slab(p+V(0,0,7.12),V(o[1],-o[0],0),o,(0,0,1),.40,.43,1.32,ST,.03)
        else: b={0:1.9,1:3.4,2:1.2,3:0,4:2.6}[int(RNG.integers(5))]; column(a,broken=b)
    fl=sorted(full)
    for q0,q1 in zip(fl,fl[1:]):
        if q1-q0<st*1.1 and not (-.01<q0<0): arch(q0,q1)
    for a in ang:
        q=s(a+st/2); 
        if abs(math.degrees(q))<20: continue
        balustrade(a+.033,a+st-.033)
    # banners between the columns
    for i,q in enumerate(fl):
        if abs(math.degrees(q))>20 and abs(math.degrees(q))<100: CLOTH.append((q,i%2))
    # stairs and the bell gate
    for i in range(6): slab(V(0,17.9+i*.42,.14+i*.20),(1,0,0),(0,1,0),(0,0,1),4.4-.0*i,.24+ (2.6 if i==5 else 0),.14+i*.0+.02,ST,.03,nx=8)
    slab(V(0,23.0,.60),(1,0,0),(0,1,0),(0,0,1),7.6,3.2,.62,ST,.05,nx=12,ny=5)
    for sx in (1,-1):
        c=V(5.35*sx,23.2,1.2); slab(c+V(0,0,.4),(1,0,0),(0,1,0),(0,0,1),1.75,1.75,.42,ST,.06,nx=3,ny=3); slab(c+V(0,0,4.3),(1,0,0),(0,1,0),(0,0,1),1.42,1.42,3.6,ST,.05,nx=4,ny=4); slab(c+V(0,0,8.0),(1,0,0),(0,1,0),(0,0,1),1.66,1.66,.16,ST,.05,nx=3,ny=3); slab(c+V(0,0,8.45),(1,0,0),(0,1,0),(0,0,1),1.5,1.5,.32,TR,.03,T.r['band'],nx=3,ny=3); slab(c+V(0,0,8.95),(1,0,0),(0,1,0),(0,0,1),1.8,1.8,.18,ST,.05,nx=3,ny=3)
        for zz in (2.6,5.6): 
            for d,u in ((V(0,-1,0),V(1,0,0)),(V(-sx,0,0),V(0,-sx,0)*1.)): P=np.array([[c+d*1.45+u*x*1.0+V(0,0,zz+z) for x in (-1,1)] for z in (-1,1)]); X.grid(P,T.r['panel'],TR,[],closed=False,flip=(np.cross(u,V(0,0,1))@d)<0)
        # open belfry and a spire
        for ex in (1,-1):
            for ey in (1,-1): lat([(.20,9.1),(.17,9.2),(.16,11.2),(.21,11.3)],c+V(ex*1.15,ey*1.15,0)-V(0,0,.0),10,sharp=50)
        slab(c+V(0,0,11.45),(1,0,0),(0,1,0),(0,0,1),1.6,1.6,.18,ST,.05,nx=3,ny=3); lat([(1.75,11.62),(1.45,12.2),(1.0,13.2),(.55,14.6),(.22,16.2),(.05,17.6)],c,8,TR,T.r['navy'],sharp=30); lat([(1.80,11.60),(1.84,11.68),(1.74,11.74)],c,8,TR,T.r['gold'],sharp=30); lat([(.05,17.5),(.16,17.7),(.20,17.85),(.14,18.0),(.04,18.1),(.02,19.2),(.001,19.3)],c,10,TR,T.r['gold'],sharp=50)
        foe=Mesh(); foebell(foe,.75,1.0,c+V(0,0,9.75),T.r['bronze'],'x',20,crown=False); X.add(np.vstack(foe.v),foe.f,foe.uv,TR,[],38)
        lantern(V(4.9*sx,17.55+.35,.28)); lantern(pol(18.0,sx*A_(62),.28)); lantern(pol(18.0,sx*A_(118),.28)); lantern(pol(18.0,sx*A_(152),.28))
    # great arch with the great bell
    R=3.7; zc=8.9; an=np.linspace(math.pi,0,33); wd=1.05; y=23.2
    for r0,r1,yy,m in ((R,R+.55,1.10,'band'),(R+.55,R+1.35,1.0,None),(R+1.35,R+1.62,1.22,'gold')):
        prof=[(r0,-yy),(r1,-yy),(r1,yy),(r0,yy)]; P=np.array([[V(math.cos(q)*r,y+d,zc+math.sin(q)*r*1.0) for q in an] for r,d in prof+prof[:1]])
        if m: X.grid(P,T.r[m],TR,[],closed=False,sharp=40,flip=False)
        else: sgrid(P,closed=False,sharp=40,flip=False)
    slab(V(0,y,zc+R+1.95),(1,0,0),(0,1,0),(0,0,1),.8,1.3,.55,TR,.06,T.r['panel']); lat([(.45,14.6+.5),(.62,15.3),(.30,15.7),(.10,16.0),(.06,18.2),(.001,18.4)],V(0,y,0),14,TR,T.r['gold'],sharp=50)
    foe=Mesh(); foebell(foe,1.75,2.5,V(0,y,6.9),T.r['bronze'],'x',48); X.add(np.vstack(foe.v),foe.f,foe.uv,TR,[],38); lat([(.10,9.4),(.10,12.6)],V(0,y,0),8,TR,T.r['wood']); lat([(.001,6.45),(.28,6.55),(.34,6.8),(.22,7.1),(.08,7.3),(.08,8.8)],V(0,y,0),14,TR,T.r['bronze'],sharp=None)
    for r_,z_ in ((1.79,7.02),(1.30,8.5)): lat([(r_-.03,z_-.05),(r_+.03,z_-.04),(r_+.03,z_+.04),(r_-.03,z_+.05)],V(0,y,0),48,TR,T.r['gold'],sharp=50)
    # rock of the floating island
    n=110; aa=np.arange(n)/n*2*np.pi; rows=[]
    for t in np.concatenate([[0,.02,.05],np.linspace(.10,1,20)]):
        rr=np.interp(t,[0,.02,.05,.12,.3,.6,1],[20.35,23.5,25.6,26.2,22.5,13,1.5]); zz=np.interp(t,[0,.02,.05,.12,.3,.6,1],[.02,.10,-.10,-1.6,-9,-20,-34]); k=fbm(np.cos(aa)*2.2+7,np.sin(aa)*2.2+t*5,5,3); amp=np.interp(t,[0,.02,.05,.12,1],[0,.5,2.2,3.5,7]); rad=rr+(k-.5)*amp*2*(1 if t>0 else 0); yn=ss(.6,1,np.cos(aa)); rad=rad+yn*np.interp(t,[0,.02,.05,.12,.3,1],[0,2.8,3.6,3.8,3,0]); rows.append(np.c_[np.sin(aa)*rad,np.cos(aa)*rad,zz+(fbm(np.cos(aa)*6,np.sin(aa)*6+t*9,3,8)-.5)*amp*.5])
    P=np.array(rows); sgrid(P[2:],RK,7.,flip=False,sharp=None,capb=True); sgrid(P[:3],3,3.,flip=False,sharp=None)
    # scattered fallen blocks
    for q,r_,s_,z in ((A_(130),21.6,.55,.2),(A_(204),21.3,.7,.25),(A_(236),21.9,.5,.2),(A_(171),21.8,.62,.2)): b=RNG.uniform(-.4,.4,3); ax=norm(V(1,b[0],b[1])); ay=norm(np.cross(V(b[2]*.4,.1,1),ax)); slab(pol(r_,q,z),ax,ay,np.cross(ax,ay),s_*1.3,s_*.6,s_*.55,ST,.06,nx=2,ny=2)
    for q,r_ in ((38,22.7),(-34,22.9),(72,22.4),(-78,22.8),(112,22.6),(-124,22.5),(150,22.9),(-158,23.0)): TREES.append((pol(r_,A_(q),.0),RNG.uniform(.85,1.2),RNG.uniform(0,6.28)))
# ---------------------------------------------------------------- trees: bark mesh plus leaf cards with round normals
def tree(M,L,o,s,rot):
    def limb(p0,d,ln,r0,depth):
        b=RNG.uniform(-.35,.35,3); p1=p0+norm(d+b*.5)*ln*.5; p2=p1+norm(d+b+V(0,0,.25))*ln*.5; c=crom([p0,p1,p2],7); Tt,a,b_=frames(c,(1,.2,0)); r=np.linspace(r0,r0*.58,7); 
        if depth==0: r[0]*=1.7; r[1]*=1.15
        P=ringgrid(c,a,b_,np.c_[r,r],9 if depth<2 else 6); X.grid(P,T.r['wood'],TR,[]) 
        if depth>=2: TIPS.append(p2); 
        if depth<3:
            for k in range(3 if depth<2 else 2): q=RNG.uniform(0,6.28)+k*2.1; nd=norm(d*.55+V(math.cos(q),math.sin(q),.25+.3*RNG.random())*.85); limb(p2 if k<2 else c[4],nd,ln*.72,r0*.55,depth+1)
    TIPS=[]; limb(np.array(o,float)-V(0,0,.15),V(.08*math.cos(rot),.08*math.sin(rot),1),2.1*s,.20*s,0); ce=np.mean(TIPS,0); ex=np.max(np.linalg.norm(np.array(TIPS)-ce,axis=1))
    for p in TIPS:
        for k in range(5):
            q=p+RNG.normal(0,.36*s,3); sz=RNG.uniform(.62,.98)*s; n=norm(q-ce+RNG.normal(0,.35,3)); u=norm(np.cross(n,RNG.normal(0,1,3))); v=np.cross(n,u); L.append((q,u*sz,v*sz,norm((q-ce)*V(1,1,1.1)+V(0,0,.25)),RNG.integers(4),1-.55*(1-min(1,np.linalg.norm(q-ce)/ex))))
def leafcard(path,N=512):
    import cairocffi as cairo; S_=cairo.ImageSurface(cairo.FORMAT_ARGB32,N,N); x=cairo.Context(S_); r=np.random.default_rng(3)
    for cx in range(2):
        for cy in range(2):
            x.save(); x.translate(N/2*cx+N/4,N/2*cy+N/4); h=N/4
            for i in range(150):
                a=r.uniform(0,6.28); d=h*.80*math.sqrt(r.random()); px,py=math.cos(a)*d,math.sin(a)*d; s=h*r.uniform(.10,.17); t=i/150; base=np.array([(.80,.34,.36),(.92,.50,.46),(.97,.68,.60),(1.,.84,.76)])[min(3,int(t*4+r.uniform(-.5,.5)) if t*4<4 else 3)]*r.uniform(.88,1.05); x.save(); x.translate(px,py); x.rotate(r.uniform(0,6.28)); x.set_source_rgba(*np.clip(base,0,1),1)
                if i%7==0: x.set_source_rgba(.52,.34,.30,1); x.move_to(-s,0); x.curve_to(-s*.3,-s*.6,s*.5,-s*.4,s*1.1,0); x.curve_to(s*.5,s*.4,-s*.3,s*.6,-s,0); x.fill()
                else:
                    for k in range(5): x.save(); x.rotate(k*1.2566); x.move_to(0,0); x.curve_to(-s*.42,-s*.35,-s*.34,-s*.95,0,-s*.85); x.curve_to(s*.34,-s*.95,s*.42,-s*.35,0,0); x.fill(); x.restore()
                    x.set_source_rgba(.98,.80,.42,1); x.arc(0,0,s*.13,0,6.3); x.fill()
                x.restore()
            x.restore()
    a=np.ndarray((N,N,4),np.uint8,S_.get_data()).astype(np.float32)[...,[2,1,0,3]]; al=np.maximum(a[...,3:],1); rgb=np.clip(a[...,:3]/al*255,0,255); rgb[a[...,3]<4]=(205,110,105); Image.fromarray(np.dstack([rgb,a[...,3]]).astype(np.uint8)).save(path)
# ---------------------------------------------------------------- far islands (vertex coloured)
def far():
    M=[];C_=[];F_=[]; n0=0
    def add(P,f,c): nonlocal n0; M.append(P); C_.append(np.broadcast_to(c,(len(P),3)).copy()); F_.extend([tuple(i+n0 for i in q) for q in f]); n0+=len(P)
    def lathe_(pr,o,n,c,j=0,seed=0):
        a=np.arange(n)/n*2*np.pi; P=np.array([[V(*o)+V(math.cos(q)*r*(1+j*(fbm(math.cos(q)*1.7+seed,math.sin(q)*1.7+h*.05,3,seed)-.5)),math.sin(q)*r*(1+j*(fbm(math.cos(q)*1.7+seed,math.sin(q)*1.7+h*.05,3,seed)-.5)),h) for q in a] for r,h in pr]); R=len(pr); f=[(i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k) for i in range(R-1) for k in range(n)]; cc=np.array(c,float); cc=np.repeat(cc[:,None],n,1).reshape(-1,3) if cc.ndim==2 else cc; add(P.reshape(-1,3),f,cc)
    rk,rk2,gr,st_,rf,gd=[np.array(hexc(c))**2.2 for c in ('#7d6a74','#4a4260','#7fa05e','#eadcc8','#31497c','#e0b050')]
    for i,(az,d,z,s_) in enumerate(((22,120,14,1.),(-28,150,26,1.25),(58,210,-6,1.6),(-66,190,8,1.3),(100,140,-10,.9),(-112,230,20,1.7),(148,170,4,1.1),(-160,130,-14,.8),(6,300,40,2.4))):
        o=pol(d,math.radians(az),z); q=9*s_; lathe_([(.01,.6*s_),(q*.55,.5*s_),(q,.0),(q*1.02,-.8*s_),(q*.86,-3*s_),(q*.60,-7*s_),(q*.30,-12*s_),(.05,-17*s_)],o,22,[gr*1.1,gr,gr*.9,rk*1.1,rk,rk2*1.1,rk2,rk2*.8],.9,i+2)
        for k in range(3+i%3):
            a=k*2.2+i; p=np.array(o)+V(math.cos(a),math.sin(a),0)*q*.42*(k>0); h=s_*(9 if k==0 else 4.5+k); w=s_*(1.1 if k==0 else .7); lathe_([(w*1.25,-1),(w*1.2,.8),(w,.9),(w*.92,h),(w*1.25,h+.1),(w*1.25,h+.7*s_)],p,10,st_*(.95+.05*k)); lathe_([(w*1.4,h+.7*s_),(w*.7,h+2.6*s_),(w*.2,h+5*s_),(.02,h+6.5*s_)],p,10,rf); lathe_([(.02,h+6.4*s_),(.16*s_,h+6.8*s_),(.02,h+8.2*s_)],p,5,gd)
        for k in range(9): a=k*.7+i*1.3; p=np.array(o)+V(math.cos(a),math.sin(a),0)*q*(.62+.2*math.sin(k*3)); r_=s_*(1.0+.4*math.sin(k*5)); lathe_([(.05,.0),(r_*.9,.5*r_),(r_*1.05,1.1*r_),(r_*.7,1.8*r_),(.05,2.1*r_)],p,8,np.array(hexc('#e0958a' if (k+i)%3 else '#8aa562'))**2.2,.5,k)
    me=bpy.data.meshes.new('Far'); me.from_pydata(np.vstack(M).tolist(),[],F_); at=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); at.data.foreach_set('color',np.c_[np.vstack(C_),np.ones(n0)].astype(np.float32).ravel()); me.polygons.foreach_set('use_smooth',[True]*len(F_)); me.set_sharp_from_angle(angle=math.radians(35)); ob=bpy.data.objects.new('Far',me); bpy.context.collection.objects.link(ob); me.materials.append(material('far',rough=.9)); return ob
def bake_light(obs,final):
    """indirect light and sun visibility: a planar map for the floor, vertex colours for everything else"""
    sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.max_bounces=5; w=sc.world or bpy.data.worlds.new('W'); sc.world=w; w.use_nodes=True; nt=w.node_tree; bg=nt.nodes['Background']; W_,H_=3072,1536; a=np.fromfile(OUT+'/sky.f32',np.float32).reshape(H_,W_,3)[::3,::3][::-1]
    im=bpy.data.images.new('sky',W_//3,H_//3,float_buffer=True); im.colorspace_settings.name='Non-Color'; im.pixels.foreach_set(np.dstack([a,np.ones(a.shape[:2],np.float32)]).ravel()); te=nt.nodes.new('ShaderNodeTexEnvironment'); te.image=im; mp=nt.nodes.new('ShaderNodeMapping'); tc=nt.nodes.new('ShaderNodeTexCoord'); mp.inputs['Rotation'].default_value=(0,0,math.radians(-90)); nt.links.new(tc.outputs['Generated'],mp.inputs[0]); nt.links.new(mp.outputs[0],te.inputs[0]); nt.links.new(te.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=1.
    l=bpy.data.lights.new('sun','SUN'); l.energy=math.pi*2.2; l.angle=math.radians(1.6); l.color=(1,.70,.42); lo=bpy.data.objects.new('sun',l); lo.rotation_euler=__import__('mathutils').Vector(SUN).to_track_quat('Z','Y').to_euler(); sc.collection.objects.link(lo); res={}
    fl,pr=obs; N=1024 if final else 512
    def go(ob,typ,flt,spp,vert):
        sc.cycles.samples=spp; bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active=ob; n=len(ob.data.vertices)
        if vert:
            c=ob.data.color_attributes.new('bk','FLOAT_COLOR','POINT'); ob.data.color_attributes.active_color=c; bpy.ops.object.bake(type=typ,pass_filter=flt,target='VERTEX_COLORS'); v=np.empty(n*4,np.float32); c=ob.data.color_attributes['bk']; c.data.foreach_get('color',v); ob.data.color_attributes.remove(c); return v.reshape(n,4)[:,:3]
        ig=bpy.data.images.new('lm',N,N,float_buffer=True); nd=[]
        for m in ob.data.materials: q=m.node_tree.nodes.new('ShaderNodeTexImage'); q.image=ig; m.node_tree.nodes.active=q; nd.append((m,q))
        ob.data.uv_layers.active=ob.data.uv_layers['Light']; bpy.ops.object.bake(type=typ,pass_filter=flt,margin=4,uv_layer='Light'); v=np.empty(N*N*4,np.float32); ig.pixels.foreach_get(v); [m.node_tree.nodes.remove(q) for m,q in nd]; ob.data.uv_layers.active=ob.data.uv_layers['UVMap']; return v.reshape(N,N,4)[...,:3]
    q=1 if final else .25
    for ob,vert in ((fl,False),(pr,True)):
        ca=f'{OUT}/light_{ob.name}_{len(ob.data.vertices)}_{int(final)}.npz'
        if vert and os.path.exists(ca) and 'relight' not in sys.argv: z=np.load(ca); res[ob.name]=(z['i'],z['s']); continue
        ind=go(ob,'DIFFUSE',{'INDIRECT'},int(256*q),vert); l.energy=0; dsky=go(ob,'DIFFUSE',{'DIRECT'},int(200*q),vert); l.energy=math.pi*2.2; w0=bg.inputs[1].default_value; bg.inputs[1].default_value=0; dsun=go(ob,'DIFFUSE',{'DIRECT'},int(64*q),vert); bg.inputs[1].default_value=w0
        res[ob.name]=(ind+dsky,dsun); np.savez(ca,i=ind+dsky,s=dsun)
    return res
if __name__=='__main__':
    final='final' in sys.argv; reset(); F.paint('floor',paint_floor,scale=(7.,17.2)); F.save(OUT+'/floor'); S.paint('stone',paint_stone,scale=(2.,2.)); S.save(OUT+'/stone'); K.paint('rock',paint_rock,scale=(7.,7.)); K.save(OUT+'/rock'); paint_trim(); T.save(OUT+'/trim'); leafcard(OUT+'/leaf.png')
    build(); LV=[]; [tree(None,LV,o,s,r) for o,s,r in TREES]
    fm=floor_mesh(); fl=fm.build('Floor',[material('floor',OUT+'/floor')]); uv=fl.data.uv_layers.new(name='Light'); co=np.empty(len(fl.data.vertices)*3,np.float32); fl.data.vertices.foreach_get('co',co); co=co.reshape(-1,3); li=np.empty(len(fl.data.loops),np.int32); fl.data.loops.foreach_get('vertex_index',li); uv.data.foreach_set('uv',(co[li][:,:2]/36+.5).astype(np.float32).ravel()); fl.data.uv_layers.active=fl.data.uv_layers['UVMap']
    pr=X.build('Court',[material('stone',OUT+'/stone'),material('trim',OUT+'/trim'),material('rock',OUT+'/rock'),material('grass',color=(.16,.24,.07),rough=.95)])
    print('floor',len(fl.data.vertices),'court verts',len(pr.data.vertices),'tris',sum(len(p.vertices)-2 for p in pr.data.polygons),'leaves',len(LV))
    # leaf cards take part in the bake as shadow casters
    q=np.array([[p-u-v,p+u-v,p+u+v,p-u+v] for p,u,v,_,_,_ in LV]); lm=bpy.data.meshes.new('Leaves'); lm.from_pydata(q.reshape(-1,3).tolist(),[],[(i*4,i*4+1,i*4+2,i*4+3) for i in range(len(LV))]); u0=lm.uv_layers.new(name='UVMap'); u0.data.foreach_set('uv',np.array([[(.5*(k%2)+x*.5,.5*(k//2)+y*.5) for x,y in ((0,0),(1,0),(1,1),(0,1))] for *_,k,_ in LV],np.float32).ravel()); lo=bpy.data.objects.new('Leaves',lm); bpy.context.collection.objects.link(lo)
    mt=bpy.data.materials.new('leaf'); mt.use_nodes=True; nt=mt.node_tree; t=nt.nodes.new('ShaderNodeTexImage'); t.image=img(OUT+'/leaf.png'); b=nt.nodes['Principled BSDF']; nt.links.new(t.outputs[0],b.inputs['Base Color']); nt.links.new(t.outputs[1],b.inputs['Alpha']); b.inputs['Roughness'].default_value=.8; lm.materials.append(mt)
    import time; t0=time.time()
    # plain average colours while baking: textures would leak into the light maps
    keep=[(o,[m for m in o.data.materials]) for o in (fl,pr)]
    for o,ms in keep:
        for i,m in enumerate(ms): q=bpy.data.materials.new('bake_'+m.name); q.use_nodes=True; b_=q.node_tree.nodes['Principled BSDF']; b_.inputs['Base Color'].default_value=(*dict(floor=(.50,.42,.33),stone=(.66,.56,.42),trim=(.30,.24,.16),rock=(.22,.17,.17),grass=(.16,.24,.07))[m.name.split('.')[0]],1); b_.inputs['Roughness'].default_value=.9; o.data.materials[i]=q
    R=bake_light((fl,pr),final)
    for o,ms in keep:
        for i,m in enumerate(ms): o.data.materials[i]=m

    print('bake',round(time.time()-t0),'s'); E=2.2*np.array([1,.70,.42])
    ind,sun=R['Floor']; sk=np.fromfile(OUT+'/sky.f32',np.float32).reshape(1536,3072,3); Image.fromarray((np.clip(sk/3.3,0,1)**(1/2.2)*255+.5).astype(np.uint8)).save(OUT+'/sky.webp',quality=90)
    vi=np.clip(sun[...,0]/(E[0]*SUN[2]),0,1); enc=np.clip(ind/2.,0,1)**.5; import cv2
    enc=cv2.bilateralFilter(enc.astype(np.float32),7,.06,3); Image.fromarray((enc[::-1]*255).astype(np.uint8)).save(OUT+'/floor_light.webp',quality=92); Image.fromarray((cv2.GaussianBlur(vi.astype(np.float32),(3,3),0)[::-1]*255).astype(np.uint8)).save(OUT+'/floor_sun.webp',quality=90)
    ind,sun=R['Court']; no=np.empty(len(pr.data.vertices)*3,np.float32); pr.data.vertices.foreach_get('normal',no); nl=no.reshape(-1,3)@SUN; vi=np.clip(sun[:,0]/(E[0]*np.maximum(nl,.08)),0,1); vi[nl<.02]=0; print('indirect mean',ind.mean(0),'sun mean',vi.mean())
    c=pr.data.color_attributes.new('Col','FLOAT_COLOR','POINT'); c.data.foreach_set('color',np.c_[np.clip(ind/2.,0,1)**.5,vi].astype(np.float32).ravel()); pr.data.color_attributes.active_color=c; pr.data.color_attributes.render_color_index=0
    # leaves: round normals and a darker heart, stored as vertex colour
    lm.normals_split_custom_set_from_vertices(np.repeat(np.array([v[3] for v in LV]),4,0).tolist()); c=lm.color_attributes.new('Col','FLOAT_COLOR','POINT'); d=np.repeat(np.array([v[5] for v in LV]),4); c.data.foreach_set('color',np.c_[d,d,d,np.ones(len(d))].astype(np.float32).ravel())
    fa=far(); import json; json.dump(dict(lamps=[[round(float(p[0]),3),round(float(p[2]),3),round(float(-p[1]),3)] for p in LAMPS],cloth=[[round(float(a),4),int(k)] for a,k in CLOTH],trees=[[round(float(o[0]),2),round(float(-o[1]),2)] for o,_,_ in TREES]),open(OUT+'/arena.json','w'))
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in (fl,pr,lo,fa)]
    bpy.ops.export_scene.gltf(filepath=OUT+'/arena.glb',export_format='GLB',use_selection=True,export_animations=False,export_yup=True,export_image_format='WEBP',export_image_quality=88,export_vertex_color='ACTIVE',export_all_vertex_colors=False); print('arena.glb',os.path.getsize(OUT+'/arena.glb')//1024,'KB'); bpy.ops.wm.save_as_mainfile(filepath=OUT+'/arena.blend')
