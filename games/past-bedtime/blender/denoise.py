"""Light map clean-up with Intel Open Image Denoise (pip install pyoidn), called directly through ctypes."""
import ctypes as C, glob, os, sys, site
import numpy as np, cv2
def lib_():
    for d in site.getsitepackages() + ['/usr/local/lib/python3.13/dist-packages']:
        p = os.path.join(d, 'pyoidn/oidn/lib')
        if os.path.isdir(p):
            for q in sorted(glob.glob(p + '/libtbb*')) + [p + '/libOpenImageDenoise_core.so.2.5.1', p + '/libOpenImageDenoise.so.2']:
                try: l = C.CDLL(q, mode=C.RTLD_GLOBAL)
                except OSError as e: err = e
            return l
    raise RuntimeError('pip install pyoidn')
def lightmap(a):
    """a: float image h x w x 3, zeros where nothing was baked"""
    a = np.ascontiguousarray(a, 'f'); h, w, _ = a.shape; empty = (a.max(2) <= 1e-7).astype('u1'); _, lab = cv2.distanceTransformWithLabels(empty, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.where(empty == 0); ids = lab[ys, xs]; T = np.zeros((lab.max() + 1, 2), 'i'); T[ids] = np.stack([ys, xs], 1); src = T[lab]; a = np.ascontiguousarray(a[src[..., 0], src[..., 1]]); o = np.zeros_like(a)
    L = lib_(); P = C.c_void_p; S = C.c_size_t
    for n, r, ar in (('oidnNewDevice', P, [C.c_int]), ('oidnCommitDevice', None, [P]), ('oidnNewFilter', P, [P, C.c_char_p]), ('oidnSetSharedFilterImage', None, [P, C.c_char_p, P, C.c_int, S, S, S, S, S]), ('oidnCommitFilter', None, [P]), ('oidnExecuteFilter', None, [P]), ('oidnGetDeviceError', C.c_int, [P, C.POINTER(C.c_char_p)])): f = getattr(L, n); f.restype = r; f.argtypes = ar
    d = L.oidnNewDevice(1); L.oidnCommitDevice(d); f = L.oidnNewFilter(d, b'RTLightmap')
    for n, b in ((b'color', a), (b'output', o)): L.oidnSetSharedFilterImage(f, n, b.ctypes.data, 3, w, h, 0, 0, 0)
    L.oidnCommitFilter(f); L.oidnExecuteFilter(f); m = C.c_char_p(); e = L.oidnGetDeviceError(d, C.byref(m))
    if e: raise RuntimeError(m.value)
    return o
if __name__ == '__main__': # python3 denoise.py kid: from the raw bake to the 8 bit picture (square-root curve, white = 4, first row = v 0)
    H = os.path.dirname(os.path.abspath(__file__))
    for room in sys.argv[1:]:
        a = lightmap(np.load(f'{H}/.cache/{room}_lm.npy').astype('f')); q = np.sqrt(np.clip(a / 4, 0, 1)); q = np.clip(q * 255 + np.random.RandomState(1).uniform(-.5, .5, q.shape), 0, 255).astype('u1'); cv2.imwrite(f'{H}/../assets/{room}_lm.webp', q[..., ::-1], [cv2.IMWRITE_WEBP_QUALITY, 86]); print(room, 'light map', os.path.getsize(f'{H}/../assets/{room}_lm.webp') // 1024, 'KB')
