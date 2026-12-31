"""
Paints the Digestive / Abdominal Massage picture: the large intestine inside the real
ribs, spine and pelvis, with light travelling its path clockwise, the way the clinic's page describes the strokes.
    blender -b --factory-startup -P scripts/pictures/digestive.py -- out.png [samples] [percent]
Bones: BodyParts3D, (c) The Database Center for Life Science, CC Attribution 4.0 (credited at the foot of every page).
The intestine is modelled here by hand, simplified; it is not a scan.
"""
import bpy, sys, math, random, os
from mathutils import Vector, noise
a = sys.argv[sys.argv.index('--') + 1:]; OUT = a[0]; SAMPLES = int(a[1]) if len(a) > 1 else 400; PCT = int(a[2]) if len(a) > 2 else 100
SRC = 'C:/DEFROST-DATA/bodyparts3d-src/'
random.seed(5)
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
sc = bpy.context.scene; col = sc.collection; sc.render.engine = 'CYCLES'
p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.get_devices()
for d in p.devices: d.use = d.type == 'OPTIX'
c = sc.cycles; c.device = 'GPU'; c.samples = SAMPLES; c.use_denoising = True; c.max_bounces = 14; c.transparent_max_bounces = 24
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 1500, 1000, PCT
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - High Contrast'; sc.view_settings.exposure = .2
def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; return m, m.node_tree.nodes, m.node_tree.links, m.node_tree.nodes['Principled BSDF']
def put(verts, faces, m, name):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.validate(); o = bpy.data.objects.new(name, me); col.objects.link(o); me.materials.append(m)
    for f in me.polygons: f.use_smooth = True
    return o

bone, n, l, b = mat('bone')
b.inputs['Base Color'].default_value = (.34, .50, .52, 1); b.inputs['Roughness'].default_value = .42; b.inputs['Subsurface Weight'].default_value = .35; b.inputs['Subsurface Radius'].default_value = (.3, .35, .35); b.inputs['Coat Weight'].default_value = .25
t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 5; t.inputs['Detail'].default_value = 8; bu = n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .18; bu.inputs['Distance'].default_value = .05; l.new(t.outputs[0], bu.inputs['Height']); l.new(bu.outputs[0], b.inputs['Normal'])
names = dict(q.rstrip('\n').split('\t')[:2] for q in open(SRC + 'body-list.tsv'))
for e, k in names.items():
    v, f = [], []
    for q in open(f'{SRC}isa_body/{e}.obj'):
        if q.startswith('v '): x, y, z = map(float, q.split()[1:4]); v.append((x / 36, (y + 75) / 36, (z - 1132) / 36))
        elif q.startswith('f '):
            i = [int(w.split('/')[0]) - 1 for w in q.split()[1:]]; f += [(i[0], i[j], i[j + 1]) for j in range(1, len(i) - 1)]
    xs = [abs(q[0]) for q in v]; zs = [q[2] for q in v]
    if max(xs) > 4.3 or min(zs) < -11 or max(zs) > 9: continue
    o = put(v, f, bone, k); w = o.modifiers.new('w', 'WELD'); w.merge_threshold = .004

def curve(pts, per=26):
    out = []; P = [Vector(q) for q in pts]
    for i in range(len(P) - 1):
        p0, p1, p2, p3 = P[max(i - 1, 0)], P[i], P[i + 1], P[min(i + 2, len(P) - 1)]
        for j in range(per):
            t = j / per; out.append(.5 * ((2 * p1) + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    return out + [P[-1]]
def tube(line, radius, m, name, lobes=0., pitch=.62, seg=48):
    """A tube along a line. With lobes, it pinches every so often and carries three bands, as the large bowel does."""
    v, f, s = [], [], 0.; T = (line[1] - line[0]).normalized(); N = T.orthogonal().normalized(); prev = None
    for i, q in enumerate(line):
        T2 = (line[min(i + 1, len(line) - 1)] - line[max(i - 1, 0)]).normalized(); N = (N - T2 * N.dot(T2)).normalized(); B = T2.cross(N)
        if prev: s += (q - prev).length
        prev = q; u = i / (len(line) - 1); end = min(1, math.sqrt(max(0, u) / .018 + .02), math.sqrt(max(0, 1 - u) / .018 + .02))
        for k in range(seg):
            g = k / seg * math.tau; third = abs(math.sin(1.5 * g)) ** .55
            bulge = abs(math.sin(math.pi * (s / pitch + .33 * math.floor(3 * k / seg)))) ** .6
            r = radius(u) * end * (1 - lobes + lobes * (.35 + .65 * bulge) * (.55 + .45 * third) * 1.45) * (1 + .05 * noise.noise(q * 2 + N * math.cos(g) + B * math.sin(g)))
            v.append(q + (N * math.cos(g) + B * math.sin(g)) * r)
    for i in range(len(line) - 1):
        for k in range(seg): z = i * seg; f.append((z + k, z + (k + 1) % seg, z + seg + (k + 1) % seg, z + seg + k))
    return put(v, f, m, name)

# up the body's own right (left of the picture), across, down the other side, and in
COLON = [(-2.35, -1.0, -7.1), (-2.62, -1.25, -6.3), (-2.72, -1.3, -5.2), (-2.72, -1.2, -4.1), (-2.62, -1.25, -3.1), (-2.2, -1.75, -2.55), (-1.4, -2.3, -2.95), (-.3, -2.55, -3.45), (.8, -2.45, -3.2), (1.8, -1.95, -2.4), (2.55, -1.2, -1.75), (2.95, -.85, -2.35), (2.95, -.95, -3.5), (2.9, -1.05, -4.7), (2.75, -1.2, -5.8), (2.3, -1.45, -6.6), (1.5, -1.5, -7.0), (.75, -1.3, -6.75), (.2, -.9, -7.1), (.05, -.4, -7.9)]
line = curve(COLON)
gut, n, l, b = mat('gut')
b.inputs['Base Color'].default_value = (1, .42, .22, 1); b.inputs['Roughness'].default_value = .16; b.inputs['Transmission Weight'].default_value = .85; b.inputs['IOR'].default_value = 1.18; b.inputs['Coat Weight'].default_value = .7; b.inputs['Coat Roughness'].default_value = .06
b.inputs['Emission Color'].default_value = (1, .20, .045, 1); fr = n.new('ShaderNodeLayerWeight'); fr.inputs[0].default_value = .42; mr = n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = .16; mr.inputs['To Max'].default_value = 1.25; l.new(fr.outputs['Facing'], mr.inputs[0]); l.new(mr.outputs[0], b.inputs['Emission Strength'])
tube(line, lambda u: .60 - .2 * u + .06 * math.sin(u * 9), gut, 'colon', lobes=.24, pitch=.8)

soft, n, l, b = mat('soft')
b.inputs['Base Color'].default_value = (.35, .75, .74, 1); b.inputs['Roughness'].default_value = .2; b.inputs['Transmission Weight'].default_value = .75; b.inputs['IOR'].default_value = 1.12; b.inputs['Alpha'].default_value = .55; b.inputs['Coat Weight'].default_value = .5; b.inputs['Emission Color'].default_value = (.08, .55, .55, 1); b.inputs['Emission Strength'].default_value = .16
coil = []
for i in range(7):
    z = -3.95 - i * .42; w = 1.5 - .12 * abs(i - 3); d = 1 if i % 2 else -1
    for k in range(5): coil.append((d * w * (k / 2 - 1) + random.uniform(-.1, .1), -1.25 - .35 * math.sin(k / 4 * math.pi) + random.uniform(-.14, .14), z + .17 * math.sin(k * 1.9 + i) + random.uniform(-.05, .05)))
tube(curve(coil, 14), lambda u: .235, soft, 'small', lobes=.1, pitch=.3, seg=28)

# the light, running clockwise just in front of the bowel, brighter towards its head
def glow(k, e):
    m, n, l, b = mat('glow'); b.inputs['Base Color'].default_value = (0, 0, 0, 1); b.inputs['Emission Color'].default_value = (*k, 1); b.inputs['Emission Strength'].default_value = e; return m
front = [q + Vector((0, -.98 + .3 * i / len(line), 0)) for i, q in enumerate(line)]
hot = glow((1, .82, .55), 16); G = [glow((1, .62 + .03 * i, .32 + .05 * i), 2 + 2.2 * i) for i in range(6)]
cut = int(len(front) * .93)
tube(front[12:cut], lambda u: .012 + .03 * u ** 1.5, hot, 'trail', seg=12)
bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=1); ball = bpy.context.object.data; bpy.data.objects.remove(bpy.context.object)
def spark(at, r, m):
    o = bpy.data.objects.new('s', BALL[m]); o.location = at; o.scale = (r, r, r); col.objects.link(o)
BALL = {}
for m in (*G, hot):
    q = ball.copy(); q.materials.clear(); q.materials.append(m); BALL[m] = q
for i in range(900):
    u = random.random() ** .7; q = front[12 + int(u * (cut - 13))]; w = .05 + .32 * random.random() ** 2.2
    spark(q + Vector((random.gauss(0, w), random.gauss(0, w * .7) - .05, random.gauss(0, w))), .006 + .02 * random.random() ** 3, G[min(5, int(u * 6))])
spark(front[cut - 1], .1, hot)
sea = glow((.2, .9, .95), 3); q = ball.copy(); q.materials.clear(); q.materials.append(sea); BALL[sea] = q
for i in range(420): spark((random.uniform(-10, 10), random.uniform(-7, 9), random.uniform(-12, 5)), .008 + .022 * random.random() ** 3, sea)

def area(at, to, size, e, k):
    L = bpy.data.lights.new('a', 'AREA'); L.size = size; L.energy = e; L.color = k; o = bpy.data.objects.new('a', L); o.location = at; o.rotation_euler = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y').to_euler(); col.objects.link(o)
C = (0, 0, -4)
area((-9, 5, 3), C, 4, 2600, (.25, .88, .95)); area((9, 6, 0), C, 4, 2200, (.2, .7, .85)); area((3, -11, 6), C, 6, 260, (.85, .97, 1)); area((0, -7, -13), C, 4, 260, (1, .6, .4))
for q, e in ((line[90], 60), (line[200], 60), (line[340], 60)):
    L = bpy.data.lights.new('p', 'POINT'); L.energy = e; L.color = (1, .45, .22); L.shadow_soft_size = .4; o = bpy.data.objects.new('p', L); o.location = q + Vector((0, 1.3, 0)); o.visible_transmission = o.visible_camera = o.visible_glossy = False; col.objects.link(o)
# a sea-dark backdrop with one soft light behind the body
m, n, l, b = mat('back'); b.inputs['Base Color'].default_value = (0, 0, 0, 1); b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0
co = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); mp.inputs['Location'].default_value = (-1.1, -1.15, 0); mp.inputs['Scale'].default_value = (2.2, 2.2, 1); gr = n.new('ShaderNodeTexGradient'); gr.gradient_type = 'SPHERICAL'; ra = n.new('ShaderNodeValToRGB'); ra.color_ramp.elements[0].color = (.0004, .006, .009, 1); ra.color_ramp.elements[1].color = (.008, .085, .105, 1)
l.new(co.outputs['UV'], mp.inputs[0]); l.new(mp.outputs[0], gr.inputs[0]); l.new(gr.outputs[0], ra.inputs[0]); l.new(ra.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 1
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 14, -4), rotation=(math.pi / 2, 0, 0)); bpy.context.object.data.materials.append(m)
sc.world = bpy.data.worlds.new('w'); sc.world.use_nodes = True; g = sc.world.node_tree.nodes['Background']; g.inputs[0].default_value = (.02, .10, .12, 1); g.inputs[1].default_value = .16
cam = bpy.data.cameras.new('c'); cam.lens = 70; cam.dof.use_dof = True; cam.dof.aperture_fstop = .12; o = bpy.data.objects.new('c', cam); col.objects.link(o); o.location = (-4.9, -25.5, -2.4); tgt = Vector((0, 0, -4.35)); o.rotation_euler = (tgt - o.location).to_track_quat('-Z', 'Y').to_euler(); cam.dof.focus_distance = (Vector((0, -2.2, -4)) - o.location).length
sc.camera = o; sc.render.image_settings.file_format = 'PNG'; sc.render.filepath = OUT; bpy.ops.render.render(write_still=True)
