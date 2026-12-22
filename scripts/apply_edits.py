import io, re
def edit(path, pairs):
    s = io.open(path, encoding='utf8', newline='').read()
    for a, b in pairs:
        if a not in s:
            print('MISSING in', path, ':', a[:70]); continue
        s = s.replace(a, b)
    io.open(path, 'w', encoding='utf8', newline='').write(s)

# FinQuest wordmark (simple black text) + Aikyam is an IIFT club
io.open('public/logos/finquest.svg', 'w', encoding='utf8').write(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 96" role="img"><text x="180" y="62" text-anchor="middle" '
    'font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="52" letter-spacing="1" fill="#111">FinQuest</text></svg>')
edit('public/logos/aikyam.svg', [('CLUB · SCMHRD', 'CLUB · IIFT')])

edit('src/data/logos.ts', [
    ("  dca: L('dca-churu.svg'", "  finquest: L('finquest.svg', 'FinQuest wordmark'),\n  dca: L('dca-churu.svg'"),
    ("finquest: LOGOS.fma, 'sports-comm'", "finquest: LOGOS.finquest, 'sports-comm'"),
    ("  finquest: [LOGOS.fma],", "  finquest: [LOGOS.finquest],"),
])
edit('src/data/competitions.ts', [("itemId: 'finquest', wordmark: 'FinQuest'", "itemId: 'finquest', logo: './logos/finquest.svg', wordmark: 'FinQuest'")])

# NAFC blurb: lead with the 180DC phrase, use the acronym only, shorter
edit('src/data/items.ts', [
    ("blurb: 'Telehealth and behavioural strategy, partnerships and growth avenues, for NAFC (the National Association for Continence), a client of 180 Degrees Consulting, the world\\'s largest student-led consultancy for non-profit organisations.'",
     "blurb: '180 Degrees Consulting, the world\\'s largest student-led consultancy for non-profit organisations: telehealth and behavioural strategy and growth avenues for NAFC.'"),
    ("sub: 'People\\'s Choice Award, National Finalist'", "sub: 'Third position (People\\'s Choice Award), National Finalist'"),
    ("blurb: 'Winner of the People\\'s Choice Award and a national finalist, from 21,000+ registrations.'",
     "blurb: 'Secured third position (the People\\'s Choice Award) and a national finalist place among 21,000+ registrations.'"),
    ("facts: ['Winner, People\\'s Choice Award and National Finalist.', '21,000+ registrations in the competition.']",
     "facts: ['Third position, the People\\'s Choice Award, and National Finalist.', '21,000+ registrations in the competition.']"),
])
edit('src/data/cv.ts', [('"Winner, People\'s Choice Award and National Finalist, Reliance', '"Third position (People\'s Choice Award) and National Finalist, Reliance')])
edit('src/data/timeline.ts', [("People\\'s Choice Award winner and National Finalist.", "third position (People\\'s Choice Award) and National Finalist.")])
edit('src/data/tup.ts', [("People's Choice Award winner, National Finalist", "third position via the People's Choice Award, National Finalist")])
edit('src/TupPage.tsx', [
    ("'Winner, People\\'s Choice Award'", "'Third position, People\\'s Choice Award'"),
    ("{ v: 'Winner', l: 'People\\'s Choice Award' }", "{ v: '3rd', l: 'position, People\\'s Choice Award' }"),
    ("and won the People&rsquo;s Choice Award.", "and secured third position, the People&rsquo;s Choice Award."),
])
edit('src/Home.tsx', [
    ("People&rsquo;s Choice Award winner and National Finalist, from 21,000+ registrations.", "Third position (People&rsquo;s Choice Award) and National Finalist, from 21,000+ registrations."),
    ("registrations in the Reliance pitch competition; People\\u2019s Choice winner", "registrations in the Reliance pitch competition; third position (People\\u2019s Choice Award)"),
])
# hero stats: CFA first, then the mandates (big number is the amount), investors, TUP
s = io.open('src/Home.tsx', encoding='utf8', newline='').read()
m = re.search(r"const STATS = \[.*?\n\]", s, re.S)
new = """const STATS = [
  { v: 'CFA I', l: 'Level I passed', n: 'Aug 2026 · 1,700+ of 1,900 max', proof: 'See the result', to: 'ev-cfa' },
  { v: '₹100 Cr+', l: 'raised across 3 PE mandates', n: 'supported, combined', proof: 'Read the case', to: '#/p/ib-internship' },
  { v: '120+', l: 'investors screened', n: 'combined across mandates' },
  { v: '3rd', l: 'position, Reliance TUP', n: 'People\\u2019s Choice Award · 21,000+ registrations', proof: 'See the finals page', to: '#/competition/tup' },
]"""
s = s[:m.start()] + new + s[m.end():]
io.open('src/Home.tsx', 'w', encoding='utf8', newline='').write(s)
# narrower carousel cards
edit('src/styles.css', [(".strip li { flex: 0 0 clamp(240px, 26vw, 320px); scroll-snap-align: start; }", ".strip li { flex: 0 0 clamp(220px, 21vw, 272px); scroll-snap-align: start; }")])
print('done')
