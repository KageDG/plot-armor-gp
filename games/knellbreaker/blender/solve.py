# Pose solver: clips are written as a few key poses in "actor space" (right, forward, up) and solved to bones at 60 fps.
from kb import *
from hero import BONES,DA,HN,SH,EL,WR,GRIP,UA,FA
FPS=60; J={k:np.array(v[1],float) for k,v in BONES.items()}; PAR={k:v[0] for k,v in BONES.items()}
B=lambda a: np.array([-a[0],-a[1],a[2]],float)          # actor space -> Blender space
Rx=lambda a:rotm((1,0,0),math.radians(a)); Ry=lambda a:rotm((0,1,0),math.radians(a)); Rz=lambda a:rotm((0,0,1),math.radians(a))
ypr=lambda v:Rz(v[0])@Rx(v[1])@Ry(-v[2])
def basis(a,b): a=norm(a); b=norm(b-a*(a@b)); return np.array([a,b,np.cross(a,b)]).T
def q2(R):
    t=np.trace(R)
    if t>0: s=math.sqrt(t+1)*2; q=(.25*s,(R[2,1]-R[1,2])/s,(R[0,2]-R[2,0])/s,(R[1,0]-R[0,1])/s)
    else:
        i=int(np.argmax(np.diag(R))); j,k=(i+1)%3,(i+2)%3; s=math.sqrt(max(1e-12,1+R[i,i]-R[j,j]-R[k,k]))*2; q=[0]*4; q[0]=(R[k,j]-R[j,k])/s; q[1+i]=.25*s; q[1+j]=(R[j,i]+R[i,j])/s; q[1+k]=(R[k,i]+R[i,k])/s
    return np.array(q)
def m3(q): w,x,y,z=q/np.linalg.norm(q); return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def slerp(a,b,t):
    d=a@b; b=b if d>=0 else -b; d=min(1,abs(d))
    if d>.9995: q=a+(b-a)*t; return q/np.linalg.norm(q)
    o=math.acos(d); return (a*math.sin((1-t)*o)+b*math.sin(t*o))/math.sin(o)
def spline(ts,vs,T,loop=None):
    """Hermite curve with auto-clamped tangents: smooth through the keys, flat at extremes, never overshoots by itself"""
    ts=np.array(ts,float); vs=np.array(vs,float).reshape(len(ts),-1)
    if len(ts)==1: return np.repeat(vs,len(T),0)
    if loop: ts=np.concatenate([ts-loop,ts,ts+loop]); vs=np.vstack([vs]*3)
    d=np.diff(ts)[:,None]; s=np.diff(vs,axis=0)/d; m=np.zeros_like(vs); a,b=s[:-1],s[1:]; w1,w2=2*d[1:]+d[:-1],d[1:]+2*d[:-1]
    with np.errstate(all='ignore'): h=np.where(a*b>0,(w1+w2)/(w1/a+w2/b),0)
    c=(a*d[1:]+b*d[:-1])/(d[1:]+d[:-1]); m[1:-1]=np.where(a*b>0,np.sign(c)*np.minimum(np.abs(c),3*np.minimum(np.abs(a),np.abs(b)))*.65+h*.35,0)
    T=np.clip(T,ts[0],ts[-1]); i=np.clip(np.searchsorted(ts,T,'right')-1,0,len(ts)-2); D=d[i]; u=((T-ts[i])[:,None])/D; u2,u3=u*u,u*u*u
    return (2*u3-3*u2+1)*vs[i]+(u3-2*u2+u)*D*m[i]+(-2*u3+3*u2)*vs[i+1]+(u3-u2)*D*m[i+1]
def qspline(ts,qs,T,loop=None):
    q=[qs[0]]
    for k in qs[1:]: q.append(k if k@q[-1]>=0 else -k)
    if loop and q[0]@q[-1]<0: pass
    o=spline(ts,np.array(q),T,loop); return o/np.linalg.norm(o,axis=1,keepdims=True)
# body channels: default value and how much they run ahead (+) or drag behind (-) in seconds. That offset is what makes the motion overlap.
CH=dict(hip=((0,0,0),.012),hr=((0,0,0),.022),sp=((0,0,0),.008),hd=((0,0,0),.0),RH=((.36,-.02,-.36),0),LH=((-.34,.12,-.30),-.012),RE=((.7,-.45,-.6),0),LE=((-.7,-.45,-.6),0),FR=((.13,-.2,0,-25,0),.01),FL=((-.12,.16,0,12,0),.01),KR=((.25,1,0),0),KL=((-.25,1,0),0),turn=((0,),.01),flip=((0,),.0),lift=((0,0,0),0),fl=((.35,),0),two=((0,),0),LT=((0,0,0),-.03),off=((0,),0),
  ch=((0,0,0),-.004),lean=((0,0),.014),tilt=((0,0),0),SR=((0,0),.008),SL=((0,0),-.012))
# ch: chest against the spine, lean: whole body falls (right, forward) over the planted feet, tilt: the spin axis itself, SR/SL: shoulder (forward, up)
def so(x,f,z=.5,r=0,v0=None):
    """second order spring that chases x: lags, overshoots and settles. f = Hz, z = damping, r = how eagerly it answers"""
    k1,k2,k3=z/(math.pi*f),1/(2*math.pi*f)**2,r*z/(2*math.pi*f); N=6; h=1/FPS/N; y=x[0].copy(); v=np.zeros_like(y) if v0 is None else v0; o=[y.copy()]; px=x[0]
    for i in range(1,len(x)):
        for j in range(N): q=x[i-1]+(x[i]-x[i-1])*(j+1)/N; xd=(q-px)/h; px=q; y=y+h*v; v=v+h*(q+k3*xd-y-k1*v)/k2
        o.append(y.copy())
    return np.array(o)
ramp=lambda T,a,b: (lambda u:u*u*u*(u*(6*u-15)+10))(np.clip((T-a)/max(1e-4,b-a),0,1))
def cut(keys,f,s,c=(.10,.05,-.03),on=(0,.05),off=(9,10),hand='R',body=1,air=0,**g):
    """One sword stroke on a plane. f = where the blade points when it bites, s = where it travels. keys: (time, arm angle, wrist angle against the arm, reach).
    Hips, spine, chest, shoulder and free arm all follow the same stroke, each a little later than the one before: that is the whip."""
    return dict(keys=keys,f=f,s=s,c=c,on=on,off=off,hand=hand,body=body,air=air,g=g)
GAIN=dict(hy=30,sy=34,cy=17,hp=9,sp=20,cp=10,hr=7,sr=10,cr=5,sh=17,L=1.,kick=.07)
def apply_cuts(T,c,cuts):
    for k in cuts:
        ts=[x[0] for x in k['keys']]; th=lambda dt:spline(ts,[x[1] for x in k['keys']],T+dt)[:,0]; w=lambda dt:ramp(T+dt,*k['on'])*(1-ramp(T+dt,*k['off'])); b=lambda dt:1.12*np.tanh(th(dt)/92)
        e1=norm(np.array(k['f'],float)); e2=np.array(k['s'],float); e2=norm(e2-e1*(e1@e2)); g={**GAIN,**k['g']}; n=k['hand']; m=1 if n=='R' else -1; sx,sz=e2[0],e2[2]; K=k['body']
        if K:
            H,S,Q,A=[(w(d)*b(d))[:,None]*K for d in (.050,.032,.014,-.030)]; hy=g['hy']*(-.55 if k['air'] else 1)
            c['hr']=c['hr']+H*np.array([-sx*hy,-sz*g['hp']*(-.5 if k['air'] else 1),sx*g['hr']]); c['sp']=c['sp']+S*np.array([-sx*g['sy']*(1.25 if k['air'] else 1),-sz*g['sp'],sx*g['sr']]); c['ch']=c['ch']+Q*np.array([-sx*g['cy'],-sz*g['cp'],sx*g['cr']])
            sh='S'+n; c[sh]=c[sh]+Q*np.array([g['sh'],-6*sz])*(1 if -sx*m>=0 else -.5)
            # the free arm throws itself the other way
            o='LH' if n=='R' else 'RH'
            if g['L']:
                fore=-sx*m; W=(ramp(T,k['on'][0],k['on'][1]+.07)*(1-ramp(T-.03,*k['off']))*K*g['L'])[:,None]; u=((b(-.03)+1)/2)[:,None]
                a0=np.array([.17,.16,.08])*max(fore,0)+np.array([-.10,-.30,.08])*max(-fore,0)+np.array([-.04,.12,.14])*abs(sz); a1=np.array([-.12,-.40,.12])*max(fore,0)+np.array([.10,.16,.0])*max(-fore,0)+np.array([-.10,-.30,-.02])*abs(sz)
                c[o]=c[o]+W*(a0*(1-u)+a1*u)*np.array([m,1,1])
        vv=spline(ts,[x[1:] for x in k['keys']],T); a=np.radians(vv[:,0]); be=a+np.radians(vv[:,1]); W=w(0); P=np.array(k['c'],float)+vv[:,2:3]*(np.cos(a)[:,None]*e1+np.sin(a)[:,None]*e2)
        c[n+'H']=c[n+'H']*(1-W[:,None])+P*W[:,None]; R0=basis(V(0,-1,0),DA*[-1,1,1]) if n=='R' else basis(V(0,-1,0),DA); Q=[]; q0=None
        if c[n] is None: c[n]=np.repeat(q2(np.eye(3))[None],len(T),0)
        for i in range(len(T)):
            bl=math.cos(be[i])*e1+math.sin(be[i])*e2; ed=-math.sin(be[i])*e1+math.cos(be[i])*e2; q=q2(basis(B(bl),B(ed))@R0.T); q=slerp(c[n][i],q,W[i]); q=-q if q0 is not None and q@q0<0 else q; Q.append(q); q0=q
        c[n]=np.array(Q)
def roll_wrist(H,F,m,strict=1.):
    """The blade may turn about its own length without changing the stroke. Pick that roll over the whole clip so the forearm never has to twist or bend further than a
    real one, the hand turns over smoothly in the follow-through, and an edge (either one) leads while the blade is fast."""
    n=len(H); st=np.arange(-360,361,10.); ax=DA*[m,1,1]; bl=np.array([h@V(0,-1,0) for h in H]); sp=np.r_[0,np.degrees(np.arccos(np.clip((bl[1:]*bl[:-1]).sum(1),-1,1)))]; sp=np.convolve(np.pad(sp,2,'edge'),np.ones(5)/5,'valid'); C=np.zeros((n,len(st))); dl=np.zeros(n)
    c0,s0=np.cos(np.radians(st)),np.sin(np.radians(st))
    for i in range(n):
        h=F[i].T@H[i]; k=F[i].T@bl[i]; K=np.array([[0,-k[2],k[1]],[k[2],0,-k[0]],[-k[1],k[0],0]]); R=np.eye(3)[None]+s0[:,None,None]*K+(1-c0)[:,None,None]*(K@K); r=R@h; a=r@ax; sw=np.degrees(np.arccos(np.clip(a@ax,-1,1)))
        w=1+np.trace(r,axis1=1,axis2=2); v=np.stack([r[:,2,1]-r[:,1,2],r[:,0,2]-r[:,2,0],r[:,1,0]-r[:,0,1]],1)@ax; tw=np.degrees(2*np.arctan2(v,np.maximum(w,1e-6))); tw=(tw+180)%360-180
        C[i]=.9*np.maximum(0,(sw-62)/30)**2+1.6*np.maximum(0,(np.abs(tw)-62)/34)**2+strict*min(1,sp[i]/16)*1.1*(1-np.cos(2*np.radians(st)))/2
        if i: # roll the clip already contains between two frames, measured by carrying the hand along with the blade
            c=np.cross(bl[i-1],bl[i]); l=np.linalg.norm(c); Q=rotm(c/l,math.atan2(l,bl[i-1]@bl[i])) if l>1e-6 else np.eye(3); e0=Q@H[i-1]@ax; e1=H[i]@ax; dl[i]=math.degrees(math.atan2(np.cross(e0,e1)@bl[i],e0@e1))
    J_=np.where(st==0,0,1e6)+C[0]; bk=[]; D_=st[:,None]-st[None,:] # to, from
    for i in range(1,n):
        T_=J_[None,:]+((D_+dl[i])/15)**2*.30+np.where(np.abs(D_+dl[i])>28,((np.abs(D_+dl[i])-28)/5)**2,0); k=T_.argmin(1); bk.append(k); J_=T_[np.arange(len(st)),k]+C[i]
    J_=J_+np.where(st%360==0,0,.02*n*(1-np.cos(np.radians(st)))); k=int(J_.argmin()); p=[k]
    for b in bk[::-1]: k=b[k]; p.append(k)
    p=st[np.array(p[::-1])]; tot=p+np.cumsum(dl); q=np.convolve(np.r_[2*tot[0]-tot[3:0:-1],tot,2*tot[-1]-tot[-2:-5:-1]],np.array([1,3,5,6,5,3,1])/24,'valid'); p=q-np.cumsum(dl)
    return [rotm(bl[i],math.radians(p[i]))@H[i] for i in range(n)]
DYN=dict(hd=(5.2,.62,.3),LH=(4.6,.46,.4),LT=(4.2,.42,0),fl=(6,.6,0),ch=(7.5,.62,.6),lean=(5.5,.6,.5),SL=(5,.5,0))
STATE={}
AUTH_DEF_R=((.45,-.62,-.35),(.3,.3,-.9))
def solve(keys,dur,loop=False,drag=.012,post=None,cuts=(),dyn=None,start=None,name=None):
    """keys: list of (time, {channel:value}); R/L = (blade direction, edge direction)"""
    n=int(round(dur*FPS))+1; T=np.arange(n)/FPS; P=dur if loop else None; c={}
    if start: # begin exactly in the pose another stroke is in at that moment
        st=STATE[start[0]]; i=min(len(st['T'])-1,int(round(start[1]*FPS))); k0={ch:tuple(st['c'][ch][i]) for ch in CH}; k0['turn']=(k0['turn'][0]-360*round(k0['turn'][0]/360),); k0['flip']=(k0['flip'][0]-360*round(k0['flip'][0]/360),); keys=[(0,{**k0,'R':st['c']['R'][i],**({'L':st['c']['L'][i]} if st['c']['L'] is not None else {})})]+[(t,p) for t,p in keys if t>0]
    for ch,(dv,lead) in CH.items():
        k=[(t,p[ch]) for t,p in keys if ch in p]
        if not k: k=[(0,dv)]
        k=[(t,(v,) if np.isscalar(v) else v) for t,v in k]
        if loop and k[-1][0]>=dur-1e-6 and len(k)>1: k=k[:-1]
        c[ch]=spline([a for a,_ in k],[b for _,b in k],(T+lead)%dur if loop else np.clip(T+lead,0,dur),P)
    REST=basis(V(0,-1,0),DA*[-1,1,1]); RESTL=basis(V(0,-1,0),DA)
    for ch,rest in (('R',REST),('L',RESTL)):
        k=[(t,p[ch]) for t,p in keys if ch in p]
        if not k:
            if ch=='L': c['L']=None; continue
            k=[(0,AUTH_DEF_R)]
        if loop and k[-1][0]>=dur-1e-6 and len(k)>1: k=k[:-1]
        c[ch]=qspline([a for a,_ in k],[b if isinstance(b,np.ndarray) else q2(basis(B(b[0]),B(b[1]))@rest.T) for _,b in k],(T-drag)%dur if loop else np.clip(T-drag,0,dur),P)
    if post: post(T,c)
    if cuts: apply_cuts(T,c,cuts)
    if dyn is not None:
        v=np.gradient(c['turn'][:,0])*FPS; add=np.stack([np.clip(v*.030,-46,46),(c['hr'][:,1]+c['sp'][:,1])*.10,(c['hr'][:,2]+c['sp'][:,2]+c['lean'][:,0])*.35+np.clip(-v*.006,-9,9)],1); c['hd']=c['hd']+add # the head looks where the spin goes
        for ch,(f,z,r) in {**DYN,**dyn}.items():
            if f: c[ch]=so(c[ch],f,z,r)
    if dyn is not None: # keep the hands out of the ribs
        for h in ('RH','LH'):
            x,y,z=c[h].T; r=.27*(1-ss(.05,.30,np.abs(z+.12)-.12)); q=np.sqrt(np.maximum(r*r-x*x,0)); k=ss(-.24,-.06,y)*(1-ss(0,1,(np.abs(x)-r+.05)/.10)); c[h][:,1]=y+k*np.logaddexp(0,(q-y)*30)/30
    if name:
        STATE[name]=dict(T=T,c={k:(None if v is None else v.copy()) for k,v in c.items()})
        if dyn is not None: STATE[name]['c']['hd']-=add
    ls,lf=np.radians(c['lean'][:,0]),np.radians(c['lean'][:,1]); c['hip']=c['hip']+np.stack([np.sin(ls)*.50,np.sin(lf)*.34,-(1-np.cos(np.hypot(ls,lf)))*.5],1); c['hr']=c['hr']+np.stack([T*0,c['lean'][:,1]*.55,c['lean'][:,0]*.55],1); c['sp']=c['sp']+np.stack([T*0,c['lean'][:,1]*.35,c['lean'][:,0]*.45],1)
    for ps in range(3 if dyn is not None else 1):
        out={b:([],[]) for b in BONES}; tips=[]; FA_=dict(R=[],L=[]); PT_={}
        for i in range(n):
            D={};X={}; g=lambda ch:c[ch][i]
            piv=V(0,0,.95)+B(g('hip')); tl=g('tilt'); Tl=Rx(tl[1])@Ry(-tl[0]); Zr=Rz(g('turn')[0]); Dr=Tl@Zr@Rx(g('flip')[0]); lift=B(g('lift')); D['root']=Dr; X['root']=lift+(Zr@piv-Dr@piv if abs(g('flip')[0])+abs(tl[0])+abs(tl[1])>.01 else V(0,0,0))
            # solve in the unturned frame, the root bone carries turn and flip
            D['hips']=ypr(g('hr')); X['hips']=J['hips']+B(g('hip')); sp=g('sp'); D['spine']=D['hips']@ypr(sp*.45); D['chest']=D['spine']@ypr(sp*.55+g('ch'))
            for b,p in (('spine','hips'),('chest','spine'),('neck','chest')): X[b]=X[p]+D[p]@(J[b]-J[p])
            hd=ypr(g('hd')); qc=q2(D['chest']); D['neck']=m3(slerp(qc,q2(hd),.45)); X['head']=X['neck']+D['neck']@(J['head']-J['neck']); D['head']=hd
            S0=X['chest']+D['chest']@(V(0,.01,1.335)-J['chest'])
            HR=m3(c['R'][i]); two=g('two')[0]
            for s,nn in ((-1,'R'),(1,'L')):
                mr=V(s,1,1); sh='shoulder_'+nn; tgt=S0+B(g(nn+'H')); Hq=HR if nn=='R' else (m3(c['L'][i]) if c['L'] is not None else None); gl=(GRIP-WR)*mr
                if nn=='L' and two>.001:
                    HL=basis(HR@V(0,-1,0),HR@(DA*[-1,1,1]))@basis(V(0,-1,0),DA).T; t2=(X['_gripR']+HR@V(0,.105,0)); tgt=tgt*(1-two)+t2*two; Hq=HL if Hq is None or two>.5 else Hq
                d0=J['upperarm_'+nn]-J[sh]; X[sh]=X['chest']+D['chest']@(J[sh]-J['chest'])
                # collar bone follows the hand
                v=D['chest'].T@(tgt-X[sh]); v0=norm(d0); v=norm(v); e=math.degrees(math.asin(np.clip(v[2],-1,1))); f=math.degrees(math.atan2(-v[1],abs(v[0])+.35)); lft=np.clip((e+20)*.32,-4,24); xs=g('S'+nn); D[sh]=D['chest']@Rz(-s*np.clip(f*.24+xs[0],-26,30))@Ry(-s*np.clip(lft+xs[1],-10,34))
                Sx=X[sh]+D[sh]@d0; X['upperarm_'+nn]=Sx
                for it in range(2 if Hq is None else 1):
                    Hw=Hq if Hq is not None else (D['forearm_'+nn] if it else np.eye(3))
                    W=tgt-Hw@gl if (Hq is not None or it) else tgt; dv=W-Sx; L=np.linalg.norm(dv); Lm=(UA+FA)*.9985; 
                    if L>Lm: dv*=Lm/L; L=Lm
                    L=max(L,.12); u=norm(dv); pole=norm(B(g(nn+'E'))); pole=pole+(B((s*-.25*0,-.55,-.85))*ss(.55,.95,abs(u@pole)) if dyn is not None else 0); pole=norm(pole-u*(u@pole)); ca=(UA*UA+L*L-FA*FA)/(2*UA*L); ca=np.clip(ca,-1,1); E=Sx+u*UA*ca+pole*UA*math.sqrt(1-ca*ca); W=Sx+u*L
                    u1=norm(E-Sx);u2=norm(W-E); hg=norm(np.cross(pole,u)); F0=basis(DA*mr,V(0,-1,0)); h0=F0[:,2]
                    # hinge: rest bends towards the front, so hinge = d x front
                    D['upperarm_'+nn]=np.array([u1,np.cross(hg,u1),hg]).T@np.array([DA*mr,np.cross(h0,DA*mr),h0]).T.T; D['forearm_'+nn]=np.array([u2,np.cross(hg,u2),hg]).T@np.array([DA*mr,np.cross(h0,DA*mr),h0]).T.T
                    if Hq is None:
                        lt=g('LT'); D['hand_'+nn]=D['forearm_'+nn]@Ry(s*lt[0])@rotm(DA*mr,math.radians(lt[1]))@Rz(lt[2]); D['forearm_'+nn]=D['forearm_'+nn]@rotm(DA*mr,math.radians(lt[1]*.5))
                X['forearm_'+nn]=E; X['hand_'+nn]=W
                if Hq is not None:
                    D['hand_'+nn]=Hq; FA_[nn].append(D['forearm_'+nn]); r=D['forearm_'+nn].T@Hq; ax=DA*mr; q=q2(r); tw=2*math.atan2(q[1:]@ax,q[0]); tw=(tw+math.pi)%(2*math.pi)-math.pi
                if dyn is not None and nn in PT_: tw=PT_[nn]+(tw-PT_[nn]+math.pi)%(2*math.pi)-math.pi; tw=PT_[nn]+np.clip(tw-PT_[nn],-.7,.7)
                PT_[nn]=tw; tw=np.clip(tw,-2.6,2.6); D['forearm_'+nn]=D['forearm_'+nn]@rotm(ax,tw*.6); D['upperarm_'+nn]=D['upperarm_'+nn]@rotm(ax,tw*.12)
                if nn=='R': X['_gripR']=W+Hq@gl
                f=.96 if nn=='R' or (c['L'] is not None or two>.5) else g('fl')[0]; D['finA_'+nn]=D['hand_'+nn]@Ry(s*(6+66*f)); D['finB_'+nn]=D['finA_'+nn]@Ry(s*(4+88*f)); D['thumb_'+nn]=D['hand_'+nn]@Ry(s*(4+30*f))@Rz(-s*18*f); D['weapon_'+nn]=D['hand_'+nn]
            for s,nn in ((-1,'R'),(1,'L')):
                fk=g('F'+nn); r,f,u,yaw,pit=fk; Fy=Rz(yaw); th,sn,ft,to='thigh_'+nn,'shin_'+nn,'foot_'+nn,'toe_'+nn; X[th]=X['hips']+D['hips']@(J[th]-J['hips']); an=J[ft]; ball=J[to]; base=B((r,f,u)); relb=Fy@V(0,ball[1]-an[1],0); bp=V(base[0],base[1],base[2]+ball[2])+relb
                Fd=Fy@Rx(pit); W=bp+Fd@(an-ball)*1.0 if pit>0 else V(base[0],base[1],base[2]+an[2]); l1=np.linalg.norm(J[sn]-J[th]);l2=np.linalg.norm(an-J[sn]); dv=W-X[th]; L=np.linalg.norm(dv); Lm=(l1+l2)*.9985
                if L>Lm: dv*=Lm/L; L=Lm
                L=max(L,.2); uu=norm(dv); pole=Rz(yaw*.35+g('hr')[0]*.5)@B(g('K'+nn)); pole=norm(pole-uu*(uu@pole)); ca=np.clip((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1); K=X[th]+uu*l1*ca+pole*l1*math.sqrt(1-ca*ca); W=X[th]+uu*L; hg=norm(np.cross(uu,pole))
                for b,a0,a1,p0,p1 in ((th,J[th],J[sn],X[th],K),(sn,J[sn],an,K,W)):
                    r0=norm(a1-a0); h0=norm(np.cross(r0,V(0,-1,0))); r1=norm(p1-p0); D[b]=np.array([r1,np.cross(hg,r1),hg]).T@np.array([r0,np.cross(h0,r0),h0])
                X[sn]=K; X[ft]=W; D[ft]=Fd; air=ss(.0,.09,u); D[to]=Fy@Rx(pit*air+(0 if pit>0 else pit)*(1-air)+18*air)
            tips.append((X['root']+D['root']@(X['_gripR']+HR@V(0,-.10,0)),X['root']+D['root']@(X['_gripR']+HR@V(0,-1.0,0))))
            for b in BONES:
                p=PAR[b]
                if b in D: q=q2(D[b] if p in (None,'root') else D[p].T@D[b]); 
                else: continue
                Q=out[b][0]
                if Q and q@Q[-1]<0: q=-q
                Q.append(q)
                if b=='root': out[b][1].append(X['root'])
                if b=='hips': out[b][1].append(X['hips']-J['hips'])
        if dyn is not None and ps<2:
            for h,m in (('R',-1),('L',1)):
                if c[h] is None or len(FA_[h])<n: continue
                Hn=roll_wrist([m3(q) for q in c[h]],FA_[h],m); q=[q2(x) for x in Hn]
                for z in range(1,n): q[z]=q[z] if q[z]@q[z-1]>0 else -q[z]
                c[h]=np.array(q)
    if name and dyn is not None:
        for h in 'RL':
            if c[h] is not None: STATE[name]['c'][h]=c[h].copy()
    tr={b:(np.array(q),np.array(l) if len(l) else None) for b,(q,l) in out.items() if len(q)}
    # a final small gaussian makes every curve smooth in velocity
    if loop:
        for b,(q,l) in tr.items(): q[-1]=q[0] if q[0]@q[-1]>0 else -q[0]
    def sm(a,w=(.2,.6,.2)):
        p=np.vstack([a[-2] if loop else a[0],a,a[1] if loop else a[-1]]); o=p[:-2]*w[0]+p[1:-1]*w[1]+p[2:]*w[2]; return o
    for b,(q,l) in tr.items(): q=sm(q); tr[b]=(q/np.linalg.norm(q,axis=1,keepdims=True),None if l is None else sm(l))
    tr['weapon_R']=tr['weapon_L']=None; tr={k:v for k,v in tr.items() if v is not None}
    return n,tr,np.array(tips)
