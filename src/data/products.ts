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
  finance: string[]
  ai: string[]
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
    blurb: 'A research terminal for US and Indian listed companies: financial statements, a ratio lab, an interactive DCF with a sensitivity matrix, peer-based relative valuation and a methodology page. Built solo on free data sources.',
    live: 'https://lakshya-equity-research-terminal.vercel.app',
    caseId: 'fintrinsic',
    facts: ['9,000+ companies', 'US and India', 'DCF with sensitivity matrix', '$0 a month to run'],
    finance: ['Discounted cash flow (DCF) valuation', 'Sensitivity table: discount rate against growth', 'Relative valuation on 7 multiples vs peers', 'Peer selection by industry and size', '25+ ratios, incl. ROIC, Altman Z, Piotroski F', 'Currency normalisation for cross-listed stocks'],
    ai: ['Wrote the valuation spec, AI agents wrote the code', 'Chose rule-based numbers over AI-written ones, so each can be traced', 'Reviewed the agents\u2019 output against the methodology', 'Shipped a live app solo, at $0 a month'],
    decisions: [
      { t: 'Instant search', d: 'Search runs on a stored list of S&P 500 and Nifty 500 companies, so it never waits on a data provider.' },
      { t: 'No empty screens', d: 'When Yahoo throttles a request, the cache serves the last good data while a refresh runs in the background.' },
      { t: 'Numbers are never AI-written', d: 'The research summary follows fixed rules, and every line cites the metric behind it.' },
      { t: 'Simplifications are documented', d: 'WACC is a 10% base assumption, not CAPM-derived. The methodology page says so.' },
    ],
    shots: [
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
    facts: ['1,500+ confidence-tagged questions', 'Spaced-repetition flashcards', 'Timed mock exams', '288 commits'],
    finance: ['CFA Level I curriculum, topic by topic', 'Learning-outcome tracker across all subjects', '130+ formulas with a recall quiz', 'Error analysis: misconception or knowledge gap', 'Spaced repetition for revision timing'],
    ai: ['Specified the product, AI agents built it', 'AI-written answer explanations inside the app', 'Reviewed the work through 288 commits and pull requests', 'Automated tests to catch what the agents get wrong'],
    decisions: [
      { t: 'Confidence on every question', d: 'Each of the 1,500+ questions is tagged High, Medium or Low, so a correct guess can be told apart from a sound answer.' },
      { t: 'Works without an account', d: 'Study history stays in your browser, with export, import and reset in settings.' },
      { t: 'Errors sorted by cause', d: 'The mistake book separates misconceptions from knowledge gaps and builds a retest from them.' },
      { t: 'Checked by automated tests', d: '39 test files check the app, including random-input and full click-through tests.' },
    ],
    shots: [
      S('cb-dashboard', 1600, 820, 'Dashboard', 'A daily study plan, accuracy trend, weekly progress and quick actions.'),
      S('cb-heatmap', 1600, 821, 'Topic performance heatmap', 'Every topic by subject, coloured by accuracy, so weak areas show at a glance.'),
      S('cb-los', 1600, 810, 'Learning-outcome tracker', 'Coverage across the curriculum, with a progress grid for each learning outcome statement.'),
      S('cb-formula', 1600, 813, 'Formula centre', 'Searchable, bookmarkable formulas grouped by subject, with a recall quiz.'),
      S('cb-mistakes', 1600, 820, 'Mistake book', 'Errors sorted into misconceptions and knowledge gaps, with a retest generator.'),
    ],
  },
]

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id)
