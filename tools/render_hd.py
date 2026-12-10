"""Draw every HD pose (plain, talking, blinking) to a zoomed PNG sheet and report grid mistakes.
usage: python tools/render_hd.py out.png [zoom] [look ...]   (needs Pillow)
"""
import os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hdtool

out = sys.argv[1]
Z = int(sys.argv[2]) if len(sys.argv) > 2 else 8
only = sys.argv[3:]
_, _, data = hdtool.load()


def clean(rows):
    return [r.replace('|', '') for r in rows]


def rgba(c):
    c = c.lstrip('#')
    return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4)) + (255,)


problems, tiles = [], []
for cid in data:
    if cid.startswith('_') or (only and cid not in only):
        continue
    look = hdtool.resolve(data, cid)
    colors, parts = look['colors'], look['parts']
    for name, part in parts.items():
        rows = clean(part['rows'])
        for i, r in enumerate(rows):
            if len(r) != len(rows[0]):
                problems.append(f'{cid}.{name} row {i}: {len(r)} wide, expected {len(rows[0])}')
            for ch in set(r) - set(colors) - {'.'}:
                problems.append(f'{cid}.{name} row {i}: no colour for {ch!r}')
    for pose, spec in look['poses'].items():
        W, H = spec['size']
        for variant in ('', 'talk', 'blink'):
            img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
            col = {**colors, **(look.get(variant, {}) if variant else {})}
            for L in spec['layers']:
                part = parts.get(L['part'])
                if not part:
                    continue
                rows = clean(part['rows'])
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
            tiles.append((f'{cid[:4]} {pose} {variant}'.strip(), img))

for p in problems:
    print('PROBLEM', p)
cols = 6
cw = max(t.width for _, t in tiles) * Z + 12
ch = max(t.height for _, t in tiles) * Z + 26
sheet = Image.new('RGBA', (cols * cw, -(-len(tiles) // cols) * ch), (46, 37, 64, 255))
d = ImageDraw.Draw(sheet)
for i, (name, t) in enumerate(tiles):
    x, y = (i % cols) * cw, (i // cols) * ch
    sheet.alpha_composite(t.resize((t.width * Z, t.height * Z), Image.NEAREST), (x + 6, y + 6))
    d.text((x + 6, y + ch - 14), name, fill=(240, 230, 210, 255))
sheet.save(out)
print('saved', out, sheet.size, len(tiles), 'tiles')
