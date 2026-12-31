# Işığı Cycles ile hesaplar. blender -b -P pisir.py -- <klasör> <L0|L1|V> <çözünürlük> <örnek> <iş parçacığı>
import bpy, sys, json, time
from array import array
D, KUME, COZ, ORN, IS = sys.argv[sys.argv.index("--")+1:][:5]; COZ, ORN, IS = int(COZ), int(ORN), int(IS)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; J = json.load(open(D+"/kume.json"))
def oku(ad, t):
    a = array(t); b = open(D+"/"+ad, "rb").read(); a.frombytes(b); return a
def lin(h):
    f = lambda v: v/12.92 if v <= .04045 else ((v+.055)/1.055)**2.4
    return [f(int(h[i:i+2], 16)/255) for i in (1, 3, 5)]
mats = []
for ad in J["mats"]:
    q = J["mal"][ad]; m = bpy.data.materials.new(ad); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new("ShaderNodeOutputMaterial"); d = t.nodes.new("ShaderNodeBsdfDiffuse"); c = lin(q["c"]); c = [min(.82, x) for x in c]; d.inputs[0].default_value = (*c, 1); son = d
    if q.get("e"):
        e = t.nodes.new("ShaderNodeEmission"); e.inputs[0].default_value = (*lin(q["e"]), 1); e.inputs[1].default_value = q["eg"]*.9; a = t.nodes.new("ShaderNodeAddShader"); t.links.new(d.outputs[0], a.inputs[0]); t.links.new(e.outputs[0], a.inputs[1]); son = a
    if ad in ("abajur", "tul", "perde"):
        s = t.nodes.new("ShaderNodeBsdfTranslucent"); s.inputs[0].default_value = (*c, 1); x = t.nodes.new("ShaderNodeMixShader"); x.inputs[0].default_value = .5 if ad == "abajur" else .25; t.links.new(son.outputs[0], x.inputs[1]); t.links.new(s.outputs[0], x.inputs[2]); son = x
    t.links.new(son.outputs[0], o.inputs[0]); mats.append(m)
    try: m.cycles.emission_sampling = "NONE"
    except Exception: pass
ob = {}
for ad in ("L0", "L1", "V", "G"):
    v, i, n, mi = oku(ad+".v", "f"), oku(ad+".i", "i"), oku(ad+".n", "f"), oku(ad+".m", "i"); me = bpy.data.meshes.new(ad); L = len(i); P = L//3
    me.vertices.add(len(v)//3); me.vertices.foreach_set("co", v); me.loops.add(L); me.loops.foreach_set("vertex_index", i); me.polygons.add(P); me.polygons.foreach_set("loop_start", array("i", range(0, L, 3)));
    try: me.polygons.foreach_set("loop_total", array("i", [3])*P)
    except Exception: pass
    for m in mats: me.materials.append(m)
    me.polygons.foreach_set("material_index", mi); me.update(calc_edges=True); me.polygons.foreach_set("use_smooth", array("b", [1])*P)
    if ad == KUME: me.normals_split_custom_set([(n[k], n[k+1], n[k+2]) for k in range(0, L*3, 3)])
    assert len(me.loops) == L; o = bpy.data.objects.new(ad, me); sc.collection.objects.link(o); ob[ad] = o
# çam ağacı: gölge kütlesi
import math
for k in range(7):
    bpy.ops.mesh.primitive_cone_add(vertices=18, radius1=.82*(1-k/7)**.85+.02, radius2=.04, depth=.62, location=(-3.75, -2.7, .55+k*.31)); bpy.context.object.data.materials.append(mats[J["mats"].index("dal")])
for l in J["isik"]:
    x, y, z = l["p"]; al = l["t"] == "alan"; d = bpy.data.lights.new("i", "AREA" if al else "POINT"); d.color = lin(l["c"]); d.energy = l["w"]; o = bpy.data.objects.new("i", d); o.location = (x, -z, y); sc.collection.objects.link(o)
    if al:
        from mathutils import Vector
        d.shape = "RECTANGLE"; d.size = l["b"]; d.size_y = l["h"]; a, b, c = l["n"]; o.rotation_euler = Vector((a, -c, b)).to_track_quat("-Z", "Y").to_euler()
    else: d.shadow_soft_size = l["r"]
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.05, .075, .16, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .9
sc.render.engine = "CYCLES"; c = sc.cycles; c.device = "CPU"; c.samples = ORN; c.use_adaptive_sampling = False; c.max_bounces = 5; c.diffuse_bounces = 5; c.sample_clamp_indirect = 2.5; c.sample_clamp_direct = 0; c.use_light_tree = True; c.caustics_reflective = False; c.caustics_refractive = False; sc.render.threads_mode = "FIXED"; sc.render.threads = IS
A = ob[KUME]; bpy.ops.object.select_all(action="DESELECT"); A.select_set(True); bpy.context.view_layer.objects.active = A; t0 = time.time(); me = A.data
sc.render.bake.use_pass_direct = True; sc.render.bake.use_pass_indirect = True; sc.render.bake.use_pass_color = False
if KUME == "V":
    at = me.color_attributes.new("isik", "FLOAT_COLOR", "CORNER"); me.color_attributes.active_color = at; bpy.ops.object.bake(type="DIFFUSE", target="VERTEX_COLORS"); at = me.color_attributes["isik"]; q = array("f", [0])*(len(at.data)*4); at.data.foreach_get("color", q); open(D+"/V.isik", "wb").write(q.tobytes())
else:
    me.uv_layers.new(name="lm"); bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=.0016, area_weight=0, correct_aspect=True, scale_to_bounds=False); bpy.ops.object.mode_set(mode="OBJECT"); print("UV", round(time.time()-t0, 1), flush=True)
    im = bpy.data.images.new("lm", COZ, COZ, float_buffer=True, alpha=True); im.generated_color = (0, 0, 0, 0)
    for m in mats: nd = m.node_tree.nodes.new("ShaderNodeTexImage"); nd.image = im; m.node_tree.nodes.active = nd
    sc.render.bake.margin = 5; sc.render.bake.margin_type = "EXTEND"; bpy.ops.object.bake(type="DIFFUSE", target="IMAGE_TEXTURES")
    q = array("f", [0])*(len(me.loops)*2); me.uv_layers["lm"].data.foreach_get("uv", q); open(D+"/"+KUME+".lm", "wb").write(q.tobytes()); p = array("f", [0])*(COZ*COZ*4); im.pixels.foreach_get(p); open(D+"/"+KUME+".isik", "wb").write(p.tobytes())
print("BITTI", KUME, COZ, ORN, "sn", round(time.time()-t0, 1), flush=True)
