"""Things that lie around: toys, breakfast, garden. python3 props.py [--look file name ...]"""
from lib import *
import track, gear
FONT = track.FONT; R = {}
def g(f): R[f.__name__] = f; return f
COL = ['#e8323c', '#ffc917', '#2a6fe0', '#2fa85a', '#ff7a1a', '#8a4df0', '#ff7fb0', '#19b8a8']
# ---------- kid's room
@g
def block():
    L = [box((4, 4, 4), wood('#e9c58f'), (0, 0, 2), .3, 3)]; F = [('A', (0, -2.02, 2), (90, 0, 0), 0), ('Z', (0, 2.02, 2), (90, 0, 180), 1), ('3', (2.02, 0, 2), (90, 0, 90), 2), ('K', (-2.02, 0, 2), (90, 0, -90), 3), ('B', (0, 0, 4.02), (0, 0, 0), 4)]
    for t, p, r, c in F: m = plastic(COL[c], .45, .1); L += [text(t, .1, m, 2.8, FONT, p, r, .02, 1)]; fr = poly([(-1.75, -1.75), (1.75, -1.75), (1.75, 1.75), (-1.75, 1.75)], .08, m, bevel=.02, seg=1, holes=[[(-1.55, -1.55), (-1.55, 1.55), (1.55, 1.55), (1.55, -1.55)]]); L.append(move(fr, p, r))
    return join(L)
@g
def crayon(): m = Mat('#ffffff', .55, soft=.3); return join([cyl(.75, 9, m, (0, 0, .75), (90, 0, 0), .06, 14, bseg=1), lathe([(.72, 0), (.42, .55), (.3, 1.7), (.16, 1.95), (0, 2.0)], m, (0, 4.5, .75), (-90, 0, 0), 14), cyl(.79, 6.4, Mat('#f6f0e2', .85), (0, -.6, .75), (90, 0, 0), .02, 14, bseg=1), cyl(.8, .35, m, (0, 2.1, .75), (90, 0, 0), .02, 14, bseg=1), cyl(.8, .35, m, (0, -3.3, .75), (90, 0, 0), .02, 14, bseg=1)])
@g
def rings(): return join([lathe([(0, 0), (4.4, 0), (4.6, .3), (4.4, .9), (0, 1)], wood('#e9c58f'), seg=36), cyl(.7, 9, wood('#e9c58f'), (0, 0, 5.2), bevel=.3, seg=20)] + [torus(2.5 - i * .3, 1.05 - i * .05, plastic(COL[[0, 4, 1, 3, 2][i]], .22, .6), (0, 0, 2 + i * 1.75), seg=36, seg2=16) for i in range(5)] + [ball(1.25, plastic(COL[0], .22, .6), (0, 0, 10.6))])
@g
def books():
    L = []; z = 0; r = np.random.RandomState(5)
    for i, (w, d, h, c) in enumerate(((13, 9.4, 1.7, 2), (12, 9, 1.3, 0), (11, 8.6, 2, 5), (10, 7.6, 1.2, 1))):
        a = r.uniform(-14, 14); m = Mat(COL[c], .55); L += move([box((w, d, .2), m, (0, 0, .1), .08, 2), box((w, d, .2), m, (0, 0, h - .1), .08, 2), box((.3, d, h), m, (-w / 2 + .1, 0, h / 2), .12, 2), box((w - .8, d - .5, h - .36), Mat('#f3ead6', .9), (-.1, 0, h / 2), .02, 1), box((.32, 1, h * .5), GOLD, (-w / 2 + .09, d * .25, h / 2), .02, 1), box((.32, 1, h * .5), GOLD, (-w / 2 + .09, -d * .25, h / 2), .02, 1)], (r.uniform(-.6, .6), r.uniform(-.5, .5), z), (0, 0, a)); z += h
    return join(L)
@g
def bigball():
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=48, v_segments=24, radius=4.6); o = finish(bm_obj(bm), plastic('#ffffff', .2, .8), (0, 0, 4.6), smooth=80, weighted=False); C = np.array([hexrgb(c) for c in ('#e8323c', '#f7f3e8', '#ffc917', '#f7f3e8', '#2a6fe0', '#f7f3e8')])
    me = o.data; c = get(o, 'c')
    for f in me.polygons: p = f.center; k = int((math.atan2(p.y, p.x) / tau * 6) % 6); c[list(f.loop_indices)] = C[k]
    put(o, 'c', c); return move(join([o] + [cyl(.9, .1, WHITE, (0, 0, s * 4.58 + 4.6), bevel=.03, seg=20) for s in (1, -1)]), rot=(0, 0, 0))
@g
def robot():
    b = paint('#4aa8c9', .65, .34); r = paint('#e8323c', .3); L = [box((6, 4.4, 6), b, (0, 0, 6.6), .5, 4), box((4.6, 3.8, 3.6), b, (0, 0, 12), .45, 4), cyl(.7, .7, STEEL, (0, 0, 9.9), bevel=.1), box((3.6, .3, 2.6), STEEL, (0, -2.2, 7), .1, 2), box((3, .3, .7), DARK, (0, -1.92, 10.95), .1, 2)] + [box((.18, .36, .6), WHITE, (x * .5, -1.94, 10.95), .02, 1) for x in range(-2, 3)]
    for s in (-1, 1): L += [cyl(.72, .3, STEEL, (s * 1.05, -1.95, 12.5), (90, 0, 0), .08, 24), cyl(.5, .34, glow('#ffd23e', .7), (s * 1.05, -2.0, 12.5), (90, 0, 0), .08, 20), cyl(.9, .8, r, (s * 3.3, 0, 8.2), (0, 90, 0), .2, 24), cyl(.5, 3.6, STEEL, (s * 3.9, -.6, 6.4), (18, 0, 0), .2, 18), torus(.75, .28, r, (s * 3.9, -1.4, 4.2), (0, 90, 0), 20, 10, arc=.75), box((2, 3.6, 1.2), r, (s * 1.7, -.4, .6), .3, 3), cyl(.75, 2.8, STEEL, (s * 1.6, 0, 2.4), bevel=.15, seg=20), cyl(.4, .5, r, (s * 2.4, 0, 12.4), (0, 90, 0), .1, 18)]
    for i, c in enumerate(('#ff4a4a', '#ffd23e', '#5dff8a')): L.append(cyl(.3, .3, glow(c, .7), ((i - 1) * 1, -2.36, 7.6), (90, 0, 0), .08, 16))
    return join(L + [cyl(.9, .2, WHITE, (0, -2.36, 6.4), (90, 0, 0), .05, 24), box((.08, .1, .7), r, (.2, -2.5, 6.6), .01, 1, (0, 30, 0)), cyl(.1, 1.6, STEEL, (0, 0, 14.4), bevel=.03, seg=10), ball(.4, r, (0, 0, 15.3), 1, 16, 12)])
@g
def bear():
    f = Mat('#b9743f', .95, soft=.25); l = Mat('#e9c494', .95, soft=.3); b = [ball(6, f, (0, 0, 6.2), (1, .9, 1.05)), ball(4.7, f, (0, -.6, 14.6), (1.05, .95, .95)), ball(3.9, l, (0, -2.6, 5.9), (.98, .8, 1.05)), ball(2.0, l, (0, -4.5, 13.6), (1.1, .85, .85))]
    for s in (-1, 1): b += [ball(1.75, f, (s * 3.7, .2, 18.4), (1, .6, 1)), ball(1.1, l, (s * 3.7, -.55, 18.4), (1, .5, 1)), ball(2.3, f, (s * 5.8, -2, 8.6), (.8, .9, 1.7), rot=(-38, s * 26, 0)), ball(2.7, f, (s * 4.3, -5.4, 2.6), (.92, 1.6, .92), rot=(0, 0, s * 18)), ball(1.7, l, (s * 5.5, -9.3, 2.8), (1, .35, 1), rot=(0, 0, s * 18))]
    return join([fuse(b, .3, 6, .5), ball(.75, BLACK, (0, -6.2, 14.4), (1.25, .7, .85), 18, 12), tube([(0, -6.1, 13.9), (0, -5.95, 13.1), (-.7, -5.7, 12.7)], .1, BLACK, seg=6), tube([(0, -5.95, 13.1), (.7, -5.7, 12.7)], .1, BLACK, seg=6, res=2)] + [ball(.55, BLACK, (s * 1.7, -4.75, 15.6), (1, .6, 1.1), 16, 12) for s in (-1, 1)] + [torus(3.2, .5, soft('#e8323c', .3, .7), (0, -.5, 11.1), (8, 0, 0), 32, 10)] + [ball(1.4, soft('#e8323c', .3, .7), (s * 1.6, -4, 10.7), (1.1, .5, .8), 16, 12, (0, s * 18, 0)) for s in (-1, 1)] + [ball(.6, soft('#e8323c', .3, .7), (0, -4.4, 10.8), 1, 14, 10)])
@g
def top(): return move(join([lathe([(0, 0), (.25, .1), (.5, .9), (3.1, 2.6), (3.9, 3.4), (3.7, 4.0), (1.4, 4.6), (.5, 5.2), (.42, 7), (.6, 7.3), (0, 7.5)], paint('#e8323c', .5), seg=44, curve=2)] + [torus(q, .16, paint(c, .6), (0, 0, z), seg=44, seg2=8) for q, z, c in ((3.92, 3.45, '#ffc917'), (2.4, 2.1, '#2a6fe0'), (2.5, 4.36, '#ffc917'))]), (0, 0, 0), (28, 0, 0))
@g
def blastoff(): return move(gear.R['rocket'](), (0, 0, 3.4), (90, 0, 0), 5.6)
@g
def ducky(): import cars; k = cars.R['quackers'](); [bpy.data.objects.remove(join(w) if isinstance(w, list) else w) for w, _ in k['wheels']]; return move(k['body'], (0, 0, -.8), scale=2.6)
@g
def sticker(): return poly([(math.cos(i * tau / 10 + pi / 2) * 2.2 * (1 if i % 2 == 0 else .5), math.sin(i * tau / 10 + pi / 2) * 2.2 * (1 if i % 2 == 0 else .5)) for i in range(10)], .1, glow('#c8ff9a', .42), (0, 0, .05), bevel=.03)
# ---------- kitchen
@g
def mug():
    e = Mat('#f25a4a', .16, 0, .9); return join([lathe([(0, .3), (0, 0), (3.2, 0), (3.6, .4), (3.7, 7.6), (3.55, 7.9), (3.35, 7.7), (3.25, 1), (0, .8)], e, seg=44), tube([(3.5, 0, 6.4), (5.6, 0, 6.2), (6.0, 0, 3.8), (5.0, 0, 1.9), (3.5, 0, 1.8)], .55, e, seg=14), cyl(3.3, .2, Mat('#3a1d10', .12, 0, .8), (0, 0, 6.6), bevel=.02, seg=40)] + [ball(.42, Mat('#fff3df', .2, 0, .8), (math.cos(a) * 3.62, math.sin(a) * 3.62, z), (1, 1, 1), 14, 10) for z in (2.4, 5.2) for a in np.linspace(.5 + z, tau - .5 + z, 9, False)])
@g
def cereal():
    L = [box((9, 3, 13), Mat('#ffc917', .5, 0, .25), (0, 0, 6.5), .12, 2), box((9.04, 3.04, 3.4), Mat('#e8323c', .5, 0, .25), (0, 0, 11.2), .12, 2), text('ZOOMIES', .08, WHITE, 1.95, FONT, (0, -1.56, 11.1), (90, 0, 0), .02, 1), text('now with loops', .06, Mat('#7a2a10', .5), .85, FONT, (0, -1.54, 8.7), (90, 0, 0), .01, 1), lathe([(0, 0), (3.2, 0), (3.6, 1.5), (3.4, 1.5), (0, 1.4)], Mat('#2a6fe0', .3, 0, .6), (0, -1.0, 1.3), seg=36, scale=(1, .3, 1.5))]
    r = np.random.RandomState(1)
    for i in range(20): L.append(torus(.45, .19, soft(COL[[4, 1, 0, 3, 6][i % 5]], .3, .8), (r.uniform(-2.8, 2.8), -1.7 - r.uniform(0, .3), 3.6 + r.uniform(0, 1.3)), tuple(r.uniform(0, 180, 3)), 14, 7))
    return join(L)
@g
def loop_cereal(): return torus(.62, .3, soft('#ff8a3c', .35, .85), (0, 0, .3), seg=20, seg2=10)
@g
def milk(): return join([box((5, 5, 10), Mat('#f4f8ff', .4, 0, .3), (0, 0, 5), .14, 2), box((5.04, 5.04, 3), Mat('#3fa8f0', .4, 0, .3), (0, 0, 2), .14, 2), cage([(-2.5, -2.5, 9.9), (2.5, -2.5, 9.9), (2.5, 2.5, 9.9), (-2.5, 2.5, 9.9), (-2.5, 0, 12.6), (2.5, 0, 12.6)], [(0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5)], Mat('#3fa8f0', .4, 0, .3), 0, smooth=None), box((5, .3, 1.3), Mat('#f4f8ff', .4, 0, .3), (0, 0, 13), .06, 2), text('MILK', .06, Mat('#2050b0', .5), 1.9, FONT, (0, -2.54, 6.6), (90, 0, 0), .01, 1), text('MILK', .06, Mat('#2050b0', .5), 1.9, FONT, (2.54, 0, 6.6), (90, 0, 90), .01, 1)])
@g
def shaker(): return join([lathe([(0, 0), (2.2, 0), (2.3, .3), (1.9, 4.6), (1.75, 5)], Mat('#dff2ff', .06, 0, .9), seg=32), lathe([(1.8, 4.9), (1.95, 5.1), (1.95, 5.9), (1.5, 6.8), (0, 7.1)], STEEL, seg=32)] + [cyl(.12, .1, DARK, (math.cos(a) * q, math.sin(a) * q, 7.02 - q * .2), bevel=.01, seg=8) for q, n in ((0, 1), (.6, 6), (1.05, 10)) for a in np.linspace(0, tau, n, False)])
@g
def lemon(): y = soft('#ffd91f', .3, .45); return move(join([lathe([(0, -3.2), (.4, -3.1), (.7, -2.7), (2.0, -1.5), (2.35, 0), (2.0, 1.5), (.7, 2.6), (.45, 3.0), (0, 3.15)], y, seg=30, curve=3), cyl(.25, .25, Mat('#6b8a2a', .8), (0, 0, -3.2), bevel=.05, seg=10)]), (0, 0, 2.3), (82, 0, 30))
@g
def cupcake():
    L = [lathe([(0, 0), (2.4, 0), (3.3, 3.2), (3.1, 3.2), (0, 3)], Mat('#ff5a8a', .7), seg=40)]; o = L[0]; tone(o, lambda p, c: c * (.82 + .18 * np.sign(np.sin(np.arctan2(p[:, 1], p[:, 0]) * 20)))[:, None])
    L.append(tube([(math.cos(a) * (3.2 - a * .135), math.sin(a) * (3.2 - a * .135), 3.5 + a * .185) for a in np.linspace(0, 21, 70)], lambda t: 1.05 - .55 * t, soft('#fff1e0', .5, .5), seg=12, res=1)); r = np.random.RandomState(2)
    for i in range(34): a = r.uniform(0, tau); t = r.uniform(.05, .8); q = 3.95 - t * 2.9; L.append(cyl(.1, .6, plastic(COL[i % 8], .4), (math.cos(a) * q, math.sin(a) * q, 3.9 + t * 3.6), tuple(r.uniform(0, 180, 3)), .06, 8))
    return join(L + [ball(1.0, Mat('#d3142c', .1, 0, 1), (0, 0, 8.2)), tube([(0, 0, 9), (.3, 0, 10), (1, .2, 10.8)], .08, Mat('#4a7a2a', .7), seg=6)])
@g
def spoon(): return move(join([tube([(0, -9, 1.0), (0, -5, 1.3), (0, 0, .9), (0, 3, .5)], .42, STEEL, seg=12), lathe([(0, 0), (1.4, .1), (2.1, .75), (2.0, .8), (1.3, .25), (0, .16)], STEEL, (0, 5.4, 0), seg=30, scale=(1, 1.45, 1))]))
@g
def can(): return join([cyl(3.2, 8, Mat('#e8323c', .35, .3, .4), (0, 0, 4), bevel=.1, seg=44), cyl(3.24, 3, Mat('#fff3df', .5), (0, 0, 4), bevel=.02, seg=44), cyl(3.3, .3, STEEL, (0, 0, 7.95), bevel=.1, seg=44), cyl(3.3, .3, STEEL, (0, 0, .15), bevel=.1, seg=44), cyl(2.9, .1, STEEL, (0, 0, 7.98), bevel=.03, seg=40), text('SOUP', .1, Mat('#e8323c', .4), 1.8, FONT, (0, -3.24, 4), (90, 0, 0), .02, 1)])
@g
def sponge():
    o = box((8, 5, 2.4), soft('#ffd23e', .4, .95), (0, 0, 1.2), .35, 3); r = np.random.RandomState(6); L = [o, box((8.02, 5.02, .7), Mat('#2fa85a', .95), (0, 0, 2.6), .2, 2)]
    for i in range(26): L.append(ball(r.uniform(.12, .32), Mat('#c98f1a', .95), (r.uniform(-3.6, 3.6), -2.42, r.uniform(.4, 2)), (1, .3, 1), 10, 6))
    return join(L)
@g
def toast(): c = Mat('#d98f45', .9); return join([poly([(-2.6, 0), (2.6, 0), (2.7, 3.2), (3.1, 4), (2.4, 5.4), (0, 5.7), (-2.4, 5.4), (-3.1, 4), (-2.7, 3.2)], 1, Mat('#8a4a1c', .9), (0, 0, .5), bevel=.25, curve=3), poly([(-2.3, .3), (2.3, .3), (2.4, 3.2), (2.75, 4), (2.1, 5.1), (0, 5.4), (-2.1, 5.1), (-2.75, 4), (-2.4, 3.2)], .5, c, (0, 0, .82), bevel=.1, curve=3), box((1.8, 1.8, .5), soft('#ffe27a', .6, .3), (.2, 2.6, 1.3), .2, 3, (0, 0, 20))])
@g
def egg(): return lathe([(0, 0), (1.4, .35), (2.25, 1.9), (2.05, 3.6), (1.1, 5.2), (0, 5.75)], soft('#ffe6cc', .4, .4), seg=30, curve=4)
@g
def whisk(): return move(join([cyl(.6, 7, plastic('#19b8a8'), (0, 0, 3.5), bevel=.3, seg=20)] + [tube([(math.cos(a) * .2, math.sin(a) * .2, 7), (math.cos(a) * 1.8, math.sin(a) * 1.8, 10.5), (math.cos(a) * 1.7, math.sin(a) * 1.7, 13.4), (0, 0, 15)], .1, CHROME, seg=8) for a in np.linspace(0, tau, 8, False)]), (0, 0, 1.0), (84, 0, 0))
# ---------- garden
@g
def mushroom():
    c = Mat('#e23a2a', .22, 0, .7); L = [lathe([(0, 0), (1.5, 0), (1.1, 2.4), (.95, 5.4), (0, 5.6)], soft('#f7ecd6', .5, .7), seg=24, curve=3), lathe([(0, 9.4), (2.4, 8.9), (4.2, 7.1), (4.7, 5.5), (4.4, 5.1), (0, 5.5)], c, seg=44, curve=3), lathe([(1.0, 4.4), (1.9, 4.0), (1.7, 4.5), (1.0, 4.9)], soft('#f7ecd6', .5, .7), seg=24)]
    for z, n, q in ((8.75, 1, 0), (8.1, 5, 2.6), (6.5, 8, 4.2)): L += [ball(.62 - .1 * (n > 5), Mat('#fff7ea', .8), (math.cos(a + n) * q, math.sin(a + n) * q, z + (.6 if n == 1 else .2)), (1, 1, .55), 14, 8) for a in np.linspace(0, tau, n, False)]
    return join(L)
@g
def daisy():
    w = soft('#fffdf5', .8, .6); L = [tube([(0, 0, 0), (.3, .2, 6), (-.2, 0, 12), (0, 0, 16)], .28, soft('#4a9a3a', .5, .6), seg=8), ball(1.5, soft('#ffc21f', .3, .9), (0, 0, 16.3), (1, 1, .6), 22, 14)]
    for i in range(14): a = i / 14 * 360; L.append(move(cage([(0, 0, 0), (-.55, 1.6, .1), (.55, 1.6, .1), (-.75, 3.4, -.15), (.75, 3.4, -.15), (0, 4.4, -.4)], [(0, 1, 2), (1, 3, 4, 2), (3, 5, 4)], w, 2, solid=.12), (0, 0, 16.1 + (i % 2) * .18), (0, 0, a)))
    for s, z, r in ((1, 4, 30), (-1, 6.5, 200)): L.append(move(cage([(0, 0, 0), (-.8, 2, .8), (.8, 2, .8), (0, 5, .4)], [(0, 1, 2), (1, 3, 2)], soft('#4a9a3a', .6, .6), 2, solid=.1), (0, 0, z), (25, 0, r)))
    return join(L)
@g
def tulip():
    p = soft('#ff4f8a', .8, .45); L = [tube([(0, 0, 0), (.2, 0, 6), (0, 0, 13)], .36, soft('#5aa83f', .5, .5), seg=8)]
    for k, q in ((0, 1.0), (60, .86)):
        for i in range(3): L.append(move(cage([(0, .3, 0), (-1.5, 1.7, 1.2), (1.5, 1.7, 1.2), (-1.7, 2.1, 3.4), (1.7, 2.1, 3.4), (0, 1.8, 5.8)], [(0, 1, 2), (1, 3, 4, 2), (3, 5, 4)], p, 2, solid=.18, scale=q), (0, 0, 13), (0, 0, i * 120 + k)))
    for s in (20, 190): L.append(move(cage([(0, 0, 0), (-1.2, .8, 3), (1.2, .8, 3), (-.9, 1.6, 7), (.9, 1.6, 7), (0, 3, 10)], [(0, 1, 2), (1, 3, 4, 2), (3, 5, 4)], soft('#5aa83f', .6, .5), 2, solid=.12), (0, 0, 0), (0, 0, s)))
    return join(L)
@g
def stone(): return ico(3.4, Mat('#9a94a0', .85), (0, 0, 1.5), 3, (1.25, 1, .62), .45, 3)
@g
def pebble(): return ico(1.3, Mat('#b8aca0', .7), (0, 0, .5), 2, (1.2, 1, .6), .3, 8)
@g
def gnome():
    s = Mat('#f2b48c', .5, soft=.3); w = Mat('#f7f3ea', .85); b = Mat('#2a62c4', .5, 0, .2); r = Mat('#d7263d', .5, 0, .2)
    beard = fuse([ball(2.5, w, (0, -1.9, 8.6), (1, .6, 1)), ball(1.9, w, (0, -2.3, 6.8), (.95, .55, 1.2)), ball(1.0, w, (0, -2.5, 5.0), (.8, .5, 1.3))] + [ball(1.1, w, (q * .9, -2.7, 9.6), (1.2, .6, .6), rot=(0, q * 20, 0)) for q in (-1, 1)], .16, 4, .4)
    return join([lathe([(0, 1.2), (3.6, 1.2), (4.0, 2.2), (3.7, 5), (2.7, 8), (0, 8.4)], b, seg=36, curve=3), ball(2.7, s, (0, 0, 10.2), (1, .95, .95)), lathe([(3.1, 0), (3.2, .4), (2.6, 2), (1.5, 5.4), (.5, 8.6), (0, 9.4)], r, (0, .1, 11), (5, 0, 0), 34, curve=3), torus(3.0, .42, r, (0, .1, 11.2), (5, 0, 0), 34, 10), beard, ball(.85, Mat('#e8836a', .4, soft=.4), (0, -2.9, 10.4), 1, 16, 12), torus(3.7, .4, Mat('#5a3420', .5), (0, 0, 4.4), seg=34, seg2=8), box((1.4, .4, 1.2), GOLD, (0, -3.95, 4.4), .12, 2)] + [ball(.3, BLACK, (q * 1.0, -2.45, 11.1), 1, 12, 10) for q in (-1, 1)] + [ball(1.5, Mat('#5a3420', .5), (q * 1.7, -1, .9), (1, 1.7, .75)) for q in (-1, 1)] + [ball(1.25, b, (q * 3.6, -.4, 6.6), (.8, .9, 1.7), rot=(-20, q * 18, 0)) for q in (-1, 1)] + [ball(.9, s, (q * 4.0, -1.6, 5), 1, 14, 10) for q in (-1, 1)])
@g
def pot():
    t = Mat('#c8643a', .8); L = [lathe([(0, 0), (3.8, 0), (5.2, 7), (5.9, 7), (6.0, 9), (5.3, 9), (5.1, 7.8), (0, 7.6)], t, seg=44), cyl(5.1, .5, Mat('#3a2418', 1), (0, 0, 7.8), bevel=.1, seg=36)]
    for i in range(9): a = i * 2.4; q = .6 + (i % 3) * 1.3; L.append(move(cage([(0, 0, 0), (-1, .8, 2.5), (1, .8, 2.5), (-1.1, 2.2, 5.5), (1.1, 2.2, 5.5), (0, 4.4, 8.5)], [(0, 1, 2), (1, 3, 4, 2), (3, 5, 4)], soft(['#3f8f3a', '#58a83f'][i % 2], .5, .45), 2, solid=.16), (math.cos(a) * q, math.sin(a) * q, 7.8), (0, 0, math.degrees(a) - 90)))
    return join(L)
@g
def watering():
    m = paint('#19a8a0', .5, .35); return join([lathe([(0, 0), (5, 0), (5.2, .4), (5, 9), (4.6, 9.5), (0, 9.5)], m, seg=44), tube([(0, 4.6, 2.5), (0, 8, 5), (0, 10.5, 9)], lambda t: 1.1 - .45 * t, m, seg=16), lathe([(.6, 0), (2.0, 1.2), (2.0, 1.5), (0, 1.8)], m, (0, 10.3, 8.8), (-40, 0, 0), 26), tube([(0, -4.6, 2), (0, -8.2, 3.6), (0, -8.2, 8), (0, -3.8, 11.4), (0, 2, 12.0), (0, 3.6, 9.4)], .55, m, seg=12), torus(4.95, .25, GOLD, (0, 0, 9.2), seg=40, seg2=8), torus(5.1, .25, GOLD, (0, 0, .9), seg=40, seg2=8)])
@g
def ladybug():
    r = Mat('#e2231a', .12, 0, 1); L = [ball(1.5, r, (0, -.2, .75), (.92, 1.12, .8), 28, 18), ball(.75, BLACK, (0, 1.35, .75), (1, .7, .8), 18, 12), box((.07, 2.9, 1.2), BLACK, (0, -.3, 1.4), .02, 1)] + [ball(.3, BLACK, (s * x, y, z), (1, 1, .35), 12, 8, (0, s * 35, 0)) for s in (-1, 1) for x, y, z in ((.62, .5, 1.68), (.85, -.4, 1.55), (.5, -1.15, 1.55))] + [ball(.2, WHITE, (s * .4, 1.62, 1.05), 1, 10, 8) for s in (-1, 1)] + [tube([(s * .2, 1.7, 1.2), (s * .4, 2.2, 1.7)], .05, BLACK, seg=6, res=1) for s in (-1, 1)]; return join(L)
@g
def snail():
    b = soft('#e8b58a', .7, .3); s = [tube([(math.cos(a) * (2.5 - a * .16) , -.3, 3.1 + math.sin(a) * (2.5 - a * .16)) for a in np.linspace(-1.6, 12.4, 60)], lambda t: 1.5 - 1.2 * t, Mat('#b8562a', .25, 0, .7), seg=14, res=1)]; f = fuse([ball(1.2, b, (0, 0, .7), (3.2, 1, .6)), ball(1.0, b, (3.2, 0, 1.6), (.9, .85, 1.7), rot=(0, 24, 0)), ball(.9, b, (3.8, 0, 2.9))], .12, 5, .4); return move(join(s + [f] + [tube([(4.0, q * .4, 3.5), (4.6, q * .7, 5)], .14, b, seg=8, res=1) for q in (-1, 1)] + [ball(.28, BLACK, (4.65, q * .72, 5.1), 1, 10, 8) for q in (-1, 1)]), rot=(0, 0, 90))
@g
def acorn(): return move(join([lathe([(0, 0), (1.2, .8), (1.5, 2.2), (1.35, 3.2), (0, 3.4)], Mat('#b9773c', .3, 0, .5), seg=24, curve=3), lathe([(1.7, 0), (1.75, .5), (1.1, 1.3), (0, 1.5)], Mat('#7a5230', .95), (0, 0, 2.9), seg=24, curve=2), cyl(.16, 1, Mat('#5a3a20', .9), (0, 0, 4.7), bevel=.04, seg=8)]), (0, 0, 1.4), (70, 0, 20))
@g
def lantern():
    k = Mat('#2b2a33', .5, .6); return join([cyl(1, 14, k, (0, 0, 7), bevel=.1, seg=16), lathe([(0, 0), (2.6, 0), (2.4, .8), (0, 1)], k, seg=24), cyl(2.6, .5, k, (0, 0, 14), bevel=.15, seg=28), cyl(2.1, 5, glow('#ffcf7a', .62), (0, 0, 16.8), bevel=.3, seg=28), lathe([(0, 22.6), (.5, 22.3), (3.6, 19.8), (3.4, 19.4), (0, 19.4)], k, seg=28)] + [cyl(.16, 5.4, k, (math.cos(a) * 2.4, math.sin(a) * 2.4, 16.8), bevel=.03, seg=8) for a in np.linspace(0, tau, 6, False)])
def blade_(h, w, lean, m, n=6):
    V = []; F = []
    for i in range(n + 1): t = i / n; q = w * (1 - t ** 2.2) * (.7 + .3 * min(1, t * 4)); y = lean * t * t; z = h * (t - .12 * t * t * lean / h * 2); V += [(-q, y - q * .25, z), (0, y, z), (q, y - q * .25, z)]
    for i in range(n): a = i * 3; F += [(a, a + 1, a + 4, a + 3), (a + 1, a + 2, a + 5, a + 4)]
    o = cage(V, F, m, 0, smooth=70); return tone(o, lambda p, c: c * (.42 + .75 * np.clip(p[:, 2:3] / h, 0, 1)) + np.array([.1, .07, 0]) * np.clip(p[:, 2:3] / h - .55, 0, 1))
@g
def grass():
    """a tuft; hundreds of them wave in the garden"""
    r = np.random.RandomState(8); L = []
    for i in range(9): a = r.uniform(0, 360); q = r.uniform(0, 1.5); L.append(move(blade_(r.uniform(7, 14), r.uniform(.32, .5), r.uniform(2, 6), soft(['#6fbf3a', '#58a835', '#8acb45'][i % 3], .8, .5), 5), (math.cos(i * 2.4) * q, math.sin(i * 2.4) * q, 0), (0, 0, a)))
    return join(L)
@g
def clover():
    L = []
    for k, (x, y, h) in enumerate(((0, 0, 4.4), (1.8, .8, 3.2), (-1.3, 1.4, 3.7), (.4, -1.8, 2.8))):
        L.append(tube([(x * .4, y * .4, 0), (x, y, h)], .11, soft('#5aa83f', .5, .6), seg=5, res=1))
        for i in range(3): L.append(move(cage([(0, 0, 0), (-.9, .9, .25), (0, 1.0, .1), (.9, .9, .25), (-.7, 1.9, .1), (0, 1.65, 0), (.7, 1.9, .1)], [(0, 1, 2), (0, 2, 3), (1, 4, 5, 2), (2, 5, 6, 3)], soft('#4f9f3c', .7, .6), 1, solid=0), (x, y, h), (0, 0, i * 120 + k * 40)))
    return join(L)
WRAP = lambda src: {k: (lambda f: lambda: (lambda q: q if isinstance(q, tuple) else (q, {}))(f()))(f) for k, f in src.items()}
if __name__ == '__main__':
    A = sys.argv[1:]
    if A and A[0] == '--look': track.sheet(A[2:] or list(R), A[1], WRAP(R), cols=min(7, len(A[2:]) or 7), size=(1500, 1150)); sys.exit()
    reset(); S = {}; ROOMS = dict(kid='block crayon rings books bigball robot bear top blastoff ducky sticker', kitchen='mug cereal loop_cereal milk shaker lemon cupcake spoon can sponge toast egg whisk', garden='mushroom daisy tulip stone pebble gnome pot watering ladybug snail acorn lantern grass clover')
    for k, f in WRAP(R).items(): S[k] = (lambda f, k: lambda: (f()[0], dict(dist=.6 if k in ('ladybug', 'pebble', 'loop_cereal', 'sticker') else 3)))(f, k)
    for room, names in ROOMS.items(): P = Pack(); track.build(names.split(), P, S); P.save('props-' + room + '.bin')
