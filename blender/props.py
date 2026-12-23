"""Items, Streckendeko und Landschaft – alles ein GLB, pro Objekt ein Mesh."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib import *
import lib
random.seed(11); sin = lambda a: math.sin(math.radians(a)); cos = lambda a: math.cos(math.radians(a))
OUT = []; X = [0]
def done(name, ao=.8, floor=0, lo=.4, rays=20):
    o = join(name); bake_ao([o], ao, rays, lo, floor=floor) if ao else None; OUT.append(o); return o
RED, WOOD, DWOOD, STONE, GOLD, WHT = M('#e0402c',.45), M('#a8683a',.7,col2='#c08350'), M('#5b3a2a',.75), M('#9aa0ad',.85,col2='#b8bdc7'), M('#ffc93c',.22,.8), M('#fbf6ec',.5)
def rock(name, s, c1, c2, seed, sy=1, sub=3, flat=.0, freq=1.1):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1); o = V((seed*7.1,seed*3.3,seed))
    for v in bm.verts:
        n = v.co.normalized(); d = 1+.42*noise.noise(n*freq+o)+.18*noise.noise(n*freq*2.7+o); q = n*d
        for ax in ((1,.3,.2),(-.4,1,.5),(-.6,-.7,.5),(.5,-.8,.7),(.1,.2,1)):  # Facetten
            a = V(ax).normalized(); k = q.dot(a); q -= a*max(0,k-.86)*.85
        v.co = V((q.x*s[0], q.y*s[2], q.z*s[1]*sy))
    finish_mesh(bm, M(c1,.88,col2=c2), smooth=32); return done(name, 1.2)
# ---------- Items ----------
def items():
    # Itembox: Glueckswuerfel mit Stern
    rbox((0,0,0),(.9,.9,.9),M('#ff5fa8',.12,.1,col2='#5fd8ff'),.16,seg=4,sub=0)
    for r in ((0,0,0),(0,90,0),(0,180,0),(0,270,0),(-90,0,0),(90,0,0)): plate(star(.27,.52),.08,M('#fff3b0',.2,0,1.5),bev=.02); xf(lib.parts[-1],(0,0,.47)); xf(lib.parts[-1],(0,0,0),r)
    for r in ((0,0,0),(0,90,0),(90,0,0)): torus((0,0,0),.655,.03,GOLD,rot=r,axis='z',seg=36,rseg=6)
    done('box',0)
    ell((0,0,0),(.2,.2,.2),M('#8ff6ff',.1,0,1.3),seg=14,rings=10); torus((0,0,0),.29,.02,M('#fff3b0',.2,0,1.8),rot=(65,20,0),axis='y',seg=24,rseg=5); done('orb',0)
    # Onigiri mit frechem Gesicht
    pts = [(cos(a)*(.5+.09*math.cos(math.radians(3*(a-90)))),sin(a)*(.5+.09*math.cos(math.radians(3*(a-90))))) for a in range(0,360,12)]
    plate(pts,.42,M('#fffdf6',.75),(0,.5,0),bev=.13,smooth=80); rbox((0,.2,0),(.46,.4,.45),M('#1f3a2c',.6),.03)
    for sx in (-1,1): ell((sx*.15,.62,.215),(.045,.065,.03),M('#23202c',.2),seg=12,rings=8); ell((sx*.27,.52,.2),(.055,.035,.02),M('#ff9ab0',.6),seg=10,rings=6)
    torus((0,.53,.215),.045,.014,M('#23202c',.3),axis='z',seg=14,rseg=5); done('onigiri',.4)
    # Taiyaki
    sweep([(0,.0,.62),(0,.02,.38),(0,.0,.0),(0,.0,-.36),(0,.02,-.5)],lambda t:.17*(math.sin(min(1,t*1.25+.12)*3.0)**.6 if t<.86 else .55),lambda t:.3*(math.sin(min(1,t*1.2+.12)*2.9)**.6 if t<.86 else .3),M('#d98a3a',.45,col2='#f0b060'),seg=16,n=6)
    plate([(0,0),(-.3,.3),(-.42,.26),(-.3,.0),(-.42,-.26),(-.3,-.3)],.16,M('#d98a3a',.45),(0,.02,-.45),plane='yz',bev=.05)
    for sx in (-1,1):
        ell((sx*.15,.08,.4),(.03,.055,.055),M('#3a1f12',.3),seg=12,rings=8); plate([(-.12,0),(.1,.05),(.06,-.12)],.05,M('#c47a30',.5),(sx*.19,-.05,.08),plane='yz',bev=.015)
        for i in range(3):
            for j in range(2+i%2): torus((sx*(.155),-.08+j*.11-(i%2)*.05,.12-i*.15),.06,.012,M('#b86a26',.5),seg=12,rseg=4)
    plate([(-.25,0),(.2,0),(.05,.14),(-.2,.1)],.08,M('#c47a30',.5),(0,.27,-.02),plane='yz',bev=.02); done('fish',.3,None)
    # Liebesbrief
    rbox((0,0,0),(.78,.52,.06),M('#fff4f8',.6),.02); plate([(-.38,.25),(.38,.25),(0,-.06)],.03,M('#ffd3e6',.6),(0,0,.04),bev=.008); plate(heart(.13),.05,M('#ff2f7a',.2),(0,.0,.07),bev=.018)
    for sx in (-1,1):
        for i in range(3): sweep([(sx*.36,.05,-.03),(sx*(.6-.08*i),.28-.13*i,-.1),(sx*(.86-.14*i),.3-.2*i,-.2)],lambda t:.09*(1-max(0,t-.7)*2.6),lambda t:.02,WHT,up=(0,0,1),seg=7)
    done('letter',0)
    plate(heart(.42),.26,M('#ff4f9e',.12,0,.55),bev=.11,smooth=80); done('heart',0)
    # Raketenfaust
    cyl((0,0,-.5),(0,0,.05),.17,.2,M('#ff8a1c',.35,.1),seg=20,bev=.03); rbox((0,0,.25),(.42,.42,.38),M('#eef1f4',.35,.1),.08)
    for i in range(4): rbox((-.15+i*.1,.02,.46),(.09,.3,.14),M('#eef1f4',.35,.1),.03)
    rbox((.0,-.16,.46),(.3,.09,.16),M('#ff8a1c',.35,.1),.03); torus((0,0,-.2),.2,.03,M('#4a5162',.4,.6),axis='z',seg=20,rseg=6); lathe([(.1,0),(.16,-.12),(.14,-.13)],M('#4a5162',.4,.6),(0,0,-.5),axis='z',seg=16); ell((0,0,-.6),(.12,.12,.06),M('#ffb14a',.3,0,2.6),seg=12,rings=6); done('fist',.25,None)
    # Meteor
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1.3)
    for v in bm.verts: v.co *= 1+.28*noise.noise(v.co*1.2)+.1*noise.noise(v.co*3)
    ob = finish_mesh(bm, M('#4a2a2a',.8), smooth=25); ca = ob.data.color_attributes['Col']; uv = ob.data.uv_layers[0]
    for p in ob.data.polygons:
        if noise.noise(p.center*1.7+V((3,1,2))) > .12:
            for li in p.loop_indices: ca.data[li].color = (*srgb('#ff7a1f'),1); uv.data[li].uv = (.5,3.0)
    done('meteor',0)
    # Doppelgaenger-Attrappe
    ell((0,1.18,0),(.42,.4,.4),M('#4a2bb8',.7,col2='#6a45f0'),seg=20,rings=12); sweep([(0,.1,0),(0,.5,0),(0,.85,0)],lambda t:.32-.1*t,lambda t:.28-.1*t,M('#2b2547',.75),seg=14)
    for sx in (-1,1): cyl((sx*.22,1.45,0),(sx*.3,1.82,0),.14,.01,M('#6a45f0',.7),seg=12,bev=0); ell((sx*.14,1.2,.36),(.06,.075,.05),M('#7dffe0',.2,0,2),seg=10,rings=8)
    plate([(-.2,-.13),(.2,-.13),(.2,.13),(-.2,.13)],.03,WHT,(0,.68,.33),bev=.008); done('clone',.5)
# ---------- Landschaft ----------
CELL = {'blossom':(0,.5),'leaf':(.5,.5),'grass':(0,0),'needle':(.5,0)}
def cards(name, blobs, cell, per, size, top, bot, up=.25, seed=1):
    """Laub aus Bildkarten; Normalen zeigen vom Kronenzentrum weg -> weiches, malerisches Licht"""
    rnd = random.Random(seed); vs, fs, uvs, cols, nrm = [], [], [], [], []; u0, v0 = CELL[cell]; ys = [b[0][1]+b[1]*q for b in blobs for q in (-1,1)]; lo, hi = min(ys), max(ys); cen = sum((V(b[0]) for b in blobs), V())/len(blobs); a, b = V(srgb(bot)), V(srgb(top))
    for c, r in blobs:
        for i in range(int(per*r*r)):
            z = 1-2*(i+.5)/max(1,int(per*r*r)); th = i*2.399963+rnd.random(); q = math.sqrt(1-z*z); d = V((q*math.cos(th), z, q*math.sin(th))); p = V(c)+V((d.x*r, d.y*r*.82, d.z*r))*rnd.uniform(.72,1.0)
            f = (d+V((rnd.gauss(0,.45),rnd.gauss(0,.45),rnd.gauss(0,.45)))).normalized(); t = f.cross(V((0,1,0))); t = t.normalized() if t.length > .05 else V((1,0,0)); bt = t.cross(f); an = rnd.random()*6.28; t, bt = t*math.cos(an)+bt*math.sin(an), bt*math.cos(an)-t*math.sin(an); s = size*rnd.uniform(.75,1.2); k = len(vs)
            for (x, y) in ((-1,-1),(1,-1),(1,1),(-1,1)):
                w = p+t*x*s+bt*y*s; vs.append(B(w)); uvs.append((u0+(x*.49+.5)*.5, v0+(y*.49+.5)*.5)); g = max(0,min(1,(w.y-lo)/(hi-lo))); inn = min(1,((w-V(c)).length/r)**1.5); m = (a+(b-a)*(g**.8))*(.62+.38*inn)*rnd.uniform(.93,1.05); cols.append(m); n = ((w-V(c)).normalized()*.6+(w-cen).normalized()*.5+V((0,up,0))).normalized(); nrm.append(B(n))
            fs.append((k,k+1,k+2,k+3))
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); uv = me.uv_layers.new(name='UV'); ca = me.color_attributes.new('Col','FLOAT_COLOR','CORNER')
    for l in me.loops: uv.data[l.index].uv = uvs[l.vertex_index]; ca.data[l.index].color = (*cols[l.vertex_index],1)
    me.shade_smooth(); me.normals_split_custom_set_from_vertices(nrm); ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob); me.materials.append(stdmat()); OUT.append(ob); return ob
def trees():
    bark = M('#4a3030',.85,col2='#6b4540')
    def trunk(name, P, r0, br):
        tube(P, r0, bark, r0*.45, seg=9, n=4)
        for i in range(5): a=i*72+10; strand([(sin(a)*r0*.4,.5,cos(a)*r0*.4),(sin(a)*r0*1.3,.12,cos(a)*r0*1.3),(sin(a)*r0*2.6,-.08,cos(a)*r0*2.6)],r0*.5,r0*.5,bark,seg=5)
        for b in br: tube(b, r0*.42, bark, r0*.12, seg=6, n=3)
        done(name, 1.0)
    trunk('sakura_t',[(0,-.2,0),(.15,1.4,.1),(-.1,2.6,.0),(.2,3.8,-.1)],.34,[[(-.02,2.3,0),(-.9,3.3,.3),(-1.7,4.0,.4)],[(.05,2.8,0),(1.0,3.6,-.3),(1.8,4.2,-.4)],[(0,2.9,0),(.1,3.8,.9),(.2,4.4,1.5)],[(.1,3.2,0),(-.1,4.1,-.9),(-.2,4.7,-1.4)]])
    cards('sakura_l',[((-1.7,4.4,.4),1.45),((1.8,4.6,-.4),1.5),((.2,4.8,1.5),1.4),((-.2,5.1,-1.4),1.35),((.1,5.9,0),1.6),((-1.0,5.5,-.9),1.1),((1.2,5.6,.9),1.1)],'blossom',17,.92,'#ffd3e4','#e87aa8')
    trunk('baum_t',[(0,-.2,0),(-.1,1.5,.1),(.1,3.0,0),(0,4.2,0)],.32,[[(0,2.4,0),(.9,3.4,.2),(1.4,4.0,.3)],[(0,2.7,0),(-.9,3.6,-.2),(-1.4,4.2,-.2)]])
    cards('baum_l',[((1.3,4.3,.3),1.4),((-1.4,4.5,-.2),1.4),((0,4.6,1.2),1.3),((0,5.6,0),1.7),((.1,4.6,-1.2),1.3)],'leaf',18,.9,'#a6dc5a','#2f7d4a',seed=2)
    trunk('kiefer_t',[(0,-.2,0),(.4,1.6,0),(-.1,3.2,.1),(.5,4.8,0)],.26,[[(.3,1.9,0),(1.2,2.5,.2)],[(0,2.9,0),(-1.2,3.4,-.1)],[(.2,3.9,0),(1.3,4.4,.1)]])
    cards('kiefer_l',[((1.3,2.8,.2),1.05),((-1.3,3.7,-.1),1.15),((1.4,4.7,.1),1.0),((.5,5.4,0),1.3)],'needle',26,.85,'#5fae6a','#1f5a4a',up=.6,seed=3)
    # Grasbueschel: zwei gekreuzte Karten
    vs, fs, uv, cl = [], [], [], []
    for k,a in enumerate((20,140,260)):
        i=len(vs); vs += [B((-cos(a)*.42,-.05,-sin(a)*.42)),B((cos(a)*.42,-.05,sin(a)*.42)),B((cos(a)*.42,.72,sin(a)*.42)),B((-cos(a)*.42,.72,-sin(a)*.42))]; fs.append((i,i+1,i+2,i+3)); uv += [(.02,.0),(.48,.0),(.48,.49),(.02,.49)]; cl += [.62,.62,1,1]
    me = bpy.data.meshes.new('gras'); me.from_pydata(vs,[],fs); u = me.uv_layers.new(name='UV'); ca = me.color_attributes.new('Col','FLOAT_COLOR','CORNER')
    for l in me.loops: u.data[l.index].uv = uv[l.vertex_index]; c = cl[l.vertex_index]; ca.data[l.index].color = (c,c,c,1)
    me.normals_split_custom_set_from_vertices([B((0,1,0))]*len(vs)); ob = bpy.data.objects.new('gras',me); bpy.context.scene.collection.objects.link(ob); me.materials.append(stdmat()); OUT.append(ob)
    # Bambus
    rnd = random.Random(8)
    for i in range(7):
        x, z = rnd.uniform(-.8,.8), rnd.uniform(-.8,.8); h = rnd.uniform(4.5,7); lean = rnd.uniform(-.5,.5)
        for k in range(6): cyl((x+lean*(k/6)**2,h*k/6,z),(x+lean*((k+1)/6)**2,h*(k+1)/6-.02,z),.075,.07,M('#6fae45',.45,col2='#93c95a'),seg=6,bev=0)
        for k in range(7): a=rnd.random()*360; y=h*rnd.uniform(.5,1); p=(x+lean*(y/h)**2,y,z); L=rnd.uniform(.5,.9); strand([p,(p[0]+sin(a)*L*.6,y+.12,p[2]+cos(a)*L*.6),(p[0]+sin(a)*L,y-.12,p[2]+cos(a)*L)],.075,.012,M('#7cc653',.6),n=3,seg=5)
    done('bambus',.5)
def rocks():
    rock('fels1',(1.5,1.1,1.3),'#7d8494','#b7bcc6',1); rock('fels2',(1.1,1.9,1.0),'#747b8c','#aeb4c0',2); rock('lava1',(1.7,1.6,1.5),'#2a1f2b','#5a3f48',3); rock('lava2',(1.2,3.4,1.1),'#241a28','#4d3540',4,freq=1.5)
    # Vulkanspitze
    strand([(0,-.5,0),(.4,3,.1),(.1,7,-.2),(.9,11,.2)],2.0,1.8,M('#2b1f2c',.85,col2='#6a4048'),seg=9); lib.parts[-1].data.set_sharp_from_angle(angle=.4); strand([(1.6,-.5,.6),(2.2,2,.8),(2.0,5,.6)],1.1,1.0,M('#2b1f2c',.85,col2='#5a3a44'),seg=7); done('zacken',2)
    # Kristalle
    for i,(x,z,h,r,a) in enumerate(((0,0,2.6,.42,4),(.6,.2,1.7,.3,24),(-.55,.1,1.9,.32,-22),(.1,.55,1.2,.24,10),(-.2,-.5,1.4,.26,-12))):
        lathe([(r*.7,-.3),(r,h*.3),(r*.92,h*.72),(.01,h)],M('#7a3cff',.08,.1,.55,col2='#ff8af0'),(x,0,z),rot=(0,i*30,-a),seg=6,smooth=10)
    done('kristall',0)
    # Schwebende Insel
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=4, radius=1)
    for v in bm.verts:
        p = v.co.copy(); n = noise.noise(p*1.6+V((4,2,1))); 
        if p.z > 0: p.z *= .16+.1*n; p.x *= 1+.12*n; p.y *= 1+.12*n
        else: k = -p.z; s = 1-.55*k+.25*noise.noise(p*3); p.x *= s; p.y *= s; p.z *= 1.15+.7*noise.noise(p*2.3)
        v.co = V((p.x*6,p.y*6,p.z*6))
    ob = finish_mesh(bm, M('#8a7a8c',.9), smooth=30); ca = ob.data.color_attributes['Col']
    for p in ob.data.polygons:
        g = p.normal.z > .55 and p.center.z > -.3
        for li in p.loop_indices: z = ob.data.vertices[ob.data.loops[li].vertex_index].co.z; c = srgb('#86d06a') if g else [a+(b-a)*min(1,max(0,(z+7)/7)) for a,b in zip(srgb('#6a5a86'),srgb('#c9b3a6'))]; ca.data[li].color = (*c,1)
    done('insel',2.5,None)
    # Wolke
    for x,y,z,r in ((0,0,0,1.5),(1.5,-.2,.2,1.15),(-1.5,-.15,-.1,1.2),(.7,.7,-.3,1.1),(-.7,.6,.3,1.0),(2.5,-.45,0,.75),(-2.5,-.4,.1,.8),(.2,-.1,1.0,1.0)): ell((x,y,z),(r,r*.85,r),M('#dfe6ff',.95,col2='#ffffff'),seg=14,rings=9)
    done('wolke',1.4,None,.72)
# ---------- Bauten ----------
def roof(w, d, y, h, mat, over=.5, curve=.35, ridge=None):
    """geschwungenes Dach"""
    N=10; bm=bmesh.new(); rows=[]
    for side in (1,-1):
        rows=[]
        for j in range(5):
            t=j/4; z=side*(d/2+over)*(1-t); yy=y+h*(t**1.6 if t<1 else 1); row=[]
            for i in range(N+1): u=i/N*2-1; row.append(bm.verts.new(B((u*(w/2+over)*(1-.12*t),yy+curve*abs(u)**3*(1-t),z))))
            rows.append(row)
        for a,b in zip(rows,rows[1:]):
            for i in range(N): bm.faces.new((a[i],a[i+1],b[i+1],b[i]))
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.001); finish_mesh(bm,mat,smooth=40,mods=[('SOLIDIFY',dict(thickness=.16,offset=1))])
    n=int((w+2*over)/.42)
    for side in (1,-1):
        for i in range(n):
            u=(i+.5)/n*2-1; P=[(u*(w/2+over)*(1-.12*t),y+h*(t**1.6)+curve*abs(u)**3*(1-t)+.1,side*(d/2+over+.02)*(1-t)) for t in (0,.33,.66,.98)]; sweep(P,lambda t:.075,lambda t:.075,mat,seg=5,n=2)
    rm = ridge or mat; sweep([(-(w/2+over)*.9,y+h+.28,0),(0,y+h+.12,0),((w/2+over)*.9,y+h+.28,0)],lambda t:.15,lambda t:.17,rm,seg=8)
    for sx in (-1,1): ell((sx*(w/2+over)*.9,y+h+.36,0),(.16,.26,.2),rm,seg=10,rings=8)
def buildings():
    TILE, TILE2 = M('#3d5a8a',.45,.1), M('#c8402f',.45); PLA = M('#fff5e4',.7)
    # Teehaus
    rbox((0,.25,0),(5,.5,4),STONE,.06); rbox((0,1.7,0),(4.2,2.6,3.2),PLA,.04)
    for x in (-2.1,-.7,.7,2.1):
        for z in (-1.6,1.6): rbox((x,1.7,z),(.18,2.7,.18),DWOOD,.02)
    for z in (-1.62,1.62):
        rbox((0,2.85,z),(4.4,.16,.16),DWOOD,.02); rbox((0,.75,z),(4.4,.14,.16),DWOOD,.02)
        for x in (-1.4,0,1.4): rbox((x,1.75,z*1.005),(1.1,1.5,.05),M('#ffe7ae',.6,0,.55),.01); [rbox((x-.36+i*.36,1.75,z*1.03),(.04,1.5,.03),DWOOD,.005,seg=1) for i in range(3)]; [rbox((x,1.25+i*.5,z*1.03),(1.1,.04,.03),DWOOD,.005,seg=1) for i in range(3)]
    roof(4.4,3.4,3.0,1.5,TILE,.8,.45); done('haus',1.6)
    # Pagode
    y=0; rbox((0,.4,0),(7,.8,7),STONE,.1)
    for i in range(5):
        w=5.2-i*.75; b=.8+i*3.0; rbox((0,b+1,0),(w*.72,2.1,w*.72),RED if i%2==0 else PLA,.04)
        for sx in (-1,1):
            for sz in (-1,1): rbox((sx*w*.36,b+1,sz*w*.36),(.2,2.2,.2),DWOOD,.02)
            rbox((sx*w*.365,b+1.1,0),(.05,1.1,w*.3),M('#ffd98a',.5,0,.9),.01); rbox((0,b+1.1,sx*w*.365),(w*.3,1.1,.05),M('#ffd98a',.5,0,.9),.01)
        N=8; bm=bmesh.new(); rows=[]
        for t in (0,.5,1):
            r=(w*.5+1.0)*(1-t)+w*.33*t; row=[]
            for k in range(4*N): s=k/N; q=int(s); u=(s-q)*2-1; x,z=[(u,-1),(1,u),(-u,1),(-1,-u)][q]; row.append(bm.verts.new(B((x*r,b+2.05+.95*t**1.5+.42*abs(u)**4*(1-t),z*r))))
            rows.append(row)
        for a,c in zip(rows,rows[1:]):
            for k in range(4*N): bm.faces.new((a[k],a[(k+1)%(4*N)],c[(k+1)%(4*N)],c[k]))
        finish_mesh(bm,TILE,smooth=35,mods=[('SOLIDIFY',dict(thickness=.2,offset=1))])
    cyl((0,15.6,0),(0,19,0),.12,.04,GOLD,seg=10); [torus((0,16.4+k*.45,0),.42-.05*k,.05,GOLD,axis='y',seg=16,rseg=6) for k in range(5)]; ell((0,19.1,0),(.16,.24,.16),GOLD,seg=10,rings=8); done('pagode',2)
    # Steinlaterne
    for r,y,h in ((.42,.0,.2),(.3,.2,.12)): cyl((0,y,0),(0,y+h,0),r,r*.9,STONE,seg=6,bev=.03)
    cyl((0,.3,0),(0,1.1,0),.14,.12,STONE,seg=10); cyl((0,1.1,0),(0,1.25,0),.22,.36,STONE,seg=6); rbox((0,1.45,0),(.38,.36,.38),M('#ffd27a',.5,0,1.7),.03)
    for sx in (-1,1):
        for sz in (-1,1): rbox((sx*.2,1.45,sz*.2),(.07,.4,.07),STONE,.01)
    lathe([(.56,0),(.5,.06),(.2,.3),(.06,.38)],STONE,(0,1.64,0),seg=6,smooth=20); ell((0,2.08,0),(.09,.13,.09),STONE,seg=8,rings=6); done('laterne',.6)
    # Papierlampion-Kette (Segment 4 m)
    tube([(-2,.3,0),(0,-.05,0),(2,.3,0)],.02,M('#30303c',.8),seg=5)
    for i,x in enumerate((-1.5,-.5,.5,1.5)): c='#ff5a4a' if i%2==0 else '#fff0d8'; yy=-.05+.09*x*x*.95; lathe([(.08,0),(.2,.06),(.25,.2),(.2,.34),(.08,.4)],M(c,.6,0,1.0),(x,yy-.48,0),seg=14); cyl((x,yy-.1,0),(x,yy-.05,0),.08,.08,BL,seg=10,bev=0); cyl((x,yy-.5,0),(x,yy-.46,0),.08,.08,BL,seg=10,bev=0)
    done('lampions',0)
    # Startbogen
    for sx in (-1,1):
        cyl((sx*10.4,-3,0),(sx*10.0,8.4,0),.55,.45,RED,seg=20,bev=.05); cyl((sx*10.42,-.3,0),(sx*10.4,.9,0),.68,.66,M('#23232e',.5),seg=20,bev=.05); torus((sx*10.1,5.6,0),.52,.08,GOLD,axis='y',seg=20,rseg=8)
        rbox((sx*8.3,2.9,.1),(.06,3.2,.9),M('#ffd23e',.6),.02); xf(lib.parts[-1],(0,0,0))
    sweep([(-12.6,9.35,0),(-6,8.75,0),(0,8.6,0),(6,8.75,0),(12.6,9.35,0)],lambda t:.62,lambda t:.42,RED,seg=12,sq=5,n=5); sweep([(-13,9.95,0),(-6,9.25,0),(0,9.08,0),(6,9.25,0),(13,9.95,0)],lambda t:.8,lambda t:.2,M('#23232e',.4),seg=12,sq=5,n=5)
    rbox((0,6.9,0),(21,.55,.55),RED,.06); rbox((0,7.75,0),(1.2,1.5,.3),M('#23232e',.4),.04); plate(star(.48),.1,GOLD,(0,7.75,.2),bev=.03); plate(star(.48),.1,GOLD,(0,7.75,-.2),rot=(0,180,0),bev=.03)
    done('tor',1.6,None)
    # Kleines Tor fuer Alleen
    for sx in (-1,1): cyl((sx*8.9,-3,0),(sx*8.7,6.6,0),.36,.3,RED,seg=14,bev=.03); cyl((sx*8.92,-.3,0),(sx*8.9,.5,0),.45,.44,M('#23232e',.5),seg=14,bev=.03)
    sweep([(-10.4,7.3,0),(0,6.75,0),(10.4,7.3,0)],lambda t:.4,lambda t:.28,RED,seg=8,sq=5,n=5); sweep([(-10.7,7.65,0),(0,7.08,0),(10.7,7.65,0)],lambda t:.5,lambda t:.12,M('#23232e',.4),seg=8,sq=5,n=5); rbox((0,5.7,0),(18,.36,.36),RED,.04); done('tor2',1,None)
    # Daemonentor (Endgegner-Maske, frei erfunden)
    dk, ho, em = M('#4a1a22',.55,col2='#8a2a2a'), M('#f0dcb8',.4,col2='#fff6de'), M('#ffb02e',.3,0,2.6)
    for sx in (-1,1):
        sweep([(sx*11,-4,0),(sx*11.6,3,0),(sx*10.6,8,0),(sx*7,11.5,0)],lambda t:2.0-.3*t,lambda t:1.7,dk,up=(0,0,1),seg=12,sq=3,n=5); strand([(sx*7.6,12.4,.4),(sx*11,15.5,.6),(sx*11.2,19.5,1.2),(sx*8.4,22.5,2)],1.35,1.2,ho,seg=10,n=6)
        ell((sx*4.4,12.6,1.75),(1.75,1.0,.6),M('#23101a',.6),rot=(0,0,sx*20),seg=18,rings=12); ell((sx*4.3,12.5,2.15),(1.2,.6,.4),em,rot=(0,0,sx*22),seg=16,rings=10); sweep([(sx*1.6,12.9,2.1),(sx*4.2,14.4,2.2),(sx*7.4,15.2,1.2)],lambda t:.62*(1-t*.4),lambda t:.55,dk,up=(0,0,1),seg=8,n=5)
        for k,(x,l) in enumerate(((3.2,3.6),(5.4,2.3),(1.4,1.6))): strand([(sx*x,9.4,1.4),(sx*(x+.1),9.4-l*.6,1.9),(sx*(x-.2),9.4-l,1.8)],.6 if k==0 else .42,.5 if k==0 else .36,ho,seg=8)
    sweep([(-9,11,0),(-5,13,.5),(0,13.6,.8),(5,13,.5),(9,11,0)],lambda t:2.6,lambda t:1.6,dk,up=(0,0,1),seg=14,sq=3,n=5); sweep([(-7,10,.6),(0,10.4,1.3),(7,10,.6)],lambda t:.75,lambda t:.8,M('#7a1f2a',.4),up=(0,0,1),seg=10,n=5)
    ell((0,12.2,2.2),(1.0,.75,.9),dk,seg=16,rings=10); [ell((sx*.42,12.0,2.95),(.26,.2,.15),M('#23101a',.6),seg=10,rings=6) for sx in (-1,1)]; plate(star(.8,.4,4),.2,em,(0,15.2,2.2),rot=(-10,0,0),bev=.05); done('daemon',2.5,None)
    # Feuerschale
    for a in (0,120,240): cyl((sin(a)*.55,-.1,cos(a)*.55),(sin(a)*.22,1.35,cos(a)*.22),.07,.06,M('#3a3440',.4,.7),seg=8)
    lathe([(.1,0),(.42,.1),(.62,.42),(.66,.5),(.56,.5),(.05,.3)],M('#3a3440',.4,.7),(0,1.2,0),seg=18); ell((0,1.62,0),(.5,.12,.5),M('#ff7a1f',.5,0,2.6),seg=14,rings=6)
    for i in range(6): a=i*60; strand([(sin(a)*.25,1.6,cos(a)*.25),(sin(a+20)*.3,2.05,cos(a+20)*.3),(sin(a)*.05,2.5+.2*(i%2),cos(a)*.05)],.2,.16,M('#ff8a1f',.5,0,2.4,col2='#ffe26a'),seg=6)
    done('feuer',0)
    # Dojo-Halle
    rbox((0,.6,0),(13,1.2,9),STONE,.1); 
    for i in range(4): rbox((0,.15+i*.3,5.6-i*.32),(4,.3,.5),STONE,.03)
    rbox((0,3.2,0),(10,4,6.4),PLA,.05)
    for x in (-5,-3,-1.1,1.1,3,5):
        for z in (-3.2,3.2): cyl((x,1.2,z*1.12),(x,5.2,z*1.12),.2,.18,RED,seg=12)
    for x in (-4,-2,2,4): rbox((x,3.1,3.22),(1.5,2.4,.06),M('#ffe3a0',.6,0,.8),.01); [rbox((x-.5+i*.5,3.1,3.27),(.06,2.4,.04),DWOOD,.005,seg=1) for i in range(3)]
    rbox((0,2.7,3.24),(1.9,3,.1),DWOOD,.02); rbox((0,5.2,0),(11.4,.3,7.6),DWOOD,.04); roof(10.6,7.2,5.4,3.0,TILE2,1.5,.9,GOLD); plate(star(.7),.14,GOLD,(0,6.7,4.3),rot=(-24,0,0),bev=.04); done('dojo',2.4)
    # Winkekatze (gross)
    ell((0,1.7,0),(1.7,1.9,1.4),WHT,seg=26,rings=16); ell((0,4.2,.1),(1.5,1.25,1.25),WHT,seg=26,rings=16)
    for sx in (-1,1):
        cyl((sx*.85,5.0,.1),(sx*1.2,6.0,.1),.5,.06,WHT,seg=14,bev=0); cyl((sx*.87,5.05,.3),(sx*1.15,5.75,.26),.3,.03,M('#ff9ab0',.6),seg=10,bev=0); torus((sx*.55,4.4,1.22),.2,.05,M('#23202c',.3),rot=(-6,sx*20,0),axis='z',seg=16,rseg=6); ell((sx*.8,.35,1.05),(.6,.4,.6),WHT,seg=14,rings=8); [strand([(sx*.75,4.05-.14*i,1.12),(sx*1.7,4.1-.24*i,1.0)],.03,.03,M('#23202c',.5),seg=5) for i in range(3)]
    ell((0,4.12,1.32),(.13,.09,.08),M('#ff7a90',.3),seg=10,rings=6); torus((0,3.15,.05),1.12,.14,M('#e0402c',.5),axis='y',seg=26,rseg=8); ell((0,2.95,1.22),(.26,.26,.24),GOLD,seg=14,rings=10)
    sweep([(1.3,2.4,.4),(1.9,3.4,.7),(1.7,4.7,.9)],lambda t:.42,lambda t:.4,WHT,seg=12); ell((1.7,4.9,.95),(.5,.5,.42),WHT,seg=14,rings=10); sweep([(-1.2,2.2,.6),(-1.0,1.6,1.4),(-.5,1.6,1.6)],lambda t:.38,lambda t:.36,WHT,seg=12); plate([(-.55,-.75),(.55,-.75),(.55,.75),(-.55,.75)],.18,GOLD,(0,1.45,1.6),rot=(-10,0,0),bev=.2); done('katze',1.2)
    # Neon-Stadt
    dm, st = M('#262b45',.35,.5), M('#59607f',.35,.7)
    cyl((0,0,0),(0,7.2,0),.12,.08,dm,seg=10); tube([(0,7.0,0),(0,7.6,.6),(0,7.7,2.2)],.08,dm,.06,seg=8); rbox((0,7.62,2.6),(.34,.12,1.3),dm,.04); rbox((0,7.54,2.6),(.24,.05,1.1),M('#bff4ff',.3,0,2.8),.01); rbox((0,1.2,0),(.3,1.2,.3),dm,.04); done('strassenlampe',0)
    rbox((0,1.05,0),(1.1,2.1,.85),M('#e8231a',.25,.1),.08); rbox((-.08,1.35,.41),(.8,1.1,.06),M('#dff6ff',.2,0,.9),.02); [cyl((-.4+c*.21,1.0+r*.36,.46),(-.4+c*.21,1.2+r*.36,.46),.06,.06,M(['#ff4b3e','#3eb0ff','#ffd23e','#4be07a'][(c+r)%4],.3,0,.7),seg=8,bev=0) for r in range(3) for c in range(4)]; rbox((0,.42,.43),(.7,.24,.05),M('#23232e',.4),.02); rbox((.44,1.3,.44),(.1,.4,.04),M('#ffd23e',.3,0,1.2),.01); done('automat',.5)
    for sx in (-1,1): cyl((sx*2.6,-1,-.3),(sx*2.6,6.4,-.3),.14,.12,dm,seg=10)
    for y in (3.2,6.3): rbox((0,y,-.2),(6.6,.16,.16),st,.03)
    rbox((0,4.75,-.06),(6.7,3.35,.2),dm,.05); [tube([(-3.4,3.0,.1),(-3.4,6.5,.1),(3.4,6.5,.1),(3.4,3.0,.1),(-3.4,3.0,.1)],.05,M('#4af0ff',.3,0,2.6),n=1,seg=6)]; done('tafel',0)
    # Holo-Koi
    P=[(0,0,3.2),(.3,.1,2),(0,0,.3),(-.5,.05,-1.4),(.1,.1,-2.6)]; sweep(P,lambda t:.75*math.sin(min(1,t*1.1+.12)*2.95)**.7+.04,lambda t:.8*math.sin(min(1,t*1.1+.12)*2.95)**.7+.04,M('#ff4a7a',.3,0,1.3,col2='#ffd0a0'),seg=12,n=6)
    for sx in (-1,1): plate([(0,0),(sx*1.7,-.2),(sx*1.3,-1.1),(sx*.3,-.6)],.05,M('#7af0ff',.3,0,1.5),(sx*.4,-.2,1.3),rot=(90,0,sx*-14),bev=.01); plate([(0,0),(sx*.8,-1.2),(sx*1.0,-2.0),(sx*.1,-1.2)],.05,M('#7af0ff',.3,0,1.5),(0,.1,-2.4),rot=(90,0,0),bev=.01)
    done('koi',0)
    # Riesenschuessel-Reklame
    lathe([(1.2,0),(1.4,.2),(3.0,2.0),(3.3,2.6),(3.1,2.6),(2.8,2.2),(.1,2.1)],M('#fff4e0',.3),seg=32); lathe([(2.86,1.75),(3.12,2.12),(3.18,2.1),(2.92,1.72)],M('#ff3b3b',.3,0,1.2),seg=32); lathe([(.01,2.35),(3.0,2.35)],M('#ffb14a',.2,0,.5),seg=28); [sweep([(-1.6+i*.5,2.3,-.6),(-1.4+i*.5,2.75+.2*(i%2),.4),(-1.7+i*.5,2.35,1.5)],lambda t:.14,lambda t:.14,M('#ffe9a0',.4,0,.35),seg=7) for i in range(7)]
    for sx in (0,1): cyl((1.2+sx*.5,2.3,-1),(3.8+sx*.5,6.2,-2.4),.12,.09,M('#ff3b3b',.4,0,.6),seg=8)
    done('schuessel',0)
    # Kurvenpfeil-Tafel
    rbox((0,.95,0),(2.5,1.1,.12),M('#23232e',.5),.05)
    for i in range(3): plate([(-.3,-.38),(.0,-.38),(.3,0),(0,.38),(-.3,.38),(0,0)],.05,M('#ffd23e',.4,0,1.1),(-.72+i*.72,.95,.08),bev=.01)
    for sx in (-1,1): cyl((sx*.9,-.6,-.02),(sx*.9,.5,-.02),.06,.06,M('#30303c',.5),seg=8)
    done('pfeil',0)
    # Zuschauer (bunte Knubbel-Fans)
    for i,(x,c,h) in enumerate(((-1.5,'#ff5fa8',0),(-.75,'#ffd23e',.1),(0,'#5fd8ff',-.04),(.75,'#8dff9a',.08),(1.5,'#ff8a3e',.02))): ell((x,.55+h,0),(.32,.5,.28),M(c,.7),seg=12,rings=8); ell((x,1.22+h,0),(.27,.27,.27),M('#ffd9bd',.7),seg=12,rings=8); ell((x,1.32+h,-.03),(.3,.26,.3),M(['#5a3020','#23202c','#e8c060','#6a3a8f','#c0392b'][i],.6),seg=12,rings=8,fn=lambda x,y,z:[x,max(y,-.02),z*(.8 if z>0 and y<.1 else 1)]); [strand([(x+sx*.26,.8+h,0),(x+sx*.42,1.2+h,.05),(x+sx*.36,1.6+h,.05)],.09,.09,M(c,.7),seg=6,root=1) for sx in (-1,1)]
    done('fans',.5)
BL = M('#23232e',.5)
def build(out='public/models/props.glb'):
    reset(); items(); trees(); rocks(); buildings(); x = 0
    export(out, OUT)
    for o in OUT: o.location.x = x; x += max(2, o.dimensions.x)+1
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('art/props.blend'), compress=True)
    print('## Requisiten', len(OUT), 'Dreiecke', {o.name: sum(len(p.vertices)-2 for p in o.data.polygons) for o in OUT}, os.path.getsize(out)//1024, 'KB')
if __name__ == '__main__': build()
