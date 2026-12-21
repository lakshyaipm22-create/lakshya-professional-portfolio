"""Bug sweep: every route at 1440 and 390. Reports console errors, failed requests, broken images,
horizontal overflow, missing alt, small tap targets. Screenshots to qa-shots/sweep/."""
import os, re, sys
from playwright.sync_api import sync_playwright
BASE = 'http://localhost:4173/'
OUT = os.path.join(os.path.dirname(__file__), '..', 'qa-shots', 'sweep')
os.makedirs(OUT, exist_ok=True)
src = open(os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'cases.ts'), encoding='utf8').read()
ids = re.findall(r"^\s{2,4}id: '([a-z0-9-]+)'", src, re.M)
routes = ['#/', '#/cv', '#/competition/tup', '#/snippets', '#/season/1', '#/season/2'] + [f'#/p/{i}' for i in dict.fromkeys(ids)]
issues = []
JS = """() => {
  const out = [];
  const w = [document.documentElement.scrollWidth, innerWidth];
  if (w[0] > w[1] + 1) out.push('overflow ' + w);
  document.querySelectorAll('img').forEach(i => {
    if (i.complete && i.naturalWidth === 0 && i.currentSrc) out.push('broken img ' + i.currentSrc);
    if (!i.hasAttribute('alt')) out.push('no alt ' + i.currentSrc.slice(-40));
  });
  if (innerWidth < 600) document.querySelectorAll('a,button').forEach(e => {
    const r = e.getBoundingClientRect();
    if (r.width && r.height && (r.height < 32 || r.width < 32) && getComputedStyle(e).visibility !== 'hidden' && r.top < 5000) out.push('small tap ' + (e.textContent || e.getAttribute('aria-label') || e.className).trim().slice(0, 30) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
  });
  document.querySelectorAll('h1,h2,h3,p,li,button,a').forEach(e => {
    if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow !== 'visible' && e.clientWidth > 0 && getComputedStyle(e).textOverflow !== 'ellipsis') out.push('clipped ' + e.tagName + ' ' + e.textContent.trim().slice(0, 30));
  });
  return out;
}"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge')
    for name, vp in {'1440': (1440, 900), '390': (390, 844)}.items():
        ctx = b.new_context(viewport={'width': vp[0], 'height': vp[1]}, has_touch=name == '390')
        ctx.add_init_script("localStorage.setItem('lj-profile','ib');sessionStorage.setItem('lj-gate','1')")
        pg = ctx.new_page()
        cur = ['']
        pg.on('console', lambda m: issues.append(f'{name} {cur[0]}: console {m.type} {m.text[:120]}') if m.type in ('error', 'warning') else None)
        pg.on('pageerror', lambda e: issues.append(f'{name} {cur[0]}: pageerror {e}'))
        pg.on('requestfailed', lambda r: issues.append(f'{name} {cur[0]}: reqfail {r.url[-60:]}'))
        pg.on('response', lambda r: issues.append(f'{name} {cur[0]}: HTTP {r.status} {r.url[-60:]}') if r.status >= 400 else None)
        for r in routes:
            cur[0] = r
            pg.goto(BASE + r); pg.wait_for_timeout(900)
            if pg.locator('.gate-card').count():
                pg.click('.gate-card >> nth=1'); pg.wait_for_timeout(900)
            # scroll through to trigger lazy content
            h = pg.evaluate('document.documentElement.scrollHeight')
            for y in range(0, h, 700):
                pg.evaluate(f'scrollTo(0,{y})'); pg.wait_for_timeout(80)
            pg.evaluate('scrollTo(0,0)'); pg.wait_for_timeout(500)
            for x in pg.evaluate(JS): issues.append(f'{name} {r}: {x}')
            tag = re.sub(r'\W+', '_', r)
            pg.screenshot(path=f'{OUT}/{name}{tag}.png', full_page=True)
        ctx.close()
    b.close()
seen = set()
for i in issues:
    if i not in seen:
        seen.add(i); print(i)
print('DONE', len(seen), 'issues')

