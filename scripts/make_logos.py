"""Build extra logo files in public/logos/ (new files only).
Real marks: cropped from the owner's own documents (Grant Thornton from the LSS certificate, Symbiosis from the
SNAP score card) and from Wikimedia (ICMAI, IIM Indore). Own projects/clubs get simple generated wordmarks."""
import os
import pypdfium2 as pdfium
from PIL import Image
H = os.path.expanduser('~'); OUT = 'public/logos'

def trim(im, pad=6, white=245):
    g = im.convert('L').point(lambda v: 255 if v < white else 0)
    box = g.getbbox()
    if box:
        l, t, r, b = box
        im = im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad)))
    return im

# Grant Thornton: logo strip from the certificate (render at scale 3)
d = pdfium.PdfDocument(f'{H}/Desktop/Resume/Lean Six Sigma Green Belt Certification.pdf')
im = d[0].render(scale=3).to_pil().convert('RGB'); k = 3 / 1.4
gt = im.crop((int(190 * k), int(55 * k), int(575 * k), int(138 * k)))
trim(gt).save(f'{OUT}/grant-thornton.png')

# Symbiosis: crop the header logo from the SNAP score card original
sn = Image.open(f'{H}/Desktop/Snap ss original.png').convert('RGB').crop((140, 8, 516, 90))
sn = sn.resize((sn.width * 3, sn.height * 3), Image.LANCZOS)
trim(sn).save(f'{OUT}/symbiosis.png')

# ICMAI: crop emblem and name, flatten the lilac background to white
ic = Image.open('qa-shots/logos/icmai.jpg').convert('RGB').crop((30, 95, 450, 225))
bg = ic.getpixel((5, 5)) if False else (228, 226, 238)
px = ic.load()
for y in range(ic.height):
    for x in range(ic.width):
        r, g, b = px[x, y]
        if abs(r - bg[0]) < 22 and abs(g - bg[1]) < 22 and abs(b - bg[2]) < 22:
            px[x, y] = (255, 255, 255)
ic = ic.resize((ic.width * 2, ic.height * 2), Image.LANCZOS)
trim(ic).save(f'{OUT}/icmai.png')

# IIM Indore: emblem only (top part of the vertical lockup)
iim = Image.open('qa-shots/logos/iim-indore.png').convert('RGBA')
bgc = Image.new('RGBA', iim.size, (255, 255, 255, 255)); bgc.alpha_composite(iim)
trim(bgc.convert('RGB').crop((0, 0, 500, 505))).save(f'{OUT}/iim-indore.png')

def svg(name, body):
    open(f'{OUT}/{name}.svg', 'w', encoding='utf8').write(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 96" role="img">' + body + '</svg>')
F = 'font-family="Arial, Helvetica, sans-serif" font-weight="700"'
svg('fintrinsic', f'<polyline points="14,70 44,48 62,60 98,24" fill="none" stroke="#e50914" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="98" cy="24" r="7" fill="#e50914"/><text x="116" y="64" {F} font-size="44" fill="#111">Fin<tspan fill="#e50914">Trinsic</tspan></text>')
svg('cfa-buddy', f'<rect x="12" y="20" width="56" height="56" rx="12" fill="#12355b"/><path d="M26 49 l12 12 l22 -24" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><text x="82" y="64" {F} font-size="44" fill="#12355b">CFA <tspan fill="#e50914">Buddy</tspan></text>')
svg('aikyam', f'<circle cx="30" cy="48" r="14" fill="none" stroke="#12355b" stroke-width="6"/><circle cx="56" cy="48" r="14" fill="none" stroke="#e50914" stroke-width="6"/><text x="84" y="62" {F} font-size="42" fill="#111">AIKYAM</text><text x="86" y="82" font-family="Arial, Helvetica, sans-serif" font-size="14" letter-spacing="4" fill="#555">CLUB · SCMHRD</text>')
svg('dca-churu', f'<circle cx="46" cy="48" r="26" fill="#8c1c13"/><path d="M34 60 L58 36" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="62" r="6" fill="#fff"/><text x="86" y="46" {F} font-size="30" fill="#111">District Cricket</text><text x="86" y="76" {F} font-size="26" fill="#8c1c13">Association, Churu</text>')
for f in sorted(os.listdir(OUT)):
    if f in ('grant-thornton.png', 'symbiosis.png', 'icmai.png', 'iim-indore.png', 'fintrinsic.svg', 'cfa-buddy.svg', 'aikyam.svg', 'dca-churu.svg'):
        print(f, os.path.getsize(f'{OUT}/{f}'))
# contact sheet for review
names = ['grant-thornton.png', 'symbiosis.png', 'icmai.png', 'iim-indore.png']
sheet = Image.new('RGB', (1000, 520), 'white'); y = 10
for n in names:
    im = Image.open(f'{OUT}/{n}').convert('RGB'); im.thumbnail((460, 110)); sheet.paste(im, (10 if n in names[:2] else 520, 10 if n in names[:3:2] else 10)); 
sheet = Image.new('RGB', (1000, 260), 'white')
for i, n in enumerate(names):
    im = Image.open(f'{OUT}/{n}').convert('RGB'); im.thumbnail((470, 110)); sheet.paste(im, (10 + (i % 2) * 500, 10 + (i // 2) * 120))
sheet.save('qa-shots/logos/sheet.png')
