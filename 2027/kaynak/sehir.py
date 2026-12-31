# Pencerelerden görünen karlı gece şehri (hayali bir sokak). blender -b -P sehir.py -- <çıktı> <genişlik> <örnek> <iş parçacığı>
import bpy, sys, math, random
C, GEN, ORN, IS = sys.argv[sys.argv.index("--")+1:][:4]; GEN, ORN, IS = int(GEN), int(ORN), int(IS); random.seed(27); R = random.random; ar = random.uniform
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; ZEM = -17.0
def duz(ad, c, r=.8, e=0, ec=None):
    m = bpy.data.materials.new(ad); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*c, 1); b.inputs["Roughness"].default_value = r
    if e: b.inputs["Emission Color"].default_value = (*(ec or c), 1); b.inputs["Emission Strength"].default_value = e
    return m
def sis(m, yog):  # uzaklık pusu
    t = m.node_tree; o = [n for n in t.nodes if n.type == "OUTPUT_MATERIAL"][0]; l = o.inputs[0].links[0].from_socket; cd = t.nodes.new("ShaderNodeCameraData"); q = t.nodes.new("ShaderNodeMath"); q.operation = "MULTIPLY"; q.inputs[1].default_value = -yog; e = t.nodes.new("ShaderNodeMath"); e.operation = "EXPONENT"; t.links.new(cd.outputs["View Distance"], q.inputs[0]); t.links.new(q.outputs[0], e.inputs[0]); em = t.nodes.new("ShaderNodeEmission"); em.inputs[0].default_value = (.105, .10, .19, 1); em.inputs[1].default_value = .55; x = t.nodes.new("ShaderNodeMixShader"); t.links.new(e.outputs[0], x.inputs[0]); t.links.new(em.outputs[0], x.inputs[1]); t.links.new(l, x.inputs[2]); t.links.new(x.outputs[0], o.inputs[0]); return m
def cephe(ad, c, hx, hy, oran, guc, doku=True):  # pencereli cephe; UV metre cinsinden
    m = bpy.data.materials.new(ad); m.use_nodes = True; t = m.node_tree; N = t.nodes.new; L = t.links.new; b = t.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = .85
    uv = N("ShaderNodeUVMap"); s = N("ShaderNodeSeparateXYZ"); L(uv.outputs[0], s.inputs[0])
    def mt(op, a, k=None):
        q = N("ShaderNodeMath"); q.operation = op
        for i, v in enumerate((a, k)):
            if v is None: continue
            if isinstance(v, (int, float)): q.inputs[i].default_value = v
            else: L(v, q.inputs[i])
        return q.outputs[0]
    u, v = mt("DIVIDE", s.outputs[0], hx), mt("DIVIDE", s.outputs[1], hy); fu, fv = mt("FRACT", u), mt("FRACT", v); cu, cv = mt("FLOOR", u), mt("FLOOR", v)
    ic = mt("MULTIPLY", mt("LESS_THAN", mt("ABSOLUTE", mt("SUBTRACT", fu, .5)), .27), mt("LESS_THAN", mt("ABSOLUTE", mt("SUBTRACT", fv, .52)), .3)); cz = mt("MULTIPLY", mt("GREATER_THAN", mt("ABSOLUTE", mt("SUBTRACT", fu, .5)), .018), mt("GREATER_THAN", mt("ABSOLUTE", mt("SUBTRACT", fv, .54)), .014)); ic = mt("MULTIPLY", ic, cz)
    cb = N("ShaderNodeCombineXYZ"); L(cu, cb.inputs[0]); L(cv, cb.inputs[1]); wn = N("ShaderNodeTexWhiteNoise"); wn.noise_dimensions = "2D"; L(cb.outputs[0], wn.inputs["Vector"]); yan = mt("LESS_THAN", wn.outputs[0], oran); sp = N("ShaderNodeSeparateColor"); L(wn.outputs[1], sp.inputs[0]); rp = N("ShaderNodeValToRGB"); cr = rp.color_ramp; cr.elements[0].color = (1, .52, .19, 1); cr.elements[1].color = (.62, .78, 1, 1); k = cr.elements.new(.45); k.color = (1, .68, .33, 1); k = cr.elements.new(.8); k.color = (1, .85, .62, 1); L(sp.outputs[1], rp.inputs[0])
    par = mt("MULTIPLY", mt("MULTIPLY", ic, yan), mt("ADD", .35, sp.outputs[2])); tul = mt("ADD", .55, mt("MULTIPLY", fv, .6)); L(rp.outputs[0], b.inputs["Emission Color"]); L(mt("MULTIPLY", mt("MULTIPLY", par, tul), guc), b.inputs["Emission Strength"])
    mx = N("ShaderNodeMix"); mx.data_type = "RGBA"; ns = N("ShaderNodeTexNoise"); ns.inputs["Scale"].default_value = .35; L(uv.outputs[0], ns.inputs["Vector"]); mx.inputs[6].default_value = (*c, 1); mx.inputs[7].default_value = (*[x*.62 for x in c], 1); L(ns.outputs[0], mx.inputs[0]); m2 = N("ShaderNodeMix"); m2.data_type = "RGBA"; L(ic, m2.inputs[0]); L(mx.outputs[2], m2.inputs[6]); m2.inputs[7].default_value = (.02, .025, .04, 1); L(m2.outputs[2], b.inputs["Base Color"]); return m
grup = {}
def kutu(m, x0, x1, y0, y1, z0, z1, uo=0):
    v, f, u = grup.setdefault(m.name, ([], [], [])); n = len(v); v += [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)]
    for q, d in (((0, 1, 5, 4), 0), ((1, 2, 6, 5), 1), ((2, 3, 7, 6), 2), ((3, 0, 4, 7), 3), ((4, 5, 6, 7), 9), ((3, 2, 1, 0), 9)):
        f.append(tuple(n+i for i in q)); w = (x1-x0) if d in (0, 2) else (y1-y0); u += [(0, 0)]*4 if d == 9 else [(uo, 0), (uo+w, 0), (uo+w, z1-z0), (uo, z1-z0)]
KAR = duz("kar", (.78, .85, .95), .95); SAC = duz("sac", (.03, .03, .035), .5); TAS = duz("tas", (.42, .38, .33)); AHS = duz("ahs", (.16, .09, .05)); ASF = duz("asf", (.10, .11, .14), .55); LAM = duz("lam", (1, .7, .35), .5, 26, (1, .62, .28)); CEL = duz("cel", (.55, .4, .22), .4, 3.2, (1, .6, .25)); YSL = duz("ysl", (.03, .12, .06)); NOK = duz("nok", (1, .7, .3), .5, 16, (1, .6, .22)); NOK2 = duz("nok2", (1, .2, .15), .5, 12, (1, .16, .1)); PIR = duz("pir", (.5, .06, .08), .4)
YAKIN = [cephe(f"y{i}", c, 2.5, 3.3, .5, 2.4) for i, c in enumerate([(.26, .10, .065), (.33, .19, .12), (.20, .12, .10), (.38, .30, .23), (.24, .085, .07), (.30, .24, .21)])]; UZAK = [sis(cephe(f"u{i}", c, 2.6, 3.6, o, 2.6), .0042) for i, (c, o) in enumerate([((.10, .11, .15), .3), ((.16, .13, .13), .36), ((.08, .10, .14), .24), ((.20, .18, .18), .4)])]; KARU = sis(duz("karu", (.6, .68, .8), .95), .0042); TEPE = sis(duz("tepe", (.9, .8, .6), .5, 5, (1, .72, .4)), .0022); KIR = duz("kir", (1, .1, .05), .5, 40, (1, .05, .03))
def yakin(x0, w, yo, der, h, yon, m):  # sokağa bakan sıra ev; yon=+1 kuzey sırası
    y0, y1 = (yo, yo+der) if yon > 0 else (yo-der, yo); kutu(m, x0, x0+w, y0, y1, ZEM, ZEM+h, random.randrange(0, 60)*2.5); t = ZEM+h; on = yo-.0*yon; s = -yon; F = lambda a, b: (min(on+s*a, on+s*b), max(on+s*a, on+s*b))
    a, b = F(-.2, .75); kutu(TAS, x0-.1, x0+w+.1, a, b, t-.15, t+.35); a, b = F(-.1, .45); kutu(TAS, x0, x0+w, a, b, t-.75, t-.15); a, b = F(-.3, .8); kutu(KAR, x0-.12, x0+w+.12, a, b, t+.35, t+.55); kutu(KAR, x0+.2, x0+w-.2, y0+.3, y1-.3, t, t+.22)
    for i in range(int(w/.9)): a, b = F(0, .55); kutu(TAS, x0+.35+i*.9, x0+.55+i*.9, a, b, t-.55, t-.15)
    n, k = int(w/2.5), int(h/3.3)
    for j in range(k):
        for i in range(n+1):
            cx = (math.floor((x0*0)/2.5)+i+.5)*2.5+x0
            if cx+.8 > x0+w: continue
            z = ZEM+j*3.3; a, b = F(0, .22); kutu(TAS, cx-.85, cx+.85, a, b, z+.52, z+.68); kutu(KAR, cx-.82, cx+.82, a, b, z+.68, z+.8); a, b = F(0, .14); kutu(TAS, cx-.82, cx+.82, a, b, z+2.72, z+2.95)
    if R() < .5:  # yangın merdiveni
        c = x0+w*.5+1.2
        for j in range(1, k):
            z = ZEM+j*3.3+.35; a, b = F(.1, 1.35); kutu(SAC, c-2.4, c+2.4, a, b, z, z+.06); kutu(KAR, c-2.3, c+2.3, a, b, z+.06, z+.14); a, b = F(1.28, 1.34); kutu(SAC, c-2.4, c+2.4, a, b, z+.95, z+1.0)
            for i in range(17): kutu(SAC, c-2.4+i*.3-.012, c-2.4+i*.3+.012, a, b, z, z+1)
            for i in range(11): a2, b2 = F(.6, .95); q = (i/11 if j % 2 else 1-i/11); kutu(SAC, c-1.4+q*2.6, c-1.15+q*2.6, a2, b2, z-3.3+i*.3+.1, z-3.3+i*.3+.14)
    if R() < .45:  # su deposu
        cx, cy = x0+w*ar(.3, .7), (y0+y1)/2; sil(AHS, cx, cy, t+2.4, 1.5, 3); sil(KAR, cx, cy, t+5.5, 1.62, .9, .1)
        for q in (-1, 1):
            for r in (-1, 1): kutu(SAC, cx+q*1.1-.08, cx+q*1.1+.08, cy+r*1.1-.08, cy+r*1.1+.08, t, t+2.4)
    for _ in range(2): cx, cy = x0+w*ar(.1, .9), ar(y0+1, y1-1); kutu(YAKIN[0], cx-.4, cx+.4, cy-.4, cy+.4, t, t+ar(1, 1.9)); kutu(KAR, cx-.45, cx+.45, cy-.45, cy+.45, t+1.9, t+2.03)
    if R() < .5:
        for i in range(int(w/.42)): a, b = F(.8, .87); kutu(NOK if i % 3 else NOK2, x0+i*.42, x0+i*.42+.075, a, b, t+.1-.12*math.sin(i*.8)**2, t+.18-.12*math.sin(i*.8)**2)
def sil(m, x, y, z, r, h, r2=None, n=16):
    r2 = r if r2 is None else r2; v, f, u = grup.setdefault(m.name, ([], [], [])); k = len(v)
    for zz, rr in ((z, r), (z+h, r2)): v += [(x+math.cos(i/n*6.2832)*rr, y+math.sin(i/n*6.2832)*rr, zz) for i in range(n)]
    for i in range(n): j = (i+1) % n; f.append((k+i, k+j, k+n+j, k+n+i)); u += [(0, 0)]*4
for yon, yo in ((1, 24), (-1, -22)):
    x = -95
    while x < 100: w = random.choice([5, 7.5, 7.5, 10]); yakin(x, w, yo+ar(0, .5)*yon, 13, random.choice([13.2, 16.5, 16.5, 19.8, 23.1]), yon, random.choice(YAKIN)); x += w+.05
for yon, yo in ((1, 46), (-1, -44), (1, 68), (-1, -66)):
    x = -170
    while x < 180: w = ar(9, 20); h = ar(20, 46); y0, y1 = (yo, yo+16) if yon > 0 else (yo-16, yo); kutu(random.choice(UZAK), x, x+w, y0, y1, ZEM, ZEM+h, random.randrange(99)*2.6); kutu(KARU, x-.2, x+w+.2, y0-.2, y1+.2, ZEM+h, ZEM+h+.5); x += w+ar(0, 2)
for i in range(430):
    a = R()*6.2832; d = 95+R()**.8*720; x, y = math.cos(a)*d, math.sin(a)*d*1.0; w, e = ar(16, 40), ar(16, 40); h = ar(32, 90)+(ar(60, 210) if R() < .33 else 0)*(1-.3*(d < 160)); m = random.choice(UZAK); o = random.randrange(99)*2.6; kutu(m, x-w/2, x+w/2, y-e/2, y+e/2, ZEM, ZEM+h, o); z = ZEM+h; kutu(KARU, x-w/2-.2, x+w/2+.2, y-e/2-.2, y+e/2+.2, z, z+.7)
    if h > 105:
        for q in (.72, .5, .3): hh = ar(9, 24); kutu(m, x-w/2*q, x+w/2*q, y-e/2*q, y+e/2*q, z, z+hh, o); z += hh
        kutu(TEPE, x-w*.17, x+w*.17, y-e*.17, y+e*.17, z, z+3); sil(SAC, x, y, z+3, .7, ar(14, 30), .1, 6); sil(KIR, x, y, z+22, .5, 1, .5, 6)
kutu(ASF, -400, 400, -6.5+1.5, 8.5+1.5, ZEM-.2, ZEM); kutu(KAR, -400, 400, 10, 24.5, ZEM-.2, ZEM+.18); kutu(KAR, -400, 400, -22.5, -5, ZEM-.2, ZEM+.18); kutu(KAR, -400, 400, -.4, .5, ZEM, ZEM+.03); kutu(KAR, -400, 400, 5.2, 5.6, ZEM, ZEM+.03); kutu(KAR, -900, 900, -900, 900, ZEM-1, ZEM-.4)
isiklar = []
for i in range(-7, 8):
    for y in (11.2, -6.2): x = i*13+(4 if y > 0 else -3); sil(SAC, x, y, ZEM, .09, 5.2, .06, 8); sil(LAM, x, y, ZEM+5.2, .2, .5, .28, 10); sil(KAR, x, y, ZEM+5.72, .36, .12, .1, 10); (isiklar.append((x, y, ZEM+5.0)) if abs(i) < 6 else None)
for i in range(-9, 10):  # sokak ağaçları
    for y in (12.6, -7.6):
        x = i*10.5+(1 if y > 0 else 6); b = ar(2.6, 3.8)
        for k in range(4): sil(YSL, x, y, ZEM+.5+k*b*.23, b*.31*(1-k*.21), b*.36, .03, 14)
        for k in range(130): f = R()**1.3; a = k*2.4; r = b*.3*(1-f)+.05; X, Y, Z = x+math.cos(a)*r, y+math.sin(a)*r, ZEM+.65+f*b*.95; kutu(NOK if k % 4 else NOK2, X-.03, X+.03, Y-.03, Y+.03, Z-.03, Z+.03)
for i in range(-14, 15):  # park etmiş arabalar
    for y in (9.0, -3.6):
        if R() < .3: continue
        x = i*6.1+ar(-.4, .4); m = random.choice([PIR, SAC, UZAK[0], ASF, TAS]); kutu(SAC if m in UZAK else m, x-2.1, x+2.1, y-.85, y+.85, ZEM+.35, ZEM+.95); kutu(SAC, x-1.15, x+1.1, y-.75, y+.75, ZEM+.95, ZEM+1.45); kutu(KAR, x-1.2, x+1.15, y-.8, y+.8, ZEM+1.45, ZEM+1.62); kutu(KAR, x-2.05, x-1.2, y-.8, y+.8, ZEM+.95, ZEM+1.05); kutu(KAR, x+1.2, x+2.05, y-.8, y+.8, ZEM+.95, ZEM+1.05)
for ad, (v, f, u) in grup.items():
    me = bpy.data.meshes.new(ad); me.from_pydata(v, [], f); l = me.uv_layers.new(name="UVMap"); l.data.foreach_set("uv", [q for p in u for q in p]); mt = bpy.data.materials[ad]; me.materials.append(mt); ob = bpy.data.objects.new(ad, me); sc.collection.objects.link(ob)
    try: mt.cycles.emission_sampling = "NONE"
    except Exception as h: print("sampling", h)
    ob.visible_diffuse = ad in ("kar", "tas", "asf")
for x, y, z in isiklar: d = bpy.data.lights.new("s", "POINT"); d.energy = 420; d.color = (1, .58, .27); d.shadow_soft_size = .25; o = bpy.data.objects.new("s", d); o.location = (x, y, z); sc.collection.objects.link(o)
d = bpy.data.lights.new("ay", "SUN"); d.energy = .35; d.color = (.55, .68, 1); d.angle = .02; o = bpy.data.objects.new("ay", d); o.rotation_euler = (math.radians(-48), math.radians(14), 0); sc.collection.objects.link(o)
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; t = w.node_tree; N, L = t.nodes.new, t.links.new; g = N("ShaderNodeTexCoord"); s = N("ShaderNodeSeparateXYZ"); L(g.outputs["Generated"], s.inputs[0]); r = N("ShaderNodeValToRGB"); e = r.color_ramp; e.elements[0].position = 0; e.elements[0].color = (.115, .085, .13, 1); e.elements[1].position = 1; e.elements[1].color = (.006, .011, .035, 1); q = e.elements.new(.22); q.color = (.035, .042, .10, 1); L(s.outputs[2], r.inputs[0])
yl = N("ShaderNodeTexVoronoi"); yl.inputs["Scale"].default_value = 150; L(g.outputs["Generated"], yl.inputs["Vector"]); ky = N("ShaderNodeMath"); ky.operation = "LESS_THAN"; ky.inputs[1].default_value = .035; L(yl.outputs["Distance"], ky.inputs[0]); ks = N("ShaderNodeMath"); ks.operation = "MULTIPLY"; L(ky.outputs[0], ks.inputs[0]); L(s.outputs[2], ks.inputs[1]); ad = N("ShaderNodeMix"); ad.data_type = "RGBA"; ad.blend_type = "ADD"; ad.inputs[0].default_value = 1; L(r.outputs[0], ad.inputs[6]); L(ks.outputs[0], ad.inputs[7]); L(ad.outputs[2], t.nodes["Background"].inputs[0]); t.nodes["Background"].inputs[1].default_value = 1
c = bpy.data.cameras.new("k"); c.type = "PANO"; c.clip_end = 3000
try: c.panorama_type = "EQUIRECTANGULAR"
except Exception: c.cycles.panorama_type = "EQUIRECTANGULAR"
o = bpy.data.objects.new("k", c); o.location = (2, 4.5, 1.6); o.rotation_euler = (math.pi/2, 0, 0); sc.collection.objects.link(o); sc.camera = o
sc.render.engine = "CYCLES"; y = sc.cycles; y.device = "CPU"; y.samples = ORN; y.use_denoising = True; y.max_bounces = 3; y.sample_clamp_indirect = 1; y.sample_clamp_direct = 6; y.use_light_tree = True; sc.render.threads_mode = "FIXED"; sc.render.threads = IS; sc.render.resolution_x = GEN; sc.render.resolution_y = GEN//2; sc.view_settings.view_transform = "Standard"; sc.view_settings.exposure = .55; sc.render.image_settings.file_format = "JPEG"; sc.render.image_settings.quality = 90; sc.render.filepath = C; bpy.ops.render.render(write_still=True); print("SEHIR BITTI", flush=True)
