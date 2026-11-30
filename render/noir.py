"""Noir: dark editorial product stills for the second Instagram series
(1080x1350). Built on lux.py's stage, but composed for type: the product sits
in the lower half, a soft halo on a back wall separates black cards from the
dark, and a camera-invisible reflector puts a gradient on metal faces so gold
reads gold and silver reads silver.

python3 render/noir.py --out DIR [--samples 96] [--res 1080x1350] [--only id,id] [--list]
"""
import math
import os
import sys

import bpy  # noqa: F401
from mathutils import Euler, Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lux as L  # noqa: E402
import scene as S  # noqa: E402

ALL = ["black", "silver", "gold", "wood", "wood-light", "pvc-black"]
CARD_H, CARD_T, CARD_W = L.CARD_H, L.CARD_T, L.CARD_W
METAL = ("silver", "gold")


def halo(center=(0, 3.0, 0.9), strength=1.0, warm=0.3, size=2.6):
    """Dark back wall with a soft pool of light behind the subject."""
    w = S.flat("Wall", 30, 12, 0.01, seg=1)
    w.location = (0, 3.6, 3)
    w.rotation_euler = (math.radians(90), 0, 0)
    m, _ = S.principled("WallM", **{"Base Color": (0.018, 0.017, 0.016, 1), "Roughness": 0.9})
    w.data.materials.append(m)
    sp = bpy.data.lights.new("Halo", "SPOT")
    sp.energy = 900 * strength
    sp.spot_size = math.radians(30)
    sp.spot_blend = 1.0
    sp.shadow_soft_size = 1.5
    sp.color = (1.0, 0.9 - 0.1 * warm, 0.78 - 0.18 * warm)
    o = bpy.data.objects.new("Halo", sp)
    bpy.context.collection.objects.link(o)
    o.location = (center[0], 0.2, center[2] + 0.4)
    o.rotation_euler = (Vector((center[0], 3.6, center[2])) - Vector(o.location)).to_track_quat("-Z", "Y").to_euler()
    o.visible_glossy = False


def reflector(loc=(0, -2.6, 1.5), size=(3.2, 1.1), strength=3.0, warm=0.2):
    """Soft source behind the camera, seen only in reflections."""
    p = L.emission_plane("Refl", size, loc, (0, 0, 0.3), strength, (1.0, 0.95 - 0.05 * warm, 0.88 - 0.1 * warm))
    p.visible_camera = False
    p.visible_diffuse = False
    return p


def lean(fin):
    def f():
        L.stage(warm=0.3, key=0.8, rim=1.6, strip=0.8)
        halo(strength=0.9 if fin in ("black", "pvc-black") else 0.6)
        reflector(strength=4.5 if fin in METAL else 1.2)
        L.make_card("C", fin, (0, 0, CARD_H / 2 * math.cos(math.radians(12)) + 0.003), (78, 0, -14))
        L.camera((0.12, -3.0, 0.55), (0, 0.05, 0.62), lens=70, fstop=2.8, focus=(0, 0, 0.27))
    return f


def float_(fin):
    def f():
        L.stage(warm=0.45, floor=False, key=0.8, rim=1.8, strip=1.4)
        halo(center=(0, 3.0, -0.2), strength=0.7)
        reflector(loc=(0, -2.8, 1.2), strength=4.0 if fin in METAL else 1.0)
        L.make_card("C", fin, (0, 0, -0.32), (72, -16, -22))
        L.camera((0, -3.4, 0.0), (0, 0, 0.02), lens=70, fstop=2.8, focus=(0, 0, -0.32))
    return f


def macro(fin, back=False):
    def f():
        L.stage(warm=0.4, key=1.1)
        reflector(loc=(0, -1.6, 1.6), strength=2.5 if fin in METAL else 0.6)
        c = L.lying("C", fin, (0, 0), 10, back=back)
        bpy.context.view_layer.update()
        if back:
            L.camera((0.1, -1.5, 2.2), (0.0, 0.1, 0.0), lens=70, fstop=6.3, focus=(0, 0, 0))
            return
        t = c.matrix_world @ Vector((-0.24, 0.14, 0.006))
        L.camera((t.x + 0.08, t.y - 0.8, t.z + 0.36), (t.x, t.y + 0.06, t.z), lens=100, fstop=3.2, focus=tuple(t))
    return f


def edge(fin):
    def f():
        L.stage(warm=0.5, key=0.6, rim=2.0, strip=1.3)
        reflector(loc=(0.4, -1.8, 1.0), strength=2.0 if fin in METAL else 0.5)
        c = L.lying("C", fin, (0, 0), -24)
        bpy.context.view_layer.update()
        t = c.matrix_world @ Vector((CARD_W / 2 - 0.12, -CARD_H / 2 + 0.1, 0))
        L.camera((t.x + 0.35, t.y - 0.75, 0.32), (t.x, t.y + 0.05, t.z + 0.04), lens=100, fstop=2.8, focus=tuple(t))
    return f


def fan():
    """All six finishes fanned out like a hand of cards."""
    def f():
        L.stage(warm=0.35, key=1.0, strip=0.5)
        halo(center=(0, 3.0, 0.4), strength=0.6)
        reflector(loc=(0, -1.8, 2.6), strength=2.5)
        order = ["wood-light", "wood", "pvc-black", "silver", "gold", "black"]
        px, py, r = 0.0, -0.42, 0.34
        for i, fin in enumerate(order):
            a = math.radians(-40 + i * 16)
            L.lying(f"F{i}", fin, (px - math.sin(a) * r, py + math.cos(a) * r), math.degrees(a) + 90, lift=i * (CARD_T + 0.0012))
        L.camera((0.0, -1.7, 2.1), (0.0, 0.05, 0.0), lens=55, fstop=6.3, focus=(0, -0.05, 0))
    return f


def stack():
    def f():
        L.stage(warm=0.35, strip=0.6)
        halo(center=(0, 3.0, 0.3), strength=0.6)
        reflector(loc=(0, -2.2, 1.8), strength=2.5)
        for i, fin in enumerate(ALL):
            L.lying(f"S{i}", fin, (-0.15 + i * 0.07, -0.1 + i * 0.055), 6 + i * 8, lift=i * (CARD_T + 0.001))
        L.camera((0.12, -2.3, 1.0), (0.05, 0.25, 0.25), lens=70, fstop=4.0, focus=(0.05, 0.05, 0))
    return f


def duo(a, b):
    def f():
        L.stage(warm=0.35, strip=0.6)
        halo(center=(0, 3.0, 0.3), strength=0.6)
        reflector(loc=(0, -2.0, 1.8), strength=3.0)
        L.lying("A", a, (-0.2, 0.12), -14)
        L.lying("B", b, (0.22, -0.18), 22, lift=CARD_T + 0.002, back=True)
        L.camera((0.12, -2.2, 0.95), (0.02, 0.25, 0.2), lens=70, fstop=3.5, focus=(0, 0, 0))
    return f


def tap(fin):
    def f():
        L.tap(fin, "profile")()
        halo(center=(0, 3.0, 0.9), strength=0.5)
        cam = bpy.context.scene.camera.data
        cam.lens = 30  # wider: the phone sits right of centre, copy goes left
        cam.shift_x = -0.12
        cam.shift_y = 0.1
        cam.dof.aperture_fstop = 9.0
    return f


SHOTS = {}
for fin in ALL:
    SHOTS[f"noir-lean-{fin}"] = lean(fin)
for fin in ["black", "silver", "gold", "wood", "wood-light"]:
    SHOTS[f"noir-float-{fin}"] = float_(fin)
for fin in ["black", "silver", "gold", "wood", "wood-light", "pvc-black"]:
    SHOTS[f"noir-macro-{fin}"] = macro(fin)
SHOTS["noir-back-silver"] = macro("silver", back=True)
SHOTS["noir-back-black"] = macro("black", back=True)
SHOTS["noir-back-gold"] = macro("gold", back=True)
for fin in ["gold", "black", "silver"]:
    SHOTS[f"noir-edge-{fin}"] = edge(fin)
SHOTS["noir-fan"] = fan()
SHOTS["noir-stack"] = stack()
SHOTS["noir-duo-black-gold"] = duo("black", "gold")
SHOTS["noir-duo-wood"] = duo("wood", "wood-light")
for fin in ["black", "gold", "wood"]:
    SHOTS[f"noir-tap-{fin}"] = tap(fin)
SHOTS["noir-ui-macro"] = L.ui_macro("profile")


def main():
    a = L.args()
    L.THEME = "dark"
    if a.list:
        print(" ".join(SHOTS))
        return
    ids = a.only.split(",") if a.only else list(SHOTS)
    w, h = (int(v) for v in a.res.split("x"))
    os.makedirs(a.out, exist_ok=True)
    for sid in ids:
        cut = bool(os.environ.get("CUTOUT"))
        out = os.path.join(a.out, f"{sid.replace('noir-', 'cut-') if cut else sid}.png")
        if os.environ.get("SKIP_EXISTING") and os.path.exists(out):
            continue
        SHOTS[sid]()
        sc = bpy.context.scene
        if cut:
            # Product alone on transparent film; floor only catches its shadow,
            # so the post can put type behind and in front of it.
            if "Wall" in bpy.data.objects:
                bpy.data.objects.remove(bpy.data.objects["Wall"])
            if "Floor" in bpy.data.objects:
                bpy.data.objects["Floor"].is_shadow_catcher = True
            sc.render.film_transparent = True
            sc.render.image_settings.color_mode = "RGBA"
        sc.render.resolution_x, sc.render.resolution_y = w, h
        sc.render.resolution_percentage = 100
        sc.cycles.samples = a.samples
        sc.cycles.use_adaptive_sampling = True
        sc.cycles.adaptive_threshold = 0.01
        sc.cycles.max_bounces = 8
        sc.render.image_settings.file_format = "PNG"
        sc.render.filepath = out
        bpy.ops.render.render(write_still=True)
        print("rendered", sid, flush=True)


if __name__ == "__main__":
    main()
