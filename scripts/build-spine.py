"""
Sculpts the vertebrae for the front page's spine (public/models/spine.bin).

Run by hand, only when the shapes change:
    python scripts/build-spine.py public/models/spine.bin
Needs numpy, scikit-image and fast-simplification. The site itself needs none
of them: it only reads the finished file.

Each bone is described as rounded shapes melted together, turned into a surface,
thinned, and given baked shadow in its hollows. Axes: x side to side, y up,
z towards the front of the body (so the spines you can feel point to -z).
"""
import sys, struct
import numpy as np
from skimage import measure
import fast_simplification

V = lambda *a: np.array(a, dtype=np.float32)
def ln(q): return np.sqrt((q * q).sum(-1))
def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b * (1 - h) + a * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def capsule(p, a, b, ra, rb=None, flat=(1, 1, 1)):
    rb = ra if rb is None else rb
    f = V(*flat); pa = (p - a) / f; ba = (b - a) / f
    h = np.clip((pa * ba).sum(-1) / (ba * ba).sum(), 0, 1)
    return (ln(pa - ba * h[..., None]) - (ra + (rb - ra) * h)) * min(flat)
def ellipsoid(p, c, r):
    r = V(*r); q = p - c; k0 = ln(q / r); k1 = ln(q / (r * r))
    return k0 * (k0 - 1) / np.maximum(k1, 1e-5)
def drum(p, rx, rz, hh, waist, edge):
    """A vertebral body: an oval drum, narrower at the waist, soft at the rims."""
    y = np.clip(p[..., 1] / hh, -1, 1)
    s = 1 - waist * (1 - y * y)
    d = (np.sqrt((p[..., 0] / rx) ** 2 + (p[..., 2] / rz) ** 2) - s) * min(rx, rz)
    w = np.stack([d + edge, np.abs(p[..., 1]) - hh + edge], -1)
    return np.minimum(w.max(-1), 0) + ln(np.maximum(w, 0)) - edge
def mirror(p): q = p.copy(); q[..., 0] = np.abs(q[..., 0]); return q

def vertebra(p, c):
    m = mirror(p)
    d = drum(p, c['rx'], c['rz'], c['hh'], c['waist'], c['edge'])
    d = smax(d, -capsule(p, V(0, -2, -c['rz'] - c['dent']), V(0, 2, -c['rz'] - c['dent']), c['dent'] * 1.25), .06)
    # shallow dish on the top and bottom faces
    for s in (1, -1):
        d = smax(d, -ellipsoid(p, V(0, s * (c['hh'] + .05), 0), (c['rx'] * .7, .1, c['rz'] * .7)), .04)
    a, b, tip = V(*c['ped0']), V(*c['ped1']), V(*c['lam'])
    arch = smin(capsule(m, a, b, c['pr'], flat=(1, 1.35, 1)), capsule(m, b, tip, c['lr'], flat=(1, 1.7, 1)), .08)
    arch = smin(arch, capsule(m, b, V(*c['tp']), c['tr'], c['tr'] * .72, flat=(1, 1.15, 1)), .1)
    arch = smin(arch, capsule(m, b, V(*c['sup']), c['ar'], c['ar'] * .85), .08)
    arch = smin(arch, capsule(m, b + V(-.06, -.05, -.06), V(*c['inf']), c['ar'], c['ar'] * .85), .08)
    if c.get('bifid'):
        sp = capsule(m, V(0, -.02, tip[2]), V(*c['sp']), c['sr'], c['sr'] * .8, flat=(.9, 1.2, 1))
    else:
        sp = capsule(p, V(0, -.03, tip[2]), V(*c['sp']), c['sr'], c['sr'] * 1.05, flat=(.48, c['sflat'], 1))
    arch = smin(arch, sp, .12)
    d = smin(d, arch, .09)
    # the canal the cord runs through
    cz = (a[2] + tip[2]) / 2
    canal = np.sqrt((p[..., 0] / c['cx']) ** 2 + ((p[..., 2] - cz) / c['cz']) ** 2)
    return smax(d, -(canal - 1) * min(c['cx'], c['cz']), .05)

CERVICAL = dict(rx=.46, rz=.31, hh=.2, waist=.1, edge=.07, dent=.1, ped0=(.3, .02, -.16), ped1=(.46, .02, -.42), lam=(.06, 0, -.76),
    pr=.09, lr=.075, tp=(.74, -.05, -.14), tr=.11, sup=(.47, .19, -.42), inf=(.46, -.19, -.5), ar=.13, sp=(.09, -.13, -1.06), sr=.09, sflat=1, bifid=True, cx=.27, cz=.2)
THORACIC = dict(rx=.5, rz=.47, hh=.3, waist=.13, edge=.07, dent=.12, ped0=(.27, .1, -.36), ped1=(.36, .08, -.7), lam=(.05, -.05, -.95),
    pr=.095, lr=.085, tp=(.86, .16, -1.02), tr=.125, sup=(.27, .37, -.76), inf=(.24, -.33, -.86), ar=.1, sp=(0, -.62, -1.62), sr=.17, sflat=.95, cx=.22, cz=.2)
LUMBAR = dict(rx=.68, rz=.5, hh=.35, waist=.12, edge=.08, dent=.14, ped0=(.35, .1, -.38), ped1=(.45, .06, -.76), lam=(.07, -.06, -1.04),
    pr=.125, lr=.11, tp=(1.04, .1, -.86), tr=.115, sup=(.42, .43, -.82), inf=(.32, -.44, -.94), ar=.14, sp=(0, -.16, -1.62), sr=.19, sflat=1.55, cx=.29, cz=.22)

def atlas(p):
    m = mirror(p)
    r = np.sqrt((p[..., 0] / 1.12) ** 2 + (p[..., 2] + .3) ** 2)
    d = np.sqrt((r - .42) ** 2 + (p[..., 1] / 1.3) ** 2) - .085
    d = smin(d, ellipsoid(m, V(.4, 0, -.2), (.19, .2, .26)), .08)
    d = smin(d, capsule(m, V(.45, 0, -.24), V(.9, -.02, -.3), .11, .09), .08)
    return smin(d, ellipsoid(p, V(0, 0, .13), (.12, .12, .08)), .05)

def thick_at(t): return .36 * (1 - t) + .13

def sacrum(p):
    """Five bones fused into a shield, curving back and then under, and the tail."""
    y = p[..., 1]; t = np.clip(-y / 2.0, 0, 1)
    zc = -.05 - .84 * np.sin(t * np.pi * .62) + .35 * t * t
    half = .92 * (1 - t) ** .8 + .2; thick = thick_at(t)
    q = np.abs(p[..., 0]) / half; r = np.abs(p[..., 2] - zc) / thick
    d = ((q ** 2.6 + r ** 2.6) ** (1 / 2.6) - 1) * np.minimum(half, thick) * .8
    d = smax(d, np.maximum(y - .12, -y - 1.95), .16)
    d = smin(d, drum(p - V(0, .06, .05), .6, .42, .2, .05, .08), .14)
    m = mirror(p)
    for i, yy in enumerate((-.32, -.68, -1.02, -1.33)):
        tt = -yy / 2.0; z = -.05 - .84 * np.sin(tt * np.pi * .62) + .35 * tt * tt
        x = .36 - .055 * i; rr = .105 - .012 * i
        d = smax(d, -capsule(m, V(x, yy, z - 1), V(x, yy, z + 1), rr), .07)
        d = smin(d, ellipsoid(p, V(0, yy + .1, z - thick_at(tt)), (.09, .13, .12)), .12)
    d = smin(d, capsule(m, V(.45, .1, -.5), V(.42, .38, -.55), .13, .11), .1)
    for yy, zz, rr in ((-2.05, -.62, .17), (-2.3, -.5, .13), (-2.5, -.36, .1)):
        d = smin(d, ellipsoid(p, V(0, yy, zz), (rr * 1.2, rr, rr * .75)), .05)
    return d

def disc(p, rx=1.0, rz=1.0):
    return drum(p, rx, rz, .16, -.05, .14)

def mesh(f, lo, hi, step, faces):
    ax = [np.arange(l, h, step, dtype=np.float32) for l, h in zip(lo, hi)]
    g = np.stack(np.meshgrid(*ax, indexing='ij'), -1)
    v, t, _, _ = measure.marching_cubes(f(g), 0, spacing=(step,) * 3)
    v = v + V(*lo)
    v, t = fast_simplification.simplify(v.astype(np.float32), t.astype(np.int32), target_count=faces)
    e = np.eye(3, dtype=np.float32) * .006
    n = np.stack([f(v + e[i]) - f(v - e[i]) for i in range(3)], -1)
    n /= np.maximum(ln(n), 1e-6)[..., None]
    ao = np.zeros(len(v)); w = 0
    for i, s in enumerate((.05, .11, .2, .34)):
        k = .62 ** i; ao += k * np.clip(f(v + n * s) / s, 0, 1); w += k
    # winding: make every face look outwards
    fn = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]])
    flip = (fn * n[t[:, 0]]).sum(-1) < 0
    t[flip] = t[flip][:, ::-1]
    return v, n, ao / w, t

PARTS = [
    ('atlas', atlas, (-1.1, -.4, -1), (1.1, .4, .5), .022, 1700),
    ('cervical', lambda p: vertebra(p, CERVICAL), (-1, -.5, -1.4), (1, .5, .5), .02, 2600),
    ('thoracic', lambda p: vertebra(p, THORACIC), (-1.15, -1.0, -2), (1.15, .7, .7), .024, 2800),
    ('lumbar', lambda p: vertebra(p, LUMBAR), (-1.3, -.8, -2.05), (1.3, .75, .7), .026, 3000),
    ('sacrum', sacrum, (-1.35, -2.8, -1.7), (1.35, .7, .8), .03, 3800),
    ('disc', disc, (-1.2, -.3, -1.2), (1.2, .3, 1.2), .04, 500),
]

if __name__ == '__main__':
    out = [struct.pack('<4sI', b'SPN1', len(PARTS))]; body = []
    for name, f, lo, hi, step, faces in PARTS:
        v, n, ao, t = mesh(f, lo, hi, step, faces)
        scale = float(np.abs(v).max())
        rec = np.zeros(len(v), dtype=[('p', '<i2', 3), ('a', '<i2'), ('n', 'i1', 4)])
        rec['p'] = np.round(v / scale * 32767)
        rec['a'] = np.round(np.clip(ao, 0, 1) * 32767)
        rec['n'][:, :3] = np.round(n * 127)
        out.append(struct.pack('<IIf', len(v), t.size, scale))
        ix = t.astype('<u2').tobytes(); ix += b'\0' * (-len(ix) % 4)
        body += [rec.tobytes(), ix]
        print(name, len(v), 'points', len(t), 'faces', 'open-ness %.2f' % ao.mean())
    with open(sys.argv[1], 'wb') as fh:
        fh.write(b''.join(out + body))
    print('bytes', sum(map(len, out + body)))
