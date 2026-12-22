from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    for w, h in [(1440,1000),(1000,800),(1920,1080)]:
        pg = b.new_page(viewport={'width': w, 'height': h})
        pg.goto('http://localhost:4173/'); pg.wait_for_timeout(2500)
        pg.click('text=Skip to the default view', timeout=8000); pg.wait_for_timeout(1500)
        pg.mouse.wheel(0, 0); pg.wait_for_timeout(2000)
        pg.screenshot(path=f'qa-shots/hero-j{w}.png'); pg.close()
    b.close()
