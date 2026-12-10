"""Draw the key poses of chosen looks side by side, one row per look, and report grid mistakes.
usage: python tools/preview_hd.py out.png [zoom] id ...   (needs Pillow)
"""
import os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hdtool

out, Z, ids = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
_, _, data = hdtool.load()
POSES = [('frontStand', ''), ('frontStand', 'talk'), ('sitFront', 'blink'), ('sitFrontTalk', 'talk'), ('sideStand', ''), ('sideWalk', ''), ('sitSide', '')]


def rgba(c):
    c = c.lstrip('#')
    return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4)) + (255,)


def draw(look, pose, variant):
    spec = look['poses'][pose]
    W, H = spec['size']
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    col = {**look['colors'], **(look.get(variant, {}) if variant else {})}
    for L in spec['layers']:
        part = look['parts'].get(L['part'])
        if not part:
            continue
        rows = [r.replace('|', '') for r in part['rows']]
        if 'rows' in L:
            rows = rows[:L['rows']]
        if L.get('mirror'):
            rows = [r[::-1] for r in rows]
        ox = L['at'][0] + part.get('off', [0, 0])[0]
        oy = L['at'][1] + part.get('off', [0, 0])[1]
        for y, r in enumerate(rows):
            for x, ch in enumerate(r):
                if ch in col and 0 <= ox + x < W and 0 <= oy + y < H:
                    img.putpixel((ox + x, oy + y), rgba(col[ch]))
    return img


cw, ch = 28, 42
sheet = Image.new('RGBA', (cw * len(POSES) * Z, ch * len(ids) * Z), (46, 37, 64, 255))
for j, cid in enumerate(ids):
    look = hdtool.resolve(data, cid)
    for name, part in look['parts'].items():
        rows = [r.replace('|', '') for r in part['rows']]
        for i, r in enumerate(rows):
            if len(r) != len(rows[0]):
                print('PROBLEM', cid, name, 'row', i, len(r), 'wide, expected', len(rows[0]))
            for c in set(r) - set(look['colors']) - {'.'}:
                print('PROBLEM', cid, name, 'row', i, 'no colour', c)
    for i, (pose, var) in enumerate(POSES):
        img = draw(look, pose, var).resize((0, 0) if False else (look['poses'][pose]['size'][0] * Z, look['poses'][pose]['size'][1] * Z), Image.NEAREST)
        sheet.alpha_composite(img, (i * cw * Z + 2 * Z, j * ch * Z + (ch - look['poses'][pose]['size'][1] - 2) * Z))
sheet.save(out)
print('saved', out, sheet.size)
