"""Re-render the web plates from the packed Blender 4.5 scene, in background mode."""
from pathlib import Path
import math
import sys
import bpy
from mathutils import Vector

# Three.js positions in metres, target width and sample ceiling.
VIEWS = {
    'd3hall': ((-298.264, 1.75, -190.173), 5120, 24),
    'd5hall': ((-309.314, 1.74, -102.012), 5120, 24),
    'hall5301': ((57.14, 11.02, -22.95), 5120, 24),
    'joycourt': ((309.5, -3.58, 131.55), 4608, 21),
    'assembly': ((7.782, 11.02, -86.41), 4608, 21),
    'lounge': ((-38.103, 1.7, -79.048), 4608, 21),
    'posters': ((-40.571, 1.7, -85.368), 4608, 21),
    'meetup': ((-71.624, 1.7, -87.743), 4608, 21),
    'd5stage': ((-310.3, -3.08, -101.16), 4608, 21),
    'd5water': ((-401.372, 1.66, -19.127), 4608, 21),
    'd5court': ((-355.23, -3.08, -141.89), 4608, 21),
    'bikes': ((294.02, 1.7, 184.36), 4608, 21),
    'joystair': ((300.95, -0.06, 121.33), 4608, 21),
    'quanhui': ((40.286, 1.67, -66.441), 4608, 21),
    'bars': ((77.77, 1.61, -90.75), 4608, 15),
    'pingpong': ((106.55, 1.67, -74.9), 4608, 15),
    'terrace': ((153.1, -2.98, -74.96), 4608, 15),
    'tims': ((-6.72, -3.54, -52.52), 4608, 21),
    'harbor': ((23.72, -3.54, -58.05), 4608, 21),
    'landing': ((59.94, 11.02, -67.33), 4608, 15),
    'ride': ((51.85, 11.02, -53.59), 4608, 15),
    'grand': ((27.77, 1.7, -45.99), 4608, 15),
    'teastairs': ((48.242, 1.7, 28.307), 4608, 15),
    'teacorner': ((91.947, 1.76, 28.548), 4608, 15),
    'lift': ((92.181, 1.765, 15.53), 5120, 21),
    'dining': ((-30.65, -3.54, -40.36), 4608, 21),
    'library': ((-44.57, -3.54, -62.88), 4608, 21),
    'pool': ((187.356, -2.94, -79.663), 4608, 22),
    'tearoom': ((86.16, 1.78, 15.661), 4608, 21),
    'lecture': ((2.815, 1.67, -94.778), 4608, 23),
    'studio': ((12.185, 1.67, -88.032), 4608, 22),
    'c52': ((-17.14, 1.65, 5.45), 4608, 14),
    'court': ((7.75, -3.54, -45.51), 5120, 15),
    'shops': ((143.04, 1.96, -74.55), 4608, 15),
    'police': ((5.23, -3.54, -65.87), 4608, 15),
    'tea': ((102.337, 1.76, 20.213), 5120, 21),
    'entry': ((4.8, 1.55, 18.45), 7168, 22),
    'square': ((9.0, 1.88, 24.75), 5632, 16),
    'bridge': ((-3.47, 1.7, -39.88), 5120, 15),
    'flags': ((5.1, 8.1, 13.27), 5632, 16),
    'c2': ((79, 12.3, -65), 5120, 14),
    'd3': ((-288.37, 1.72, -145.08), 5120, 14),
    'd5': ((-359.52, 1.72, -59.89), 5632, 17),
    'skywalk': ((85.9, 11.03, -29.6), 5632, 17),
    'dwalk': ((-228.28, 11.02, -149.08), 5120, 14),
    'mallwalk': ((205.4, 11.02, 85.6), 5632, 17),
    'stores': ((246.5, 11.02, 116.7), 5632, 16),
    'joy': ((484.3, 1.76, 107.8), 5632, 16),
}

LIVE_CLOTH = ('entry', 'square', 'flags', 'bridge')

def cameras(scene):
    group = bpy.data.collections.get('360°')
    if group is None:
        group = bpy.data.collections.new('360°')
        scene.collection.children.link(group)
    for key, ((x,y,z), _, _) in VIEWS.items():
        name = '360 ' + key
        obj = bpy.data.objects.get(name)
        if obj is None:
            obj = bpy.data.objects.new(name,bpy.data.cameras.new(name))
            group.objects.link(obj)
            obj.location = Vector((x,-z,y))
            obj.rotation_euler = (math.pi/2,0,0)
            obj.data.clip_end = 2500
            obj.data.clip_start = .042
            obj.data.type = 'PANO'
            obj.data.panorama_type = 'EQUIRECTANGULAR'
            obj.data.display_size = .5

def render(keys, path):
    if not bpy.app.background:
        raise RuntimeError('Use Blender background mode to preserve scene settings')
    scene = bpy.context.scene
    if not all('Flag '+str(i) in scene.objects for i in (1,2,3)):
        raise RuntimeError('Open ZGCA-Campus.blend first')
    cameras(scene)
    scene.frame_set(1)
    scene.render.engine = 'CYCLES'
    scene.cycles.use_denoising = True
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_min_samples = 4
    scene.cycles.adaptive_threshold = .055
    scene.cycles.max_bounces = 5
    scene.cycles.transparent_max_bounces = 14
    scene.cycles.diffuse_bounces = 2
    scene.cycles.glossy_bounces = 3
    scene.render.resolution_percentage = 100
    scene.render.use_stamp = False
    scene.render.image_settings.file_format = 'JPEG'
    scene.render.image_settings.color_mode = 'RGB'
    for key in keys:
        _, width, samples = VIEWS[key]
        scene.camera = bpy.data.objects['360 '+key]
        scene.render.resolution_x = width
        scene.render.resolution_y = width // 2
        scene.cycles.samples = samples
        scene.render.image_settings.quality = 96 if key in ('entry','joy') else 94
        for i in (1,2,3):
            bpy.data.objects['Flag '+str(i)].hide_render = key in LIVE_CLOTH
        scene.render.filepath = str(path / (key+'.jpg'))
        bpy.ops.render.render(write_still=True)
        strip_comments(Path(scene.render.filepath))

def strip_comments(file):
    # Omit Blender's JPEG comments with build path, time and camera info.
    data = file.read_bytes()
    parts = [data[:2]]
    i = 2
    while i < len(data) and data[i] == 255 and data[i+1] != 218:
        end = i + 2 + int.from_bytes(data[i+2:i+4], 'big')
        if data[i+1] != 254:
            parts.append(data[i:end])
        i = end
    if data[i:i+2] != bytes([255,218]):
        raise ValueError('Unexpected JPEG structure')
    file.write_bytes(b''.join(parts)+data[i:])

if __name__=='__main__':
    args = sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
    render(args or list(VIEWS),Path(__file__).resolve().parents[1]/'media')
