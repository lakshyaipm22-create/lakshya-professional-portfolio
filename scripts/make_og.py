from PIL import Image, ImageDraw, ImageFont, ImageFilter
W, H = 1200, 630
bg = Image.new('RGB', (W, H), (11, 11, 12))
d = ImageDraw.Draw(bg)
glow = Image.new('RGB', (W, H), (0, 0, 0)); g = ImageDraw.Draw(glow)
g.ellipse((600, -80, 1300, 640), fill=(105, 6, 12)); glow = glow.filter(ImageFilter.GaussianBlur(120))
bg = Image.blend(bg, Image.eval(glow, lambda v: v), 0.0)
from PIL import ImageChops
bg = ImageChops.add(bg, glow)
d = ImageDraw.Draw(bg)
F = 'C:/Windows/Fonts/'
imp = lambda s: ImageFont.truetype(F + 'impact.ttf', s)
bold = lambda s: ImageFont.truetype(F + 'arialbd.ttf', s)
reg = lambda s: ImageFont.truetype(F + 'arial.ttf', s)
d.text((64, 52), 'JAINFLIX', font=imp(34), fill=(229, 9, 20))
d.text((64, 128), 'LAKSHYA', font=imp(150), fill=(244, 244, 245))
d.text((64, 268), 'JAIN', font=imp(150), fill=(229, 9, 20))
d.text((68, 440), 'Finance  |  Investment Banking  |  Strategy  |  Analytics', font=bold(26), fill=(244, 244, 245))
d.text((68, 482), 'MBA (Finance), SCMHRD Pune  ·  BBA (Business Analytics), IIFT', font=reg(23), fill=(166, 166, 173))
x = 68
for v, l in [('CFA I', 'passed'), ('\u20b9100 Cr+', '3 PE mandates'), ('120+', 'investors screened')]:
    d.rounded_rectangle((x, 536, x + 214, 604), 12, fill=(23, 23, 26), outline=(42, 42, 47))
    d.text((x + 16, 540), v, font=(bold(32) if '\u20b9' in v else imp(34)), fill=(244, 244, 245)); d.text((x + 16, 582), l, font=reg(17), fill=(166, 166, 173)); x += 230
p = Image.open('public/photo-cutout.webp').convert('RGBA')
h = 600; w = round(p.width * h / p.height); p = p.resize((w, h), Image.LANCZOS)
bg.paste(p, (W - w - 40, H - h), p)
bg.save('public/og.png', optimize=True)
print(bg.size)
