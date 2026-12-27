# Small modelling toolbox on top of bpy: lofts, SDF raycast lofts, atlas painting, skinning, export.
import bpy, numpy as np, math, os
np.seterr(over='ignore')
from PIL import Image
V=lambda *a: np.array(a,float)
def norm(v): v=np.asarray(v,float); return v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def ss(a,b,x): t=np.clip((np.asarray(x,float)-a)/(b-a),0,1); return t*t*(3-2*t)
def lerp(a,b,t): return a+(b-a)*t
def rotm(axis,ang):
    x,y,z=norm(axis); c,s=math.cos(ang),math.sin(ang); C=1-c
    return np.array([[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]])
# ---------- noise
def _h(ix,iy,seed):
    u=np.uint64; n=ix*u(374761393)+iy*u(668265263)+u((int(seed)*1442695040888963407)&(2**64-1))
    n=(n^(n>>u(13)))*u(1274126177); n=(n^(n>>u(29)))*u(0xbf58476d1ce4e5b9); return ((n^(n>>u(32)))&u(0xffffff)).astype(np.float64)/0xffffff
def noise2(x,y,seed=0,px=0,py=0):
    x,y=np.broadcast_arrays(np.asarray(x,float),np.asarray(y,float)); xi=np.floor(x).astype(np.int64); yi=np.floor(y).astype(np.int64); fx=x-xi; fy=y-yi
    fx=fx*fx*fx*(fx*(fx*6-15)+10); fy=fy*fy*fy*(fy*(fy*6-15)+10)
    w=lambda a,p: np.mod(a,p) if p else a
    f=lambda a,b: _h(w(xi+a,px).astype(np.uint64),w(yi+b,py).astype(np.uint64),seed)
    return (f(0,0)*(1-fx)+f(1,0)*fx)*(1-fy)+(f(0,1)*(1-fx)+f(1,1)*fx)*fy
def fbm(x,y,o=4,seed=0,px=0,py=0,g=.5):
    s=0;a=1;t=0
    for i in range(o): s=s+a*noise2(x*2**i,y*2**i,seed+i*17,px*2**i,py*2**i); t+=a; a*=g
    return s/t
# ---------- SDF
def ell(p,c,r): q=(p-np.array(c)); r=np.array(r); k0=np.linalg.norm(q/r,axis=-1); k1=np.linalg.norm(q/(r*r),axis=-1); return k0*(k0-1)/np.maximum(k1,1e-9)
def cap(p,a,b,r1,r2=None):
    a,b=np.array(a,float),np.array(b,float); r2=r1 if r2 is None else r2; ab=b-a; h=np.clip(((p-a)@ab)/(ab@ab),0,1); return np.linalg.norm(p-a-h[...,None]*ab,axis=-1)-(r1+(r2-r1)*h)
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def smax(a,b,k): return -smin(-a,-b,k)
# ---------- mesh collector
class Mesh:
    def __init__(s): s.v=[];s.n=0;s.f=[];s.uv=[];s.m=[];s.w=[];s.sharp=[];s.grids={}
    def add(s,verts,faces,uvs,mat,w,sharp=None):
        """w: list of (bone, weights array) ; uvs: per face list of corner uvs ; sharp: angle in deg above which edges are hard"""
        verts=np.asarray(verts,float); b=s.n; s.v.append(verts); s.n+=len(verts)
        s.f+= [tuple(i+b for i in f) for f in faces]; s.uv+=uvs; s.m+=[mat]*len(faces)
        for bone,ww in w: s.w.append((bone,b,np.broadcast_to(np.asarray(ww,float),(len(verts),)).copy()))
        if sharp is not None:
            fn=[norm(np.cross(verts[f[1]]-verts[f[0]],verts[f[2]]-verts[f[0]]) if np.linalg.norm(np.cross(verts[f[1]]-verts[f[0]],verts[f[2]]-verts[f[0]]))>1e-12 else np.cross(verts[f[2]]-verts[f[0]],verts[f[-1]]-verts[f[0]])) for f in faces]; e={}
            for k,f in enumerate(faces):
                for i in range(len(f)): e.setdefault(tuple(sorted((f[i],f[(i+1)%len(f)]))),[]).append(k)
            c=math.cos(math.radians(sharp)); s.sharp+=[(a+b,d+b) for (a,d),k in e.items() if len(k)==1 or fn[k[0]]@fn[k[1]]<c]
    def grid(s,P,rect,mat,w,closed=True,flip=False,capa=False,capb=False,sharp=None,name=None,uvw=None):
        """P: (rows, cols, 3) grid; cols wrap when closed. rect: atlas rect (x,y,w,h), u along cols, v along rows"""
        R,C=P.shape[:2]; x,y,W,H=rect; cc=C if closed else C-1; U=np.arange(C+1)/(cc); Vv=np.arange(R)/(R-1)
        if uvw is not None: Vv=uvw
        F=[];T=[]; q=lambda i,j:(x+W*(.004+.992*U[j]),y+H*(.004+.992*Vv[i]))
        for i in range(R-1):
            for j in range(cc):
                k=(j+1)%C; f=[i*C+j,i*C+k,(i+1)*C+k,(i+1)*C+j]; t=[q(i,j),q(i,j+1),q(i+1,j+1),q(i+1,j)]
                if flip: f=f[::-1];t=t[::-1]
                F.append(f);T.append(t)
        P2=P.reshape(-1,3); ex=[]
        for on,i in ((capa,0),(capb,R-1)):
            if on:
                ci=len(P2)+len(ex); ex.append(P[i].mean(0))
                for j in range(cc):
                    k=(j+1)%C; f=[ci,i*C+k,i*C+j] if i==0 else [ci,i*C+j,i*C+k]; m=(x+W*(U[j]+U[j+1])/2,q(i,0)[1]); t=[m,q(i,j+1),q(i,j)] if i==0 else [m,q(i,j),q(i,j+1)]
                    if flip: f=f[::-1];t=t[::-1]
                    F.append(f);T.append(t)
        if ex: P2=np.vstack([P2,ex])
        ww=[]
        for bone,a in w:
            a=np.asarray(a,float)
            if a.ndim==1 and len(a)==R: a=np.repeat(a[:,None],C,1)
            if a.ndim==2: a=a.reshape(-1); e=[a[0:C].mean()]*bool(capa)+[a[(R-1)*C:].mean()]*bool(capb); a=np.concatenate([a,e]) if e else a
            ww.append((bone,a))
        if closed: # tubes that came out inside-out are turned around
            c=P2.mean(0); Q=P2-c; vol=sum(Q[f[0]]@np.cross(Q[f[i]],Q[f[i+1]]) for f in F for i in range(1,len(f)-1))
            if vol<0: F=[f[::-1] for f in F]; T=[t[::-1] for t in T]
        s.add(P2,F,T,mat,ww,sharp)
        if name: s.grids[name]=np.concatenate([P,P[:,:1]],1) if closed else P
    def build(s,name,mats,arm=None):
        me=bpy.data.meshes.new(name); v=np.vstack(s.v); me.from_pydata(v.tolist(),[],s.f); uv=me.uv_layers.new(name='UVMap'); uv.data.foreach_set('uv',np.array([c for f in s.uv for t in f for c in t],np.float32))
        for m in mats: me.materials.append(m)
        me.polygons.foreach_set('material_index',s.m); me.polygons.foreach_set('use_smooth',[True]*len(s.f)); me.update()
        if s.sharp:
            S=set(tuple(sorted(e)) for e in s.sharp); at=me.attributes.new('sharp_edge','BOOLEAN','EDGE'); ed=np.empty(len(me.edges)*2,np.int32); me.edges.foreach_get('vertices',ed); at.data.foreach_set('value',[tuple(sorted(e)) in S for e in ed.reshape(-1,2).tolist()])
        ob=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(ob)
        if arm:
            W={}
            for bone,b,w in s.w:
                g=ob.vertex_groups.get(bone) or ob.vertex_groups.new(name=bone)
                for i in np.nonzero(w>.004)[0]: g.add([int(i)+b],float(w[i]),'ADD')
            ob.parent=arm; md=ob.modifiers.new('Armature','ARMATURE'); md.object=arm
        return ob
def frames(C,up):
    """frames along a polyline: tangent, side, up"""
    C=np.asarray(C,float); T=norm(np.gradient(C,axis=0)); A=[];B=[]; u=np.array(up,float)
    for t in T: a=norm(np.cross(u,t)); b=np.cross(t,a); A.append(a);B.append(b); u=b
    return T,np.array(A),np.array(B)
def ringgrid(C,A,B,r,n,ang0=0,sq=2.):
    """r: (rows,2) radii or (rows,n) polar radii; superellipse exponent sq"""
    a=np.arange(n)/n*2*np.pi+ang0; c,s_=np.cos(a),np.sin(a); C=np.asarray(C,float); r=np.asarray(r,float)
    if r.shape[1]==2:
        sq=np.broadcast_to(np.asarray(sq,float),(len(C),))[:,None]; d=(np.abs(c)**sq+np.abs(s_)**sq)**(-1/sq); X=r[:,:1]*c*d; Y=r[:,1:]*s_*d
    else: X=r*c;Y=r*s_
    return C[:,None]+A[:,None]*X[...,None]+B[:,None]*Y[...,None]
def sdfgrid(C,A,B,sdf,n,ang0=0,rmax=.4,grow=None,it=60):
    """march outwards from ring centres until the surface"""
    a=np.arange(n)/n*2*np.pi+ang0; D=A[:,None]*np.cos(a)[None,:,None]+B[:,None]*np.sin(a)[None,:,None]; r=np.full((len(C),n),.002); C=np.asarray(C,float)
    for _ in range(it): r=np.clip(r-sdf(C[:,None]+D*r[...,None])*.8,.001,rmax)
    if grow is not None: r=r+grow
    return C[:,None]+D*r[...,None]
def bez(p,t):
    p=[np.array(q,float) for q in p]; t=np.asarray(t)[:,None]
    while len(p)>1: p=[p[i]*(1-t)+p[i+1]*t if not callable(p[i]) else 0 for i in range(len(p)-1)]
    return p[0]
def crom(P,n):
    """n points on a catmull-rom through P"""
    P=np.asarray(P,float); Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]); t=np.linspace(0,len(P)-1-1e-6,n); i=t.astype(int); f=(t-i)[:,None]; a,b,c,d=Q[i],Q[i+1],Q[i+2],Q[i+3]
    return .5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f**3)
# ---------- atlas
class Atlas:
    def __init__(s,size): s.S=size; s.r={}; s.x=s.y=s.h=0; s.alb=np.zeros((size,size,3),np.float32)+.5; s.hgt=np.zeros((size,size),np.float32); s.rgh=np.full((size,size),.8,np.float32); s.met=np.zeros((size,size),np.float32); s.nrm=np.zeros((size,size,3),np.float32)+[.5,.5,1]; s.emi=np.zeros((size,size,3),np.float32)
    def rect(s,name,w,h):
        if name in s.r: return s.r[name]
        if s.x+w>s.S: s.x=0; s.y+=s.h; s.h=0
        assert s.y+h<=s.S,('atlas full',name); s.r[name]=(s.x/s.S,s.y/s.S,w/s.S,h/s.S); s.x+=w; s.h=max(s.h,h); return s.r[name]
    def paint(s,name,fn,grid=None,scale=(.3,.3),bump=1.):
        """fn(U,V,P) -> color, height(mm), rough, metal[, emissive]. scale: size of the rect in metres (for normals)"""
        x,y,w,h=[int(round(q*s.S)) for q in s.r[name]]; U,Vv=np.meshgrid((np.arange(w)+.5)/w,(np.arange(h)+.5)/h); U=np.clip((U-.004)/.992,0,1);Vv=np.clip((Vv-.004)/.992,0,1); P=None
        if grid is not None:
            R,C=grid.shape[:2]; a=Vv*(R-1);b=U*(C-1); i=np.minimum(a.astype(int),R-2);j=np.minimum(b.astype(int),C-2); fa=(a-i)[...,None];fb=(b-j)[...,None]
            P=(grid[i,j]*(1-fb)+grid[i,j+1]*fb)*(1-fa)+(grid[i+1,j]*(1-fb)+grid[i+1,j+1]*fb)*fa
        o=fn(U,Vv,P); c,hh,ro,me=o[:4]; sl=(slice(y,y+h),slice(x,x+w)); s.alb[sl]=c; s.rgh[sl]=ro; s.met[sl]=me
        if len(o)>4: s.emi[sl]=o[4]
        hh=np.broadcast_to(hh,U.shape)*bump*1e-3; gy,gx=np.gradient(hh); gx=gx*w/scale[0]; gy=gy*h/scale[1]; n=norm(np.dstack([-gx,-gy,np.ones_like(gx)])); s.nrm[sl]=n*.5+.5
    def save(s,base,ao=None,emi=False,q=90):
        f=lambda a:Image.fromarray((np.clip(a[::-1],0,1)*255+.5).astype(np.uint8))
        a=np.ones((s.S,s.S),np.float32) if ao is None else ao
        f(s.alb).save(base+'_color.png'); f(np.dstack([a,s.rgh,s.met])).save(base+'_orm.png'); f(s.nrm).save(base+'_normal.png')
        if emi: f(s.emi).save(base+'_emit.png')
def hexc(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16)/255 for i in (0,2,4)],np.float32)
def mixc(a,b,t): return a+(b-a)*np.asarray(t)[...,None]
def band(x,a,b,s=.004): return ss(a-s,a+s,x)*(1-ss(b-s,b+s,x))
def line(x,c,w,s=None): s=s or w; return 1-ss(w*.5,w*.5+s,np.abs(x-c))
# ---------- blender bits
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); import addon_utils
    addon_utils.enable('cycles',default_set=True); addon_utils.enable('io_scene_gltf2',default_set=True)
def img(path,noncolor=False):
    im=bpy.data.images.load(path); im.colorspace_settings.name='Non-Color' if noncolor else 'sRGB'; return im
def material(name,base=None,color=(1,1,1),rough=.7,metal=0,alpha=None,emi=False,double=False):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; m.use_backface_culling=not double
    b.inputs['Base Color'].default_value=(*color,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if base:
        t=lambda p,nc: (lambda n:(setattr(n,'image',img(p,nc)),n)[1])(nt.nodes.new('ShaderNodeTexImage'))
        c=t(base+'_color.png',False); nt.links.new(c.outputs[0],b.inputs['Base Color'])
        if os.path.exists(base+'_orm.png'): o=t(base+'_orm.png',True); s=nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(o.outputs[0],s.inputs[0]); nt.links.new(s.outputs[1],b.inputs['Roughness']); nt.links.new(s.outputs[2],b.inputs['Metallic'])
        if os.path.exists(base+'_normal.png'): n=t(base+'_normal.png',True); k=nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(n.outputs[0],k.inputs['Color']); nt.links.new(k.outputs[0],b.inputs['Normal'])
        if emi: e=t(base+'_emit.png',False); nt.links.new(e.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=1
        if alpha: nt.links.new(c.outputs[1],b.inputs['Alpha'])
    return m
def armature(name,bones):
    """bones: {name:(parent,(x,y,z))}. Every bone keeps world axes at rest, so runtime maths stays simple."""
    a=bpy.data.armatures.new(name); ob=bpy.data.objects.new(name,a); bpy.context.collection.objects.link(ob); bpy.context.view_layer.objects.active=ob; bpy.ops.object.mode_set(mode='EDIT')
    for n,(p,h) in bones.items():
        b=a.edit_bones.new(n); b.head=h; b.tail=(h[0],h[1]+.06,h[2]); b.roll=0
        if p: b.parent=a.edit_bones[p]
    bpy.ops.object.mode_set(mode='OBJECT')
    for b in ob.pose.bones: b.rotation_mode='QUATERNION'
    return ob
def actions(arm,clips,fps=60):
    """clips: {name:(frames, {bone:(quats Nx4 wxyz, locs Nx3 or None)})} -> one action per clip on its own NLA track"""
    arm.animation_data_create(); sc=bpy.context.scene; sc.render.fps=fps
    for name,(n,tr) in clips.items():
        ac=bpy.data.actions.new(name); sl=ac.slots.new(id_type='OBJECT',name=arm.name); la=ac.layers.new('L'); st=la.strips.new(type='KEYFRAME'); cb=st.channelbag(sl,ensure=True); fr=np.arange(n,dtype=np.float32)
        for bone,v in tr.items():
            for path,arr in zip(('rotation_quaternion','location','scale'),v):
                if arr is None: continue
                g=cb.groups.get(bone) or cb.groups.new(bone)
                for i in range(arr.shape[1]):
                    fc=cb.fcurves.new(f'pose.bones["{bone}"].{path}',index=i); fc.group=g; fc.keyframe_points.add(n); co=np.empty(n*2,np.float32); co[::2]=fr; co[1::2]=arr[:,i]; fc.keyframe_points.foreach_set('co',co); fc.keyframe_points.foreach_set('interpolation',[1]*n); fc.update()
        ac.use_fake_user=True; t=arm.animation_data.nla_tracks.new(); t.name=name; s=t.strips.new(name,0,ac); s.action_slot=sl; t.mute=True
def bake_ao(ob,size,samples=48,dist=.35):
    """ambient occlusion of the object (and everything visible) into its UV layout"""
    sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=samples; sc.cycles.device='CPU'; w=sc.world or bpy.data.worlds.new('W'); sc.world=w; w.light_settings.distance=dist
    im=bpy.data.images.new('ao',size,size,float_buffer=False); im.colorspace_settings.name='Non-Color'; ns=[]
    for m in ob.data.materials:
        m.use_nodes=True; n=m.node_tree.nodes.new('ShaderNodeTexImage'); n.image=im; m.node_tree.nodes.active=n; ns.append((m,n))
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active=ob; sc.render.bake.margin=6; bpy.ops.object.bake(type='AO')
    a=np.empty(size*size*4,np.float32); im.pixels.foreach_get(a)
    for m,n in ns: m.node_tree.nodes.remove(n)
    return a.reshape(size,size,4)[...,0]
def export(path,obs,anim=True,tangents=False):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=path,export_format='GLB',use_selection=True,export_animations=anim,export_animation_mode='NLA_TRACKS',export_force_sampling=False,export_optimize_animation_size=False,export_skins=True,export_yup=True,export_image_format='WEBP',export_image_quality=88,export_tangents=tangents,export_materials='EXPORT',export_influence_nb=4,export_attributes=False,export_morph=False)
