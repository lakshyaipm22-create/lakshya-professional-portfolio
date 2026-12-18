"""Convert originals in private/visuals-src/ (not published) to web-sized WebP in public/visuals/web/.
Usage: python scripts/process_visuals.py"""
import os
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), '..')
SRC = os.path.join(ROOT, 'private', 'visuals-src')
OUT = os.path.join(ROOT, 'public', 'visuals', 'web')
os.makedirs(OUT, exist_ok=True)
# name -> (crop box as fractions l,t,r,b, max width)
JOBS = {
    'season1-keyart.png': ((0, 0, 1, 1), 720),
    'season2-keyart.png': ((0, 0, 1, 1), 720),
    'iift-study.png': ((0, 0, 1, 1), 1200),
    'iift-campus-walk.png': ((0.14, 0, 1, 1), 1200),  # trims a stray arm at the left edge
}
for name, (box, maxw) in JOBS.items():
    p = os.path.join(SRC, name)
    if not os.path.exists(p):
        print('missing', name); continue
    im = Image.open(p).convert('RGB')
    w, h = im.size
    im = im.crop((int(box[0] * w), int(box[1] * h), int(box[2] * w), int(box[3] * h)))
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    out = os.path.join(OUT, os.path.splitext(name)[0] + '.webp')
    im.save(out, 'WEBP', quality=82, method=6)
    print(name, im.size, os.path.getsize(out) // 1024, 'KB')

