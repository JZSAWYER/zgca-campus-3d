"""Re-render the web plates from the packed Blender 4.5 scene, in background mode."""
from pathlib import Path
import math
import sys
import bpy
from mathutils import Vector

# Three.js positions in metres, target width and sample ceiling.
VIEWS = {
    'bars': ((127.5, 1.62, -78.54), 4608, 15),
    'pingpong': ((105, 1.61, -73.52), 4608, 15),
    'terrace': ((153.1, -2.98, -74.96), 4608, 15),
    'tims': ((-7.41, -3.54, -54.39), 4608, 21),
    'harbor': ((-33.25, -3.54, -52.79), 4608, 21),
    'landing': ((58.66, 11.02, -54.36), 4608, 15),
    'ride': ((51.1, 11.02, -45.715), 4608, 15),
    'grand': ((22.4, 1.7, -55.75), 4608, 15),
    'teastairs': ((48.242, 1.7, 28.307), 4608, 15),
    'teacorner': ((91.947, 1.76, 28.548), 4608, 15),
    'lift': ((92.181, 1.765, 15.53), 5120, 21),
    'dining': ((-25.53, -3.54, -43.37), 4608, 21),
    'library': ((15.13, -3.54, -58.13), 4608, 21),
    'pool':   ((182.657, -2.94, -80.711), 4608, 22),
    'tearoom': ((86.16, 1.78, 15.661), 4608, 21),
    'lecture': ((2.815, 1.67, -94.778), 4608, 23),
    'studio': ((12.185, 1.67, -88.032), 4608, 22),
    'c52':    ((-17.14, 1.65, 5.45), 4608, 14),
    'court': ((-2.19, -3.54, -50.91), 5120, 15),
    'shops': ((151.28, 1.93, -68), 4608, 15),
    'police': ((-16.73, -3.54, -57.79), 4608, 15),
    'tea': ((102.337, 1.76, 20.213), 5120, 21),
    'entry':  ((4.8, 1.55, 18.45), 7168, 22),
    'square': ((9, 1.88, 24.75), 5632, 16),
    'bridge': ((-9.25, 1.7, -54.6), 5120, 15),
    'flags':  ((5.1, 8.1, 13.27), 5632, 16),
    'c2':     ((79, 12.3, -65), 5120, 14),
    'd3':     ((-288.37, 1.72, -145.08), 5120, 14),
    'd5':     ((-359.52, 1.72, -59.89), 5632, 17),
    'skywalk': ((85.9, 11.03, -29.6), 5632, 17),
    'dwalk': ((-228.28, 11.02, -149.08), 5120, 14),
    'mallwalk': ((205.4, 11.02, 85.6), 5632, 17),
    'stores': ((246.5, 11.02, 116.7), 5632, 16),
    'joy':    ((510, 2.2, 113), 5632, 16)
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
