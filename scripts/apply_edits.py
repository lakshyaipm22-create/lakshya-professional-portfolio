import io
def edit(path, pairs):
    s = io.open(path, encoding='utf8', newline='').read()
    for a, b in pairs:
        if a not in s:
            print('MISSING in', path, ':', a[:70]); continue
        s = s.replace(a, b)
    io.open(path, 'w', encoding='utf8', newline='').write(s)

edit('src/data/items.ts', [
    ("sub: 'Third position (People\\'s Choice Award), National Finalist'", "sub: 'Winner, People\\'s Choice Award, National Finalist'"),
    ("blurb: 'Secured third position (the People\\'s Choice Award) and a national finalist place among 21,000+ registrations.'",
     "blurb: 'Winner of the People\\'s Choice Award and a national finalist, from 21,000+ registrations.'"),
    ("facts: ['Third position, the People\\'s Choice Award, and National Finalist.'", "facts: ['Winner, People\\'s Choice Award, and National Finalist.'"),
])
edit('src/data/cv.ts', [('"Third position (People\'s Choice Award) and National Finalist, Reliance', '"Winner, People\'s Choice Award and National Finalist, Reliance')])
edit('src/data/timeline.ts', [("third position (People\\'s Choice Award) and National Finalist.", "People\\'s Choice Award winner and National Finalist.")])
edit('src/data/tup.ts', [("third position via the People's Choice Award, National Finalist", "People's Choice Award winner, National Finalist")])
edit('src/TupPage.tsx', [
    ("'Third position, People\\'s Choice Award'", "'Winner, People\\'s Choice Award'"),
    ("{ v: '3rd', l: 'position, People\\'s Choice Award' }", "{ v: 'Winner', l: 'People\\'s Choice Award' }"),
    ("and secured third position, the People&rsquo;s Choice Award.", "and won the People&rsquo;s Choice Award."),
])
edit('src/Home.tsx', [
    ("Third position (People&rsquo;s Choice Award) and National Finalist, from 21,000+ registrations.", "Winner of the People&rsquo;s Choice Award and National Finalist, from 21,000+ registrations."),
    ("registrations in the Reliance pitch competition; third position (People\\u2019s Choice Award)", "registrations in the Reliance pitch competition; People\\u2019s Choice winner"),
    ("{ v: '3rd', l: 'position, Reliance TUP', n: 'People\\u2019s Choice Award · 21,000+ registrations'", "{ v: 'Winner', l: 'People\\u2019s Choice Award', n: 'Reliance TUP · 21,000+ registrations'"),
])
print('done')
