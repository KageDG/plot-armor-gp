# Renders the desk behind the page with Blender (Cycles).   python3 tools/desk.py portrait|landscape scale samples out.png
import bpy, bmesh, math, random, sys
from mathutils import Vector
mode, scale, spp, out = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
land = mode == 'landscape'; TILT = .24435; D = 34.0
AREA = (40, 23) if land else (24, 32); RES = (2000, 1150) if land else (1350, 1800)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; random.seed(4)
cy = sc.cycles; cy.device = 'CPU'; cy.samples = spp; cy.use_denoising = True; cy.max_bounces = 10; cy.transmission_bounces = 10; cy.caustics_reflective = False; cy.caustics_refractive = False; cy.sample_clamp_indirect = 6
sc.render.resolution_x, sc.render.resolution_y = RES; sc.render.resolution_percentage = int(scale * 100); sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = .25

def mat(name, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = v
    return m, m.node_tree, b
def obj(name, bm, m, smooth=True, loc=(0, 0, 0), rot=(0, 0, 0), scl=1):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); me.materials.append(m); o.location = loc; o.rotation_euler = rot; o.scale = (scl,) * 3
    if smooth:
        for p in me.polygons: p.use_smooth = True
    return o
def lathe(name, prof, m, seg=64, **k):
    bm = bmesh.new(); rings = []
    for r, z in prof: rings.append([bm.verts.new((r * math.cos(a), r * math.sin(a), z)) for a in (2 * math.pi * i / seg for i in range(seg))] if r > 1e-5 else [bm.verts.new((0, 0, z))])
    for a, b in zip(rings, rings[1:]):
        for i in range(seg):
            j = (i + 1) % seg; q = [a[i % len(a)], a[j % len(a)], b[j % len(b)], b[i % len(b)]]; q = list(dict.fromkeys(q))
            if len(q) > 2: bm.faces.new(q)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); o = obj(name, bm, m, **k); e = o.modifiers.new('e', 'EDGE_SPLIT'); e.split_angle = math.radians(38); return o
def box(name, size, m, bevel=0, **k):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=size, verts=bm.verts); o = obj(name, bm, m, smooth=False, **k)
    if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 4
    return o
def tube(name, pts, r, m, taper=None):
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 6; s = c.splines.new('BEZIER'); s.bezier_points.add(len(pts) - 1)
    for i, (p, b) in enumerate(zip(pts, s.bezier_points)): b.co = p; b.handle_left_type = b.handle_right_type = 'AUTO'; b.radius = taper[i] if taper else 1
    o = bpy.data.objects.new(name, c); sc.collection.objects.link(o); c.materials.append(m); return o
def noise_bump(nt, b, scale, strength, kind='ShaderNodeTexNoise', dist=.02):
    t = nt.nodes.new(kind); t.inputs['Scale'].default_value = scale; u = nt.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = strength; u.inputs['Distance'].default_value = dist; co = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(co.outputs['Object'], t.inputs['Vector']); nt.links.new(t.outputs[0], u.inputs['Height']); nt.links.new(u.outputs[0], b.inputs['Normal']); return t, co

# walnut
wood, nt, b = mat('wood', Roughness=.52, Coat_Weight=.12, Coat_Roughness=.35); co = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (.55, .055, 1) if not land else (.055, .55, 1); n1 = nt.nodes.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = 2.2; n1.inputs['Detail'].default_value = 9; n1.inputs['Distortion'].default_value = 1.4
n2 = nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 26; n2.inputs['Detail'].default_value = 5; mx = nt.nodes.new('ShaderNodeMath'); mx.operation = 'MULTIPLY_ADD'; mx.inputs[1].default_value = .28; r = nt.nodes.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].position = .42; e[0].color = (.012, .0052, .0028, 1); e[1].position = .86; e[1].color = (.12, .049, .021, 1); q = e.new(.62); q.color = (.05, .02, .0095, 1)
for a, c in ((co.outputs['Object'], mp.inputs[0]), (mp.outputs[0], n1.inputs[0]), (mp.outputs[0], n2.inputs[0]), (n2.outputs[0], mx.inputs[0]), (n1.outputs[0], mx.inputs[2]), (mx.outputs[0], r.inputs[0]), (r.outputs[0], b.inputs['Base Color'])): nt.links.new(a, c)
bu = nt.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .12; bu.inputs['Distance'].default_value = .03; nt.links.new(mx.outputs[0], bu.inputs['Height']); nt.links.new(bu.outputs[0], b.inputs['Normal'])
box('desk', (90, 70, 1), wood, loc=(0, 0, -.72))
# leather pad with a gold line
lea, nt, b = mat('leather', Base_Color=(.0065, .032, .030, 1), Roughness=.66, Specular_IOR_Level=.24); v, co = noise_bump(nt, b, 15, .34, 'ShaderNodeTexVoronoi', .03); wr = nt.nodes.new('ShaderNodeTexNoise'); wr.inputs['Scale'].default_value = .35; wr.inputs['Detail'].default_value = 6; rr = nt.nodes.new('ShaderNodeValToRGB'); rr.color_ramp.elements[0].color = (.0026, .0135, .0145, 1); rr.color_ramp.elements[1].color = (.0055, .026, .0255, 1); rr.color_ramp.elements[0].position = .3; rr.color_ramp.elements[1].position = .7; nt.links.new(co.outputs['Object'], wr.inputs[0]); nt.links.new(wr.outputs[0], rr.inputs[0]); nt.links.new(rr.outputs[0], b.inputs['Base Color'])
pw, ph = (18.6, 12.7) if land else (12.7, 19.4); box('pad', (pw, ph, .2), lea, bevel=.09, loc=(0, 0, -.12))
gold, nt, b = mat('gold', Base_Color=(.83, .55, .22, 1), Metallic=1, Roughness=.3); noise_bump(nt, b, 9, .12)
for ins, w in ((.42, .05), (.56, .018)):
    for sx in (-1, 1): box('l', (w, ph - 2 * ins, .012), gold, loc=(sx * (pw / 2 - ins), 0, -.018)); box('l', (pw - 2 * ins, w, .012), gold, loc=(0, sx * (ph / 2 - ins), -.018))
brass, nt, b = mat('brass', Base_Color=(.72, .44, .16, 1), Metallic=1, Roughness=.22); noise_bump(nt, b, 5, .05)
# glass: lets coloured light through instead of throwing a black shadow
def glassy(name, col, rough=.0, tint=(1, 1, 1, 1)):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); g = nt.nodes.new('ShaderNodeBsdfGlass'); g.inputs['Color'].default_value = col; g.inputs['Roughness'].default_value = rough; g.inputs['IOR'].default_value = 1.46; t = nt.nodes.new('ShaderNodeBsdfTransparent'); t.inputs['Color'].default_value = tint; lp = nt.nodes.new('ShaderNodeLightPath'); mi = nt.nodes.new('ShaderNodeMixShader'); o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(lp.outputs['Is Shadow Ray'], mi.inputs[0]); nt.links.new(g.outputs[0], mi.inputs[1]); nt.links.new(t.outputs[0], mi.inputs[2]); nt.links.new(mi.outputs[0], o.inputs[0]); return m
glass = glassy('glass', (.93, .97, .96, 1), 0, (.86, .9, .9, 1)); cork, nt, b = mat('cork', Base_Color=(.42, .25, .13, 1), Roughness=.9); noise_bump(nt, b, 14, .7, dist=.05)
def ink(name, col, tint):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); a = nt.nodes.new('ShaderNodeBsdfPrincipled'); a.inputs['Base Color'].default_value = col; a.inputs['Roughness'].default_value = .03; a.inputs['Transmission Weight'].default_value = .35; a.inputs['IOR'].default_value = 1.35; t = nt.nodes.new('ShaderNodeBsdfTransparent'); t.inputs['Color'].default_value = tint; lp = nt.nodes.new('ShaderNodeLightPath'); mi = nt.nodes.new('ShaderNodeMixShader'); o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(lp.outputs['Is Shadow Ray'], mi.inputs[0]); nt.links.new(a.outputs[0], mi.inputs[1]); nt.links.new(t.outputs[0], mi.inputs[2]); nt.links.new(mi.outputs[0], o.inputs[0]); return m
inks = [ink('red', (.36, .006, .005, 1), (.9, .1, .06, 1)), ink('blue', (.005, .03, .21, 1), (.07, .22, .9, 1)), ink('yellow', (.70, .25, .006, 1), (1, .62, .08, 1))]
paper, nt, b = mat('paper', Base_Color=(.36, .29, .20, 1), Roughness=.85); noise_bump(nt, b, 30, .08)
def bottle(x, y, i, s=1, lid=None, fill=.62, rot=0):
    lathe('g', [(0, .05), (.62, .05), (.74, .1), (.8, .22), (.8, 1.0), (.74, 1.16), (.56, 1.3), (.4, 1.36), (.38, 1.62), (.46, 1.66), (.46, 1.76), (.38, 1.78), (.32, 1.74), (.32, 1.36), (.5, 1.24), (.68, 1.1), (.73, .98), (.73, .24), (.66, .14), (0, .14)], glass, loc=(x, y, 0), scl=s)
    z = .16 + .84 * fill; lathe('i', [(0, .15), (.65, .15), (.722, .25), (.722, z), (.70, z + .015), (0, z)], inks[i], loc=(x, y, 0), scl=s)
    if lid == 'cork': lathe('c', [(0, 1.5), (.3, 1.5), (.35, 1.9), (.33, 2.02), (0, 2.03)], cork, loc=(x, y, 0), scl=s)
    if lid == 'brass': lathe('c', [(0, 1.64), (.5, 1.64), (.5, 1.93), (.45, 1.99), (.12, 2.0), (.1, 2.08), (.16, 2.18), (.1, 2.26), (0, 2.27)], brass, loc=(x, y, 0), scl=s)
# the examiner: a folded paper crane
def crane(x, y, s, turn):
    m, nt, b = mat('crane', Base_Color=(.86, .81, .70, 1), Roughness=.75); b.inputs['Subsurface Weight'].default_value = 0; noise_bump(nt, b, 24, .06); bm = bmesh.new(); V = lambda *p: bm.verts.new(p)
    top = V(0, 0, .95); f, bk, l, r0 = V(0, .55, .32), V(0, -.55, .32), V(-.34, 0, .12), V(.34, 0, .12); bot = V(0, 0, .02)
    for t in ((f, l, top), (l, bk, top), (bk, r0, top), (r0, f, top), (f, bot, l), (l, bot, bk), (bk, bot, r0), (r0, bot, f)): bm.faces.new(t)
    for sx in (-1, 1): # wings
        a, c, e, g = V(sx * .1, .42, .5), V(sx * .1, -.42, .5), V(sx * 1.55, -.42, 1.08), V(sx * .82, .16, .92); bm.faces.new((a, g, c)); bm.faces.new((g, e, c))
    n0, n1, n2, n3 = V(-.13, .42, .34), V(.13, .42, .34), V(0, .3, .62), V(0, 1.22, 1.62); bm.faces.new((n0, n3, n2)); bm.faces.new((n2, n3, n1)); bm.faces.new((n0, n1, n3)); h0, h1, h2 = V(0, 1.66, 1.32), V(-.07, 1.2, 1.5), V(.07, 1.2, 1.5); bm.faces.new((n3, h1, h0)); bm.faces.new((n3, h0, h2)); bm.faces.new((h1, h2, h0))
    t0, t1, t2, t3 = V(-.13, -.42, .34), V(.13, -.42, .34), V(0, -.3, .6), V(0, -1.45, 1.42); bm.faces.new((t0, t2, t3)); bm.faces.new((t2, t1, t3)); bm.faces.new((t0, t3, t1)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    o = obj('crane', bm, m, smooth=False, loc=(x, y, 0), rot=(0, 0, turn), scl=s); so = o.modifiers.new('s', 'SOLIDIFY'); so.thickness = .012; return o
def pen(x, y, a, s=1):
    dk, nt, b = mat('lac', Base_Color=(.012, .008, .008, 1), Roughness=.12, Coat_Weight=1); c, n = math.cos(a), math.sin(a); P = lambda t, z=.14: (x + c * t * s, y + n * t * s, z * s); tube('p', [P(-3.4, .1), P(-2, .13), P(.4, .16), P(1.6, .15)], .13 * s, dk, [.35, .75, 1, .85]); tube('f', [P(1.55, .15), P(1.95, .15)], .125 * s, brass, [.95, .85]); tube('n', [P(1.95, .14), P(2.35, .12), P(2.85, .05)], .095 * s, brass, [.9, .8, .08])
def lens(x, y, a, s=1):
    c, n = math.cos(a), math.sin(a); bm = bmesh.new(); R, r = 1.25, .1; ring = []
    for i in range(72):
        t = 2 * math.pi * i / 72; ring.append([bm.verts.new(((R + r * math.cos(u)) * math.cos(t), (R + r * math.cos(u)) * math.sin(t), r * 1.5 * math.sin(u))) for u in (2 * math.pi * j / 14 for j in range(14))])
    for i in range(72):
        for j in range(14): bm.faces.new((ring[i][j], ring[(i + 1) % 72][j], ring[(i + 1) % 72][(j + 1) % 14], ring[i][(j + 1) % 14]))
    obj('ring', bm, brass, loc=(x, y, .17 * s), scl=s); lathe('lens', [(0, .16), (.5, .135), (.9, .08), (1.2, .0), (.9, -.08), (.5, -.135), (0, -.16)], glass, loc=(x, y, .2 * s), scl=s); P = lambda t: (x + c * t * s, y + n * t * s, .17 * s); tube('h', [P(1.3), P(1.7)], .1 * s, brass); tube('h2', [P(1.7), P(2.6), P(3.8)], .17 * s, wood, [.7, 1, .8])
def sheets(x, y, a, n=9, w=6, h=8.4):
    for i in range(n): box('s', (w, h, .022), paper, loc=(x + random.uniform(-.12, .12), y + random.uniform(-.12, .12), .012 + i * .026), rot=(0, 0, a + random.uniform(-.035, .035)))
def pin(x, y, a):
    lathe('ph', [(0, .0), (.16, .0), (.19, .06), (.12, .13), (0, .15)], brass, loc=(x, y, .02), rot=(1.2, 0, a), scl=.8); c, n = math.cos(a - 1.57), math.sin(a - 1.57); tube('ps', [(x, y, .07), (x + c * .6, y + n * .6, .02)], .02, brass)
if land:
    bottle(-8.35, -3.9, 0, .98); bottle(-10.1, -4.35, 1, .98, 'cork', .8); bottle(-9.55, -2.35, 2, .98, 'brass', .5); crane(-11.6, .4, 1.25, -.95); pen(12.3, .4, 1.75, 1.3); lens(-14.2, 4.2, 2.3, 1.15); sheets(18.2, 6.6, .22); sheets(-18.4, -7, -.25, 6); pin(-10.7, 4.6, 1); pin(-10.1, 5.0, 2.2)
else:
    bottle(-4.05, 8.75, 0, .92); bottle(-2.3, 9.15, 1, .92, 'cork', .8); bottle(-.62, 8.7, 2, .92, 'brass', .5); crane(3.35, 8.75, 1.02, 2.45); pen(-.5, -8.15, .06, 1.15); lens(8.6, -4.5, -1.1, 1.1); sheets(10.6, 6.2, .3); sheets(-10.4, -3, -.2, 6); pin(1.35, 8.5, .8); pin(-7.4, 8.4, 2)
def light(kind, loc, energy, col, size, aim=(0, 0, 0)):
    l = bpy.data.lights.new('l', kind); l.energy = energy; l.color = col; l.size = size; o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return l
light('AREA', (-9, 11, 17), 4300, (1, .78, .52), 2.4, (-2.4, 3, 0)).spread = math.radians(95); w = light('AREA', (12, 13, 15), 900, (.55, .74, 1), 5)
sc.world = bpy.data.worlds.new('w'); sc.world.use_nodes = True; sc.world.node_tree.nodes['Background'].inputs[0].default_value = (.05, .07, .11, 1); sc.world.node_tree.nodes['Background'].inputs[1].default_value = .55
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co; co.location = (0, -D * math.sin(TILT), D * math.cos(TILT)); co.rotation_euler = (TILT, 0, 0); cam.sensor_fit = 'HORIZONTAL'; cam.angle = 2 * math.atan(AREA[0] / 2 / D); cam.clip_end = 200
sc.render.filepath = out; sc.render.image_settings.file_format = 'PNG'; bpy.ops.render.render(write_still=True)
fx = .5 / math.tan(cam.angle / 2); print('BAKE', mode, [round(fx, 5), round(fx * RES[0] / RES[1], 5), 0, 0])
