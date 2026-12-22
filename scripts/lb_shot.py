from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge')
    ctx = b.new_context(viewport={'width':1440,'height':900})
    ctx.add_init_script("localStorage.setItem('lj-profile','ib');sessionStorage.setItem('lj-gate','1')")
    pg = ctx.new_page(); pg.goto('http://localhost:4173/'); pg.wait_for_timeout(1500)
    pg.evaluate("document.querySelector('.stats').scrollIntoView({block:'center',behavior:'instant'})"); pg.wait_for_timeout(2500)
    pg.screenshot(path='qa-shots/stats.png')
    pg.locator('#rows section.row').nth(0).scroll_into_view_if_needed(); pg.wait_for_timeout(800)
    pg.locator('#rows section.row').nth(0).screenshot(path='qa-shots/row0.png')
    b.close()
