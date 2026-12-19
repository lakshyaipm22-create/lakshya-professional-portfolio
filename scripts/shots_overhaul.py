"""Overhaul screenshots to qa-shots/overhaul/ at 1440 and 390.
Usage: python scripts/shots_overhaul.py [base_url]   (site must be served, e.g. npm run preview)"""
import os, sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4173/'
OUT = os.path.join(os.path.dirname(__file__), '..', 'qa-shots', 'overhaul')
os.makedirs(OUT, exist_ok=True)
errors, problems = [], []
with sync_playwright() as p:
    b = p.chromium.launch(channel=os.environ.get('PW_CHANNEL', 'msedge'))
    for name, vp in {'1440': (1440, 900), '390': (390, 844)}.items():
        ctx = b.new_context(viewport={'width': vp[0], 'height': vp[1]}, has_touch=name == '390')
        pg = ctx.new_page()
        pg.on('console', lambda m: errors.append(f'{name}: {m.text}') if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errors.append(f'{name}: {e}'))
        def shot(tag): pg.screenshot(path=f'{OUT}/{name}-{tag}.png')
        def overflow(tag):
            w = pg.evaluate('[document.documentElement.scrollWidth, window.innerWidth]')
            if w[0] > w[1] + 1: problems.append(f'{name} {tag}: horizontal overflow {w}')
        pg.goto(BASE); pg.wait_for_selector('.gate')
        pg.wait_for_timeout(700); shot('01-jainflix-intro')
        pg.wait_for_selector('.gate-card', timeout=6000); pg.wait_for_timeout(1000); shot('02-gate-role-chooser')
        if pg.locator('.gate-card').count() != 5: problems.append(f'{name}: gate cards != 5')
        pg.click('.gate-card >> nth=1'); pg.wait_for_selector('.gate', state='detached', timeout=4000); pg.wait_for_timeout(700)
        shot('03-home-hero'); overflow('home')
        # route transition frame
        pg.evaluate("location.hash = '#/season/1'"); pg.wait_for_timeout(250); shot('04-transition')
        pg.wait_for_selector('.jp'); pg.wait_for_timeout(1000)
        for tag, route in [('05-journey-snippets', '#/snippets'), ('06-journey-season1', '#/season/1'), ('07-journey-season2', '#/season/2')]:
            pg.goto(BASE + route); pg.wait_for_selector('.jp'); pg.wait_for_timeout(1000); shot(tag); overflow(tag)
            pg.evaluate("document.querySelector('.jp-rail').scrollIntoView()"); pg.wait_for_timeout(500); shot(tag + '-rail')
        pg.goto(BASE + '#/p/ib-internship'); pg.wait_for_selector('.case h1'); pg.wait_for_timeout(1200)
        shot('08-ib-page-top'); overflow('ib page')
        for sec in ['s-ownership', 's-workstreams', 's-deepmandates']:
            if pg.locator(f'#{sec}').count():
                pg.evaluate(f"document.getElementById('{sec}').scrollIntoView()"); pg.wait_for_timeout(600); shot(f'09-ib-{sec}')
            else: problems.append(f'{name}: missing #{sec}')
        pg.goto(BASE + '#/'); pg.wait_for_selector('.hero'); pg.wait_for_timeout(800)
        for tag, sec in [('10-home-rows', 'rows'), ('11-home-ib-room', 'room'), ('12-home-journey', 'journey'), ('13-competitions-carousel', 'competitions'),
                         ('14-home-beyond', 'beyond'), ('15-home-skills', 'skills'), ('16-evidence-groups', 'evidence'), ('17-home-contact', 'contact')]:
            pg.evaluate(f"document.getElementById('{sec}').scrollIntoView({{behavior:'instant',block:'start'}})"); pg.wait_for_timeout(1200); shot(tag)
        # full reordered homepage
        pg.evaluate('window.scrollTo(0, 0)'); pg.wait_for_timeout(300)
        pg.screenshot(path=f'{OUT}/{name}-18-home-full.png', full_page=True)
        broken = pg.evaluate("[...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src)")
        if broken: problems.append(f'{name}: broken images {broken}')
        ctx.close()
    b.close()
print('CONSOLE ERRORS:', errors or 'none')
print('PROBLEMS:', problems or 'none')

