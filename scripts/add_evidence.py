"""Create masked web copies of three new evidence documents in public/evidence/ (new files only).
IDs are blacked out: Capital InvestUs certificate ID, Grant Thornton unique certification ID."""
import os
import pypdfium2 as pdfium
from PIL import Image, ImageDraw
H = os.path.expanduser('~')
OUT = 'public/evidence'

# Capital InvestUs internship certificate (source 1100-wide thumbnail coordinates)
im = Image.open(f'{H}/Downloads/Lakshya Jain_Intern Certificate.jpg').convert('RGB')
s = 1100 / im.width
im = im.resize((1100, round(im.height * s)))
ImageDraw.Draw(im).rectangle((938, 256, 1056, 278), fill=(0, 0, 0))  # value after "Certificate ID:"
im.save(f'{OUT}/intern.jpg', quality=85)

# IIM Rohtak article certificate: no IDs on it
im = Image.open(f'{H}/Downloads/IIM ROhtak article certificate.jpg').convert('RGB')
im = im.resize((1100, round(im.height * 1100 / im.width)))
im.save(f'{OUT}/iim.jpg', quality=85)

# Grant Thornton Lean Six Sigma (page 1 at scale 1.4 -> 1573 wide); mask the ID value, then downscale
d = pdfium.PdfDocument(f'{H}/Desktop/Resume/Lean Six Sigma Green Belt Certification.pdf')
im = d[0].render(scale=1.4).to_pil().convert('RGB')
ImageDraw.Draw(im).rectangle((440, 1014, 615, 1052), fill=(0, 0, 0))
im = im.resize((1100, round(im.height * 1100 / im.width)))
im.save(f'{OUT}/lss.jpg', quality=85)
for n in ('intern', 'iim', 'lss'):
    print(n, os.path.getsize(f'{OUT}/{n}.jpg'))
# previews for visual check
Image.open(f'{OUT}/intern.jpg').crop((500, 220, 1100, 300)).save('qa-shots/cand/intern_mask.png')
Image.open(f'{OUT}/lss.jpg').crop((0, 680, 700, 780)).save('qa-shots/cand/lss_mask.png')
