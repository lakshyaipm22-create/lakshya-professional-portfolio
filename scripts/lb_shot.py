from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge'); ctx = b.new_context(viewport={'width':1440,'height':900})
    ctx.add_init_script("localStorage.setItem('lj-profile','ib');sessionStorage.setItem('lj-gate','1')")
    pg = ctx.new_page(); pg.goto('http://localhost:4173/'); pg.wait_for_timeout(1200)
    pg.evaluate("document.querySelector('.sport-grid').scrollIntoView({block:'center',behavior:'instant'})"); pg.wait_for_timeout(1800)
    pg.screenshot(path='qa-shots/sport.png'); b.close()
