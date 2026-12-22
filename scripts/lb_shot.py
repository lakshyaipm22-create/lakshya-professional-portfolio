from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge')
    for w,h in [(1440,900),(390,844)]:
        ctx = b.new_context(viewport={'width':w,'height':h})
        ctx.add_init_script("localStorage.setItem('lj-profile','all');sessionStorage.setItem('lj-gate','1')")
        pg = ctx.new_page(); pg.goto('http://localhost:4173/'); pg.wait_for_timeout(1500)
        n = pg.locator('#rows .strip').count()
        for i in range(n):
            pg.locator('#rows .strip').nth(i).scroll_into_view_if_needed(); pg.wait_for_timeout(500)
            pg.evaluate(f"document.querySelectorAll('#rows .strip')[{i}].scrollLeft = {0 if w==390 else 900}"); pg.wait_for_timeout(500)
            pg.locator('#rows section.row').nth(i).screenshot(path=f'qa-shots/strip-{w}-{i}.png')
        ctx.close()
    b.close()
