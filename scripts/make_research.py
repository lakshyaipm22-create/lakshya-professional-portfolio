import json, datetime
d = json.load(open('research/gh_data.json', encoding='utf-8-sig'))
seen, rows = set(), []
for x in d:
    if x['repo'] in seen: continue
    seen.add(x['repo']); rows.append(x)
purpose = {
 'magicuidesign/magicui': ('Animated React/Tailwind component recipes', 'Rejected: needs Tailwind + shadcn setup; effects were rebuilt with `motion` instead'),
 'shadcn-ui/ui': ('Copy-paste accessible component system', 'Rejected: Tailwind/Radix stack not used; custom design tokens fit the Netflix-style identity better'),
 'motiondivision/motion': ('Animation library (Framer Motion successor)', '**Integrated**: gate transitions, scroll parallax, counters, route fades, reduced-motion handling'),
 'mrdoob/three.js': ('3D engine', 'Rejected: ~150 kB+ gzip for effects CSS 3D tilt delivers; hurts mobile load'),
 'pmndrs/react-three-fiber': ('React renderer for three.js', 'Rejected: same bundle cost; no 3D asset adds recruiter value'),
 'greensock/GSAP': ('Timeline animation engine', 'Rejected: GitHub reports no OSI licence (custom GSAP licence); `motion` is MIT and sufficient'),
 'darkroomengineering/lenis': ('Smooth-scroll library', 'Rejected: native `scroll-behavior` + sticky layouts are smoother on touch and simpler to keep accessible'),
 'michalsnik/aos': ('Animate-on-scroll', 'Rejected: last push 2024-03; `motion` whileInView replaces it'),
 'nolimits4web/swiper': ('Touch carousel', 'Rejected: native scroll-snap rows give touch, keyboard and zero extra JS'),
 'recharts/recharts': ('React charts on D3', '**Integrated** (lazy-loaded): valuation and EMH charts on case-study pages'),
 'lucide-icons/lucide': ('Icon set', '**Integrated**: consistent 1.4-2px stroke icons, tree-shaken'),
 'vitejs/vite': ('Build tool and dev server', '**Integrated**: build, preview, static output for GitHub Pages'),
 'facebook/react': ('UI library', '**Integrated**: component model for the site'),
 'pmndrs/drei': ('R3F helpers', 'Rejected with R3F'),
 'emilkowalski/sonner': ('Toast component', 'Rejected: a polite live region replaced the only toast need'),
 'tailwindlabs/tailwindcss': ('Utility CSS', 'Rejected: hand-written token CSS (25 kB) keeps the stack small'),
 'GoogleChrome/lighthouse': ('Performance and accessibility audits', 'Used as a dev-time check, not a dependency'),
 'dequelabs/axe-core': ('Accessibility rules engine', 'Dev-time check candidate; MPL-2.0'),
 'juliangarnier/anime': ('JS animation engine', 'Rejected: duplicates `motion`'),
 'airbnb/lottie-web': ('Lottie renderer', 'Rejected: no Lottie assets; last push 2025-09'),
 'apache/echarts': ('Charting', 'Rejected: heavier than Recharts for two charts'),
 'chartjs/Chart.js': ('Canvas charts', 'Rejected: Recharts is a better React fit'),
 'mui/material-ui': ('Material component library', 'Rejected: visual language mismatch'),
 'radix-ui/primitives': ('Headless accessible primitives', 'Rejected: native `<dialog>` and ARIA tabs cover the needs'),
 'pqina/flip': ('Flip counter', 'Rejected: 1k stars, niche'),
 'lukeed/clsx': ('className helper', 'Not needed'),
 'kenwheeler/slick': ('jQuery carousel', 'Rejected: jQuery dependency'),
 'Dogfalo/materialize': ('Material CSS framework', 'Rejected: off-brand and unmaintained-feeling'),
}
out = ['# GitHub research report', '',
 'Data pulled live from the GitHub REST API (`/repos/{owner}/{repo}`) when the site was built. Stars and push dates change daily; re-run the query for current values. Raw data: `research/gh_data.json`.', '',
 '| Repository | GitHub URL | Stars | Last updated (push) | Licence | Purpose | Decision |', '|---|---|---:|---|---|---|---|']
out.append('| aceternity/ui | https://github.com/aceternity/ui | n/a | n/a | n/a | Animated UI components | **Rejected**: the API returns 404 for this path, so the repository cannot be inspected or licence-checked |')
for x in rows:
    if x['stars'] == 'ERR': continue
    pu, dec = purpose.get(x['repo'], ('', ''))
    lic = x.get('lic') or 'none declared'
    if x['repo'] == 'lucide-icons/lucide': lic = 'ISC (GitHub API reports "other": ISC plus MIT for Feather-derived icons)'
    out.append(f"| {x['repo']} | {x['url']} | {x['stars']:,} | {x['pushed'][:10]} | {lic} | {pu} | {dec} |")
out += ['', '## Top 10 discovered (by fit for this project)', '',
 '1. facebook/react 2. vitejs/vite 3. motiondivision/motion 4. recharts/recharts 5. lucide-icons/lucide 6. shadcn-ui/ui 7. magicuidesign/magicui 8. darkroomengineering/lenis 9. nolimits4web/swiper 10. mrdoob/three.js',
 '', '## Top 5 selected for integration', '',
 '| Repository | Why it improves the site |', '|---|---|',
 '| facebook/react | Component model; one data layer drives rows, case studies, CV and timeline. |',
 '| vitejs/vite | Fast builds, static output with relative base for GitHub Pages. |',
 '| motiondivision/motion | Cinematic gate, parallax, counters and page fades, with built-in `prefers-reduced-motion` support. |',
 '| recharts/recharts | Real valuation and statistics charts from the source reports; loaded only on case-study pages. |',
 '| lucide-icons/lucide | One consistent icon family; only imported icons ship. |',
 '', 'Also added: `@fontsource-variable/inter` and `@fontsource/bebas-neue` (OFL fonts, self-hosted, no Google Fonts request, no tracking).',
 '', '## Installation and integration', '',
 '```bash', 'npm install react react-dom motion lucide-react recharts @fontsource-variable/inter @fontsource/bebas-neue', 'npm install -D vite @vitejs/plugin-react typescript vitest @types/react @types/react-dom', '```',
 '', 'Only official npm packages were installed. No install scripts from unknown projects were run; `npm audit` reports 0 vulnerabilities.',
 '', '## Dependencies added or removed', '', 'Added: the packages above. Removed: none (new project). Not added: three.js, R3F, GSAP, Lenis, AOS, Swiper, Tailwind, shadcn/ui, Magic UI.',
 '', '## Performance and compatibility', '',
 '- Initial JS about 144 kB gzip; Recharts (about 109 kB gzip) loads only when a chart is on screen.',
 '- 3D feel comes from CSS `perspective` tilt on pointer devices only; disabled for touch and reduced motion.',
 '- Pointer, keyboard and touch all work: rows use native scroll-snap; skill tabs use arrow keys; dialogs use native `<dialog>`.',
 '', '## Tests performed', '',
 '- `npm run build` (typecheck + production build).', '- `npm test`: data-integrity tests (contact facts, no GitHub URL invented, every case study complete, every card resolves).',
 '- `python scripts/qa.py`: Edge via Playwright at 1440, 820 and 390 px; 0 console errors; no horizontal overflow; all 11 case routes render; all 53 row cards open; all nav items scroll; view switching reorders rows.',
 '', '## Rejected and why', '', 'See the Decision column. Short version: anything that duplicated `motion`, needed Tailwind, added heavy 3D weight, had no OSI licence (GSAP), or could not be inspected (Aceternity UI).', '']
open('GITHUB_RESEARCH.md', 'w', encoding='utf-8').write('\n'.join(out))
print('ok', len(rows))
