"""Portrait crop of the hero photo from private/visuals-src/website-photo-me.png -> public/photo.jpeg (840x1050)."""
from PIL import Image
im = Image.open('private/visuals-src/website-photo-me.png').convert('RGB')
H = im.height; W = round(H * 0.8)
cx = round(im.width * 0.505)
l = max(0, min(im.width - W, cx - W // 2))
out = im.crop((l, 0, l + W, H)).resize((840, 1050), Image.LANCZOS)
out.save('public/photo.jpeg', quality=88, optimize=True)
out.resize((420, 525)).save('qa-shots/cand/hero_crop.png')
print(out.size)
