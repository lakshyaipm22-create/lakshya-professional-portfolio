/** Products Lakshya built. `live` is used only as a link target and is never printed on the page. */
export interface Shot { src: string; w: number; h: number; title: string; note: string }
export interface Product {
  id: 'fintrinsic' | 'cfa-buddy'
  name: string
  kicker: string
  line: string
  blurb: string
  live: string
  caseId: string
  facts: string[]
  flow: { n: string; s: string }[]
  decisions: { t: string; d: string }[]
  shots: Shot[]
}

const S = (n: string, w: number, h: number, title: string, note: string): Shot => ({ src: `./products/${n}.webp`, w, h, title, note })

export const PRODUCTS: Product[] = [
  {
    id: 'fintrinsic',
    name: 'Fintrinsic',
    kicker: 'Equity research terminal',
    line: 'Research a listed company in one place, with every assumption visible.',
    blurb: 'A full-stack terminal for US and Indian listed companies: financial statements, a ratio lab, an interactive DCF with a sensitivity matrix, peer-based relative valuation and a methodology page. Built solo on free data sources.',
    live: 'https://lakshya-equity-research-terminal.vercel.app',
    caseId: 'fintrinsic',
    facts: ['9,000+ companies', 'US and India', 'DCF with sensitivity matrix', '$0 a month to run'],
    flow: [
      { n: 'Browser', s: 'Next.js 16, React 19, Tailwind' },
      { n: 'Vercel', s: 'Front end' },
      { n: 'FastAPI', s: 'Python 3.11 on Hugging Face Spaces' },
      { n: 'SQLite cache', s: 'TTL with stale fallback' },
      { n: 'Yahoo Finance', s: 'Free data via yfinance' },
    ],
    decisions: [
      { t: 'Search never calls the data vendor', d: 'Company search reads a local table seeded from S&P 500 and Nifty 500 lists, so results are instant and cannot be rate-limited.' },
      { t: 'No empty screens', d: 'When Yahoo throttles a request, the cache serves the last good data while a refresh runs in the background.' },
      { t: 'Deterministic research, no LLM', d: 'Every line of the research summary cites the metric behind it. Stance comes from counting strong and weak signals.' },
      { t: 'Simplifications are documented', d: 'WACC is a 10% base assumption, not CAPM-derived. The methodology page says so.' },
    ],    shots: [
      S('fi-home', 1205, 885, 'Research home', 'Market intelligence, company research, screener, index tracker, comparison and methodology from one start page.'),
      S('fi-discover', 1600, 894, 'Discover companies', 'Filter more than 9,000 companies by country, sector, industry and market cap, and export the result.'),
      S('fi-overview', 1300, 886, 'Company overview', 'Valuation at a glance: price against DCF fair value and the discount to the peer median.'),
      S('fi-chart', 1272, 812, 'Price chart', 'Price history with period return, volatility and a benchmark overlay.'),
      S('fi-financials', 1252, 906, 'Financial statement centre', 'Income statement, balance sheet and cash flow, annual and quarterly, with growth.'),
      S('fi-dcf', 1168, 893, 'DCF workbench', 'Live sliders for growth, margin, tax and WACC. Bear, base and bull cases and a WACC by terminal-growth matrix.'),
      S('fi-comps', 1168, 908, 'Relative valuation', 'P/E, P/B, EV/EBITDA, EV/Sales, EV/FCF, P/CF and PEG against a peer median, with the peers listed.'),
      S('fi-indices', 1600, 877, 'Index directory', '50 indices tracked, 42 with constituent data, across India, the US, Europe and Asia.'),
    ],
  },
  {
    id: 'cfa-buddy',
    name: 'CFA Buddy',
    kicker: 'CFA Level I study platform',
    line: 'Practice, track confidence and plan revision in one app.',
    blurb: 'A study companion I built while preparing for CFA Level I: practice questions tagged by confidence, timed mock exams, spaced-repetition flashcards, a formula centre, a learning-outcome tracker and a mistake book.',
    live: 'https://cfa-buddy.vercel.app',
    caseId: 'cfa-buddy',
    facts: ['1,500+ confidence-tagged questions', 'SM-2 flashcards', 'Timed mock exams', '288 commits'],
    flow: [
      { n: 'Browser', s: 'Next.js 16 App Router, React 19' },
      { n: 'Feature modules', s: '30+ modules, Zod-validated' },
      { n: 'localStorage', s: 'Works with no sign-in' },
      { n: 'Prisma schema', s: '22 models, ready for Supabase' },
      { n: 'PWA', s: 'Installable, offline caching' },
    ],
    decisions: [
      { t: 'Confidence on every question', d: 'Each of the 1,500+ questions is tagged High, Medium or Low, so a correct guess can be told apart from a sound answer.' },
      { t: 'Your data stays with you', d: 'Study history lives in the browser, with export, import and reset in settings. No account is needed.' },
      { t: 'Errors sorted by cause', d: 'The mistake book separates misconceptions from knowledge gaps and builds a retest from them.' },
      { t: 'Tested like a product', d: '39 test files across unit, property-based (fast-check) and Playwright end-to-end tests.' },
    ],    shots: [
      S('cb-dashboard', 1600, 820, 'Dashboard', 'A daily study plan, accuracy trend, weekly progress and quick actions.'),
      S('cb-heatmap', 1600, 821, 'Topic performance heatmap', 'Every topic by subject, coloured by accuracy, so weak areas show at a glance.'),
      S('cb-los', 1600, 810, 'Learning-outcome tracker', 'Coverage across the curriculum, with a progress grid for each learning outcome statement.'),
      S('cb-formula', 1600, 813, 'Formula centre', 'Searchable, bookmarkable formulas grouped by subject, with a recall quiz.'),
      S('cb-mistakes', 1600, 820, 'Mistake book', 'Errors sorted into misconceptions and knowledge gaps, with a retest generator.'),
    ],
  },
]

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id)
