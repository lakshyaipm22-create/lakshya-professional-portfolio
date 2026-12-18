# Lakshya Jain: professional portfolio

An interactive, Netflix-inspired portfolio for finance and investment banking recruiters. Static site: React 19, TypeScript, Vite, `motion`, Recharts, Lucide. No backend, no trackers, no paid services.

**Live site:** https://lakshyaipm22-create.github.io/lakshya-professional-portfolio/

This repository is independent of any other project of mine.

## What is in it

- Cinematic opening and "Who's exploring?" profile gate (Finance, Investment Banking, Strategy & Consulting, All Access). A "View" menu switches between six perspectives and reorders rows.
- Eight horizontal discovery rows (touch, arrows, keyboard), skill universe, investment banking case-study room, sticky-year career timeline, "Beyond the boardroom", evidence gallery with privacy mode, contact section.
- Eleven case studies at `#/p/<id>` with the twelve required sections, charts built from the source reports, and clear attribution (individual, team, co-authored).
- CV download (`public/Lakshya_Jain_CV.pdf`, generated from the same data) and a printable CV at `#/cv`.
- Reduced-motion support, skip link, keyboard-operable tabs and dialogs, Open Graph card, JSON-LD.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # data-integrity tests
npm run build      # typecheck + production build to dist/
npm run preview    # serve dist/ at http://localhost:4173
```

Browser QA and assets (need Python + Playwright and Edge or Chrome installed):

```bash
npm run build && npm run preview &
python scripts/qa.py            # screenshots, console errors, overflow, interactions
python scripts/make_assets.py   # regenerates the CV PDF and og.png
```

## Edit content

All content lives in `src/data/`:

| File | Content |
|---|---|
| `profile.ts` | Name, emails, LinkedIn, **GitHub URL (empty = hidden)**, photo path, employer-name switch |
| `cases.ts` | The 11 case studies |
| `items.ts` | Row cards, row order per view |
| `skills.ts`, `timeline.ts`, `evidence.ts`, `cv.ts` | Skills, timeline, evidence list, CV text |

To add a portrait: put `photo.jpg` in `public/` and set `photo: './photo.jpg'`. To add certificate scans: put files in `public/evidence/`, set `src` in `evidence.ts` (privacy mode blurs them by default). Only publish scans with ID numbers and photos redacted.

## Deploy (GitHub Pages)

Deployed from the `gh-pages` branch (Settings, Pages, Source: Deploy from a branch, `gh-pages` / root).

```bash
npm run build && npm run deploy   # pushes dist/ to the gh-pages branch of origin
```

A GitHub Actions alternative is in `deploy/github-actions-pages.yml.example`: copy it to `.github/workflows/deploy.yml` (needs a token with the `workflow` scope) and set the Pages source to GitHub Actions. The site uses hash routing and a relative base, so it works under the `/lakshya-professional-portfolio/` path and on any static host unchanged.

## Confidentiality

Employer and client names, investor names, client financials and source dossiers are not in this repository. `.gitignore` blocks `private/`, spreadsheets and Power BI files. Keep source documents outside the repo.

## Research

`GITHUB_RESEARCH.md` documents the open-source libraries evaluated and chosen.

## Content to verify before sending widely

See `CONFIRMATIONS.md`.
