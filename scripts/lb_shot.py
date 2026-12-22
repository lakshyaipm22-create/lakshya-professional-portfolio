from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome'); pg=b.new_page(viewport={'width':1440,'height':1100},device_scale_factor=1)
    pg.goto('http://localhost:4173/'); pg.wait_for_timeout(2500)
    try: pg.click('text=Skip to the default view',timeout=3000)
    except Exception: pass
    pg.wait_for_timeout(2500)
    print(pg.evaluate('[scrollY,document.documentElement.scrollHeight]')); pg.evaluate("window.scrollTo({top:0,behavior:'instant'})"); pg.wait_for_timeout(1500)
    pg.screenshot(path='qa-shots/hero-hd.png',full_page=False); b.close()
