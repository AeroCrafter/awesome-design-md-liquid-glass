"""Render the split 'a' in Blender 5.1. Run in background mode, in a separate process."""

import sys
from math import asin, cos, pi, radians, sin
from pathlib import Path

import bpy
from mathutils import Vector


def aim(obj, target):
    obj.rotation_euler = (
        (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()
    )


def material(name, color, metal=0, rough=0.4, transmit=0):
    mat = bpy.data.materials.new(name)
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    for prop, value in [
        ("Base Color", (*color, 1)),
        ("Roughness", rough),
        ("Metallic", metal),
        ("Transmission Weight", transmit),
        ("IOR", 1.49),
    ]:
        bsdf.inputs[prop].default_value = value
    return mat


def arc(r, start, end, center=(0, 0), steps=120):
    return [
        (center[0] + r * cos(t), center[1] + r * sin(t))
        for t in (start + (end - start) * i / steps for i in range(steps + 1))
    ]


def make_piece(name, top, height, mat):
    # Concentric profiles keep the bevel continuous at the narrow diagonal cut.
    def path(d):
        radius, inner, half, notch = 1.6 - d, 0.72 + d, 0.12 + d, 0.22 - d
        angle = radians(38)
        b, c = asin(half / radius), asin(half / inner)
        if top:
            return arc(radius, angle + b, pi + angle - b, steps=160) + arc(
                inner, pi + angle - c, angle + c, steps=88
            )
        return (
            arc(radius, pi + angle + b, pi * 1.5, steps=65)
            + arc(notch, -pi / 2, 0, (1.38, -1.38), steps=25)
            + arc(radius, 0, angle - b, steps=65)
            + arc(inner, angle - c, angle - pi + c, steps=90)
        )

    bevel = 0.092
    ring = arc(bevel, pi, pi * 1.5, (bevel, bevel), steps=12)
    layers = list(reversed(ring)) + [(d, height - z) for d, z in ring]
    coords = [(x, y, z + 0.002) for d, z in layers for x, y in path(d)]
    n = len(path(0))
    faces = [tuple(reversed(range(n))), tuple(range(len(coords) - n, len(coords)))]
    for base in range(0, len(coords) - n, n):
        for i in range(n):
            j = (i + 1) % n
            faces.append((base + i, base + j, base + j + n, base + i + n))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(coords, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    mesh.materials.append(mat)
    for f in mesh.polygons:
        f.use_smooth = True
    edge = obj.modifiers.new("Edge polish", "EDGE_SPLIT")
    edge.split_angle = radians(37)


def shadow(mat):
    # Approximate light transmitted onto the paper without solving caustics.
    nodes = mat.node_tree.nodes
    link = mat.node_tree.links.new
    transparent = nodes.new("ShaderNodeBsdfTransparent")
    transparent.inputs[0].default_value = (0.36, 0.42, 0.45, 1)
    mix = nodes.new("ShaderNodeMixShader")
    link(nodes.new("ShaderNodeLightPath").outputs["Is Shadow Ray"], mix.inputs[0])
    link(nodes.get("Principled BSDF").outputs[0], mix.inputs[1])
    link(transparent.outputs[0], mix.inputs[2])
    link(mix.outputs[0], nodes.get("Material Output").inputs[0])


def flutes(mat):
    nodes = mat.node_tree.nodes
    link = mat.node_tree.links.new
    wave = nodes.new("ShaderNodeTexWave")
    wave.inputs["Scale"].default_value = 7.75
    link(nodes.new("ShaderNodeTexCoord").outputs["Object"], wave.inputs[0])
    bump = nodes.new("ShaderNodeBump")
    bump.inputs["Distance"].default_value = 0.024
    link(wave.outputs[0], bump.inputs["Height"])
    link(bump.outputs[0], nodes.get("Principled BSDF").inputs["Normal"])


def light(position, width, length, power, color=(1, 1, 1)):
    bpy.ops.object.light_add(type="AREA", location=position)
    lamp = bpy.context.object
    lamp.data.shape = "RECTANGLE"
    lamp.data.energy = power
    lamp.data.size = width
    lamp.data.size_y = length
    lamp.data.color = color
    aim(lamp, (0, 0, 0.2))


def card(x, y, z, w, h, color):
    bpy.ops.mesh.primitive_plane_add(size=2, location=(x, y, z))
    p = bpy.context.object
    p.scale = (w / 2, h / 2, 1)
    aim(p, (0, 0, z))
    p.visible_camera = False
    p.visible_shadow = False
    p.data.materials.append(material("Flag", color))


if not bpy.app.background or "--" not in sys.argv:
    raise SystemExit(
        "blender --background --factory-startup --python examples/render.py -- glass.webp 1600 64"
    )
out, size, quality = sys.argv[sys.argv.index("--") + 1 :]
target = Path(out).resolve()
if target.suffix.lower() != ".webp" or target.exists():
    raise SystemExit("Supply a new .webp output path")
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = int(quality)
scene.cycles.max_bounces = 16
scene.cycles.transmission_bounces = 14
scene.cycles.glossy_bounces = 9
scene.cycles.use_denoising = True
scene.cycles.sample_clamp_indirect = 6
scene.cycles.blur_glossy = 0.3
scene.render.resolution_x = scene.render.resolution_y = int(size)
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.quality = 94
scene.render.filepath = str(target)
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Very High Contrast"
scene.world = bpy.data.worlds.new("Studio")
scene.world.color = (0.30, 0.33, 0.39)
glass = material("Optical glass", (0.71, 0.875, 0.929), 0.02, 0.054, 1)
clear = material("Pale glass", (0.92, 0.97, 1), 0.01, 0.045, 1)
shadow(glass)
shadow(clear)
flutes(clear)
make_piece("Crown", True, 0.69, clear)
make_piece("Bowl", False, 0.58, glass)
bpy.ops.mesh.primitive_plane_add(size=120, location=(0, 0, 0))
ground = bpy.context.object
ground.data.materials.append(material("Paper", (0.86, 0.875, 0.9), 0, 0.55))
light((-4, 3, 6), 1.4, 0.55, 940)
light((3, 4, 2), 0.4, 5, 170, (0.85, 0.94, 1))
light((-3, -4, 3), 1, 4, 90)
card(-3.4, 1.4, 1, 4, 2, (0.006, 0.008, 0.01))
card(3, -4, 1, 3, 2, (0.012, 0.018, 0.02))
card(0.4, 5, 1, 4, 1.6, (0.03, 0.06, 0.07))
card(5.5, 0.5, 0.8, 2, 2, (0.18, 0.31, 0.32))
light((3, -2, 6), 0.45, 6, 155, (1, 0.97, 0.94))
card(0, -4, 0.9, 3, 1.8, (0.025, 0.04, 0.046))
card(5, 1.4, 2, 5, 2, (0.009, 0.01, 0.011))

bpy.ops.object.camera_add(location=(0.44, -5.1, 10.5))
cam = bpy.context.object
cam.data.type = "ORTHO"
cam.data.ortho_scale = 5.3
aim(cam, (0.05, -0.1, 0.3))
scene.camera = cam
bpy.ops.render.render(write_still=True)
