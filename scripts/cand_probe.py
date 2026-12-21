"""Rebuild snap.jpg and cfa.jpg from the user's original screenshots with IDs masked."""
import os
from PIL import Image, ImageDraw
D = os.path.expanduser('~/Desktop')
# SNAP: mask the SNAP ID value and the barcode (it encodes the ID)
im = Image.open(f'{D}/Snap ss original.png').convert('RGB')
dr = ImageDraw.Draw(im)
dr.rectangle((196, 176, 300, 198), fill=(0, 0, 0))
dr.rectangle((474, 104, 620, 152), fill=(0, 0, 0))
im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
im.save('public/evidence/snap.jpg', quality=88)
# CFA: mask the CFA Institute ID value and the exact score digits
im = Image.open(f'{D}/CFA result ss original.png').convert('RGB')
dr = ImageDraw.Draw(im)
dr.rectangle((191, 219, 285, 240), fill=(0, 0, 0))
dr.rectangle((140, 307, 182, 328), fill=(0, 0, 0))
im = im.crop((8, 0, im.width, 780)).resize((1100, round(780 * 1100 / (im.width - 8))), Image.LANCZOS)
im.save('public/evidence/cfa.jpg', quality=88)
Image.open('public/evidence/snap.jpg').save('qa-shots/cand/snap_m.png')
Image.open('public/evidence/cfa.jpg').crop((0, 0, 1100, 330)).save('qa-shots/cand/cfa_m.png')
