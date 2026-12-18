# GitHub research report

Data pulled live from the GitHub REST API (`/repos/{owner}/{repo}`) when the site was built. Stars and push dates change daily; re-run the query for current values. Raw data: `research/gh_data.json`.

| Repository | GitHub URL | Stars | Last updated (push) | Licence | Purpose | Decision |
|---|---|---:|---|---|---|---|
| aceternity/ui | https://github.com/aceternity/ui | n/a | n/a | n/a | Animated UI components | **Rejected**: the API returns 404 for this path, so the repository cannot be inspected or licence-checked |
| magicuidesign/magicui | https://github.com/magicuidesign/magicui | 24,297 | 2026-12-15 | MIT | Animated React/Tailwind component recipes | Rejected: needs Tailwind + shadcn setup; effects were rebuilt with `motion` instead |
| shadcn-ui/ui | https://github.com/shadcn-ui/ui | 130,963 | 2026-12-18 | MIT | Copy-paste accessible component system | Rejected: Tailwind/Radix stack not used; custom design tokens fit the Netflix-style identity better |
| motiondivision/motion | https://github.com/motiondivision/motion | 36,910 | 2026-12-15 | MIT | Animation library (Framer Motion successor) | **Integrated**: gate transitions, scroll parallax, counters, route fades, reduced-motion handling |
| mrdoob/three.js | https://github.com/mrdoob/three.js | 121,596 | 2026-12-18 | MIT | 3D engine | Rejected: ~150 kB+ gzip for effects CSS 3D tilt delivers; hurts mobile load |
| pmndrs/react-three-fiber | https://github.com/pmndrs/react-three-fiber | 34,494 | 2026-12-08 | MIT | React renderer for three.js | Rejected: same bundle cost; no 3D asset adds recruiter value |
| greensock/GSAP | https://github.com/greensock/GSAP | 32,499 | 2026-11-04 | none declared | Timeline animation engine | Rejected: GitHub reports no OSI licence (custom GSAP licence); `motion` is MIT and sufficient |
| darkroomengineering/lenis | https://github.com/darkroomengineering/lenis | 17,888 | 2026-12-18 | MIT | Smooth-scroll library | Rejected: native `scroll-behavior` + sticky layouts are smoother on touch and simpler to keep accessible |
| michalsnik/aos | https://github.com/michalsnik/aos | 28,044 | 2024-03-26 | MIT | Animate-on-scroll | Rejected: last push 2024-03; `motion` whileInView replaces it |
| nolimits4web/swiper | https://github.com/nolimits4web/swiper | 41,926 | 2026-12-02 | MIT | Touch carousel | Rejected: native scroll-snap rows give touch, keyboard and zero extra JS |
| recharts/recharts | https://github.com/recharts/recharts | 27,943 | 2026-12-18 | MIT | React charts on D3 | **Integrated** (lazy-loaded): valuation and EMH charts on case-study pages |
| lucide-icons/lucide | https://github.com/lucide-icons/lucide | 26,604 | 2026-12-17 | ISC (GitHub API reports "other": ISC plus MIT for Feather-derived icons) | Icon set | **Integrated**: consistent 1.4-2px stroke icons, tree-shaken |
| vitejs/vite | https://github.com/vitejs/vite | 84,543 | 2026-12-18 | MIT | Build tool and dev server | **Integrated**: build, preview, static output for GitHub Pages |
| react/react | https://github.com/react/react | 251,516 | 2026-12-18 | MIT |  |  |
| pmndrs/drei | https://github.com/pmndrs/drei | 10,297 | 2026-12-08 | MIT | R3F helpers | Rejected with R3F |
| emilkowalski/sonner | https://github.com/emilkowalski/sonner | 13,543 | 2026-12-13 | MIT | Toast component | Rejected: a polite live region replaced the only toast need |
| tailwindlabs/tailwindcss | https://github.com/tailwindlabs/tailwindcss | 99,226 | 2026-12-09 | MIT | Utility CSS | Rejected: hand-written token CSS (25 kB) keeps the stack small |
| GoogleChrome/lighthouse | https://github.com/GoogleChrome/lighthouse | 31,390 | 2026-12-18 | Apache-2.0 | Performance and accessibility audits | Used as a dev-time check, not a dependency |
| dequelabs/axe-core | https://github.com/dequelabs/axe-core | 8,043 | 2026-12-17 | MPL-2.0 | Accessibility rules engine | Dev-time check candidate; MPL-2.0 |
| juliangarnier/anime | https://github.com/juliangarnier/anime | 76,095 | 2026-12-16 | MIT | JS animation engine | Rejected: duplicates `motion` |
| airbnb/lottie-web | https://github.com/airbnb/lottie-web | 33,151 | 2025-09-01 | MIT | Lottie renderer | Rejected: no Lottie assets; last push 2025-09 |
| apache/echarts | https://github.com/apache/echarts | 67,980 | 2026-12-15 | Apache-2.0 | Charting | Rejected: heavier than Recharts for two charts |
| chartjs/Chart.js | https://github.com/chartjs/Chart.js | 67,867 | 2026-12-12 | MIT | Canvas charts | Rejected: Recharts is a better React fit |
| mui/material-ui | https://github.com/mui/material-ui | 99,505 | 2026-12-18 | MIT | Material component library | Rejected: visual language mismatch |
| radix-ui/primitives | https://github.com/radix-ui/primitives | 19,834 | 2026-12-17 | MIT | Headless accessible primitives | Rejected: native `<dialog>` and ARIA tabs cover the needs |
| pqina/flip | https://github.com/pqina/flip | 1,025 | 2026-07-13 | MIT | Flip counter | Rejected: 1k stars, niche |
| lukeed/clsx | https://github.com/lukeed/clsx | 9,853 | 2026-12-03 | MIT | className helper | Not needed |
| kenwheeler/slick | https://github.com/kenwheeler/slick | 28,497 | 2026-09-14 | MIT | jQuery carousel | Rejected: jQuery dependency |
| Dogfalo/materialize | https://github.com/Dogfalo/materialize | 38,751 | 2026-08-20 | MIT | Material CSS framework | Rejected: off-brand and unmaintained-feeling |

## Top 10 discovered (by fit for this project)

1. facebook/react 2. vitejs/vite 3. motiondivision/motion 4. recharts/recharts 5. lucide-icons/lucide 6. shadcn-ui/ui 7. magicuidesign/magicui 8. darkroomengineering/lenis 9. nolimits4web/swiper 10. mrdoob/three.js

## Top 5 selected for integration

| Repository | Why it improves the site |
|---|---|
| facebook/react | Component model; one data layer drives rows, case studies, CV and timeline. |
| vitejs/vite | Fast builds, static output with relative base for GitHub Pages. |
| motiondivision/motion | Cinematic gate, parallax, counters and page fades, with built-in `prefers-reduced-motion` support. |
| recharts/recharts | Real valuation and statistics charts from the source reports; loaded only on case-study pages. |
| lucide-icons/lucide | One consistent icon family; only imported icons ship. |

Also added: `@fontsource-variable/inter` and `@fontsource/bebas-neue` (OFL fonts, self-hosted, no Google Fonts request, no tracking).

## Installation and integration

```bash
npm install react react-dom motion lucide-react recharts @fontsource-variable/inter @fontsource/bebas-neue
npm install -D vite @vitejs/plugin-react typescript vitest @types/react @types/react-dom
```

Only official npm packages were installed. No install scripts from unknown projects were run; `npm audit` reports 0 vulnerabilities.

## Dependencies added or removed

Added: the packages above. Removed: none (new project). Not added: three.js, R3F, GSAP, Lenis, AOS, Swiper, Tailwind, shadcn/ui, Magic UI.

## Performance and compatibility

- Initial JS about 144 kB gzip; Recharts (about 109 kB gzip) loads only when a chart is on screen.
- 3D feel comes from CSS `perspective` tilt on pointer devices only; disabled for touch and reduced motion.
- Pointer, keyboard and touch all work: rows use native scroll-snap; skill tabs use arrow keys; dialogs use native `<dialog>`.

## Tests performed

- `npm run build` (typecheck + production build).
- `npm test`: data-integrity tests (contact facts, no GitHub URL invented, every case study complete, every card resolves).
- `python scripts/qa.py`: Edge via Playwright at 1440, 820 and 390 px; 0 console errors; no horizontal overflow; all 11 case routes render; all 53 row cards open; all nav items scroll; view switching reorders rows.

## Rejected and why

See the Decision column. Short version: anything that duplicated `motion`, needed Tailwind, added heavy 3D weight, had no OSI licence (GSAP), or could not be inspected (Aceternity UI).
