from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    m = b.new_page(viewport={'width': 390, 'height': 844})
    m.goto('http://localhost:4173/'); m.wait_for_timeout(2000); m.click('text=Skip to the default view'); m.wait_for_timeout(1500)
    print(m.evaluate("""()=>[...document.querySelectorAll('li,img')].filter(e=>e.getBoundingClientRect().right>391&&e.getBoundingClientRect().width>0&&!e.closest('.strip,.uni-chips')).slice(0,4).map(e=>e.parentElement.className+'>'+e.tagName+' '+(e.className||'')+' '+(e.src||'')+' '+Math.round(e.getBoundingClientRect().right))"""))
    b.close()
