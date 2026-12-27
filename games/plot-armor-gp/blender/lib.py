"""Modellier-Helfer fuer Blender (bpy). Alle Koordinaten in Spiel-Achsen: x, y=oben, z=vorne.
Material steckt in den Vertices: Farbe = COLOR_0 (inkl. gebackener Umgebungsverdeckung), UV = (Rauheit, Metall bzw. 1+Leuchten)."""
import bpy, bmesh, math, random, os
from mathutils import Vector as V, Matrix, Quaternion, noise
from mathutils.bvhtree import BVHTree

def B(p): return V((p[0], -p[2], p[1]))           # Spiel -> Blender
def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return tuple((x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4) for x in c)
class M:
    """col, Rauheit, Metall, Leuchten, optional zweite Farbe fuer Verlauf (unten->oben)"""
    def __init__(s, col, r=.55, m=0, e=0, col2=None, axis=1): s.c = srgb(col); s.r = r; s.m = m; s.e = e; s.c2 = srgb(col2) if col2 else None; s.axis = axis
parts = []
def reset():
    global parts
    bpy.ops.wm.read_factory_settings(use_empty=True); parts = []
def begin():
    global parts; parts = []
def finish_mesh(bm, mat, name='p', smooth=38, mods=None, keep=False):
    me = bpy.data.meshes.new(name); bmesh.ops.recalc_face_normals(bm, faces=bm.faces) if not keep else None
    bm.to_mesh(me); bm.free(); ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    for (t, kw) in (mods or []):
        md = ob.modifiers.new(t, t)
        for k, v in kw.items(): setattr(md, k, v)
    if mods:
        dg = bpy.context.evaluated_depsgraph_get(); me2 = bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); ob.modifiers.clear(); ob.data = me2; me = me2
    paint(ob, mat); me.shade_smooth()
    if smooth < 180: me.set_sharp_from_angle(angle=math.radians(smooth))
    parts.append(ob); return ob
def paint(ob, mat):
    me = ob.data
    for a in list(me.color_attributes): me.color_attributes.remove(a)
    while me.uv_layers: me.uv_layers.remove(me.uv_layers[0])
    ca = me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER'); uv = me.uv_layers.new(name='UV')
    zs = [v.co.z if mat.axis == 1 else (-v.co.y if mat.axis == 2 else v.co.x) for v in me.vertices]; lo, hi = min(zs), max(zs)
    for l in me.loops:
        c = mat.c
        if mat.c2:
            t = (zs[l.vertex_index]-lo)/max(1e-6, hi-lo); c = tuple(a+(b-a)*t for a, b in zip(mat.c, mat.c2))
        ca.data[l.index].color = (*c, 1); uv.data[l.index].uv = (mat.r, 1+mat.e if mat.e else mat.m)
def xf(ob, loc=(0,0,0), rot=(0,0,0), scale=1):
    """rot = Grad um Spiel-Achsen x,y,z"""
    R = Matrix.Rotation(math.radians(rot[1]), 4, B((0,1,0))) @ Matrix.Rotation(math.radians(rot[0]), 4, B((1,0,0))) @ Matrix.Rotation(math.radians(rot[2]), 4, B((0,0,1)))
    S = Matrix.Diagonal((scale,)*3+(1,)) if not hasattr(scale, '__len__') else Matrix.Diagonal((scale[0], scale[2], scale[1], 1))
    ob.data.transform(Matrix.Translation(B(loc)) @ R @ S); return ob
def mirror(obs):
    """spiegelt fertige Teile an x=0"""
    out = []
    for o in (obs if isinstance(obs, (list, tuple)) else [obs]):
        me = o.data.copy(); n = bpy.data.objects.new(o.name+'_m', me); bpy.context.scene.collection.objects.link(n)
        me.transform(Matrix.Diagonal((-1,1,1,1))); me.flip_normals(); parts.append(n); out.append(n)
    return out
# ---------- Grundformen ----------
def ell(c, r, mat, rot=(0,0,0), seg=20, rings=12, fn=None):
    r = (r,)*3 if not hasattr(r, '__len__') else r
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=1)
    for v in bm.verts:
        p = [v.co.x*r[0], v.co.z*r[1], -v.co.y*r[2]]
        if fn: p = fn(*p)
        v.co = B(p)
    return xf(finish_mesh(bm, mat, smooth=180), c, rot)
def rbox(c, s, mat, bev=.05, rot=(0,0,0), taper=(1,1), shear=0, seg=3, sub=0, smooth=40):
    """abgerundeter Quader, taper=(x,z) Skalierung oben, shear=Versatz oben nach vorne"""
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        x, y, z = v.co.x, v.co.z, -v.co.y; k = y+.5
        v.co = B((x*s[0]*(1+(taper[0]-1)*k), y*s[1], z*s[2]*(1+(taper[1]-1)*k)+shear*k))
    mods = [('BEVEL', dict(width=min(bev, min(s)*.49), segments=seg, limit_method='NONE'))] if seg else []
    if sub: mods.append(('SUBSURF', dict(levels=sub, render_levels=sub)))
    return xf(finish_mesh(bm, mat, smooth=smooth, mods=mods), c, rot)
def cyl(a, b, r0, r1, mat, seg=18, bev=.012, cap=True):
    A, D = V(a), V(b)-V(a); L = D.length; bm = bmesh.new()
    bmesh.ops.create_cone(bm, segments=seg, radius1=r0, radius2=max(r1, 1e-4), depth=L, cap_ends=cap)
    q = V((0,0,1)).rotation_difference(B(D).normalized())
    for v in bm.verts: v.co = q @ (v.co+V((0,0,L/2))) + B(a)
    mods = [('BEVEL', dict(width=bev, segments=2, limit_method='ANGLE', angle_limit=math.radians(50)))] if bev and cap else None
    return finish_mesh(bm, mat, smooth=50, mods=mods)
def torus(c, R, r, mat, rot=(0,0,0), seg=28, rseg=10, sq=1, axis='x'):
    bm = bmesh.new(); vs = []
    for i in range(seg):
        a = i/seg*math.tau; row = []
        for j in range(rseg):
            b = j/rseg*math.tau; cs, sn = math.cos(b), math.sin(b)
            k = (abs(cs)**4+abs(sn)**4)**(-.25) if sq > 1 else 1
            rr = R+r*cs*k; h = r*sn*k*sq
            p = (h, math.cos(a)*rr, math.sin(a)*rr) if axis == 'x' else (math.cos(a)*rr, h, math.sin(a)*rr) if axis == 'y' else (math.cos(a)*rr, math.sin(a)*rr, h)
            row.append(bm.verts.new(B(p)))
        vs.append(row)
    for i in range(seg):
        for j in range(rseg): bm.faces.new((vs[i][j], vs[(i+1)%seg][j], vs[(i+1)%seg][(j+1)%rseg], vs[i][(j+1)%rseg]))
    return xf(finish_mesh(bm, mat, smooth=50), c, rot)
def lathe(prof, mat, c=(0,0,0), rot=(0,0,0), seg=28, axis='y', smooth=40, fn=None, cap=True):
    """prof: [(radius, hoehe)...]"""
    bm = bmesh.new(); rows = []
    for (r, h) in prof:
        row = []
        for i in range(seg):
            a = i/seg*math.tau; rr = r*(fn(a, h) if fn else 1); p = (math.cos(a)*rr, h, math.sin(a)*rr) if axis == 'y' else (h, math.cos(a)*rr, math.sin(a)*rr) if axis == 'x' else (math.cos(a)*rr, math.sin(a)*rr, h)
            row.append(bm.verts.new(B(p)))
        rows.append(row)
    for a, b in zip(rows, rows[1:]):
        for i in range(seg): bm.faces.new((a[i], a[(i+1)%seg], b[(i+1)%seg], b[i]))
    for row in ((rows[0], rows[-1]) if cap else ()):
        if len(row) > 2: bm.faces.new(row)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
    return xf(finish_mesh(bm, mat, smooth=smooth), c, rot)
def catmull(P, n):
    P = [V(p) for p in P]; out = []
    for i in range(len(P)-1):
        p0, p1, p2, p3 = P[max(0, i-1)], P[i], P[i+1], P[min(len(P)-1, i+2)]
        for j in range(n):
            t = j/n; out.append(.5*((2*p1)+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t**3))
    return out+[P[-1]]
def sweep(P, wfn, tfn, mat, up=(0,1,0), seg=8, n=5, smooth=60, sq=2.0, twist=0):
    """Schlauch mit elliptischem Querschnitt; wfn/tfn(t) = Breite/Dicke"""
    C = catmull(P, n); bm = bmesh.new(); rows = []; N = len(C); up = V(up)
    for i, c in enumerate(C):
        t = i/(N-1); d = (C[min(N-1, i+1)]-C[max(0, i-1)]).normalized(); s = d.cross(up)
        if s.length < 1e-3: s = d.cross(V((1,0,0)))
        s.normalize(); u = s.cross(d).normalized()
        if twist: q = Quaternion(d, twist*t); s = q@s; u = q@u
        w, h = max(wfn(t), 1e-4), max(tfn(t), 1e-4); row = []
        for j in range(seg):
            a = j/seg*math.tau; cs, sn = math.cos(a), math.sin(a); k = (abs(cs)**sq+abs(sn)**sq)**(-1/sq)
            row.append(bm.verts.new(B(c+s*(cs*k*w)+u*(sn*k*h))))
        rows.append(row)
    for a, b in zip(rows, rows[1:]):
        for j in range(seg): bm.faces.new((a[j], a[(j+1)%seg], b[(j+1)%seg], b[j]))
    bm.faces.new(rows[0]); bm.faces.new(rows[-1]); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=3e-4)
    return finish_mesh(bm, mat, smooth=smooth)
def tube(P, r, mat, r1=None, seg=10, n=5): r1 = r if r1 is None else r1; f = lambda t: r+(r1-r)*t; return sweep(P, f, f, mat, seg=seg, n=n)
def strand(P, w, th, mat, up=(0,1,0), n=4, root=.75, seg=7):
    """Haarstraehne: dick am Ansatz, spitz am Ende"""
    f = lambda t: (root+(1-root)*min(1, t*3))*(1-max(0, (t-.3)/.7)**1.7)
    return sweep(P, lambda t: w*f(t), lambda t: th*f(t), mat, up=up, seg=seg, n=n, smooth=180, sq=1.7)
def loft(secs, mat, seg=20, sub=1, ex=3.2, smooth=35, cap=True):
    """Karosserie: secs = [(z, halbbreite, y_unten, y_oben[, exponent])]"""
    bm = bmesh.new(); rows = []
    for s in secs:
        z, w, y0, y1 = s[:4]; e = s[4] if len(s) > 4 else ex; row = []
        for i in range(seg):
            a = (i+.5)/seg*math.tau; cs, sn = math.cos(a), math.sin(a); k = (abs(cs)**e+abs(sn)**e)**(-1/e)
            row.append(bm.verts.new(B((cs*k*w, (y0+y1)/2+sn*k*(y1-y0)/2, z))))
        rows.append(row)
    for a, b in zip(rows, rows[1:]):
        for i in range(seg): bm.faces.new((a[i], a[(i+1)%seg], b[(i+1)%seg], b[i]))
    if cap: bm.faces.new(rows[0]); bm.faces.new(rows[-1])
    return finish_mesh(bm, mat, smooth=smooth, mods=[('SUBSURF', dict(levels=sub, render_levels=sub))] if sub else None)
def plate(pts, th, mat, c=(0,0,0), rot=(0,0,0), bev=.015, plane='xy', smooth=35, puff=0):
    """extrudierte 2D-Form mit Fase (Sterne, Fluegel, Schilder)"""
    bm = bmesh.new(); vs = []
    for (a, b) in pts: vs.append(bm.verts.new(B((a, b, -th/2) if plane == 'xy' else (a, -th/2, b) if plane == 'xz' else (-th/2, b, a))))
    f = bm.faces.new(vs); r = bmesh.ops.extrude_face_region(bm, geom=[f]); d = B((0,0,th) if plane == 'xy' else (0,th,0) if plane == 'xz' else (th,0,0))
    bmesh.ops.translate(bm, vec=d, verts=[v for v in r['geom'] if isinstance(v, bmesh.types.BMVert)])
    return xf(finish_mesh(bm, mat, smooth=smooth, mods=[('BEVEL', dict(width=bev, segments=2, limit_method='ANGLE', angle_limit=math.radians(60)))] if bev else None), c, rot)
_font = None
def txt(t, size, mat, c, rot=(0,0,0), th=.02, maxw=None, ink=False):
    """dreidimensionaler Schriftzug, zentriert, lesbar von +z"""
    global _font
    f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'DelaLatin.ttf'); cu = bpy.data.curves.new('t', 'FONT'); cu.body = t; cu.font = bpy.data.fonts.load(f, check_existing=True); cu.size = size; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.extrude = th/2; cu.resolution_u = 2
    o = bpy.data.objects.new('t', cu); bpy.context.scene.collection.objects.link(o); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); bmesh.ops.triangulate(bm, faces=bm.faces)
    xs = [v.co.x for v in bm.verts]; w = max(xs)-min(xs); k = min(1, maxw/w) if maxw else 1
    for v in bm.verts: v.co = B((v.co.x*k, v.co.y*k, v.co.z))
    ob = finish_mesh(bm, mat, smooth=20, keep=True); mk = 1.0 if ink else 1.3 if size >= .15 else 1.2   # Kennung: keine Tuschekontur; kleine Schrift entfaellt in der Fernfassung
    for d in ob.data.uv_layers[0].data: d.uv = (mk, d.uv[1])
    return xf(ob, c, rot)
def star(r, k=.5, n=5, a0=90): return [(math.cos(math.radians(a0+i*180/n))*(r if i%2 == 0 else r*k), math.sin(math.radians(a0+i*180/n))*(r if i%2 == 0 else r*k)) for i in range(2*n)]
def heart(r, n=26):
    o = []
    for i in range(n): t = i/n*math.tau; o.append((16*math.sin(t)**3*r/16, (13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))*r/16))
    return o
def facepatch(c, r, name, ang=62, res=14, fn=None, off=.006, scale=.95):
    """Gesichtsflaeche vor dem Kopf mit planarer UV 0..1 (eigenes Material 'face')"""
    bm = bmesh.new(); uvl = bm.loops.layers.uv.new('UV'); g = []
    for j in range(res+1):
        row = []
        for i in range(res+1):
            u, v = i/res*2-1, j/res*2-1; x = u*math.sin(math.radians(ang)); y = v*math.sin(math.radians(ang)); z = math.sqrt(max(0, 1-min(1, x*x+y*y)))
            p = [x*(r[0]+off), y*(r[1]+off), z*(r[2]+off)]
            if fn: p = fn(*p)
            row.append((bm.verts.new(B(V(p)+V(c))), (u*.5+.5, v*.5+.5)))
        g.append(row)
    for j in range(res):
        for i in range(res):
            q = [g[j][i], g[j][i+1], g[j+1][i+1], g[j+1][i]]
            f = bm.faces.new([a[0] for a in q])
            for l, a in zip(f.loops, q): l[uvl].uv = a[1]
    me = bpy.data.meshes.new(name); bm.normal_update(); bm.to_mesh(me); bm.free(); me.shade_smooth()
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob); return ob
# ---------- Zusammenfuegen, AO, Export ----------
def join(name, origin=(0,0,0), ps=None):
    global parts
    ps = ps if ps is not None else parts; bpy.ops.object.select_all(action='DESELECT')
    for o in ps: o.select_set(True)
    bpy.context.view_layer.objects.active = ps[0]
    if len(ps) > 1: bpy.ops.object.join()
    ob = bpy.context.view_layer.objects.active; ob.name = name; ob.data.name = name
    ob.data.transform(Matrix.Translation(-B(origin))); ob.location = B(origin)
    ob.data.materials.clear(); ob.data.materials.append(stdmat()); parts = []; bpy.context.view_layer.update(); return ob
def stdmat(name='toon'):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; bs = nt.nodes['Principled BSDF']
    if name == 'toon':
        a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Col'; nt.links.new(a.outputs['Color'], bs.inputs['Base Color']); bs.inputs['Roughness'].default_value = .5
    return m
def bake_ao(obs, dist=.7, rays=20, lo=.42, floor=None, tint=(.55,.42,.62), power=1.0):
    """Umgebungsverdeckung per Raycast in die Vertexfarbe; Schatten leicht getoent (Anime-Look)"""
    rnd = random.Random(7); dirs = []
    for i in range(rays):
        u, a = (i+.5)/rays, i*2.399963; r = math.sqrt(u); dirs.append(V((r*math.cos(a), r*math.sin(a), math.sqrt(1-u))))
    vs, fs = [], []
    for o in obs:
        b = len(vs); mw = o.matrix_world; vs += [mw@v.co for v in o.data.vertices]; fs += [[b+i for i in p.vertices] for p in o.data.polygons]
    bv = BVHTree.FromPolygons(vs, fs)
    for o in obs:
        me = o.data; mw = o.matrix_world; ao = []
        for v in me.vertices:
            p = mw@v.co; n = (mw.to_3x3()@v.normal).normalized(); q = V((0,0,1)).rotation_difference(n); h = 0
            for d in dirs:
                w = q@d; hit = bv.ray_cast(p+n*.012, w, dist)
                if hit[0] is not None: h += 1-(hit[3]/dist)*.6
                elif floor is not None and w.z < -.05 and (p.z-floor)/-w.z < dist: h += .6
            ao.append((1-h/rays)**power)
        ca = me.color_attributes['Col']; uv = me.uv_layers[0]
        for l in me.loops:
            if uv.data[l.index].uv[1] > 1.02: continue
            a = lo+(1-lo)*ao[l.vertex_index]; c = ca.data[l.index].color
            ca.data[l.index].color = (*(c[i]*(a+(1-a)*tint[i]*a) for i in range(3)), 1)
def export(path, obs, blend=None):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    if blend: bpy.ops.wm.save_as_mainfile(filepath=blend, compress=True)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=False, export_yup=True, export_vertex_color='NAME', export_vertex_color_name='Col', export_all_vertex_colors=False, export_animations=False, export_skins=False, export_morph=False, export_image_format='NONE', export_tangents=False)
