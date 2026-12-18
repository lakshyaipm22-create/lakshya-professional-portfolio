from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge')
    for name, w in [('desktop', 1440), ('mobile', 390)]:
        pg = b.new_page(viewport={'width': w, 'height': 900})
        pg.goto('http://localhost:4173/')
        pg.wait_for_timeout(600)
        try:
            pg.click('button:has-text("Skip to the default view")', timeout=2500)
            pg.wait_for_timeout(600)
        except Exception as e:
            print('gate click skip', e)
        pg.screenshot(path=f'qa-shots/clutter-{name}-home-full.png', full_page=True)
        pg.close()
    b.close()
print('done')
