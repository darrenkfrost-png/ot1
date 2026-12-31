"""
Paints the Hot Stone Massage picture: smooth basalt stones, warm and wet, on linen.
    blender -b --factory-startup -P scripts/pictures/hot-stones.py -- out.png [samples] [percent]
A 3D picture made for this site, not a photograph of the clinic; its alt text says so.
"""
import bpy, sys, math, random
from mathutils import Vector, noise
a = sys.argv[sys.argv.index('--') + 1:]; OUT = a[0]; SAMPLES = int(a[1]) if len(a) > 1 else 400; PCT = int(a[2]) if len(a) > 2 else 100
random.seed(11)
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
sc = bpy.context.scene; col = sc.collection
sc.render.engine = 'CYCLES'
p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.get_devices()
for d in p.devices: d.use = d.type == 'OPTIX'
c = sc.cycles; c.device = 'GPU'; c.samples = SAMPLES; c.use_denoising = True; c.max_bounces = 10
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 1500, 1000, PCT
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = .35

def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n = m.node_tree.nodes; return m, n, m.node_tree.links, n['Principled BSDF']
def new(n, kind, **k):
    x = n.new(kind)
    for q, v in k.items():
        if q in x.inputs: x.inputs[q].default_value = v
        else: setattr(x, q, v)
    return x

def basalt(tint):
    m, n, l, b = mat('basalt'); co = new(n, 'ShaderNodeTexCoord')
    speck = new(n, 'ShaderNodeTexNoise', Scale=120., Detail=9., Roughness=.75); cloud = new(n, 'ShaderNodeTexNoise', Scale=2.2, Detail=5.)
    pits = new(n, 'ShaderNodeTexVoronoi', Scale=90.)
    ramp = new(n, 'ShaderNodeValToRGB'); r = ramp.color_ramp; r.elements[0].position = .36; r.elements[0].color = (.010 * tint, .013, .016, 1); r.elements[1].position = .74; r.elements[1].color = (.075 * tint, .082, .088, 1)
    mixr = new(n, 'ShaderNodeMapRange'); mixr.inputs['To Min'].default_value = .16; mixr.inputs['To Max'].default_value = .5
    bump = new(n, 'ShaderNodeBump', Strength=.07, Distance=.01); bump2 = new(n, 'ShaderNodeBump', Strength=.05, Distance=.01)
    for t in (speck, cloud, pits): l.new(co.outputs['Object'], t.inputs['Vector'])
    l.new(speck.outputs[0], ramp.inputs[0]); l.new(ramp.outputs[0], b.inputs['Base Color'])
    l.new(cloud.outputs[0], mixr.inputs[0]); l.new(mixr.outputs[0], b.inputs['Roughness'])
    l.new(speck.outputs[0], bump.inputs['Height']); l.new(pits.outputs[0], bump2.inputs['Height']); l.new(bump.outputs[0], bump2.inputs['Normal']); l.new(bump2.outputs[0], b.inputs['Normal'])
    b.inputs['Coat Weight'].default_value = .55; b.inputs['Coat Roughness'].default_value = .09
    return m
STONE = [basalt(1), basalt(1.25), basalt(.9)]

def stone(at, size, tilt=(0, 0, 0), k=0):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=6, radius=1); o = bpy.context.object
    off = Vector((k * 7.3, k * 3.1, k * 1.7))
    for v in o.data.vertices:
        q = v.co.normalized(); s = 1 + .13 * noise.noise(q * .9 + off) + .035 * noise.noise(q * 2.3 + off)
        z = q.z * (1.12 - .12 * q.z * q.z)                # river stones are flatter than an egg, with a round edge
        v.co = Vector((q.x * s * size[0], q.y * s * size[1], z * s * size[2]))
    o.location = at; o.rotation_euler = tilt; o.data.materials.append(STONE[k % 3])
    for f in o.data.polygons: f.use_smooth = True
    return o
def stack(x, y, sizes, k0=0, z=0.02):
    out = []
    for i, s in enumerate(sizes):
        z += s[2] * .93; out.append(stone((x + .05 * math.sin(i * 2.6), y + .04 * math.cos(i * 1.9), z), s, (.035 * math.sin(i * 3 + 1), .04 * math.cos(i * 2), i * 1.1 + k0), k0 + i)); z += s[2] * .90
    return out
stones = stack(.35, .1, [(1.3, 1.02, .42), (1.0, .82, .35), (.70, .58, .28), (.41, .35, .19)])
stones += [stone((-1.75, -.55, .30), (.92, .72, .29), (.03, -.02, .5), 5), stone((-1.15, 1.15, .27), (.8, .66, .27), (0, .03, 1.2), 6), stone((2.35, -.35, .25), (.78, .6, .25), (.02, 0, -.4), 7),
           stone((-.75, -1.45, .17), (.5, .4, .17), (0, 0, .2), 8), stone((1.55, -1.35, .15), (.42, .34, .15), (0, .02, 1.7), 9), stone((3.2, 1.2, .3), (.95, .75, .3), (0, 0, .8), 10), stone((-3.2, .9, .3), (1., .78, .3), (0, 0, -.5), 11)]

# linen: a sheet with soft folds that run away from the stones
bpy.ops.mesh.primitive_grid_add(x_subdivisions=420, y_subdivisions=420, size=18, location=(0, 2, 0)); cloth = bpy.context.object
for v in cloth.data.vertices:
    x, y = v.co.x, v.co.y + 2; d = math.hypot(x * .8, y); away = min(1, max(0, (d - 1.7) / 2.2))
    w = noise.noise(Vector((x * .35 + y * .16, y * .12, 3)))
    v.co.z = away * (.20 * math.sin((x * .55 + y * 1.25) * 1.5 + 5 * w) * (.4 + w) + .16 * w) + .012 * noise.noise(Vector((x * 2.2, y * 2.2, 0))) - .03
for f in cloth.data.polygons: f.use_smooth = True
m, n, l, b = mat('linen'); co = new(n, 'ShaderNodeTexCoord')
w1 = new(n, 'ShaderNodeTexWave', Scale=60., Distortion=1.2); w1.inputs['Detail Scale'].default_value = 3; w2 = new(n, 'ShaderNodeTexWave', Scale=60., Distortion=1.2, bands_direction='Y')
add = new(n, 'ShaderNodeMath', operation='ADD'); bu = new(n, 'ShaderNodeBump', Strength=.5, Distance=.012); slub = new(n, 'ShaderNodeTexNoise', Scale=9., Detail=6.)
ramp = new(n, 'ShaderNodeValToRGB'); ramp.color_ramp.elements[0].color = (.50, .43, .35, 1); ramp.color_ramp.elements[1].color = (.74, .67, .57, 1)
for t in (w1, w2, slub): l.new(co.outputs['Object'], t.inputs['Vector'])
l.new(w1.outputs[1], add.inputs[0]); l.new(w2.outputs[1], add.inputs[1]); l.new(add.outputs[0], bu.inputs['Height']); l.new(bu.outputs[0], b.inputs['Normal']); l.new(slub.outputs[0], ramp.inputs[0]); l.new(ramp.outputs[0], b.inputs['Base Color'])
b.inputs['Roughness'].default_value = .9; b.inputs['Sheen Weight'].default_value = .3; cloth.data.materials.append(m)

# water beads, standing on the stones where they would really sit
m, n, l, b = mat('water'); b.inputs['Transmission Weight'].default_value = 1; b.inputs['IOR'].default_value = 1.33; b.inputs['Roughness'].default_value = .01
bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=1); bead = bpy.context.object.data; bpy.data.objects.remove(bpy.context.object); bead.materials.append(m)
for f in bead.polygons: f.use_smooth = True
bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
made = 0
while made < 420:
    s = random.choice(stones); r = s.dimensions
    o = Vector((s.location.x + random.uniform(-.5, .5) * r.x, s.location.y + random.uniform(-.5, .5) * r.y, 6))
    hit, at, nor, _, ob, _ = sc.ray_cast(dg, o, Vector((0, 0, -1)))
    if not hit or ob not in stones or nor.z < .35: made += .2; continue
    q = .009 + .034 * random.random() ** 4; d = bpy.data.objects.new('bead', bead); col.objects.link(d); d.location = at + nor * q * .15; d.scale = (q, q * random.uniform(.85, 1.15), q * .62); d.rotation_mode = 'QUATERNION'; d.rotation_quaternion = nor.to_track_quat('Z', 'Y'); made += 1

# candles far behind, out of focus
wax, n, l, b = mat('wax'); b.inputs['Base Color'].default_value = (.9, .78, .6, 1); b.inputs['Subsurface Weight'].default_value = .6; b.inputs['Emission Color'].default_value = (1, .42, .12, 1); b.inputs['Emission Strength'].default_value = .5
fl, n, l, b = mat('flame'); b.inputs['Emission Color'].default_value = (1, .55, .18, 1); b.inputs['Emission Strength'].default_value = 45
for x, y, h in ((-3.6, 6.2, 1.1), (-2.2, 7.4, .75), (3.7, 7., .95), (5.3, 5.8, .6), (-5.6, 7.6, .8)):
    bpy.ops.mesh.primitive_cylinder_add(radius=.42, depth=h, location=(x, y, h / 2), vertices=48); bpy.context.object.data.materials.append(wax)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.075, location=(x, y, h + .2)); bpy.context.object.scale.z = 2; bpy.context.object.data.materials.append(fl)
    L = bpy.data.lights.new('c', 'POINT'); L.energy = 90; L.color = (1, .55, .24); L.shadow_soft_size = .15; o = bpy.data.objects.new('c', L); o.location = (x, y, h + .5); col.objects.link(o)

# steam
bpy.ops.mesh.primitive_cube_add(size=1, location=(.2, .9, 2.4)); st = bpy.context.object; st.scale = (4.4, 2.2, 4.2)
m = bpy.data.materials.new('steam'); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; n.remove(n['Principled BSDF'])
v = new(n, 'ShaderNodeVolumePrincipled', Anisotropy=.55); v.inputs['Color'].default_value = (.95, .97, 1, 1)
co = new(n, 'ShaderNodeTexCoord'); mp = new(n, 'ShaderNodeMapping'); mp.inputs['Scale'].default_value = (2.6, 2.6, .8); t = new(n, 'ShaderNodeTexNoise', Scale=1.7, Detail=5., Distortion=1.9); r = new(n, 'ShaderNodeMapRange'); r.inputs['From Min'].default_value = .56; r.inputs['From Max'].default_value = .82; r.inputs['To Max'].default_value = .55
g = new(n, 'ShaderNodeTexGradient', gradient_type='SPHERICAL'); gm = new(n, 'ShaderNodeMapping'); gm.inputs['Scale'].default_value = (2.1, 2.1, 2.1); mu = new(n, 'ShaderNodeMath', operation='MULTIPLY')
l.new(co.outputs['Object'], mp.inputs[0]); l.new(mp.outputs[0], t.inputs['Vector']); l.new(t.outputs[0], r.inputs[0]); l.new(co.outputs['Object'], gm.inputs[0]); l.new(gm.outputs[0], g.inputs[0]); l.new(r.outputs[0], mu.inputs[0]); l.new(g.outputs[0], mu.inputs[1]); l.new(mu.outputs[0], v.inputs['Density']); l.new(v.outputs[0], n['Material Output'].inputs['Volume'])
st.data.materials.append(m)

def area(at, to, size, e, colr):
    L = bpy.data.lights.new('a', 'AREA'); L.size = size; L.energy = e; L.color = colr; o = bpy.data.objects.new('a', L); o.location = at; o.rotation_euler = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y').to_euler(); col.objects.link(o)
area((-4.5, 3.4, 4.2), (0, 0, .6), 2.4, 520, (1, .72, .45))      # low warm sun from behind
area((5, 2.5, 3.6), (0, 0, .6), 2., 300, (.35, .85, .9))          # the site's own sea light on the other edge
area((0, -5, 6), (0, 0, .4), 5, 150, (1, .93, .85))
sc.world = bpy.data.worlds.new('w'); sc.world.use_nodes = True; bg = sc.world.node_tree.nodes['Background']; bg.inputs[0].default_value = (.012, .05, .06, 1); bg.inputs[1].default_value = .8
cam = bpy.data.cameras.new('c'); cam.lens = 58; cam.dof.use_dof = True; cam.dof.aperture_blades = 0; cam.dof.aperture_fstop = .16; o = bpy.data.objects.new('c', cam); col.objects.link(o); o.location = (-.75, -10.6, 3.1); tgt = Vector((.2, 0, 1.12)); o.rotation_euler = (tgt - o.location).to_track_quat('-Z', 'Y').to_euler(); cam.dof.focus_distance = (Vector((.3, -.6, 1)) - o.location).length; cam.sensor_width = 36
sc.camera = o; sc.render.image_settings.file_format = 'PNG'; sc.render.filepath = OUT; bpy.ops.render.render(write_still=True)
