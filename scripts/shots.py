import os, sys
from playwright.sync_api import sync_playwright
BASE = 'http://localhost:4173/'
OUT = os.path.join(os.path.dirname(__file__), '..', 'qa-shots')
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge')
    for name, vp in {'d': (1440, 900), 'm': (390, 844)}.items():
        pg = b.new_page(viewport={'width': vp[0], 'height': vp[1]})
        errs = []
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        pg.goto(BASE + '#/p/ib-internship'); pg.wait_for_selector('.case h1'); pg.wait_for_timeout(800)
        n = pg.locator('.fig').count(); print(name, 'figs on quest page:', n)
        pg.screenshot(path=f'{OUT}/v-{name}-quest-top.png')
        for sel in ['#s-method', '#s-outcomes']:
            pg.evaluate(f"document.querySelector('{sel}').scrollIntoView()"); pg.wait_for_timeout(700)
            pg.screenshot(path=f'{OUT}/v-{name}-quest{sel[1:]}.png')
        pg.goto(BASE); pg.wait_for_selector('.gate-card'); pg.click('text=Skip to the default view'); pg.wait_for_timeout(700)
        for sec in ['beyond', 'contact']:
            pg.evaluate(f"document.getElementById('{sec}').scrollIntoView()"); pg.wait_for_timeout(800)
            pg.screenshot(path=f'{OUT}/v-{name}-{sec}.png')
        w = pg.evaluate('[document.documentElement.scrollWidth, innerWidth]'); print(name, 'overflow', w, 'errors', errs)
        broken = pg.evaluate("[...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src)"); print('broken', broken)
    b.close()
