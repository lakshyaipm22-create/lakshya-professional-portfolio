from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    pg = b.new_page(viewport={'width': 1440, 'height': 900})
    pg.goto('http://localhost:4173/'); pg.wait_for_timeout(1500)
    pg.click('text=Skip to the default view', timeout=3000); pg.wait_for_timeout(1500)
    pg.mouse.wheel(0, 350); pg.wait_for_timeout(2500)
    pg.screenshot(path='qa-shots/hero-join.png'); b.close()
