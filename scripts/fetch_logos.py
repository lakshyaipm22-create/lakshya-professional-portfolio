"""Fetch candidate org logos from Wikipedia page images into qa-shots/logos/ for review (not published)."""
import json, os, urllib.parse, urllib.request
OUT = 'qa-shots/logos'; os.makedirs(OUT, exist_ok=True)
H = {'User-Agent': 'portfolio-logo-fetch/1.0 (personal portfolio; contact melakshyajain007@gmail.com)'}
PAGES = {
    'grant-thornton': 'Grant Thornton International',
    'icmai': 'Institute of Cost Accountants of India',
    'symbiosis': 'Symbiosis International University',
    'iim-indore': 'Indian Institute of Management Indore',
}
for key, title in PAGES.items():
    q = urllib.parse.urlencode({'action': 'query', 'titles': title, 'prop': 'pageimages', 'format': 'json', 'pithumbsize': 500, 'redirects': 1})
    try:
        d = json.load(urllib.request.urlopen(urllib.request.Request('https://en.wikipedia.org/w/api.php?' + q, headers=H), timeout=20))
        page = next(iter(d['query']['pages'].values()))
        th = page.get('thumbnail', {}).get('source')
        print(key, th)
        if th:
            data = urllib.request.urlopen(urllib.request.Request(th, headers=H), timeout=30).read()
            ext = th.split('?')[0].rsplit('.', 1)[-1]
            open(f'{OUT}/{key}.{ext}', 'wb').write(data)
    except Exception as e:
        print(key, 'ERR', e)
print(os.listdir(OUT))
