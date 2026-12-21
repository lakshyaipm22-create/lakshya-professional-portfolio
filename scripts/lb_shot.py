from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge')
    for w,h in [(1440,900),(390,844)]:
        ctx = b.new_context(viewport={'width':w,'height':h})
        ctx.add_init_script("localStorage.setItem('lj-profile','ib');sessionStorage.setItem('lj-gate','1')")
        pg = ctx.new_page(); pg.goto('http://localhost:4173/'); pg.wait_for_timeout(1500)
        pg.evaluate("document.getElementById('rows').scrollIntoView({block:'start',behavior:'instant'})"); pg.wait_for_timeout(1500)
        pg.screenshot(path=f'qa-shots/rows-{w}.png')
        pg.evaluate("window.scrollBy(0,520)"); pg.wait_for_timeout(1200); pg.screenshot(path=f'qa-shots/rows2-{w}.png'); ctx.close()
    b.close()
