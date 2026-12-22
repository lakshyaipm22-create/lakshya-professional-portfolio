from PIL import Image, ImageFilter
im = Image.open('private/cutout-raw.png').convert('RGBA')
top, bot = 79, 1086
h = bot - top; w = round(h * 789 / 1150)
cx = (401 + 1060) // 2
l = cx - w // 2
c = im.crop((l, top, l + w, bot))
c = c.resize((w * 2, h * 2), Image.LANCZOS)
r, g, b, a = c.split()
rgb = Image.merge('RGB', (r, g, b)).filter(ImageFilter.UnsharpMask(radius=2, percent=70, threshold=2))
a = a.filter(ImageFilter.GaussianBlur(0.6))
Image.merge('RGBA', (*rgb.split(), a)).save('public/photo-cutout.webp', quality=92, method=6)
print(c.size)
