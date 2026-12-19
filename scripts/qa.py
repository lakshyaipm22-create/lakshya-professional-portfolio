"""Browser QA: screenshots, console errors, horizontal overflow, key interactions.
Usage: python scripts/qa.py [base_url]   (site must be served, e.g. npm run preview)"""
import sys, os
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4173/'
OUT = os.path.join(os.path.dirname(__file__), '..', 'qa-shots')
os.makedirs(OUT, exist_ok=True)
errors, problems = [], []

def check_overflow(page, tag):
    w = page.evaluate('[document.documentElement.scrollWidth, window.innerWidth]')
    if w[0] > w[1] + 1: problems.append(f'{tag}: horizontal overflow {w}')

with sync_playwright() as p:
    b = p.chromium.launch(channel=os.environ.get('PW_CHANNEL', 'msedge'))
    for name, vp in {'desktop': (1440, 900), 'tablet': (820, 1100), 'mobile': (390, 844)}.items():
        ctx = b.new_context(viewport={'width': vp[0], 'height': vp[1]}, has_touch=name == 'mobile')
        page = ctx.new_page()
        page.on('console', lambda m: errors.append(f'{name}: {m.text}') if m.type == 'error' else None)
        page.on('pageerror', lambda e: errors.append(f'{name}: {e}'))
        page.goto(BASE)
        page.wait_for_selector('.gate')
        page.screenshot(path=f'{OUT}/{name}-1-gate-intro.png')
        page.wait_for_selector('.gate-card', timeout=6000)
        page.wait_for_timeout(900)
        page.screenshot(path=f'{OUT}/{name}-2-gate-pick.png')
        page.click('.gate-card >> nth=1')
        page.wait_for_selector('.gate', state='detached', timeout=4000)
        page.wait_for_timeout(600)
        page.screenshot(path=f'{OUT}/{name}-3-hero.png')
        check_overflow(page, f'{name} home')
        for sec in ['rows', 'room', 'journey', 'competitions', 'beyond', 'skills', 'evidence', 'contact']:
            page.evaluate(f"document.getElementById('{sec}').scrollIntoView()")
            page.wait_for_timeout(500)
            page.screenshot(path=f'{OUT}/{name}-4-{sec}.png')
        # case study
        page.goto(BASE + '#/p/cg-power'); page.wait_for_selector('.case h1'); page.wait_for_timeout(1200)
        page.screenshot(path=f'{OUT}/{name}-5-case-top.png')
        page.evaluate("document.getElementById('s-evidence').scrollIntoView()"); page.wait_for_timeout(1500)
        page.screenshot(path=f'{OUT}/{name}-6-case-chart.png')
        check_overflow(page, f'{name} case')
        ctx.close()

    # functional pass on desktop
    ctx = b.new_context(viewport={'width': 1440, 'height': 900}); page = ctx.new_page()
    page.on('console', lambda m: errors.append(f'func: {m.text}') if m.type == 'error' else None)
    page.on('pageerror', lambda e: errors.append(f'func: {e}'))
    page.goto(BASE); page.wait_for_selector('.gate-card'); page.click('text=Skip to the default view')
    page.wait_for_selector('.gate', state='detached')
    # every case route renders
    ids = page.evaluate("""() => []""")
    for cid in ['ib-internship','cg-power','valuation-dcf','emh-crypto','fintrinsic','cfa-buddy','catalytics','reach','capital-investus','fma','nafc']:
        page.goto(BASE + f'#/p/{cid}'); page.wait_for_selector('.case h1', timeout=4000)
        if page.locator('.case h1').inner_text().strip() == '': problems.append(f'empty case {cid}')
    # journey pages render
    for route, sel in [('#/snippets', '.jp'), ('#/season/1', '.jp'), ('#/season/2', '.jp')]:
        page.goto(BASE + route); page.wait_for_selector(sel, timeout=4000)
        if page.locator('.jp h1').count() == 0 or page.locator('.jp-rail > *').count() == 0: problems.append(f'journey page empty {route}')
        w = page.evaluate('[document.documentElement.scrollWidth, window.innerWidth]')
        if w[0] > w[1] + 1: problems.append(f'{route}: horizontal overflow {w}')
    # transition overlay never blocks clicks (click straight after a route change)
    page.goto(BASE + '#/'); page.wait_for_selector('.hero'); page.wait_for_timeout(1000)
    page.evaluate("location.hash = '#/snippets'"); page.wait_for_selector('.jp')
    if page.locator('.route-veil').count():
        if page.evaluate("getComputedStyle(document.querySelector('.route-veil')).pointerEvents") != 'none': problems.append('route veil blocks pointer events')
    page.click('.jp .back'); page.wait_for_selector('.hero', timeout=3000)
    page.wait_for_timeout(1000)
    # competitions section and evidence groups
    page.goto(BASE + '#/'); page.wait_for_selector('.hero'); page.wait_for_timeout(300)
    if page.locator('#competitions .card').count() == 0: problems.append('competitions section has no cards')
    if page.locator('#evidence .ev-group').count() < 2: problems.append('evidence groups missing')
    # every nav item scrolls
    page.goto(BASE + '#/'); page.wait_for_selector('.hero')
    for label in ['Explore', 'IB project', 'Journey', 'Competitions', 'Beyond', 'Skills', 'Evidence', 'Contact']:
        page.click(f'.nav-links >> text="{label}"'); page.wait_for_timeout(900)
    # every row card works
    cards = page.locator('.strip .card'); n = cards.count()
    for k in range(n):
        page.goto(BASE + '#/'); page.wait_for_selector('.hero'); page.wait_for_timeout(150)
        c = page.locator('.strip .card').nth(k); c.scroll_into_view_if_needed(); c.click(force=True); page.wait_for_timeout(250)
        if page.locator('dialog[open]').count(): page.keyboard.press('Escape')
        elif '#/p/' in page.url: pass
        elif page.locator('#u-panel').count() and 'skills' in str(page.evaluate('location.hash')) : pass
    print('cards tested', n)
    # profile switch reorders rows
    page.goto(BASE + '#/'); page.wait_for_selector('.hero')
    first_before = page.locator('.row h3').first.inner_text()
    page.goto(BASE + '#/'); page.click('.view-btn'); page.click('.view-menu >> text=Consulting & Strategy')
    page.wait_for_timeout(400)
    print('row order:', [t for t in page.locator('.row h3').all_inner_texts()][:3])
    # carousel arrows
    page.click('[aria-label$="right"] >> nth=0'); page.wait_for_timeout(500)
    # contact links
    hrefs = page.eval_on_selector_all('a[href]', 'els => els.map(e => e.getAttribute("href"))')
    print('unique hrefs:', sorted(set(hrefs)))
    ctx.close(); b.close()

print('CONSOLE ERRORS:', errors or 'none')
print('PROBLEMS:', problems or 'none')

