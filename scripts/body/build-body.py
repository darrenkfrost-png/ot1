"""
Makes public/models/body.bin: the real skeleton the site draws, skull to toes.

Run by hand, only when the shapes change (the site only reads the finished file):
    blender -b -P scripts/body/build-body.py -- <folder of BodyParts3D .obj files> public/models/body.bin

The bones are scans of a real skeleton:
    BodyParts3D, (c) The Database Center for Life Science, licensed under CC Attribution 4.0 International
    https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html
That credit is printed on the site and must stay there while these shapes are used.
What is changed here: bones merged and thinned, inside surfaces removed, one side of
the arms, legs and ribs kept (the page mirrors it), shadow baked into the hollows.

Axes in the file: x to the body's left, y up, z out of the chest. One unit is 36 mm;
the origin is the middle of the spine.
"""
import bpy, sys, os, re, struct, math, random, time
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

SRC, OUT = sys.argv[sys.argv.index('--') + 1:][:2]
UNIT, MID = 36.0, (0.0, -75.0, 1132.0)
T0 = time.time()

# area number -> (name, share of its faces kept as a target count). Order matters: src/lib/bodyEngine.ts uses it.
AREAS = ['head', 'jaw', 'neck', 'chest', 'back', 'sacrum', 'disc', 'ribs', 'shoulder', 'upperarm', 'forearm', 'hand', 'pelvis', 'thigh', 'knee', 'shin', 'foot']
MIRRORED = {'ribs', 'shoulder', 'upperarm', 'forearm', 'hand', 'pelvis', 'thigh', 'knee', 'shin', 'foot'}
NUM = 'first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth'.split()

def area_of(n):
    n = n.lower()
    if n in ('atlas', 'axis') or 'cervical vertebra' in n and 'disk' not in n: return 'neck', 1250
    if 'thoracic vertebra' in n and 'disk' not in n: return 'chest', 1250
    if 'lumbar vertebra' in n and 'disk' not in n: return 'back', 1700
    if n == 'sacrum': return 'sacrum', 2600
    if 'intervertebral disk' in n: return 'disc', 150
    if n in ('manubrium', 'body of sternum', 'xiphoid process'): return 'ribs', 420
    if n.startswith('right ') or ' right ' in n or 'cuneiform cartilage' in n: return None, 0
    if 'costal cartilage' in n: return 'ribs', 190
    if re.search(r' rib$', n): return 'ribs', 360
    if 'scapula' in n: return 'shoulder', 2000
    if 'clavicle' in n: return 'shoulder', 480
    if 'humerus' in n: return 'upperarm', 1000
    if re.search('radius|ulna', n): return 'forearm', 640
    if 'hip bone' in n: return 'pelvis', 2332
    if 'femur' in n: return 'thigh', 1700
    if 'patella' in n: return 'knee', 310
    if re.search('tibia|fibula', n): return 'shin', 900
    if 'toe' in n: return 'foot', 130
    if re.search('calcaneus|talus|cuboid|cuneiform|metatars', n): return 'foot', 440
    if re.search('finger|thumb', n): return 'hand', 130
    return 'hand', 210  # wrist and palm bones

def read(path):
    v, f = [], []
    for l in open(path):
        if l.startswith('v '): v.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('f '):
            ix = [int(t.split('/')[0]) - 1 for t in l.split()[1:]]
            f += [(ix[0], ix[k], ix[k + 1]) for k in range(1, len(ix) - 1)]
    v = (np.array(v) - MID) / UNIT
    return np.stack([v[:, 0], v[:, 2], -v[:, 1]], -1), np.array(f)

def obj_of(v, f, name):
    m = bpy.data.meshes.new(name); m.from_pydata(v.tolist(), [], f.tolist()); m.validate(); m.update()
    o = bpy.data.objects.new(name, m); bpy.context.scene.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o
    return o
def mod(o, kind, **k):
    m = o.modifiers.new(kind, kind)
    for a, b in k.items(): setattr(m, a, b)
    with bpy.context.temp_override(object=o, active_object=o, selected_objects=[o]): bpy.ops.object.modifier_apply(modifier=m.name)
def arrays(o):
    m = o.data; m.calc_loop_triangles()
    v = np.empty(len(m.vertices) * 3); m.vertices.foreach_get('co', v)
    t = np.empty(len(m.loop_triangles) * 3, dtype=np.int32); m.loop_triangles.foreach_get('vertices', t)
    return v.reshape(-1, 3), t.reshape(-1, 3)
def weld(v, f, d=0.004):
    o = obj_of(v, f, 'w'); mod(o, 'WELD', merge_threshold=d); r = arrays(o); bpy.data.objects.remove(o); return r
def smooth_normals(v, f):
    a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]; fn = np.cross(b - a, c - a); n = np.zeros_like(v)
    for k in range(3): np.add.at(n, f[:, k], fn)
    return n / np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]
def outward(v, f):
    """Signed volume must be positive, so every face looks outwards."""
    vol = np.einsum('ij,ij->i', v[f[:, 0]], np.cross(v[f[:, 1]], v[f[:, 2]])).sum()
    return f if vol > 0 else f[:, ::-1]
random.seed(4)
DIRS = []
for i in range(40):  # even spread over a half-dome, more upwards
    r = math.sqrt((i + .5) / 40); a = i * 2.399963; DIRS.append((r * math.cos(a), r * math.sin(a), math.sqrt(1 - r * r)))
def openness(tree, p, n, reach, dirs=DIRS):
    n = Vector(n).normalized(); t = n.orthogonal().normalized(); b = n.cross(t); o = Vector(p) + n * .02; s = 0.
    for x, y, z in dirs:
        h = tree.ray_cast(o, t * x + b * y + n * z, reach)[3]
        s += 1 if h is None else min(1, h / reach) ** 1.5 * .8
    return s / len(dirs)

names = {}
for f in ('isa_element_parts.txt',):
    for l in open(os.path.join(SRC, f), encoding='utf8').read().splitlines()[1:]:
        c = l.split('\t')
        if len(c) > 2 and (c[2] not in names or len(c[1]) < len(names[c[2]])): names[c[2]] = c[1]
listed = dict(l.rstrip('\n').split('\t')[:2] for l in open(os.path.join(SRC, 'body-list.tsv')))

parts = []  # (area, faces wanted, v, f, spot along the body for the entrance)
for e, n in listed.items():
    a, want = area_of(n)
    if a: parts.append((a, want, *weld(*read(os.path.join(SRC, 'isa_body', e + '.obj')))))

# the skull: many scanned plates, one surface, nothing kept that cannot be seen from outside
group = {'cranium': [], 'mandible': []}
for l in open(os.path.join(SRC, 'head-elements.tsv')):
    e, g, *_ = l.split('\t')
    for k in group:
        if g.startswith(k):
            p = next(q for q in (os.path.join(SRC, d, e + '.obj') for d in ('partof_head', 'isa_teeth')) if os.path.exists(q))
            group[k].append((read(p), 'tooth' in g))
for k, area, bone, tooth in (('cranium', 'head', 13000, 80), ('mandible', 'jaw', 2600, 90)):
    solid = [weld(*p) for p, t in group[k] if not t]; teeth = [weld(*p) for p, t in group[k] if t]
    def join(ps):
        at = 0; V = []; F = []
        for v, f in ps: V.append(v); F.append(outward(v, f) + at); at += len(v)
        return np.concatenate(V), np.concatenate(F)
    v, f = join(solid)
    if k == 'cranium':
        tree = BVHTree.FromPolygons(v.tolist(), f.tolist()); c = v[f].mean(1); fn = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
        fn /= np.maximum(np.linalg.norm(fn, axis=1), 1e-9)[:, None]; few = DIRS[::3]
        seen = np.zeros(len(f), bool)
        for i in range(len(f)):
            nn = Vector(fn[i]); t = nn.orthogonal().normalized() if nn.length else Vector((1, 0, 0)); b = nn.cross(t); o = Vector(c[i]) + nn * .015
            for x, y, z in few:
                if tree.ray_cast(o, t * x + b * y + nn * z)[0] is None: seen[i] = True; break
        near = np.zeros(len(v), bool); near[f[seen].ravel()] = True
        keep = near[f].any(1); f = f[keep]; print('skull faces kept', keep.sum(), 'of', len(keep))
        used = np.unique(f); m = np.full(len(v), -1); m[used] = np.arange(len(used)); v, f = v[used], m[f]
    parts.append((area, bone, v, f))
    parts += [(area, tooth, *t) for t in teeth]

# everything in place, both sides, so shadows fall from the neighbours too
V = []; F = []; at = 0
for a, w, v, f in parts:
    f = outward(v, f)
    for s in ((1, -1) if a in MIRRORED and abs(v[:, 0].mean()) > .3 else (1,)):
        V.append(v * (s, 1, 1)); F.append((f if s == 1 else f[:, ::-1]) + at); at += len(v)
scene = BVHTree.FromPolygons(np.concatenate(V).tolist(), np.concatenate(F).tolist()); print('scene', at, round(time.time() - T0), 's')

out = {}
for a, want, v, f in parts:
    f = outward(v, f); o = obj_of(v, f, a)
    mod(o, 'SMOOTH', factor=.35, iterations=1 if a in ('head', 'jaw', 'hand', 'foot') else 2)
    hv, hf = arrays(o); hn = smooth_normals(hv, hf)
    for _ in range(0 if a in ('hand', 'foot') else 4 if a == 'head' else 2):  # soften the scan's facets in the light, not in the shape
        m = hn.copy()
        for k in range(3): np.add.at(m, hf[:, k], (hn[hf[:, (k + 1) % 3]] + hn[hf[:, (k + 2) % 3]]) * .5)
        hn = m / np.maximum(np.linalg.norm(m, axis=1), 1e-9)[:, None]
    high = BVHTree.FromPolygons(hv.tolist(), hf.tolist())
    if len(hf) > want: mod(o, 'DECIMATE', ratio=want / len(hf), use_collapse_triangulate=True)
    lv, lf = arrays(o); bpy.data.objects.remove(o)
    ln = smooth_normals(lv, lf); n = ln.copy()
    for i, p in enumerate(lv):
        q, _, fi, d = high.find_nearest(p)
        if fi is None: continue
        tri = hf[fi]; w = 1 / np.maximum(np.linalg.norm(hv[tri] - np.array(q), axis=1), 1e-4); m = (hn[tri] * w[:, None]).sum(0); L = np.linalg.norm(m)
        if L > 1e-6 and (m / L) @ ln[i] > .3: n[i] = m / L
    n[np.linalg.norm(n, axis=1) < .5] = (0, 1, 0)
    ao = np.array([openness(scene, p, k, 2.4 if a not in ('hand', 'foot') else 1.1) for p, k in zip(lv, n)])
    half = 1 if a in MIRRORED and abs(v[:, 0].mean()) > .3 else 0
    out.setdefault((AREAS.index(a), half), []).append((lv, n, ao, lf))
print('thinned', round(time.time() - T0), 's')

def order(f, nv):
    """Vertices renumbered in the order they are first used, so the numbers stay small."""
    m = np.full(nv, -1); k = 0; o = []
    for i in f.ravel():
        if m[i] < 0: m[i] = k; k += 1; o.append(i)
    return np.array(o), m[f]
def zig(x): return (x << 1) ^ (x >> 31)
def varint(xs):
    b = bytearray()
    for x in xs:
        x = int(x)
        while x > 127: b.append(x & 127 | 128); x >>= 7
        b.append(x)
    return bytes(b)
def strip_order(f):
    """Walk from face to neighbouring face, so each new corner is close to the last."""
    from collections import defaultdict
    e = defaultdict(list)
    for i, t in enumerate(f):
        for k in range(3): e[frozenset((t[k], t[(k + 1) % 3]))].append(i)
    done = np.zeros(len(f), bool); o = []
    for s in range(len(f)):
        st = [s]
        while st:
            i = st.pop()
            if done[i]: continue
            done[i] = True; o.append(i); t = f[i]
            for k in range(3): st += [j for j in e[frozenset((t[k], t[(k + 1) % 3]))] if not done[j]]
    return f[o]
RANGE = max(np.abs(p[0]).max() for ps in out.values() for p in ps); Q = 16383
blocks = []; tv = tf = 0
for (a, half), ps in sorted(out.items()):
    at = 0; V, N, A, F = [], [], [], []
    for v, n, ao, f in ps:
        o, f = order(strip_order(f), len(v)); V.append(v[o]); N.append(n[o]); A.append(ao[o]); F.append(f + at); at += len(o)
    v, n, ao, f = map(np.concatenate, (V, N, A, F))
    q = np.round(v / RANGE * Q).astype(int); dq = np.diff(q, axis=0, prepend=0)
    s = np.abs(n).sum(1)[:, None]; e = n[:, :2] / s; neg = n[:, 2] < 0; sg = np.where(e >= 0, 1, -1); e[neg] = ((1 - np.abs(e[:, ::-1])) * sg)[neg]
    oc = np.round(e * 127).astype(np.int8)
    hi = 0; ix = []  # index as distance back from the highest seen
    for i in f.ravel():
        ix.append(hi - i); hi = max(hi, i + 1)
    body = varint(zig(dq.ravel())) + oc.tobytes() + np.round(np.clip(ao, 0, 1) * 255).astype(np.uint8).tobytes() + varint(ix)
    blocks.append((a, half, len(v), f.size, body)); tv += len(v) * (1 + half); tf += len(f) * (1 + half)
    print(f'{AREAS[a]:9s} half={half} verts {len(v):6d} faces {len(f):6d} bytes {len(body):7d}  y {v[:,1].min():.1f}..{v[:,1].max():.1f} x {v[:,0].min():.1f}..{v[:,0].max():.1f} z {v[:,2].min():.1f}..{v[:,2].max():.1f} open {ao.mean():.2f}')
with open(OUT, 'wb') as fh:
    fh.write(struct.pack('<4sIf', b'BOD1', len(blocks), RANGE / Q))
    for a, h, nv, ni, b in blocks: fh.write(struct.pack('<BBHII', a, h, 0, nv, ni)[:12])
    for *_, b in blocks: fh.write(b)
print('drawn: verts', tv, 'faces', tf, '| file', os.path.getsize(OUT), 'bytes |', round(time.time() - T0), 's')
