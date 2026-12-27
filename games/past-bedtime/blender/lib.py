"""Small modelling kit on top of Blender (pip install bpy). Every toy, prop and room of the game is built with it.
Conventions: X = right, Y = forward, Z = up, 1 unit = about 3 cm. Colours are sRGB hex.
All look data lives on the mesh itself: attribute c = colour, p = (roughness, metal, coat or softness), e = glow.
Blender reads it through one node material, the game through one shader, so both show the same thing."""
import bpy, bmesh, math, os, sys, json, struct
import numpy as np
from mathutils import Vector, Matrix, Euler
from mathutils.kdtree import KDTree
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(ROOT, 'assets')
CACHE = os.environ.get('PB_CACHE', os.path.join(HERE, '.cache')); os.makedirs(CACHE, exist_ok=True); os.makedirs(OUT, exist_ok=True)
rad = math.radians; pi = math.pi; tau = 2 * pi

def reset():
    for c in (bpy.data.objects, bpy.data.meshes, bpy.data.curves, bpy.data.lights, bpy.data.cameras, bpy.data.metaballs, bpy.data.images, bpy.data.materials):
        for x in list(c): c.remove(x)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.render.threads_mode = 'AUTO'
    if not s.world: s.world = bpy.data.worlds.new('w')
    return s
def hexrgb(h):
    h = h.lstrip('#'); h = ''.join(c * 2 for c in h) if len(h) == 3 else h
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
def lin(c): return tuple((x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c)

class Mat:
    """rough, metal, coat (clear lacquer) or soft (light bleeds through: rubber, wax, gummy), glow 0..1, glass"""
    def __init__(s, c, rough=.42, metal=0, coat=0, soft=0, glow=0, glass=False): s.c = hexrgb(c) if isinstance(c, str) else c; s.rough = rough; s.metal = metal; s.cs = .5 + soft * .5 if soft else min(.49, coat * .49); s.glow = glow; s.glass = glass
    def tint(s, c): m = Mat(c, s.rough, s.metal); m.cs = s.cs; m.glow = s.glow; m.glass = s.glass; return m
def plastic(c, rough=.3, coat=.35): return Mat(c, rough, 0, coat)
def paint(c, metal=.55, rough=.32): return Mat(c, rough, metal, 1)
def rubber(c='#1c1b20', rough=.72): return Mat(c, rough)
def soft(c, s=.7, rough=.4): return Mat(c, rough, soft=s)
def wood(c='#c98f56', rough=.55): return Mat(c, rough)
def glow(c, g=.6): return Mat(c, .5, glow=g)
CHROME = Mat('#e9ecf2', .12, 1); STEEL = Mat('#a9adb8', .32, 1); GOLD = Mat('#f0b64a', .24, 1); BRASS = Mat('#c99a4a', .34, 1); DARK = Mat('#23222a', .5); TYRE = rubber(); GLASS = Mat('#1c2433', .06, 0, 1); WHITE = plastic('#f4f1ea'); BLACK = plastic('#17161c')

# ---------- getting meshes in and out
def obj(me, name='o'):
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); return o
def active(o):
    for x in bpy.context.selected_objects: x.select_set(False)
    o.select_set(True); bpy.context.view_layer.objects.active = o; return o
def bake_mods(o):
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), depsgraph=dg); old = o.data
    if o.type != 'MESH': n = obj(me, o.name); n.matrix_world = o.matrix_world; bpy.data.objects.remove(o); return n
    o.modifiers.clear(); o.data = me; bpy.data.meshes.remove(old); return o
def mod(o, kind, **k):
    m = o.modifiers.new(kind, kind)
    for a, b in k.items(): setattr(m, a, b)
    return m
def dress(o, m):
    """write the material onto the mesh"""
    me = o.data; n = len(me.loops)
    for a in ('c', 'p', 'e', 'uv'):
        if a in me.attributes: me.attributes.remove(me.attributes[a])
    a = me.attributes.new('c', 'FLOAT_VECTOR', 'CORNER'); a.data.foreach_set('vector', np.tile(np.array(m.c, 'f'), n))
    a = me.attributes.new('p', 'FLOAT_VECTOR', 'CORNER'); a.data.foreach_set('vector', np.tile(np.array([m.rough, m.metal, m.cs], 'f'), n))
    a = me.attributes.new('e', 'FLOAT', 'CORNER'); a.data.foreach_set('value', np.full(n, m.glow, 'f'))
    a = me.attributes.new('uv', 'FLOAT_VECTOR', 'CORNER'); a.data.foreach_set('vector', np.zeros(n * 3, 'f'))
    o['glass'] = m.glass; return o
def finish(o, m, loc=(0, 0, 0), rot=(0, 0, 0), scale=1, smooth=38, weighted=True):
    me = o.data
    if smooth is not None:
        me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool)); me.set_sharp_from_angle(angle=rad(smooth))
        if weighted: mod(o, 'WEIGHTED_NORMAL', keep_sharp=True, weight=60); o = bake_mods(o)
    dress(o, m); s = scale if hasattr(scale, '__len__') else (scale,) * 3
    M = Matrix.Translation(loc) @ Euler([rad(a) for a in rot]).to_matrix().to_4x4() @ Matrix.Diagonal((*s, 1)); o.data.transform(M)
    if M.determinant() < 0: o.data.flip_normals()
    return o
def join(parts, name='o'):
    parts = [p for p in flat(parts) if p is not None]; active(parts[0])
    for p in parts: p.select_set(True)
    if len(parts) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active; o.name = name; return o
def flat(x):
    r = []
    for i in x: r += flat(i) if isinstance(i, (list, tuple)) else [i]
    return r
def copy(o): n = o.copy(); n.data = o.data.copy(); bpy.context.collection.objects.link(n); return n
def move(o, loc=(0, 0, 0), rot=(0, 0, 0), scale=1):
    if isinstance(o, (list, tuple)): return [move(x, loc, rot, scale) for x in o]
    s = scale if hasattr(scale, '__len__') else (scale,) * 3; M = Matrix.Translation(loc) @ Euler([rad(a) for a in rot]).to_matrix().to_4x4() @ Matrix.Diagonal((*s, 1)); o.data.transform(M)
    if M.determinant() < 0: o.data.flip_normals()
    return o
def mirror(parts): # a copy on the other side
    return [move(copy(p), scale=(-1, 1, 1)) for p in flat([parts])]
def bm_obj(bm, name='o'): me = bpy.data.meshes.new(name); bm.normal_update(); bm.to_mesh(me); bm.free(); return obj(me, name)

# ---------- shapes
def box(size, m, loc=(0, 0, 0), bevel=.06, seg=3, rot=(0, 0, 0), taper=None, smooth=38):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); x, y, z = size
    for v in bm.verts:
        t = 1
        if taper and v.co.z > 0: v.co.x *= taper[0]; v.co.y *= taper[1]
        v.co = (v.co.x * x, v.co.y * y, v.co.z * z)
    if bevel: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bevel, min(size) * .49), segments=seg, profile=.5, affect='EDGES', clamp_overlap=True)
    return finish(bm_obj(bm), m, loc, rot, smooth=smooth)
def lathe(prof, m, loc=(0, 0, 0), rot=(0, 0, 0), seg=28, scale=1, smooth=40, curve=0, arc=1):
    """turn a profile of (radius, height) around Z; curve > 0 rounds it with a spline first"""
    if curve: prof = spline([(a, b, 0) for a, b in prof], curve); prof = [(max(0, a), b) for a, b, _ in prof]
    bm = bmesh.new(); rings = []; n = seg if arc == 1 else seg + 1
    for r, z in prof: rings.append([bm.verts.new((0, 0, z))] if r < 1e-5 else [bm.verts.new((r * math.cos(i / seg * tau * arc), r * math.sin(i / seg * tau * arc), z)) for i in range(n)])
    for a, b in zip(rings, rings[1:]):
        for i in range(seg):
            j = (i + 1) % n
            f = [a[0], b[i], b[j]] if len(a) == 1 and len(b) > 1 else [a[i], b[0], a[j]] if len(b) == 1 and len(a) > 1 else [a[i], b[i], b[j], a[j]] if len(a) > 1 else None
            if f: bm.faces.new(f[::-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); return finish(bm_obj(bm), m, loc, rot, scale, smooth)
def cyl(r, h, m, loc=(0, 0, 0), rot=(0, 0, 0), bevel=.05, seg=28, r2=None, bseg=3, hollow=0, smooth=40):
    r2 = r if r2 is None else r2; b = min(bevel, h * .49, min(r, r2) * .9 if min(r, r2) > 0 else h * .4); P = [(0, -h / 2)] if not hollow else [(hollow, -h / 2)]
    for i in range(bseg + 1): a = i / bseg * pi / 2; P.append((r - b + b * math.sin(a), -h / 2 + b - b * math.cos(a)))
    for i in range(bseg + 1): a = i / bseg * pi / 2; P.append((r2 - b + b * math.cos(a), h / 2 - b + b * math.sin(a)))
    P.append((0, h / 2) if not hollow else (hollow, h / 2))
    if hollow: P.append((hollow, -h / 2))
    return lathe(P, m, loc, rot, seg, smooth=smooth)
def ball(r, m, loc=(0, 0, 0), scale=1, seg=24, rings=16, rot=(0, 0, 0)):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=r); return finish(bm_obj(bm), m, loc, rot, scale, 60, False)
def ico(r, m, loc=(0, 0, 0), sub=2, scale=1, noise=0, seed=0, smooth=60, rot=(0, 0, 0)):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
    if noise:
        from mathutils import noise as N
        for v in bm.verts: v.co *= 1 + noise * N.noise(v.co * (1.3 / r) + Vector((seed * 7.1, seed * 3.3, seed)))
    return finish(bm_obj(bm), m, loc, rot, scale, smooth, False)
def torus(R, r, m, loc=(0, 0, 0), rot=(0, 0, 0), seg=32, seg2=12, scale=1, arc=1):
    pts = [(R * math.cos(i / seg * tau * arc), R * math.sin(i / seg * tau * arc), 0) for i in range(seg if arc == 1 else seg + 1)]
    return move(tube(pts, r, m, closed=arc == 1, seg=seg2, res=1), loc, rot, scale)
def spline(P, res=6, closed=False):
    """Catmull-Rom through the points"""
    P = [Vector(p) for p in P]; n = len(P); r = []
    for i in range(n if closed else n - 1):
        a, b, c, d = (P[(i + k) % n] if closed else P[min(max(i + k, 0), n - 1)] for k in (-1, 0, 1, 2))
        for j in range(res): t = j / res; r.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    if not closed: r.append(P[-1])
    return r
def tube(P, r, m, closed=False, seg=10, res=6, caps=True, flat_=None, smooth=50):
    """round (or flat_=(w,h) rectangular) sweep along a path; r may be a function of 0..1"""
    P = spline(P, res, closed) if res > 1 else [Vector(p) for p in P]; n = len(P); bm = bmesh.new(); R = []; up = None
    for i, p in enumerate(P):
        t = (P[(i + 1) % n] - P[i - 1] if closed else P[min(i + 1, n - 1)] - P[max(i - 1, 0)]).normalized()
        if up is None: up = Vector((0, 0, 1)) if abs(t.z) < .9 else Vector((1, 0, 0))
        side = t.cross(up).normalized(); up = side.cross(t).normalized(); q = r(i / max(1, n - 1)) if callable(r) else r
        prof = [(math.cos(a / seg * tau) * q, math.sin(a / seg * tau) * q) for a in range(seg)] if not flat_ else flat_
        R.append([bm.verts.new(p + side * a + up * b) for a, b in prof])
    k = len(R[0])
    for i in range(n if closed else n - 1):
        a, b = R[i], R[(i + 1) % n]
        for j in range(k): bm.faces.new((a[j], b[j], b[(j + 1) % k], a[(j + 1) % k]))
    if not closed and caps: bm.faces.new(R[0]); bm.faces.new(R[-1][::-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); return finish(bm_obj(bm), m, smooth=smooth)
def poly(P, h, m, loc=(0, 0, 0), rot=(0, 0, 0), bevel=.05, seg=2, smooth=38, curve=0, holes=()):
    """extrude a 2D outline (XY) by h, rounded edges"""
    if curve: P = [(p.x, p.y) for p in spline([(a, b, 0) for a, b in P], curve, True)]
    c = bpy.data.curves.new('p', 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'; c.extrude = max(0, h / 2 - bevel); c.bevel_depth = bevel; c.bevel_resolution = seg; c.offset = -bevel
    for Q in (P, *holes):
        s = c.splines.new('POLY'); s.points.add(len(Q) - 1); s.use_cyclic_u = True
        for a, b in zip(s.points, Q): a.co = (*b[:2], 0, 1)
    o = bake_mods(obj(c)); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-4); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.to_mesh(o.data); bm.free()
    return finish(o, m, loc, rot, smooth=smooth)
def text(t, h, m, size=1, font=None, loc=(0, 0, 0), rot=(0, 0, 0), bevel=.04, seg=3, space=1, res=3):
    if h <= .12: bevel = 0
    seg = min(seg, 2); c = bpy.data.curves.new('t', 'FONT'); c.body = t; c.size = size; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.extrude = max(0, h / 2 - bevel); c.bevel_depth = bevel; c.bevel_resolution = seg; c.space_character = space; c.resolution_u = res; c.offset = -bevel * .6
    if font: c.font = bpy.data.fonts.load(font, check_existing=True)
    o = bake_mods(obj(c)); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-4); bm.to_mesh(o.data); bm.free(); return finish(o, m, loc, rot, smooth=42)
def loft(sections, m, sub=2, loc=(0, 0, 0), rot=(0, 0, 0), cap=True, sym=True, crease=(), smooth=60):
    """sections: list of (y, [(x, z), ...]) from bottom middle to top middle, mirrored if sym; subdivided into a smooth body"""
    bm = bmesh.new(); R = []
    for y, pts in sections:
        ring = [(x, z) for x, z in pts]
        if sym: ring = ring + [(-x, z) for x, z in ring[::-1] if abs(x) > 1e-4]
        R.append([bm.verts.new((x, y, z)) for x, z in ring])
    n = len(R[0]); cl = bm.edges.layers.float.new('crease_edge')
    for a, b in zip(R, R[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    if cap: bm.faces.new(R[0][::-1]); bm.faces.new(R[-1])
    bm.verts.ensure_lookup_table()
    for i, j, w in crease: # ring point i along the body
        for k in range(len(R) - 1):
            for q in ({i, n - i} if sym else {i}):
                e = bm.edges.get((R[k][q % n], R[k + 1][q % n]))
                if e: e[cl] = w
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); o = bm_obj(bm)
    if sub: mod(o, 'SUBSURF', levels=sub, render_levels=sub); o = bake_mods(o)
    return finish(o, m, loc, rot, smooth=smooth, weighted=False)
def cage(V, F, m, sub=2, loc=(0, 0, 0), rot=(0, 0, 0), scale=1, smooth=60, solid=0):
    bm = bmesh.new(); vs = [bm.verts.new(v) for v in V]
    for f in F: bm.faces.new([vs[i] for i in f])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); o = bm_obj(bm)
    if solid: mod(o, 'SOLIDIFY', thickness=solid, offset=0)
    if sub: mod(o, 'SUBSURF', levels=sub, render_levels=sub)
    return finish(bake_mods(o), m, loc, rot, scale, smooth, False)
def fuse(parts, voxel=.05, relax=6, ratio=.25, blend=0, name='f', smooth=70):
    """melt parts into one soft body like clay; every vertex keeps the look of the nearest original part"""
    parts = flat(parts); pts = []; look = []
    for p in parts:
        me = p.data; n = len(me.loops); vi = np.empty(n, 'i'); me.loops.foreach_get('vertex_index', vi); co = np.empty(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); c = np.empty(n * 3, 'f'); me.attributes['c'].data.foreach_get('vector', c); q = np.empty(n * 3, 'f'); me.attributes['p'].data.foreach_get('vector', q); e = np.empty(n, 'f'); me.attributes['e'].data.foreach_get('value', e)
        _, first = np.unique(vi, return_index=True); pts.append(co[vi[first]]); look.append(np.concatenate([c.reshape(-1, 3)[first], q.reshape(-1, 3)[first], e[first, None]], 1))
    pts = np.concatenate(pts); look = np.concatenate(look); o = join(parts, name); mod(o, 'REMESH', mode='VOXEL', voxel_size=voxel)
    if relax: mod(o, 'SMOOTH', factor=.5, iterations=relax)
    if ratio < 1: mod(o, 'DECIMATE', ratio=ratio)
    o = bake_mods(o); k = KDTree(len(pts))
    for i, p in enumerate(pts): k.insert(p, i)
    k.balance(); finish(o, WHITE, smooth=smooth, weighted=False); me = o.data; L = np.empty((len(me.vertices), 7), 'f')
    for i, v in enumerate(me.vertices):
        if blend: r = k.find_n(v.co, 6); w = np.array([1 / (d + blend * .1) ** 2 for _, _, d in r]); L[i] = (look[[j for _, j, _ in r]] * w[:, None]).sum(0) / w.sum()
        else: L[i] = look[k.find(v.co)[1]]
    vi = np.empty(len(me.loops), 'i'); me.loops.foreach_get('vertex_index', vi); put(o, 'c', L[vi, :3]); put(o, 'p', L[vi, 3:6]); me.attributes['e'].data.foreach_set('value', L[vi, 6]); return o
def wrap(patch, target, off=.012):
    """lay a flat patch onto a surface from above, like a sticker"""
    m = patch.modifiers.new('w', 'SHRINKWRAP'); m.target = target; m.wrap_method = 'PROJECT'; m.use_project_z = True; m.use_negative_direction = True; m.use_positive_direction = True; m.offset = off; m.wrap_mode = 'ABOVE_SURFACE'
    return bake_mods(patch)
def strip(x0, x1, y0, y1, m, target, z=4, nx=4, ny=60, off=.012):
    bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=nx, y_segments=ny, size=.5)
    for v in bm.verts: v.co = Vector((x0 + (v.co.x + .5) * (x1 - x0), y0 + (v.co.y + .5) * (y1 - y0), z))
    o = finish(bm_obj(bm), m, weighted=False); o = wrap(o, target, off); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z > z - .01], context='VERTS')
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if max(e.calc_length() for e in f.edges) > .3], context='FACES'); bm.to_mesh(o.data); bm.free(); return o
def get(o, a, k=3): me = o.data; r = np.empty(len(me.attributes[a].data) * k, 'f'); me.attributes[a].data.foreach_get('vector' if k == 3 else 'value', r); return r.reshape(-1, k) if k > 1 else r
def put(o, a, v): o.data.attributes[a].data.foreach_set('vector' if v.ndim == 2 else 'value', np.ascontiguousarray(v, 'f').ravel())
def corners(o):
    """position of every face corner, for painting by place"""
    me = o.data; co = np.empty(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', co); vi = np.empty(len(me.loops), 'i'); me.loops.foreach_get('vertex_index', vi); return co.reshape(-1, 3)[vi]
def tone(o, f):
    """repaint: f(positions, colours) -> colours"""
    put(o, 'c', np.clip(f(corners(o), get(o, 'c')), 0, 1)); return o
def decal(o, rect, box_, axis='z', side=1):
    """project a rectangle of the sticker sheet onto the faces that look along the axis"""
    me = o.data; co = corners(o); uv = get(o, 'uv'); i, j = {'z': (0, 1), 'x': (1, 2), 'y': (0, 2)}[axis]; u0, v0, u1, v1 = rect; x0, y0, x1, y1 = box_; k = 'xyz'.index(axis)
    for f in me.polygons:
        if f.normal[k] * side < .35: continue
        L = list(f.loop_indices); a = (co[L][:, i] - x0) / (x1 - x0); b = (co[L][:, j] - y0) / (y1 - y0)
        if a.max() < 0 or a.min() > 1 or b.max() < 0 or b.min() > 1: continue
        uv[L, 0] = u0 + (u1 - u0) * a; uv[L, 1] = v0 + (v1 - v0) * b; uv[L, 2] = 1
    put(o, 'uv', uv); return o

# ---------- one material for Blender, same data as the game shader
def uber(sheet=None):
    m = bpy.data.materials.get('uber')
    if m: return m
    m = bpy.data.materials.new('uber'); m.use_nodes = True; T = m.node_tree; N = T.nodes; N.clear(); L = T.links.new; new = N.new
    b = new('ShaderNodeBsdfPrincipled'); out = new('ShaderNodeOutputMaterial'); L(b.outputs[0], out.inputs[0])
    def attr(n): a = new('ShaderNodeAttribute'); a.attribute_name = n; return a
    c = attr('c'); g = new('ShaderNodeGamma'); g.inputs[1].default_value = 2.2; col = c.outputs['Color']
    if sheet:
        u = attr('uv'); im = new('ShaderNodeTexImage'); im.image = sheet; im.extension = 'CLIP'; L(u.outputs['Vector'], im.inputs[0]); s = new('ShaderNodeSeparateXYZ'); L(u.outputs['Vector'], s.inputs[0]); mu = new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; L(s.outputs[2], mu.inputs[0]); L(im.outputs['Alpha'], mu.inputs[1]); sheet.colorspace_settings.name = 'Non-Color'
        mx = new('ShaderNodeMix'); mx.data_type = 'RGBA'; L(mu.outputs[0], mx.inputs['Factor']); L(col, mx.inputs[6]); L(im.outputs['Color'], mx.inputs[7]); col = mx.outputs[2]
    L(col, g.inputs[0]); L(g.outputs[0], b.inputs['Base Color']); p = new('ShaderNodeSeparateXYZ'); L(attr('p').outputs['Vector'], p.inputs[0]); L(p.outputs[0], b.inputs['Roughness']); L(p.outputs[1], b.inputs['Metallic'])
    def ramp(a0, a1): r = new('ShaderNodeMapRange'); r.inputs[1].default_value = a0; r.inputs[2].default_value = a1; L(p.outputs[2], r.inputs[0]); return r
    co = ramp(0, .49); lt = new('ShaderNodeMath'); lt.operation = 'LESS_THAN'; lt.inputs[1].default_value = .5; L(p.outputs[2], lt.inputs[0]); k = new('ShaderNodeMath'); k.operation = 'MULTIPLY'; L(co.outputs[0], k.inputs[0]); L(lt.outputs[0], k.inputs[1]); L(k.outputs[0], b.inputs['Coat Weight']); b.inputs['Coat Roughness'].default_value = .06
    L(ramp(.5, 1).outputs[0], b.inputs['Subsurface Weight']); b.inputs['Subsurface Scale'].default_value = .35; L(g.outputs[0], b.inputs['Subsurface Radius'])
    L(g.outputs[0], b.inputs['Emission Color']); e = attr('e'); q = new('ShaderNodeMath'); q.operation = 'POWER'; q.inputs[1].default_value = 2; L(e.outputs['Fac'], q.inputs[0]); w = new('ShaderNodeMath'); w.operation = 'MULTIPLY'; w.inputs[1].default_value = 8; L(q.outputs[0], w.inputs[0]); L(w.outputs[0], b.inputs['Emission Strength']); return m
def glassy():
    m = bpy.data.materials.get('glass')
    if m: return m
    m = bpy.data.materials.new('glass'); m.use_nodes = True; T = m.node_tree; N = T.nodes; N.clear(); L = T.links.new; b = N.new('ShaderNodeBsdfPrincipled'); out = N.new('ShaderNodeOutputMaterial'); L(b.outputs[0], out.inputs[0]); a = N.new('ShaderNodeAttribute'); a.attribute_name = 'c'; g = N.new('ShaderNodeGamma'); g.inputs[1].default_value = 2.2; L(a.outputs['Color'], g.inputs[0]); L(g.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .05; b.inputs['Transmission Weight'].default_value = 1; b.inputs['IOR'].default_value = 1.12; return m

# ---------- soft contact shading, baked by Cycles into the vertices
def ao(o, dist=1.2, samples=48, ground=False, floor=.25):
    s = bpy.context.scene; hide = [x for x in bpy.data.objects if x is not o and not x.hide_render]
    for x in hide: x.hide_render = True
    g = None
    if ground: bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=60); g = bm_obj(bm); g.location.z = min(v.co.z for v in o.data.vertices) - .01 if ground is True else ground
    o.data.materials.clear(); o.data.materials.append(uber()); me = o.data; a = me.color_attributes.new('ao', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = a; me.color_attributes.render_color_index = me.color_attributes.find('ao'); s.cycles.samples = samples; s.world.light_settings.distance = dist; s.render.bake.target = 'VERTEX_COLORS'; active(o); bpy.ops.object.bake(type='AO')
    if g: bpy.data.objects.remove(g)
    for x in hide: x.hide_render = False
    return o

# ---------- packing for the web: 24 bytes per vertex
class Pack:
    def __init__(s): s.meta = {}; s.blob = bytearray()
    def add(s, name, o, extra=None, use_uv=True):
        me = o.data
        if not me.loops: return
        tri = bmesh.new(); tri.from_mesh(me); 
        if any(len(f.verts) > 3 for f in tri.faces):
            tri.free(); mod(o, 'TRIANGULATE', keep_custom_normals=True); o = bake_mods(o); me = o.data
        else: tri.free()
        n = len(me.loops); vi = np.empty(n, 'i'); me.loops.foreach_get('vertex_index', vi); P = corners(o); N = np.empty(n * 3, 'f'); me.corner_normals.foreach_get('vector', N); N = N.reshape(-1, 3); C = get(o, 'c'); Q = get(o, 'p'); E = get(o, 'e', 1); U = get(o, 'uv'); A = np.ones(n, 'f')
        if 'ao' in me.color_attributes: a = np.empty(len(me.vertices) * 4, 'f'); me.color_attributes['ao'].data.foreach_get('color', a); A = a.reshape(-1, 4)[vi, 0]
        P = np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1); N = np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1); lo, hi = P.min(0), P.max(0); span = float(max((hi - lo).max(), 1e-3)); mid = (hi + lo) / 2
        V = np.zeros(n, dtype=[('p', '<i2', 4), ('n', 'i1', 4), ('c', 'u1', 4), ('m', 'u1', 4), ('u', '<u2', 2)]); V['p'][:, :3] = np.round((P - mid) / span * 2 * 32767 * .9999); V['n'][:, :3] = np.round(np.clip(N, -1, 1) * 127); V['c'][:, :3] = np.round(np.clip(C, 0, 1) * 255); V['c'][:, 3] = np.round(np.clip(A, 0, 1) * 255); V['m'][:, :3] = np.round(np.clip(Q, 0, 1) * 255); V['m'][:, 3] = np.round(np.clip(E, 0, 1) * 255); V['u'] = np.round(np.clip(U[:, :2], 0, 1) * U[:, 2:3] * 65535)
        W, idx = np.unique(V, return_inverse=True); idx = idx.ravel(); order = np.full(len(W), -1, 'i'); seen = []; # keep first-use order for the vertex cache
        first = np.full(len(W), n, 'i'); np.minimum.at(first, idx, np.arange(n)); rank = np.argsort(first, kind='stable'); inv = np.empty(len(W), 'i'); inv[rank] = np.arange(len(W)); W = W[rank]; idx = inv[idx]; big = len(W) > 65535
        while len(s.blob) % 4: s.blob += b'\0'
        vo = len(s.blob); s.blob += W.tobytes(); io = len(s.blob); s.blob += idx.astype('<u4' if big else '<u2').tobytes(); s.meta[name] = dict(v=vo, nv=len(W), i=io, ni=n, big=big, mid=[round(float(x), 5) for x in mid], half=round(span / 2, 6), lo=[round(float(x), 3) for x in lo], hi=[round(float(x), 3) for x in hi], **(extra or {}))
        print(f'  {name}: {n // 3} tris, {len(W)} verts', flush=True)
    def save(s, file):
        """planes of byte deltas, then gzip: about a third of the raw size; assets.js puts it back together"""
        import gzip
        out = bytearray(); D = lambda a: np.diff(a, prepend=a[:1] * 0)
        for m in s.meta.values():
            V = np.frombuffer(bytes(s.blob[m['v']:m['v'] + m['nv'] * 24]), 'u1').reshape(-1, 24); P = V[:, :8].copy().view('<i2'); I = np.frombuffer(bytes(s.blob[m['i']:m['i'] + m['ni'] * (4 if m['big'] else 2)]), '<u4' if m['big'] else '<u2').astype('i8'); m['at'] = len(out)
            for k in range(3): d = D(P[:, k]).astype('<i2').view('u1').reshape(-1, 2); out += d[:, 0].tobytes() + d[:, 1].tobytes()
            for k in (8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19): out += D(V[:, k]).astype('u1').tobytes()
            U = V[:, 20:24].copy().view('<u2'); m['uv'] = bool(U.any())
            if m['uv']:
                for k in range(2): d = D(U[:, k]).astype('<u2').view('u1').reshape(-1, 2); out += d[:, 0].tobytes() + d[:, 1].tobytes()
            top = np.maximum.accumulate(np.concatenate([[-1], I[:-1]])); q = (top + 1 - I).astype('<u4').view('u1').reshape(-1, 4)
            for k in range(3 if m['big'] else 2): out += q[:, k].tobytes()
            del m['v'], m['i']
        j = json.dumps(s.meta, separators=(',', ':')).encode(); z = gzip.compress(struct.pack('<I', len(j)) + j + bytes(out), 9, mtime=0); open(os.path.join(OUT, file), 'wb').write(z); print(file, round(len(s.blob) / 1024), 'KB raw,', round(len(z) / 1024), 'KB packed')

# ---------- photo studio for previews and icons
def softbox(loc, target, size, power, color=(1, 1, 1), name='L'):
    l = bpy.data.lights.new(name, 'AREA'); l.energy = power; l.color = color; l.shape = 'RECTANGLE'; l.size, l.size_y = size if hasattr(size, '__len__') else (size, size); o = bpy.data.objects.new(name, l); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def camera(loc, target, lens=70, dof=None, f=2.8, name='cam'):
    c = bpy.data.cameras.new(name); c.lens = lens; o = bpy.data.objects.new(name, c); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.scene.camera = o
    if dof: c.dof.use_dof = True; c.dof.focus_distance = dof; c.dof.aperture_fstop = f
    return o
def world(color='#20242e', strength=1):
    w = bpy.context.scene.world; w.use_nodes = True; b = next((n for n in w.node_tree.nodes if n.type == 'BACKGROUND'), None)
    if not b: b = w.node_tree.nodes.new('ShaderNodeBackground'); o = w.node_tree.nodes.new('ShaderNodeOutputWorld'); w.node_tree.links.new(b.outputs[0], o.inputs[0])
    b.inputs[0].default_value = (*lin(hexrgb(color)), 1); b.inputs[1].default_value = strength
def shoot(path, w, h, samples=64, transparent=False, exposure=0, look='AgX - Medium High Contrast'):
    s = bpy.context.scene; r = s.render; r.resolution_x = w; r.resolution_y = h; r.resolution_percentage = 100; r.film_transparent = transparent; s.cycles.samples = samples; s.cycles.use_denoising = True; s.cycles.max_bounces = 6; s.view_settings.view_transform = 'AgX'
    try: s.view_settings.look = look
    except TypeError: pass
    s.view_settings.exposure = exposure; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA' if transparent else 'RGB'; r.filepath = path; bpy.ops.render.render(write_still=True)
