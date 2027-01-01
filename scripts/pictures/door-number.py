"""
Paints the clinic's door number, 180, as lit sea glass standing in calm water at dusk.
    blender -b --factory-startup -P scripts/pictures/door-number.py -- out.png samples percent font.ttf [frames]
With frames it paints out-0001.png onwards, the water moving, at 24 a second.
The font is public/fonts/outfit-500-normal.woff2 saved as .ttf. A 3D picture, not a
photograph of the premises; the page labels it "Illustration".
"""
import bpy, sys, math
from mathutils import Vector, noise
a = sys.argv[sys.argv.index('--') + 1:]; OUT, SAMPLES, PCT, FONT = a[0], int(a[1]), int(a[2]), a[3]; FRAMES = int(a[4]) if len(a) > 4 else 0
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
sc = bpy.context.scene; col = sc.collection; sc.render.engine = 'CYCLES'
p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.get_devices()
for d in p.devices: d.use = d.type == 'OPTIX'
c = sc.cycles; c.device = 'GPU'; c.samples = SAMPLES; c.use_denoising = True; c.max_bounces = 16; c.transmission_bounces = 14; c.sample_clamp_indirect = 8
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 1200, 1200, PCT
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = .3
def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree.nodes; return m, n, m.node_tree.links, n['Principled BSDF']

# the number: thick rounded glass, frosted a little, glowing warm from the waterline up
t = bpy.data.curves.new('number', 'FONT'); t.body = '180'; t.font = bpy.data.fonts.load(FONT); t.size = 4.7; t.align_x = 'CENTER'
t.extrude = .3; t.resolution_u = 40
o = bpy.data.objects.new('number', t); o.rotation_euler = (math.pi / 2, 0, 0); o.location = (0, 0, -.12); col.objects.link(o)
m, n, l, b = mat('sea glass'); b.inputs['Base Color'].default_value = (.55, .93, .90, 1); b.inputs['Transmission Weight'].default_value = .94; b.inputs['IOR'].default_value = 1.38; b.inputs['Roughness'].default_value = .16
b.inputs['Coat Weight'].default_value = .8; b.inputs['Coat Roughness'].default_value = .02
geo = n.new('ShaderNodeNewGeometry'); sp = n.new('ShaderNodeSeparateXYZ'); up = n.new('ShaderNodeMapRange'); up.inputs['From Max'].default_value = 3.4; warm = n.new('ShaderNodeValToRGB'); e = warm.color_ramp.elements
e[0].color = (1, .36, .12, 1); e[1].color = (.02, .20, .20, 1); x = e.new(.4); x.color = (.55, .26, .16, 1)
l.new(geo.outputs['Position'], sp.inputs[0]); l.new(sp.outputs[2], up.inputs[0]); l.new(up.outputs[0], warm.inputs[0]); l.new(warm.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = .5
t.materials.append(m)
# the letter shapes overlap inside; melt them into one piece of glass
bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); g = bpy.data.objects.new('one', me); g.matrix_world = o.matrix_world; col.objects.link(g); bpy.data.objects.remove(o)
q = g.modifiers.new('melt', 'REMESH'); q.mode = 'VOXEL'; q.voxel_size = .018; q.use_smooth_shade = True
q = g.modifiers.new('round', 'SMOOTH'); q.iterations = 30; q.factor = .5
q = g.modifiers.new('fill', 'DISPLACE'); q.strength = .07; q.mid_level = 0
q = g.modifiers.new('soft', 'SMOOTH'); q.iterations = 14; q.factor = .5

# calm water: long low swell in the mesh, fine ripples in the surface
bpy.ops.mesh.primitive_grid_add(x_subdivisions=500, y_subdivisions=500, size=60, location=(0, 18, 0)); sea = bpy.context.object
for v in sea.data.vertices:
    x, y = v.co.x, v.co.y; v.co.z = .05 * noise.noise(Vector((x * .35, y * .9, 1))) + .025 * noise.noise(Vector((x * 1.1, y * 2.4, 5)))
for f in sea.data.polygons: f.use_smooth = True
m, n, l, b = mat('sea'); b.inputs['Base Color'].default_value = (.004, .035, .045, 1); b.inputs['Roughness'].default_value = .045; b.inputs['IOR'].default_value = 1.33; b.inputs['Specular IOR Level'].default_value = .8
co = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1.2, 3.2, 1); rip = n.new('ShaderNodeTexNoise'); rip.noise_dimensions = '4D'; rip.inputs['Scale'].default_value = 1.7; rip.inputs['Detail'].default_value = 5; bu = n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .22; bu.inputs['Distance'].default_value = .09
l.new(co.outputs['Object'], mp.inputs[0]); l.new(mp.outputs[0], rip.inputs['Vector']); l.new(rip.outputs[0], bu.inputs['Height']); l.new(bu.outputs[0], b.inputs['Normal']); sea.data.materials.append(m)

# dusk: a warm band on the horizon, the site's sea green above it, then deep
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; n = w.node_tree.nodes; l = w.node_tree.links
g = n.new('ShaderNodeTexCoord'); s = n.new('ShaderNodeSeparateXYZ'); r = n.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
e[0].position = 0; e[0].color = (.62, .25, .12, 1); e[1].position = .75; e[1].color = (.002, .016, .024, 1)
for pos, colr in ((.035, (.42, .20, .13, 1)), (.09, (.09, .14, .15, 1)), (.2, (.012, .085, .10, 1)), (.42, (.004, .035, .045, 1))): x = e.new(pos); x.color = colr
l.new(g.outputs['Generated'], s.inputs[0]); l.new(s.outputs[2], r.inputs[0]); l.new(r.outputs[0], n['Background'].inputs[0]); n['Background'].inputs[1].default_value = .75

def area(at, to, size, power, colr):
    L = bpy.data.lights.new('a', 'AREA'); L.size = size; L.energy = power; L.color = colr; o = bpy.data.objects.new('a', L); o.location = at; o.rotation_euler = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; o.visible_glossy = False; col.objects.link(o)
area((-6, 3.5, 4.5), (0, 0, 1.2), 1.6, 330, (.45, 1, .95)); area((6, 2.5, 3), (0, 0, 1.2), 1.2, 260, (1, .62, .38)); area((0, -7, 7), (0, 0, 1), 4, 60, (.8, 1, 1))
cam = bpy.data.cameras.new('c'); cam.lens = 50; o = bpy.data.objects.new('c', cam); col.objects.link(o); o.location = (-1.9, -11.2, 1.9); tgt = Vector((0, 0, .1)); o.rotation_euler = (tgt - o.location).to_track_quat('-Z', 'Y').to_euler()
cam.dof.use_dof = True; cam.dof.focus_distance = (Vector((0, -.3, 1)) - o.location).length; cam.dof.aperture_fstop = .9
sc.camera = o; sc.render.image_settings.file_format = 'PNG'; sc.render.filepath = OUT
if not FRAMES: bpy.ops.render.render(write_still=True)
else:
    sc.render.use_persistent_data = True
    for f in range(1, FRAMES + 1):
        rip.inputs['W'].default_value = f * .016; mp.inputs['Location'].default_value = (f * .003, -f * .012, 0)
        sc.render.filepath = OUT.replace('.png', f'-{f:04d}.png'); bpy.ops.render.render(write_still=True)
