from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge')
    for w, h in [(1440, 900), (390, 844)]:
        ctx = b.new_context(viewport={'width': w, 'height': h})
        ctx.add_init_script("localStorage.setItem('lj-profile','ib');sessionStorage.setItem('lj-gate','1')")
        pg = ctx.new_page(); pg.goto('http://localhost:4173/'); pg.wait_for_timeout(1200)
        pg.evaluate("document.getElementById('ev-lss').scrollIntoView({block:'center',behavior:'instant'})"); pg.wait_for_timeout(2500)
        pg.screenshot(path=f'qa-shots/ev-{w}.png')
        pg.locator('#ev-intern button.ev-img').click(); pg.wait_for_timeout(500)
        pg.screenshot(path=f'qa-shots/lb-{w}.png')
        ctx.close()
    b.close()

