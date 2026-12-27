"""Tuning parts and gadgets: they sit on the cars, and their pictures are the icons in the menus.
python3 gear.py builds gear.bin, python3 gear.py --icons renders every icon, --look file name ... previews."""
from lib import *
import track, cars
FONT = track.FONT; R = {}
def g(f): R[f.__name__] = f; return f
def star(r, h, m, loc=(0, 0, 0), rot=(0, 0, 0), k=.45): return poly([(math.cos(i * tau / 10 + pi / 2) * r * (1 if i % 2 == 0 else k), math.sin(i * tau / 10 + pi / 2) * r * (1 if i % 2 == 0 else k)) for i in range(10)], h, m, loc, rot, min(.05, h * .3), 2)
# ---------- parts (origin = where it touches the car)
@g
def wings(): # paper wings, folded from an exercise book
    p = Mat('#f7f3e8', .8); L = []
    for s in (-1, 1): L += [cage([(0, .5, 0), (0, -.6, 0), (s * 1.0, -.55, .3), (s * 1.0, .3, .28), (s * 1.9, -.85, .22), (s * 1.75, -.2, .2)], [(0, 1, 2, 3), (3, 2, 4, 5)], p, 0, solid=.04, smooth=None)] + [cage([(s * .05, .4 - i * .16, .035 + .02), (s * .05, .385 - i * .16, .055), (s * .98, .2 - i * .14, .325), (s * .98, .215 - i * .14, .325)], [(0, 1, 2, 3)], Mat('#5f9be8', .7), 0, solid=.01, smooth=None) for i in range(5)]
    return join(L + [box((.2, 1.0, .1), soft('#ff5a4a', .4), (0, -.05, .02), .04, 2)])
@g
def bigkey(): return join([cyl(.1, .7, GOLD, (0, 0, .3), bevel=.02, seg=18), box((.3, .16, .26), GOLD, (0, 0, .78), .05, 3)] + [torus(.34, .1, GOLD, (s * .4, 0, .9), (90, 0, 0), 28, 12) for s in (-1, 1)] + [ball(.1, paint('#e8262f', .4), (0, .06, .8), 1, 14, 10)])
@g
def magnet():
    r = paint('#e8262f', .1, .3); P = [(math.cos(a) * .5, math.sin(a) * .5 + .5, 0) for a in np.linspace(pi, tau, 14)]; P = [(-.5, 1.0, 0)] + P + [(.5, 1.0, 0)]; sq = [(-.17, -.17), (.17, -.17), (.17, .17), (-.17, .17)]
    return move(join([tube(P, .1, r, flat_=sq, res=1, smooth=30)] + [box((.35, .36, .35), STEEL, (s * .5, 1.16, 0), .04, 2) for s in (-1, 1)] + [tube([(s * .5 + a * .32, 1.45 + b * .1, 0), (s * .5 + a * .32 + .06, 1.62 + b * .1, 0), (s * .5 + a * .32 - .04, 1.72 + b * .1, 0), (s * .5 + a * .32, 1.9 + b * .1, 0)], .025, glow('#ffe23d', .7), seg=6, res=2) for s in (-1, 1) for a, b in ((-.5, 0), (.5, 1))]), (0, 0, .15), (90, 0, 0), .8)
@g
def bullbar(): return join([tube([(-1.0, 0, -.2), (-1.0, .1, .5), (0, .18, .62), (1.0, .1, .5), (1.0, 0, -.2)], .085, CHROME, seg=12), tube([(-1.05, .02, .12), (0, .2, .14), (1.05, .02, .12)], .085, CHROME, seg=12)] + [cyl(.075, .72, CHROME, (x, .14, .22), bevel=.01, seg=12) for x in (-.42, .42)] + [cyl(.17, .14, glow('#fff1cf', .65), (x, .22, .68), (90, 0, 0), .04, 20) for x in (-.42, .42)] + [box((.4, .12, .3), paint('#ffc21f', .1), (0, .2, .3), .05, 2)])
@g
def spring(): return join([tube([(math.cos(a) * .34, math.sin(a) * .34, a / tau * .24 + .1) for a in np.linspace(0, tau * 4.5, 80)], .07, paint('#3c7df0', .6), seg=10, res=1), cyl(.46, .1, STEEL, (0, 0, .06), bevel=.03, seg=26), cyl(.46, .1, STEEL, (0, 0, 1.24), bevel=.03, seg=26)])
@g
def battery(): return join([cyl(.36, 1.45, Mat('#1b1c22', .3, .6, .6), (0, 0, .72), bevel=.05, seg=32), cyl(.365, .42, paint('#ff8a1f', .7), (0, 0, 1.2), bevel=.03, seg=32), cyl(.14, .12, STEEL, (0, 0, 1.5), bevel=.03, seg=18), text('+', .03, WHITE, .5, FONT, (0, -.355, 1.18), (90, 0, 0), .008, 1), poly([(.05, .3), (-.16, -.04), (-.02, -.04), (-.06, -.32), (.17, .06), (.02, .06)], .05, glow('#ffe23d', .5), (0, -.36, .52), (90, 0, 0), .01, 1)])
@g
def ninevolt(): return join([box((.95, .55, 1.2), Mat('#23242c', .3, .6, .6), (0, 0, .6), .08, 3), box((.97, .57, .5), paint('#d9a520', .8), (0, 0, .92), .07, 3), cyl(.13, .14, STEEL, (-.23, 0, 1.24), bevel=.03, seg=18), cyl(.17, .14, STEEL, (.23, 0, 1.24), bevel=.03, seg=6), text('9', .05, WHITE, .55, FONT, (0, -.285, .4), (90, 0, 0), .01, 1), tube([(-.23, 0, 1.3), (-.1, 0, 1.62), (.02, 0, 1.42), (.12, 0, 1.6), (.23, 0, 1.3)], .035, glow('#7dfcff', .8), seg=8, res=3)])
@g
def rocket():
    r = paint('#e8262f', .1, .3); return move(join([lathe([(0, 0), (.3, 0), (.34, .1), (.36, .8), (.33, 1.3), (.2, 1.75), (0, 2.0)], WHITE, seg=30), lathe([(.345, 1.18), (.35, 1.2), (.2, 1.76), (0, 2.03)], r, seg=30, curve=2), cyl(.35, .16, r, (0, 0, .24), bevel=.03, seg=30), cyl(.12, .06, GLASS, (0, -.34, .95), (90, 0, 0), .02, 20), torus(.13, .03, STEEL, (0, -.35, .95), (90, 0, 0), 22, 8), lathe([(.15, 0), (.24, -.2), (.2, -.2), (.1, 0)], DARK, seg=22), lathe([(.17, -.16), (.14, -.5), (0, -.95)], glow('#ffb02e', .85), seg=18, curve=2)] + [poly([(0, 0), (.42, -.22), (.42, .1), (0, .6)], .07, r, (math.cos(a) * .3, math.sin(a) * .3, .12), (90, 0, math.degrees(a)), .02) for a in (rad(90), rad(210), rad(330))]), (0, 0, .4), (-90, 0, 0), .85)
@g
def straw():
    w = WHITE; L = [tube([(0, 0, 0), (0, 0, 1.3), (0, .12, 1.52), (0, .75, 1.72)], .13, w, seg=16, res=8)]; o = L[0]
    return tone(o, lambda p, c: np.where((np.sin((p[:, 2] + p[:, 1]) * 9 + np.arctan2(p[:, 0], p[:, 1] * 0 + .1) * 2) > 0)[:, None], np.array(hexrgb('#ff3f6e')), c))
@g
def bubblewrap():
    p = Mat('#cfeeff', .08, soft=.6); L = [box((1.7, 1.2, .08), p, (0, 0, .05), .03, 2)] + [ball(.14, p, (x * .3 + (.15 if y % 2 else 0) - .75, y * .26 - .5, .1), (1, 1, .75), 14, 10) for x in range(6) for y in range(5) if x * .3 + (.15 if y % 2 else 0) < 1.62]; return join(L)
@g
def piggy():
    p = soft('#ff8fb4', .5, .25); b = [ball(.62, p, (0, 0, .75), (.92, 1.15, .9)), ball(.2, p, (0, .72, .72), (1, .7, .85))] + [cyl(.15, .4, p, (s * .32, y, .2), bevel=.05) for s in (-1, 1) for y in (-.36, .34)] + [ball(.16, p, (s * .3, .4, 1.24), (.8, .45, 1.1), rot=(20, 0, s * 20)) for s in (-1, 1)]
    return join([fuse(b, .035, 5, .35)] + [ball(.05, BLACK, (s * .08, .87, .74), (1, .4, 1.3), 10, 8) for s in (-1, 1)] + [ball(.065, BLACK, (s * .24, .62, .98), 1, 12, 10) for s in (-1, 1)] + [box((.1, .4, .06), DARK, (0, -.05, 1.31), .01, 1), cyl(.24, .06, GOLD, (0, -.02, 1.5), (90, 0, 90), .02, 26), tube([(0, -.7, .8), (.1, -.84, .9), (-.04, -.88, 1.0), (.06, -.92, .86)], .035, p, seg=8)])
@g
def fork(): return join([tube([(-.26, 0, 1.8), (-.26, 0, .85), (-.16, 0, .62), (0, 0, .55), (.16, 0, .62), (.26, 0, .85), (.26, 0, 1.8)], .075, CHROME, seg=12), cyl(.075, .6, CHROME, (0, 0, .28), bevel=.02, seg=14), ball(.13, CHROME, (0, 0, 0), 1, 16, 12)] + [torus(.4 + i * .16, .02, glow('#7dfcff', .6), (s * .3, 0, 1.55), (90, 0, 0), 14, 6, 1, .28) if s > 0 else move(torus(.4 + i * .16, .02, glow('#7dfcff', .6), (0, 0, 0), (0, 0, 0), 14, 6, 1, .28), (-.3, 0, 1.55), (90, 0, 180)) for s in (-1, 1) for i in range(2)])
@g
def boots():
    y = plastic('#ffc917', .22, .8); L = []
    for s in (-1, 1): b = fuse([cyl(.27, .9, y, (s * .36, -.1, .7), bevel=.04), ball(.3, y, (s * .36, .22, .26), (.92, 1.45, .8)), ball(.27, y, (s * .36, -.12, .28), (1, 1, .9))], .035, 4, .4); L += [b, torus(.27, .05, plastic('#ff5a3c'), (s * .36, -.1, 1.15), seg=24, seg2=8), box((.52, 1.05, .1), plastic('#ff5a3c'), (s * .36, .12, .07), .04, 2)]
    return join(L)
@g
def kite():
    L = [cage([(0, 0, 1.3), (-.75, 0, .35), (0, .08, .35)], [(0, 1, 2)], plastic('#ff3f6e', .5), 0, solid=.03, smooth=None), cage([(0, 0, 1.3), (.75, 0, .35), (0, .08, .35)], [(0, 1, 2)], plastic('#ffd23e', .5), 0, solid=.03, smooth=None), cage([(0, 0, -.9), (-.75, 0, .35), (0, .08, .35)], [(0, 1, 2)], plastic('#2fb3a8', .5), 0, solid=.03, smooth=None), cage([(0, 0, -.9), (.75, 0, .35), (0, .08, .35)], [(0, 1, 2)], plastic('#3c7df0', .5), 0, solid=.03, smooth=None), tube([(0, 0, -.9), (.15, 0, -1.2), (-.12, 0, -1.55), (.12, 0, -1.9)], .02, WHITE, seg=6)]
    for i, (x, z) in enumerate(((.13, -1.2), (-.1, -1.55), (.1, -1.88))): L += [cage([(x, 0, z), (x + s * .2, 0, z + .1), (x + s * .2, 0, z - .1)], [(0, 1, 2)], plastic(['#ffd23e', '#ff3f6e', '#3c7df0'][i], .5), 0, solid=.03, smooth=None) for s in (-1, 1)]
    return move(join(L), (0, 0, 1.6), (0, 18, 0), .8)
@g
def pogo(): return join([tube([(math.cos(a) * .24, math.sin(a) * .24, a / tau * .15 + .25) for a in np.linspace(0, tau * 5, 80)], .045, CHROME, seg=8, res=1), cyl(.1, 1.0, paint('#7a3df0', .4), (0, 0, 1.45), bevel=.03, seg=16), cyl(.055, 1.0, STEEL, (0, 0, .5), bevel=.02, seg=12), lathe([(0, 0), (.2, 0), (.24, .1), (.14, .24), (0, .26)], rubber('#ff5a3c', .5), seg=20), box((1.0, .3, .1), paint('#ffc21f', .1), (0, 0, 1.06), .04, 2), cyl(.08, 1.1, rubber('#26232e'), (0, 0, 1.98), (0, 90, 0), .03, 14)])
@g
def gyro(): return join([torus(.62, .06, GOLD, (0, 0, .8), (90, 0, 25), 34, 10), torus(.54, .05, STEEL, (0, 0, .8), (20, 60, 0), 32, 8), cyl(.42, .14, paint('#e8262f', .5), (0, 0, .8), (18, 12, 0), .05, 34), move(cyl(.05, 1.15, STEEL, bevel=.02, seg=12), (0, 0, .8), (18, 12, 0)), lathe([(.3, 0), (.32, .05), (.07, .16), (0, .17)], GOLD, seg=22)])
@g
def gumball(): return join([lathe([(0, 0), (.5, 0), (.52, .1), (.4, .5), (.44, .62), (0, .62)], paint('#e8262f', .2), seg=28), ball(.13, STEEL, (0, -.42, .3), (1, .5, 1), 14, 10), cyl(.22, .14, paint('#e8262f', .2), (0, 0, 1.68), bevel=.06, seg=22)] + [ball(.13, plastic(c, .2), (math.cos(a) * r, math.sin(a) * r, z), 1, 14, 10) for i, (a, r, z) in enumerate([(j * 2.4, .16 + .22 * ((j * 7) % 5) / 5, .78 + .65 * j / 22) for j in range(22)]) for c in [['#ffd23e', '#3c7df0', '#ff3f6e', '#2fb36a', '#ff8a1f', '#f4f1ea'][i % 6]]]), dict(glass=ball(.55, Mat('#e8f7ff', .04, glass=True), (0, 0, 1.12), 1, 28, 20))
@g
def snooze():
    r = paint('#19b8a8', .1, .3); return move(join([cyl(.62, .42, r, (0, 0, .85), (90, 0, 0), .1, 38), cyl(.52, .05, WHITE, (0, -.21, .85), (90, 0, 0), .01, 34), box((.05, .05, .36), BLACK, (0, -.26, .98), .01, 1), box((.05, .05, .27), BLACK, (.1, -.26, .8), .01, 1, (0, 125, 0)), ball(.05, paint('#e8262f'), (0, -.27, .85), 1, 10, 8), tube([(-.2, 0, 1.72), (0, 0, 1.95), (.2, 0, 1.72)], .045, STEEL, seg=8)] + [box((.03, .03, .09), BLACK, (math.sin(a) * .43, -.245, .85 + math.cos(a) * .43), 0, 1, (0, math.degrees(a), 0)) for a in np.linspace(0, tau, 12, False)] + [lathe([(.34, 0), (.3, .16), (.16, .27), (0, .3)], GOLD, (s * .36, 0, 1.36), (0, s * 28, 0), 24) for s in (-1, 1)] + [cyl(.06, .34, STEEL, (s * .36, 0, .2), (0, s * -24, 0), .02, 12) for s in (-1, 1)]), rot=(0, 0, 180))
@g
def glowstick(): return join([cyl(.13, 1.5, glow('#7dff5a', .72), (0, 0, .85), bevel=.06, seg=20), cyl(.15, .2, WHITE, (0, 0, .1), bevel=.04, seg=20), torus(.09, .03, WHITE, (0, 0, 1.68), (90, 0, 0), 16, 8), cyl(.13, 1.2, glow('#ff4fd0', .72), (.34, .05, .7), (0, 16, 0), .06, 20)])
@g
def stripes(): return join([cyl(.24, 1.1, soft('#ffffff', .3), (0, 0, 1.45), (0, 90, 0), .06, 26), cyl(.245, .3, plastic('#ff3f6e', .3), (-.12, 0, 1.45), (0, 90, 0), .01, 26), cyl(.245, .3, plastic('#ff3f6e', .3), (.42, 0, 1.45), (0, 90, 0), .01, 26), tube([(.56, 0, 1.45), (.78, 0, 1.45), (.78, 0, 1.05), (0, 0, 1.0), (0, 0, .75)], .045, STEEL, seg=10, res=4), cyl(.12, .75, paint('#3c7df0', .1), (0, 0, .4), bevel=.05, seg=18)])
@g
def eraser(): return join([box((.7, 1.3, .42), soft('#ff9fb8', .6, .6), (0, .2, .24), .1, 3), box((.74, .8, .46), plastic('#3c7df0', .4), (0, -.2, .24), .04, 2), box((.75, .2, .47), WHITE, (0, -.05, .24), .02, 1)] + [ico(.06 + .03 * i, soft('#ff9fb8', .6, .6), (.45 + .15 * i, .7 - .2 * i, .06), 1) for i in range(3)])
@g
def oilcan(): return join([lathe([(0, 0), (.56, 0), (.6, .1), (.6, .55), (.42, .8), (.14, .9), (.13, 1.05), (0, 1.05)], paint('#2f9e6a', .5), seg=30), tube([(0, 0, 1.0), (.18, 0, 1.3), (.75, 0, 1.6)], lambda t: .09 - .05 * t, BRASS, seg=12), tube([(-.55, 0, .6), (-.92, 0, .62), (-.9, 0, .2), (-.57, 0, .18)], .05, BRASS, seg=10), lathe([(0, .16), (.09, .02), (.07, -.09), (0, -.13)], Mat('#ffb52e', .05, 0, 1), (.82, 0, 1.4), seg=14)])
@g
def pocket(): d = Mat('#3a5fa8', .85); t = Mat('#ffb25a', .7); return join([poly([(-.62, 1.2), (-.6, .3), (0, 0), (.6, .3), (.62, 1.2)], .16, d, (0, 0, .1), (90, 0, 0), .05), box((1.3, .24, .2), Mat('#2f4f90', .85), (0, 0, 1.24), .05, 2), torus(.0001 + .33, .03, t, (0, -.1, .62), (90, 0, 0), 24, 6, (1, .7, 1))] + [cyl(.06, .06, BRASS, (s * .5, -.13, 1.24), (90, 0, 0), .02, 12) for s in (-1, 1)] + [cyl(.09, .9, soft('#ffd23e', .4), (-.22, .02, 1.45), (0, -10, 0), .03, 12), move(box((.36, .1, .5), soft('#ff3f6e', .5), bevel=.05), (.2, .02, 1.5), (0, 14, 0))])
@g
def dice():
    L = []
    for loc, r, c in (((0, 0, .5), (0, 0, 20), '#ffffff'), ((.75, .25, .42), (0, 0, -30), '#ff3f6e')):
        s = .86 if c == '#ffffff' else .72; k = BLACK if c == '#ffffff' else WHITE; q = [box((s, s, s), plastic(c, .18, .8), bevel=.13, seg=4)]
        F = {(0, -1): [(0, 0)] if c != '#ffffff' else [(-.22, .22), (.22, -.22), (0, 0), (.22, .22), (-.22, -.22)]}
        q += [cyl(.07, .03, k, (x * s, -s / 2, z * s), (90, 0, 0), .01, 14) for x, z in F[(0, -1)]] + [cyl(.07, .03, k, (x * s, z * s, s / 2), bevel=.01, seg=14) for x in (-.24, .24) for z in (-.24, 0, .24)] + [cyl(.07, .03, k, (s / 2, x * s, z * s), (0, 90, 0), .01, 14) for x, z in ((-.2, .2), (.2, -.2))]; L += move(q, loc, r)
    return join(L)
@g
def horn(): return join([tube([(0, -.6, .35), (0, -.1, .35), (0, .4, .4), (0, .7, .42)], lambda t: .07 + .03 * t, BRASS, seg=16), lathe([(.09, 0), (.14, .25), (.3, .5), (.5, .62), (.46, .64), (.2, .5), (0, .4)], BRASS, (0, .55, .42), (-90, 0, 0), 30), ball(.32, rubber('#26232e', .5), (0, -.82, .35), (1, 1.25, 1), 22, 16), box((.12, .3, .3), STEEL, (0, -.2, .15), .03, 2)])
# ---------- gadgets
@g
def marbles(): a = track.R['marble']; L = [move(track.marble_(.42, *c), p) for c, p in ((('#ff4a3c', '#ffd23e', '#3fb6d8'), (0, 0, .42)), (('#ffffff', '#7a3df0', '#ff6fb0'), (.72, .3, .36)), (('#ffd23e', '#2f9e6a', '#e8f7ff'), (-.62, .42, .36)))]; return join(L)
@g
def plane():
    p = Mat('#fbf7ec', .75); r = Mat('#ff5a4a', .7); return join([cage([(0, 1.4, 0), (s * .9, -.9, .22), (s * .16, -.9, .1), (0, -.9, .0)], [(0, 1, 2), (0, 2, 3)], p, 0, solid=.025, smooth=None) for s in (-1, 1)] + [cage([(0, 1.4, 0), (s * .16, -.9, .1), (0, -.9, -.42)], [(0, 1, 2)], p, 0, solid=.02, smooth=None) for s in (-1, 1)] + [cage([(s * .3, .62, .1), (s * .9, -.9, .235), (s * .78, -.9, .22), (s * .22, .7, .085)], [(0, 1, 2, 3)], r, 0, solid=.03, smooth=None) for s in (-1, 1)])
@g
def band(): return join([tube([(math.cos(a) * .8 * (1 + .12 * math.sin(a * 2 + .5)), math.sin(a) * .55 * (1 + .15 * math.cos(a * 3)), .12 + .1 * math.sin(a * 2)) for a in np.linspace(0, tau, 24, False)], .1, soft('#ff8a3c', .8, .5), closed=True, seg=12, res=3, flat_=[(-.05, -.13), (.05, -.13), (.05, .13), (-.05, .13)]), tube([(math.cos(a) * .6 + .1, math.sin(a) * .42 + .1, .4 + .08 * math.cos(a * 3)) for a in np.linspace(0, tau, 24, False)], .1, soft('#3fc8ff', .8, .5), closed=True, res=3, flat_=[(-.045, -.11), (.045, -.11), (.045, .11), (-.045, .11)])])
@g
def balloon():
    r = Mat('#ff2f55', .1, soft=.75); return join([lathe([(0, -.95), (.12, -.92), (.42, -.6), (.78, .05), (.8, .45), (.55, .85), (0, 1.0)], r, (0, 0, 2.0), seg=34, curve=4), lathe([(.04, 0), (.15, -.16), (0, -.14)], r, (0, 0, 1.08), seg=16), tube([(0, 0, 1.0), (.1, 0, .7), (-.1, 0, .35), (0, 0, 0)], .018, WHITE, seg=6)])
@g
def popper():
    L = [lathe([(.16, 0), (.2, .02), (.5, 1.25), (.46, 1.25), (.1, .2), (0, .2)], paint('#7a3df0', .2), seg=30)] + [lathe([(.2 + .24 * t + .008, .02 + 1.0 * t), (.2 + .24 * (t + .1) + .012, .02 + 1.0 * (t + .1))], paint('#ffd23e', .2), seg=30) for t in (.15, .45, .75)]; rn = np.random.RandomState(3)
    for i in range(34): a = rn.uniform(0, tau); q = rn.uniform(.05, .75); h = 1.3 + rn.uniform(0, 1.0); L.append(box((.14, .09, .015), Mat(['#ff3f6e', '#ffd23e', '#3fc8ff', '#7dff5a', '#ffffff'][i % 5], .5), (math.cos(a) * q, math.sin(a) * q, h), 0, 1, tuple(rn.uniform(0, 360, 3))))
    for i in range(3): a = i * 2.1; L.append(tube([(math.cos(a) * .1, math.sin(a) * .1, 1.2)] + [(math.cos(a) * (.15 + j * .11) + .09 * math.cos(j * 1.9), math.sin(a) * (.15 + j * .11) + .09 * math.sin(j * 1.9), 1.3 + j * .2) for j in range(6)], .03, plastic(['#ff3f6e', '#3fc8ff', '#7dff5a'][i]), seg=6, res=4))
    return move(join(L), (0, 0, 0), (0, 14, 0))
@g
def soda(): return move(join([cyl(.42, 1.3, paint('#19b8e8', .7, .25), (0, 0, .75), bevel=.09, seg=36), cyl(.36, .1, STEEL, (0, 0, 1.43), bevel=.03, seg=32), cyl(.36, .1, STEEL, (0, 0, .07), bevel=.03, seg=32), text('FIZZ', .03, WHITE, .46, FONT, (0, -.42, .78), (90, 0, 0), .006, 1), box((.14, .3, .03), STEEL, (0, .1, 1.49), .01, 2)] + [ball(q, Mat('#e8fbff', .05, soft=.6), (x, y, z), 1, 12, 8) for x, y, z, q in ((.1, .16, 1.62, .13), (-.1, .2, 1.8, .1), (.2, .1, 1.92, .08), (.02, .18, 2.05, .07), (-.16, .06, 1.6, .09))]), (0, 0, 0), (0, -8, 0))
@g
def heart(): # a battery for the lives
    return R['battery']()

PIECES = {'p_loop': None, 'p_jump': None, 'p_boost': None, 'p_twist': None, 'p_domino': None, 'p_marble': None, 'p_xylo': None, 'p_jelly': None, 'p_sock': None, 'p_slime': None, 'p_yoyo': None}
TH = ('#ff6a1f', '#ffb02e', '#6a3df0')
def themed(o):
    T = [np.array(hexrgb(t)) for t in TH]
    def th(p, c): q = np.array(c); q[(c == [1, 0, 0]).all(1)] = T[0]; q[(c == [0, 1, 0]).all(1)] = T[1]; q[(c == [0, 0, 1]).all(1)] = T[2]; q[np.abs(c - [.502, 0, 0]).max(1) < .01] = T[0] * .5; return q
    return tone(o, th)
def ribbon(f, n, m=1):
    """bend road pieces along f(t) -> (position, up); for the icons"""
    L = []; base = track.R['road']()[0]; base = themed(base)
    for i in range(n):
        o = copy(base); me = o.data; co = np.empty(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); r = np.empty_like(co)
        for j, (x, y, z) in enumerate(co):
            t = (i + y / 10) / n; p, up = f(t); q, _ = f(min(1, t + .002)) if t < .998 else (p, up); q0, _ = f(t - .002) if t > .002 else (p, up); d = (Vector(q) - Vector(q0)).normalized(); up = Vector(up); s = d.cross(up).normalized(); up = s.cross(d); r[j] = Vector(p) + s * float(x) + up * float(z)
        me.vertices.foreach_set('co', r.ravel()); me.update(); L.append(o)
    bpy.data.objects.remove(base); return L
def straight(n=2, up=(0, 0, 1)): return ribbon(lambda t: ((0, -n * 5 + t * n * 10, 0), up), n)
def T(n, loc=(0, 0, 0), rot=(0, 0, 0), scale=1): return themed(move(track.R[n]()[0], loc, rot, scale))
def p_loop():
    def f(t):
        if t < .2: return (-3.4 - 0, -14 + t * 5 * 14, 0), (0, 0, 1)
        if t > .8: return (3.4, (t - .8) * 5 * 14, 0), (0, 0, 1)
        a = (t - .2) / .6 * tau; return (-3.4 + 6.8 * (t - .2) / .6, math.sin(a) * 8.5, 8.5 - math.cos(a) * 8.5), (0, -math.sin(a), math.cos(a))
    return [move(o, scale=(1, 1, 1)) for o in ribbon(f, 9)]
def p_jump(): return ribbon(lambda t: ((0, -17 + t * 12, 4.2 * t * t), (0, -.5 * t, 1)), 1) + ribbon(lambda t: ((0, 8 + t * 12, 3.4 * (1 - t) ** 2), (0, .45 * (1 - t), 1)), 1) + [T('hoop', (0, 1.5, 7), (0, 0, 0), .9)]
def p_boost(): return straight(2) + [T('booster', (0, -4, 0))]
def p_twist(): return ribbon(lambda t: ((0 + 3.6 * math.sin(t * tau), -18 + t * 36, 3.6 - 3.6 * math.cos(t * tau)), (-math.sin(t * tau), 0, math.cos(t * tau))), 4)
def p_domino(): return straight(2) + [T('domino', (x, -7 + r * 3, .05), (-min(75, 78 - r * 14) if r < 5 else 0, 0, 0), 1) for r in range(6) for x in (-3.4, -1.1, 1.2, 3.5)]
def p_marble(): return straight(2) + [move(track.marble_(1.5, *c), p) for c, p in ((('#ff4a3c', '#ffd23e', '#3fb6d8'), (-2.6, -4, 1.5)), (('#ffffff', '#7a3df0', '#ff6fb0'), (2.2, -1, 1.5)), (('#ffd23e', '#2f9e6a', '#e8f7ff'), (-1.2, 4.5, 1.5)))]
BARS = ['#ff3b3b', '#ff8a1f', '#ffd21f', '#4fd14a', '#1fc8c8', '#3c7df0', '#8a4df0', '#ff5fb8']
def p_xylo(): L = straight(2); return L + [tone(move(track.R['bar']()[0], (0, -8.4 + i * 2.4, .1), scale=(1 - i * .035, 1, 1)), lambda p, c, k=hexrgb(BARS[i]): np.where((c.min(1) > .97)[:, None], np.array(k), c)) for i in range(8)] + [T('mallet', (7, -2, 2.2), (-14, 0, 38))]
def p_jelly(): return straight(2) + [T('jelly', (0, 0, .1), scale=(1, 1, 1.8))]
def p_sock(): return straight(3) + [T('sock', (0, -13, 0), scale=(1, .92, 1))]
def p_slime(): return straight(2) + [T('slime', (0, 0, 0), scale=(1.1, 1.2, 1.6))]
def p_yoyo(): return straight(2) + [T('gantry', (0, 1, 0)), T('yoyo', (2.2, 1, 3.2), scale=1.15), tube([(0, 1, 11.4), (2.2, 1, 3.2)], .09, WHITE, res=2)]
for k in PIECES: PIECES[k] = globals()[k]

def icon(name, parts, glass=None, view=205, tilt=22):
    s = reset() if False else bpy.context.scene; co = np.concatenate([corners(q) for q in parts]); lo, hi = co.min(0), co.max(0); mid = (lo + hi) / 2; rd = float(np.linalg.norm(co - mid, axis=1).max())
    for q in parts + ([glass] if glass else []): q.data.materials.clear(); q.data.materials.append(glassy() if q is glass else uber()); move(q, tuple(-mid * 1.0)); move(q, scale=1 / rd)
    world('#4a4f6a', .75); softbox((-2.6, -2.2, 3.2), (0, 0, 0), (2, 1.6), 170, (1, .92, .82)); softbox((3, -.6, 1.4), (0, 0, 0), (1, 2.4), 60, (.62, .75, 1)); softbox((.4, 3, 2.4), (0, 0, 0), (2.4, .8), 120, (1, .8, .95)); a = rad(view); d = 5.2; e = rad(tilt); c = camera((math.sin(a) * d * math.cos(e) * -1, math.cos(a) * d * math.cos(e), d * math.sin(e)), (0, 0, 0), 92)
    # frame tightly
    from bpy_extras.object_utils import world_to_camera_view as wv; s.render.resolution_x = s.render.resolution_y = 256; bpy.context.view_layer.update(); V = np.concatenate([corners(q)[::7] for q in parts]); uv = np.array([wv(s, c, Vector(v))[:2] for v in V[:: max(1, len(V) // 1500)]]); lo, hi = uv.min(0), uv.max(0); c.data.lens *= .93 / max(hi - lo); k = 1 / (hi - lo).max() * .93; c.data.shift_x = ((lo + hi) / 2 - .5)[0] * k; c.data.shift_y = ((lo + hi) / 2 - .5)[1] * k
    shoot(os.path.join(CACHE, 'icon_' + name + '.png'), 256, 256, 40, True)
    for x in (bpy.data.objects, bpy.data.meshes, bpy.data.lights, bpy.data.cameras):
        for q in list(x): x.remove(q)

if __name__ == '__main__':
    A = sys.argv[1:]
    if A and A[0] == '--look':
        S = {k: (lambda f: (lambda: f() if isinstance(f(), tuple) else (f(), {})))(f) for k, f in R.items()}; track.sheet(A[2:] or list(R), A[1], S, cols=min(7, len(A[2:]) or 7), size=(1500, 1000)); sys.exit()
    if A and A[0] == '--icons':
        reset(); todo = A[1:] or [k for k in R if k != 'heart'] + list(PIECES) + list(cars.R)
        for n in todo:
            t = None
            if n in PIECES: icon(n, PIECES[n](), view=28 + 180 if n != 'p_xylo' else 215, tilt=30)
            elif n in cars.R:
                k = cars.R[n](); L = [k['body']]
                for wh, pos in k['wheels']:
                    w = join(wh) if isinstance(wh, list) else wh
                    for x, y, z in pos: L += [move(copy(w), (x, y, z)), move(copy(w), (-x, y, z), scale=(-1, 1, 1))]
                    bpy.data.objects.remove(w)
                if 'key_mesh' in k: L.append(move(k['key_mesh'], k['key'], (0, 0, 35)))
                icon('car_' + n, L, k.get('glass'), view=28, tilt=16)
            else: q = R[n](); o, x = q if isinstance(q, tuple) else (q, {}); icon(n, [o], x.get('glass'), view=205 if n not in ('snooze', 'piggy', 'boots', 'horn', 'plane', 'bullbar', 'rocket', 'wings') else 35)
            print('icon', n, flush=True)
        sys.exit()
    reset(); P = Pack(); track.build([k for k in R if k not in ('heart', 'gumball')], P, {k: (lambda f: lambda: (lambda q: q if isinstance(q, tuple) else (q, {}))(f()))(f) for k, f in R.items()}); P.save('gear.bin')
