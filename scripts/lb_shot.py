from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge')
    for w,h in [(1440,900),(1280,720),(390,844)]:
        ctx = b.new_context(viewport={'width':w,'height':h})
        ctx.add_init_script("localStorage.setItem('lj-profile','ib');sessionStorage.setItem('lj-gate','1')")
        pg = ctx.new_page(); pg.goto('http://localhost:4173/'); pg.wait_for_timeout(2500)
        pg.screenshot(path=f'qa-shots/hero-{w}.png')
        if w == 1440:
            pg.evaluate("scrollTo(0, 420)"); pg.wait_for_timeout(900); pg.screenshot(path='qa-shots/hero-1440b.png')
        if w == 390:
            pg.evaluate("document.querySelector('.portrait').scrollIntoView({block:'center',behavior:'instant'})"); pg.wait_for_timeout(900); pg.screenshot(path='qa-shots/hero-390b.png')
        ctx.close()
    b.close()
