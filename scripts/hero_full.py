from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    pg = b.new_page(viewport={'width': 1440, 'height': 900})
    pg.goto('http://localhost:4173/'); pg.wait_for_timeout(2500)
    pg.click('text=Skip to the default view', timeout=8000); pg.wait_for_timeout(1500)
    pg.goto('http://localhost:4173/#/p/cg-power'); pg.wait_for_timeout(2500)
    pg.evaluate("window.scrollTo(0,0)"); pg.mouse.wheel(0, 250); pg.wait_for_timeout(1500)
    pg.screenshot(path='qa-shots/cg-page.png')
    print([ (i.get_attribute('src'), i.evaluate('e=>e.naturalWidth')) for i in pg.locator('img').all()][:6])
    for rt in ['#/journey/2','#/journey/1']:
        pg.goto('http://localhost:4173/'+rt); pg.wait_for_timeout(2000)
        print(rt, pg.locator('img.jp-img, .ep-img img').count(), pg.evaluate("[...document.querySelectorAll('.ep-img img')].map(i=>i.src.split('/').pop()+':'+i.naturalWidth)"))
    b.close()
