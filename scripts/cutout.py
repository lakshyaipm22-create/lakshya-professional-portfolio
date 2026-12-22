"""Remove the wall from the hero photo: private/visuals-src/website-photo-me.png -> private/cutout-raw.png (RGBA)."""
from PIL import Image
from rembg import remove, new_session
im = Image.open('private/visuals-src/website-photo-me.png').convert('RGB')
s = new_session('isnet-general-use')
out = remove(im, session=s, alpha_matting=True, alpha_matting_foreground_threshold=240, alpha_matting_background_threshold=15, alpha_matting_erode_size=8)
out.save('private/cutout-raw.png')
bg = Image.new('RGBA', out.size, (12, 12, 14, 255)); bg.alpha_composite(out)
bg.convert('RGB').resize((724, 543)).save('qa-shots/cand/cutout_check.png')
print(out.size, out.getbbox())
