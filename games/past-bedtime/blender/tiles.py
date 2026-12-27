"""Seamless surface textures. Blender's shader nodes draw colour, roughness and height; the height becomes a normal map."""
from lib import *
import cv2
N_ = 1024
class G:
    """tiny node helper; p = position on the tile (0..1), noise() is seamless because it lives on a 4D torus"""
    def __init__(s): s.m = bpy.data.materials.new('t'); s.m.use_nodes = True; s.t = s.m.node_tree; s.t.nodes.clear(); s.out = s.t.nodes.new('ShaderNodeOutputMaterial'); s.em = s.t.nodes.new('ShaderNodeEmission'); s.t.links.new(s.em.outputs[0], s.out.inputs[0]); c = s.t.nodes.new('ShaderNodeTexCoord'); sp = s.t.nodes.new('ShaderNodeSeparateXYZ'); s.t.links.new(c.outputs['Generated'], sp.inputs[0]); s.u, s.v = sp.outputs[0], sp.outputs[1]
    def math(s, op, a, b=0, c=0):
        n = s.t.nodes.new('ShaderNodeMath'); n.operation = op
        for i, x in enumerate((a, b, c)): s.set(n.inputs[i], x)
        return n.outputs[0]
    def set(s, i, x):
        if isinstance(x, (int, float)): i.default_value = (x, x, x, 1) if i.type == 'RGBA' else x
        elif isinstance(x, str): i.default_value = (*hexrgb(x), 1)
        else: s.t.links.new(x, i)
    def noise(s, fu, fv=None, detail=4, rough=.5, seed=0, u=None, v=None):
        fv = fu if fv is None else fv; u = s.u if u is None else u; v = s.v if v is None else v; a = s.math('MULTIPLY', u, tau); b = s.math('MULTIPLY', v, tau); ru, rv = fu / tau, fv / tau
        cx = s.t.nodes.new('ShaderNodeCombineXYZ'); s.set(cx.inputs[0], s.math('MULTIPLY_ADD', s.math('COSINE', a), ru, seed * 3.7)); s.set(cx.inputs[1], s.math('MULTIPLY_ADD', s.math('SINE', a), ru, seed * 1.3)); s.set(cx.inputs[2], s.math('MULTIPLY', s.math('COSINE', b), rv)); n = s.t.nodes.new('ShaderNodeTexNoise'); n.noise_dimensions = '4D'; s.set(n.inputs['Vector'], cx.outputs[0]); s.set(n.inputs['W'], s.math('MULTIPLY_ADD', s.math('SINE', b), rv, seed * 9.1)); n.inputs['Scale'].default_value = 1; n.inputs['Detail'].default_value = detail; n.inputs['Roughness'].default_value = rough; return n.outputs[0]
    def rnd(s, a, b=0): n = s.t.nodes.new('ShaderNodeTexWhiteNoise'); n.noise_dimensions = '2D'; c = s.t.nodes.new('ShaderNodeCombineXYZ'); s.set(c.inputs[0], a); s.set(c.inputs[1], b); s.t.links.new(c.outputs[0], n.inputs['Vector']); return n.outputs['Value']
    def mix(s, f, a, b): n = s.t.nodes.new('ShaderNodeMix'); n.data_type = 'RGBA'; s.set(n.inputs['Factor'], f); s.set(n.inputs[6], a); s.set(n.inputs[7], b); return n.outputs[2]
    def step(s, x, a, b): n = s.t.nodes.new('ShaderNodeMapRange'); n.interpolation_type = 'SMOOTHSTEP'; s.set(n.inputs[0], x); s.set(n.inputs[1], a); s.set(n.inputs[2], b); return n.outputs[0]
    def shape(s, x, y, r): dx = s.math('SUBTRACT', s.u, x); dy = s.math('SUBTRACT', s.v, y); return s.math('SQRT', s.math('ADD', s.math('MULTIPLY', dx, dx), s.math('MULTIPLY', dy, dy)))
def render(g, sock, name, size=N_):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = 9; s.cycles.use_denoising = False; s.view_settings.view_transform = 'Raw'; s.render.resolution_x = s.render.resolution_y = size; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGB'; s.render.image_settings.color_depth = '16'; s.render.film_transparent = False
    g.set(g.em.inputs[0], sock); p = os.path.join(CACHE, name + '.png'); s.render.filepath = p; bpy.ops.render.render(write_still=True); return cv2.imread(p, cv2.IMREAD_UNCHANGED).astype('f') / 65535
def tile(name, f, bump=1.0, size=N_, ns=None):
    reset(); bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=.5); o = bm_obj(bm); g = G(); o.data.materials.append(g.m); c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = 1; co = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(co); co.location = (0, 0, 2); bpy.context.scene.camera = co
    col, rough, h = f(g); C = render(g, col, name + '_c', size); R = render(g, rough, name + '_r', size)[..., :1]; H = render(g, h, name + '_h', size)[..., 0]; H = cv2.GaussianBlur(np.pad(H, 8, mode='wrap'), (0, 0), .7)[8:-8, 8:-8]
    dx = (np.roll(H, -1, 1) - np.roll(H, 1, 1)) * bump * size / 64; dy = (np.roll(H, -1, 0) - np.roll(H, 1, 0)) * bump * size / 64; n = np.stack([-dx, dy, np.ones_like(dx)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    N = np.concatenate([R, n[..., 1:2] * .5 + .5, n[..., :1] * .5 + .5], -1) # BGR for OpenCV: red = normal x, green = normal y, blue = roughness
    cv2.imwrite(os.path.join(OUT, name + '_c.webp'), (np.clip(C, 0, 1) * 255).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, 84]); cv2.imwrite(os.path.join(OUT, name + '_n.webp'), cv2.resize((np.clip(N, 0, 1) * 255).astype('u1'), None, fx=1, fy=1), [cv2.IMWRITE_WEBP_QUALITY, 88]); print('tile', name, flush=True)

def planks(g, n=8, dark='#8a5a34', mid='#c08a56', light='#e0b07a', gap='#3a2416'):
    y = g.math('MULTIPLY', g.v, n); row = g.math('FLOOR', y); fy = g.math('FRACT', y); off = g.rnd(row, 3.3); x = g.math('ADD', g.u, off); col_ = g.math('FLOOR', x); fx = g.math('FRACT', x); id_ = g.rnd(row, g.math('FLOORED_MODULO', col_, 1.0) if False else 1.7)
    shift = g.math('MULTIPLY', id_, .37); vv = g.math('ADD', g.v, shift); grain = g.noise(5, 90, 6, .6, 1, v=vv); wavy = g.noise(3, 26, 3, .5, 2, v=vv); rings = g.math('FRACT', g.math('MULTIPLY', wavy, 9)); rings = g.math('ABSOLUTE', g.math('SUBTRACT', rings, .5))
    c = g.mix(g.step(grain, .3, .75), dark, mid); c = g.mix(g.math('MULTIPLY', g.step(rings, .1, .5), .55), c, light); c = g.mix(g.math('MULTIPLY', id_, .35), c, dark); e = g.math('MINIMUM', g.math('MINIMUM', fy, g.math('SUBTRACT', 1, fy)), g.math('MULTIPLY', g.math('MINIMUM', fx, g.math('SUBTRACT', 1, fx)), n)); edge = g.step(e, .008, .05); c = g.mix(edge, gap, c)
    r = g.math('ADD', .3, g.math('MULTIPLY', g.math('SUBTRACT', 1, grain), .45)); h = g.math('ADD', g.math('MULTIPLY', g.step(e, .0, .06), .5), g.math('MULTIPLY', grain, .16)); return c, r, h
def knit(g):
    a = g.math('MULTIPLY', g.u, 40); b = g.math('MULTIPLY', g.v, 40); k = g.math('FLOOR', a); fa = g.math('SUBTRACT', g.math('FRACT', a), .5); s_ = g.math('SUBTRACT', b, g.math('MULTIPLY', g.math('ABSOLUTE', fa), .9)); fb = g.math('SUBTRACT', g.math('FRACT', s_), .5); h = g.math('SUBTRACT', 1, g.math('ADD', g.math('MULTIPLY', g.math('MULTIPLY', fa, fa), 2.2), g.math('MULTIPLY', g.math('MULTIPLY', fb, fb), 2.6))); f = g.noise(150, None, 3, .7, 5); h = g.math('ADD', g.math('MULTIPLY', h, .8), g.math('MULTIPLY', f, .35)); return g.mix(g.step(h, .35, 1.0), '#8c8c8c', '#ffffff'), .95, h
def stars(g):
    base = g.mix(g.noise(60, None, 4, .6, 3), '#4a5aa0', '#5163ad'); r = np.random.RandomState(4); c = base; hsum = g.math('MULTIPLY', g.noise(140, None, 2, .6, 8), .2)
    for i in range(15): x, y, q = r.uniform(.07, .93), r.uniform(.07, .93), r.uniform(.008, .03); dx = g.math('ABSOLUTE', g.math('SUBTRACT', g.u, x)); dy = g.math('ABSOLUTE', g.math('SUBTRACT', g.v, y)); d = g.math('ADD', g.math('POWER', g.math('DIVIDE', dx, q), .6), g.math('POWER', g.math('DIVIDE', dy, q), .6)); c = g.mix(g.step(d, 1.05, .95), c, ['#ffe9b0', '#a9b8f0', '#ff9fb8'][i % 3])
    for x, y, q in ((.28, .7, .055), (.76, .27, .05)): a = g.shape(x, y, q); b = g.shape(x + q * .5, y + q * .3, q); c = g.mix(g.math('MULTIPLY', g.step(a, q, q * .96), g.step(b, q * .84, q * .88)), c, '#ffe9b0')
    return c, .85, hsum
def checker(g, a='#efe9dc', b='#2f7f7a', n=4):
    x = g.math('MULTIPLY', g.u, n); y = g.math('MULTIPLY', g.v, n); ix = g.math('FLOOR', x); iy = g.math('FLOOR', y); fx = g.math('FRACT', x); fy = g.math('FRACT', y); k = g.math('FLOORED_MODULO', g.math('ADD', ix, iy), 2); id_ = g.rnd(ix, iy); cl = g.noise(5, None, 7, .62, 2); vein = g.step(g.math('ABSOLUTE', g.math('SUBTRACT', g.noise(4, None, 8, .6, 6), .5)), .035, .0)
    ca = g.mix(g.math('MULTIPLY', vein, .4), g.mix(cl, a, '#cfc6b4'), '#a89a86'); cb = g.mix(g.math('MULTIPLY', vein, .45), g.mix(cl, b, '#1d5a5c'), '#8fd0c4'); c = g.mix(k, ca, cb); c = g.mix(g.math('MULTIPLY', id_, .14), c, '#000000'); e = g.math('MINIMUM', g.math('MINIMUM', fx, g.math('SUBTRACT', 1, fx)), g.math('MINIMUM', fy, g.math('SUBTRACT', 1, fy))); t = g.step(e, .012, .024); c = g.mix(t, '#8a8478', c)
    return c, g.mix(t, '#d0d0d0', g.mix(g.noise(9, None, 5, .7, 4), '#101010', '#4c4c4c')), g.math('ADD', g.math('MULTIPLY', g.step(e, .006, .04), .45), g.math('MULTIPLY', g.noise(5, None, 2, .5, 9), .05))
def subway(g, n=6):
    y = g.math('MULTIPLY', g.v, n * 2); row = g.math('FLOOR', y); fy = g.math('FRACT', y); x = g.math('ADD', g.math('MULTIPLY', g.u, n), g.math('MULTIPLY', g.math('FLOORED_MODULO', row, 2), .5)); ix = g.math('FLOORED_MODULO', g.math('FLOOR', x), n); fx = g.math('FRACT', x); e = g.math('MINIMUM', g.math('MULTIPLY', g.math('MINIMUM', fx, g.math('SUBTRACT', 1, fx)), 2), g.math('MINIMUM', fy, g.math('SUBTRACT', 1, fy))); t = g.step(e, .03, .06); id_ = g.rnd(ix, row)
    return g.mix(t, '#b8b4a8', g.mix(id_, '#ffffff', '#e4e8e4')), g.mix(t, '#d0d0d0', '#262626'), g.math('ADD', g.math('MULTIPLY', g.step(e, .02, .16), .7), g.math('MULTIPLY', g.noise(8, None, 2, .5, 4), .08))
def moss(g):
    a = g.noise(7, None, 8, .62, 1); b = g.noise(40, None, 6, .7, 2); d = g.noise(110, None, 4, .7, 3); c = g.mix(g.step(b, .35, .7), '#2d4a1c', '#5f8a2e'); c = g.mix(g.math('MULTIPLY', g.step(d, .45, .75), .6), c, '#97b84a'); soil = g.mix(g.step(d, .3, .75), '#3a2617', '#6f4c30'); k = g.step(a, .5, .62); return g.mix(k, c, soil), .92, g.math('ADD', g.math('MULTIPLY', b, .6), g.math('MULTIPLY', d, .5))
def scratch(g):
    """tiny scuffs and dust for all plastic: red/green = wobble, blue = roughness"""
    a = g.noise(26, None, 6, .7, 1); s1 = g.step(g.math('ABSOLUTE', g.math('SUBTRACT', g.noise(3, 60, 3, .5, 3), .5)), .012, 0); s2 = g.step(g.math('ABSOLUTE', g.math('SUBTRACT', g.noise(70, 4, 3, .5, 5), .5)), .01, 0); d = g.noise(90, None, 4, .8, 7); r = g.math('ADD', g.math('MULTIPLY', a, .7), g.math('ADD', g.math('MULTIPLY', s1, .3), g.math('MULTIPLY', s2, .3))); return r, g.math('ADD', g.math('MULTIPLY', r, .8), g.math('MULTIPLY', g.step(d, .6, .8), .25)), g.math('SUBTRACT', g.math('MULTIPLY', a, .1), g.math('MULTIPLY', g.math('ADD', s1, s2), .15))
if __name__ == '__main__':
    J = dict(planks=(planks, .5), knit=(knit, .55), stars=(stars, .2), checker=(checker, .5), subway=(subway, .55), moss=(moss, .8), scratch=(scratch, .5))
    for k in sys.argv[1:] or J: tile(k, *J[k], size=512 if k in ('knit', 'subway', 'scratch') else N_)
