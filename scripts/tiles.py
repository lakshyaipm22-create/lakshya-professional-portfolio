"""Viewport tiles per home section. python scripts/tiles.py <1440|390>"""
import os, sys
from playwright.sync_api import sync_playwright
w = sys.argv[1] if len(sys.argv) > 1 else '1440'
vp = (1440, 900) if w == '1440' else (390, 844)
OUT = os.path.join(os.path.dirname(__file__), '..', 'qa-shots', 'tiles'); os.makedirs(OUT, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge')
    ctx = b.new_context(viewport={'width': vp[0], 'height': vp[1]}, has_touch=w == '390')
    ctx.add_init_script("localStorage.setItem('lj-profile','ib');sessionStorage.setItem('lj-gate','1')")
    pg = ctx.new_page(); pg.goto('http://localhost:4173/'); pg.wait_for_timeout(1500)
    ids = pg.evaluate("[...document.querySelectorAll('main section[id], section[id]')].map(s=>s.id)")
    print(ids)
    for i in ids:
        pg.evaluate(f"document.getElementById('{i}').scrollIntoView()"); pg.wait_for_timeout(900)
        pg.screenshot(path=f'{OUT}/{w}-{i}.png')
    b.close()
