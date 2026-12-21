import os
import pypdfium2 as pdfium
OUT = 'qa-shots/cand'; os.makedirs(OUT, exist_ok=True)
R = os.path.expanduser('~/Desktop/Resume')
d = pdfium.PdfDocument(f'{R}/Lean Six Sigma Green Belt Certification.pdf')
print(len(d))
d[0].render(scale=1.4).to_pil().convert('RGB').save(f'{OUT}/lss.png')
