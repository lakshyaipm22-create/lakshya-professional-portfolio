"""Generate public/Lakshya_Jain_CV.pdf (from the #/cv route) and public/og.png (1200x630 share card).
Requires the site to be served (npm run build && npm run preview) and Python Playwright with Edge/Chrome."""
import os, sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4173/'
PUB = os.path.join(os.path.dirname(__file__), '..', 'public')

OG = """<html><body style="margin:0;width:1200px;height:630px;background:#0b0b0c;color:#f4f4f5;font-family:Arial,sans-serif;position:relative;overflow:hidden">
<div style="position:absolute;right:-120px;top:-120px;width:560px;height:560px;border-radius:50%;background:#e5091466;filter:blur(110px)"></div>
<div style="position:absolute;left:70px;top:90px;color:#ff3b45;letter-spacing:6px;font-size:22px;font-weight:700">MBA FINANCE · SCMHRD PUNE</div>
<div style="position:absolute;left:66px;top:130px;font-size:190px;line-height:.9;font-weight:900;letter-spacing:-4px;font-family:'Arial Narrow',Impact,Arial">LAKSHYA<br><span style="color:#e50914">JAIN</span></div>
<div style="position:absolute;left:70px;bottom:84px;font-size:30px;font-weight:700">Finance | Investment Banking | Strategy | Analytics</div>
<div style="position:absolute;left:70px;bottom:36px;font-size:22px;color:#a6a6ad">3 PE mandates · 120+ investors screened · CFA Level I</div>
</body></html>"""

with sync_playwright() as p:
    b = p.chromium.launch(channel=os.environ.get('PW_CHANNEL', 'msedge'))
    pg = b.new_page()
    pg.goto(BASE + '#/cv'); pg.wait_for_selector('.cv')
    pg.pdf(path=os.path.join(PUB, 'Lakshya_Jain_CV.pdf'), format='A4', margin={'top': '12mm', 'bottom': '12mm', 'left': '12mm', 'right': '12mm'}, print_background=True)
    pg2 = b.new_page(viewport={'width': 1200, 'height': 630}); pg2.set_content(OG)
    pg2.screenshot(path=os.path.join(PUB, 'og.png'))
    b.close()
print('assets written')
