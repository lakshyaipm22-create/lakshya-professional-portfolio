import { CFA_SCORE, EMPLOYER } from './profile'
import { V } from './visuals'

export interface Case {
  id: string
  title: string
  kicker: string
  org: string
  period: string
  role: string
  scope: 'Individual' | 'Team' | 'Co-authored'
  scopeNote: string
  context: string
  problem: string
  objective: string
  responsibilities: string[]
  method: { t: string; d: string }[]
  tools: string[]
  evidence: { label: string; note: string }[]
  deliverables: string[]
  outcomes: { v: string; l: string }[]
  learnings: string[]
  chart?: 'valuation' | 'emh'
  mandates?: { sector: string; summary: string; did: string[] }[]
  deep?: Deep
  confidential?: string
  figs?: Record<string, Fig>
}

export interface DeepMandate {
  tag: 'Mandate 1' | 'Mandate 2' | 'Mandate 3'
  sector: string
  business: string
  did: string[]
  signature: { title: string; text: string }
  framing: string
  notMine: string[]
}

/** Extra sections for the Quest Profin page. Sector descriptors only: no client, investor or peer names. */
export interface Deep {
  boundaries: { claim: string[]; notClaim: string[] }
  scale: { v: string; l: string }[]
  workstreams: { name: string; what: string; mandates: string }[]
  mandates: DeepMandate[]
}

export interface Fig { src: string; w: number; h: number; alt: string }

const conf =
  'Client and employer identities, investor names, client financials and source documents are withheld. Sector and method are shown; underlying files are not public.'

export const CASES: Case[] = [
  {
    id: 'ib-internship',
    title: 'Private capital raising: three live mandates',
    kicker: 'Investment banking internship',
    org: EMPLOYER,
    period: 'May to Jul 2026',
    role: 'Investment Banking Intern, Advisory for Private Capital Raising',
    scope: 'Individual',
    scopeNote: 'My workstreams are stated as mine. Mandate outcomes, outreach and deal decisions belonged to the deal team and managers.',
    context:
      'A boutique advisory firm helping Indian mid-market companies raise private equity. I supported three concurrent mandates in different sectors, each needing an investor-ready story, a defensible valuation view and a targeted investor list.',
    problem:
      'Each company had a different business model and a different gap in its fundraising case: a catalogue-plus-bulk sourcing model with thin history, an incentive-dependent ethanol plant, and a subsidy-linked solar EPC business with long receivable cycles. Investors would test each of those points.',
    objective:
      'Turn mandate and industry research into investor material, benchmark each company against relevant peers, and build a screened, prioritised investor universe for the managers to approach.',
    responsibilities: [
      'Drafted and revised assigned sections of investor memoranda from supplied templates (about 15 pages on one mandate, 5 to 10 on another).',
      'Selected operating and valuation peers by business model, revenue streams, geography and size; benchmarked 10+ comparable companies on growth, margins and multiples.',
      'Built trading-comparables analyses and supported DCF work on existing models.',
      'Screened and prioritised 120+ PE and VC investors (combined across mandates) by sector, cheque size, stage, geography and portfolio fit.',
      'Built Power BI dashboards from client sales data and from public scheme data to make the investment case explorable.',
      'Supported investor calls and raised mandate-specific follow-up questions on business and transaction requirements.',
    ],
    method: [
      { t: 'Understand', d: 'Business model, revenue streams, competitors and fundraising need.' },
      { t: 'Benchmark', d: 'Peer universe, operating comparison, multiples, with comparability caveats.' },
      { t: 'Frame', d: 'Investor-ready narrative: moat, financials, use of funds, risks.' },
      { t: 'Target', d: 'Investor universe screened for sector, cheque size, stage and fit.' },
      { t: 'Support', d: 'Trackers, collateral, investor call follow-ups.' },
    ],
    tools: ['Excel', 'PowerPoint', 'Power BI (DAX)', 'S&P Capital IQ', 'Bloomberg', 'Thomson Reuters', 'Screener.in', 'TradingView', 'Koyfin', 'Tracxn', 'Crunchbase'],
    evidence: [
      { label: 'Power BI dashboard: sales view', note: 'Redacted screenshot available on request' },
      { label: 'Power BI dashboard: market view', note: 'Redacted screenshot available on request' },
      { label: 'Peer benchmarking sheet', note: 'Anonymised extract available on request' },
    ],
    deliverables: [
      '50+ pages of investor memorandum, company profile and fundraising collateral across the three mandates (combined)',
      'Peer benchmarking and trading-comparables workbooks',
      'Investor screening and pipeline trackers',
      'Power BI dashboards on client sales data and public scheme data',
    ],
    outcomes: [
      { v: '3', l: 'PE fundraising mandates supported' },
      { v: '₹100 Cr+', l: 'combined mandate size' },
      { v: '120+', l: 'investors screened (combined)' },
      { v: '10+', l: 'comparable companies benchmarked' },
      { v: '50+', l: 'pages of investor material (combined)' },
      { v: '~10%', l: 'implied valuation movement on one client after incentive estimates entered the existing model (observed; not attributed solely to my work)' },
    ],
    learnings: [
      'A fundraising story needs a defensible business model, execution risks and cash flows, not only a deck.',
      'Peers for a business model are not always valuation comparables; say why each is in or out.',
      'Projected benefits are not cash received. Separate approved, applied and potential incentives before they reach a valuation.',
      'A name in an investor tracker is a prospect, not interest.',
    ],
    mandates: [
      {
        sector: 'Specialty chemicals / pharma CDMO',
        summary: 'Catalogue-led, bulk-backed sourcing platform for pharma, biotech and research customers raising a pre-Series A equity round.',
        did: [
          'Researched and reworked about 15 pages of the investor memorandum: company overview, moat, operations, financial forecast.',
          'Operating benchmarking against specialty-chemical and life-science peers; noted that a distributor and a manufacturer have different margin structures.',
          'Investor screening and tracker for managers.',
          'Power BI dashboard on the company sales register: value by month, country, state and sales employee.',
        ],
      },
      {
        sector: 'Grain-based ethanol / biofuels',
        summary: 'Operating grain-based ethanol plant selling fuel ethanol and co-products, where policy incentives affect project economics.',
        did: [
          'Proactively researched central and state incentive schemes from official sources and checked eligibility and status with company executives.',
          'Helped feed incentive estimates into an existing financial model; did not build the original model.',
          'Separated received, approved, applied and potential benefits.',
          '5 to 10 pages of the memorandum, investor and industry research.',
        ],
      },
      {
        sector: 'Solar agricultural pumps / rooftop solar',
        summary: 'Tender-led EPC and installation business, with receivables and subsidy timing as key investor questions.',
        did: [
          'Reconstructed competitor installations for the standalone off-grid pump segment from annual reports, disclosures and tender data; computed segment market share against a national denominator.',
          'Built a Power BI market-intelligence dashboard end to end.',
          'Peer and industry research, investor screening across equity and receivable-financing routes.',
        ],
      },
    ],
    deep: {
      boundaries: {
        claim: [
          'Investment Banking Intern, 4 May to 10 July 2026, supporting three private capital-raising mandates.',
          'Drafted and researched assigned investor memorandum sections from supplied templates.',
          'Built investor universes and screening trackers that the managers used for outreach.',
          'Selected peers and ran trading-comparables benchmarking.',
          'Supported existing financial models by reviewing assumptions and incorporating research inputs.',
          'Built Power BI dashboards on client sales data and on public scheme and tender data.',
          'Researched incentive schemes on my own initiative and fed the estimates into an existing model.',
        ],
        notClaim: [
          'Leading or closing any fundraise.',
          'Building a complete financial model or a full DCF from scratch.',
          'Personally contacting every investor or leading negotiations.',
          'The working-capital ratio analysis on the first mandate.',
          'Causing the valuation movement on the second mandate through my work alone.',
        ],
      },
      scale: [
        { v: '₹100 Cr+', l: 'raises supported, combined across the three mandates' },
        { v: '50+', l: 'pages of investor memorandum content contributed, combined' },
        { v: '120+', l: 'investors screened, combined' },
        { v: '3 to 4', l: 'investor calls attended, approximate' },
      ],
      workstreams: [
        { name: 'Investor memorandum sections', what: 'Researched and drafted assigned sections from templates supplied by the team, not from scratch.', mandates: 'All three' },
        { name: 'Investor universe and screening', what: 'Built and maintained investor trackers for the managers\' outreach; I was not solely responsible for outreach or negotiation.', mandates: 'All three' },
        { name: 'Trading comparables and peer benchmarking', what: 'Selected peers by business model and benchmarked them, flagging where comparables are imperfect.', mandates: 'All three' },
        { name: 'Financial-model support', what: 'Reviewed assumptions and incorporated research inputs into existing models.', mandates: 'Mandates 1 and 2' },
        { name: 'Power BI dashboards', what: 'A sales-register dashboard for one company and a market-intelligence dashboard built end to end for another.', mandates: 'Mandates 1 and 3' },
        { name: 'Proactive incentive research', what: 'Read official scheme notifications, checked eligibility with company executives and helped turn the findings into estimates.', mandates: 'Mandate 2' },
      ],
      mandates: [
        {
          tag: 'Mandate 1',
          sector: 'Specialty chemicals / pharma CDMO sourcing platform',
          business: 'A catalogue-led plus bulk-sales sourcing and distribution platform serving pharma, biopharma, CROs and CDMOs, academia and analytical labs.',
          did: [
            'Researched and prepared about 15 pages of the investor memorandum: company overview, advantages and moat, operations and the financial forecast page.',
            'Researched peers and ran trading comparables against specialty-chemical and life-science distributors and manufacturers.',
            'Built the investor screening tracker, with about 65 populated investor rows for this mandate.',
            'Built a Power BI dashboard on the company\'s sales-register data (8,702 transaction records for FY25-26).',
          ],
          signature: { title: 'Peer and investor groundwork', text: 'Peer analysis plus a structured investor universe that gave the managers a ready list to approach.' },
          framing: 'I helped convert a complex early-stage specialty-chemical sourcing business into an investor-facing proposition, through financial and peer analysis and a structured investor universe.',
          notMine: ['The working-capital ratio analysis.'],
        },
        {
          tag: 'Mandate 2',
          sector: 'Grain-based ethanol / biofuels',
          business: 'An operating grain-based ethanol producer (maize and surplus rice) selling fuel-grade ethanol to oil marketing companies, plus co-products DDGS and corn oil, in commercial operation since July 2024.',
          did: [
            'Researched and screened investors end to end, both strategic and financial.',
            'Contributed 5 to 10 pages of the investor memorandum.',
            'Spent about 25% of my internship time on this mandate.',
            'Separated received, approved, applied and potential incentive benefits before they reached any estimate.',
          ],
          signature: { title: 'Incentive research on my own initiative', text: 'Identified central and state incentive schemes, central interest subvention and PLI among them, read the official notifications, checked eligibility with company executives and helped translate the findings into estimates in an existing model.' },
          framing: 'Proactively researched applicable central and state incentives and helped incorporate the findings into financial assumptions used in the client\'s capital-raise materials.',
          notMine: ['Building the original financial model.', 'Calculating the valuation bridge.', 'Causing the valuation movement alone. The roughly 10% movement was observed, not attributed to my work.'],
        },
        {
          tag: 'Mandate 3',
          sector: 'Solar agricultural pumps (PM-KUSUM) and rooftop solar EPC',
          business: 'A distributed solar EPC and execution platform covering solar agricultural pumps, mainly PM-KUSUM Component B tenders, and residential and commercial rooftop solar, plus operations and maintenance.',
          did: [
            'Researched peers and trading multiples, flagged as imperfect comparables.',
            'Screened investors across equity and factoring or working-capital financing routes.',
            'Built an end-to-end Power BI market-intelligence dashboard: installations by year, state, brand and pump type.',
          ],
          signature: { title: 'Component B market-share reconstruction', text: 'Built my own formula: a competitor\'s Component B installations divided by total national Component B installations, times 100. Where companies did not disclose Component B separately, I triangulated annual reports, company disclosures, earnings calls and tender-level data.' },
          framing: 'Built a market-share methodology and Power BI dashboard to track competitor positioning in the PM-KUSUM solar-pump segment, reconciling inconsistent company disclosures with tender-level data.',
          notMine: ['The company\'s own reported scale and project figures, which come from the investor material and are not my performance.'],
        },
      ],
    },
    confidential: conf,
  },
  {
    id: 'cg-power',
    title: 'CG Power & Industrial Solutions: equity research report',
    kicker: 'CFA Research Challenge, SCMHRD college round',
    org: 'SCMHRD, Pune',
    period: 'Jul 2026',
    role: 'Team member (team of 5)',
    scope: 'Team',
    scopeNote: '2nd runner-up in the SCMHRD college round. A joint report and deck by five MBA students. My contribution is listed below; the team owns the recommendation.',
    context:
      'CG Power is a Murugappa-group engineering company with Industrial Systems, Power Systems and a new Semiconductor business, trading at a large premium to peers after a strong re-rating.',
    problem:
      'Does the share price already discount years of flawless execution, particularly on the semiconductor ramp and the transformer capacity build-out?',
    objective: 'Reach a valuation-led recommendation using DCF, forward peer multiples and a segment sum-of-the-parts, and stress the thesis with earnings-quality and risk analysis.',
    responsibilities: [
      'Analysed segment economics, margins, returns, liquidity, solvency and working capital.',
      'Tested earnings quality with DuPont, Altman Z, Beneish M and Piotroski F scores.',
      'Worked on the DCF: bottom-up segment forecast, regression beta against the Nifty 500, WACC and a WACC / terminal-growth sensitivity.',
      'Worked on forward peer multiples and the segment SOTP behind the 30/40/30 weighted target price.',
      'Assessed industry structure, management guidance versus delivery, SWOT, ESG, key audit matters and a risk matrix; framed bull and bear cases.',
    ],
    method: [
      { t: 'Business', d: 'Segments, capacity, order book, shareholding.' },
      { t: 'Financials', d: 'Five-year ratios and quality scores.' },
      { t: 'DCF', d: 'Segment build, CAPM, WACC 10.42%, terminal growth 5%.' },
      { t: 'Relative', d: 'Forward EV/EBITDA, EV/Sales, P/E on peer medians.' },
      { t: 'SOTP', d: 'Segment EV/Sales with 10% holdco discount.' },
      { t: 'Blend', d: '30% DCF, 40% comps, 30% SOTP.' },
    ],
    tools: ['Excel', 'LSEG Workspace', 'Screener.in', 'PowerPoint', 'Regression beta', 'Sensitivity tables'],
    evidence: [
      { label: 'Valuation summary slide', note: 'Football-field style build-up from the team deck' },
      { label: 'DCF sensitivity grid', note: 'WACC x terminal growth, 25 outcomes' },
    ],
    deliverables: ['22-page equity research report', '43-slide presentation deck', 'Linked DCF, relative and SOTP valuation workbook'],
    outcomes: [
      { v: '₹455', l: 'weighted target price vs ₹883.5 CMP' },
      { v: '-48.5%', l: 'implied downside: Reduce / Sell' },
      { v: '₹287', l: 'DCF value per share' },
      { v: '₹624', l: 'SOTP value per share' },
      { v: '2nd', l: 'runner-up, SCMHRD college round' },
    ],
    learnings: [
      'Three methods that all sit well below the price make the conclusion robust to any single assumption.',
      'Sum-of-the-parts on EV/Sales is weakest where segment margins differ from peers; state that limit.',
      'Ratio drift (ROE, ROA, turnover) can reflect balance-sheet clean-up and capex gestation rather than weakness.',
    ],
    chart: 'valuation',
  },
  {
    id: 'valuation-dcf',
    title: 'Equity valuation: Tata Motors and Sun Pharma (DCF)',
    kicker: 'Finance club training and valuation project',
    org: 'IIFT Kakinada (FMA)',
    period: '2023 to 2024',
    role: 'Model builder and trainer',
    scope: 'Individual',
    scopeNote: 'Built as part of the club curriculum I led and used to train 30 junior members.',
    context: 'Two listed companies from different sectors, automobiles and pharma, valued on intrinsic cash-flow value.',
    problem: 'How sensitive is intrinsic value to terminal-value and growth assumptions for cyclical and defensive businesses?',
    objective: 'Estimate intrinsic value with a DCF built from historical statements and test the key assumptions.',
    responsibilities: [
      'Forecast revenue, profitability and free cash flows from historical financial statements.',
      'Estimated intrinsic value with DCF.',
      'Tested terminal-value and growth assumptions.',
      'Used the models to train 30 junior members in financial modelling, DCF valuation and fundamental analysis.',
    ],
    method: [
      { t: 'Statements', d: 'Historical financial statement analysis.' },
      { t: 'Forecast', d: 'Revenue, margin and free cash flow.' },
      { t: 'Discount', d: 'DCF to enterprise and equity value.' },
      { t: 'Stress', d: 'Terminal value and growth sensitivity.' },
    ],
    tools: ['Excel', 'Three-statement modelling', 'WACC and CAPM'],
    evidence: [{ label: 'DCF model screenshots', note: 'Available on request' }],
    deliverables: ['Two DCF valuation models', 'Training sessions for 30 members'],
    outcomes: [
      { v: '2', l: 'full DCF models' },
      { v: '30', l: 'juniors trained' },
    ],
    learnings: ['Terminal value dominates a DCF, so its assumptions deserve the most testing.'],
  },
  {
    id: 'emh-crypto',
    title: 'Efficient Market Hypothesis in crypto markets',
    kicker: 'Published research paper',
    org: 'NDIM Anusandhaan, with IIFT co-authors',
    period: 'Dec 2024',
    role: 'Co-author',
    scope: 'Co-authored',
    scopeNote: 'Three authors from IIFT Kakinada.',
    context: 'Cryptocurrencies trade 24/7, react to social and regulatory news, and are far more volatile than equities.',
    problem: 'Do Bitcoin, Ethereum and Binance Coin follow a random walk, as weak-form market efficiency predicts?',
    objective: 'Test weak-form efficiency on daily data from 1 Apr 2021 to 31 Mar 2024.',
    responsibilities: [
      'Co-authored the study and the methodology.',
      'Computed log returns and descriptive statistics, including skewness, kurtosis and Jarque-Bera normality tests.',
      'Ran Lo-MacKinlay variance ratio tests at the optimal lag for each asset.',
    ],
    method: [
      { t: 'Data', d: 'Adjusted daily closes, Yahoo Finance.' },
      { t: 'Returns', d: 'rt = ln(Pt / Pt-1).' },
      { t: 'Tests', d: 'Variance ratio vs random walk null.' },
      { t: 'Read', d: 'p-values against 5% significance.' },
    ],
    tools: ['Python', 'Excel', 'Variance ratio test', 'Time-series analysis'],
    evidence: [{ label: 'Published paper', note: 'Full text available on request' }],
    deliverables: ['Research paper, 11 pages with references'],
    outcomes: [
      { v: '0.3125', l: 'Bitcoin p-value (lag 9): strongest efficiency' },
      { v: '0.1749', l: 'Binance Coin p-value (lag 1)' },
      { v: '0.0555', l: 'Ethereum p-value (lag 6): near the 5% line' },
    ],
    learnings: [
      'None of the three rejects the random walk at 5%, but efficiency varies by asset and by period.',
      'Liquidity and adoption plausibly explain why Bitcoin is the most efficient of the three.',
    ],
    chart: 'emh',
  },
  {
    id: 'fintrinsic',
    title: 'Fintrinsic: equity research web app',
    kicker: 'Personal product build',
    org: 'Personal project',
    period: 'Jun 2026',
    role: 'Product owner and builder, directing AI coding agents',
    scope: 'Individual',
    scopeNote: 'Built solo with AI coding agents (Kiro).',
    context: 'Equity research workflows are spread across spreadsheets, paid terminals and PDFs. Fintrinsic brings company search, financial statements, ratios, DCF, peer valuation and a plain-language methodology into one terminal for US and Indian listed companies.',
    problem: 'Can screening, ratio analysis, DCF and peer comparison sit in one explainable tool on free market data?',
    objective: 'Ship a working research terminal where every valuation assumption is visible and every research claim cites the metric it comes from.',
    responsibilities: [
      'Specified features and the valuation logic: explainable DCF with a sensitivity matrix, and relative valuation with a documented peer-selection method.',
      'Directed AI coding agents across a Python API and a TypeScript front end.',
      'Added market heatmaps, an index directory with constituent data, side-by-side company comparison and a discover screener.',
      'Specified a tiered peer-selection waterfall with coverage disclosed on every comps view, FX normalisation for cross-listed companies, and a methodology page that documents sources and assumptions.',
    ],
    method: [
      { t: 'Data', d: 'yfinance and other free sources, cached in SQLite.' },
      { t: 'API', d: 'Python, FastAPI and pandas, hosted on Hugging Face Spaces.' },
      { t: 'Valuation', d: 'DCF with live sliders and a sensitivity matrix; peer multiples against a median.' },
      { t: 'UI', d: 'Next.js, TypeScript and Tailwind, deployed on Vercel.' },
    ],
    tools: ['Python', 'FastAPI', 'pandas', 'SQLite', 'Next.js', 'TypeScript', 'Tailwind CSS', 'yfinance', 'Vercel', 'Hugging Face Spaces', 'Kiro'],
    evidence: [{ label: 'Live app and screenshots', note: 'See the Product tour tab' }],
    deliverables: ['Company workspace with overview, research summary, financials, ratios, DCF, comps and analytics tabs', 'Annual and quarterly income statement, balance sheet and cash flow with growth', 'Ratio lab with 25+ metrics, including Altman Z, Piotroski F and ROIC', 'Interactive DCF with bear, base and bull cases and a WACC by terminal-growth matrix', 'Relative valuation on seven multiples against a peer median, with a football-field range', 'Discover screener, index directory and company comparison', 'Methodology page'],
    outcomes: [
      { v: '9,000+', l: 'companies covered' },
      { v: '50', l: 'indices tracked' },
      { v: '25+', l: 'ratios in the ratio lab' },
      { v: '7', l: 'peer multiples in relative valuation' },
    ],
    learnings: ['Directing agents works when the valuation logic is specified precisely.', 'Visible assumptions make a model more trustworthy than a precise-looking number.'],
  },
  {
    id: 'cfa-buddy',
    title: 'CFA Buddy: CFA Level I study platform',
    kicker: 'Personal product build',
    org: 'Personal project',
    period: 'Jul to Nov 2026',
    role: 'Product owner and builder, directing AI coding agents',
    scope: 'Individual',
    scopeNote: `Built while preparing for CFA Level I, which I passed in August 2026 with a score of ${CFA_SCORE}.`,
    context: 'CFA Level I candidates usually split their study across question banks, flashcards, formula sheets and revision plans in separate tools. CFA Buddy puts these in one app, with every one of its 1,500+ questions tagged High, Medium or Low confidence.',
    problem: 'Study time is lost to switching tools and to not knowing which topics are weak.',
    objective: 'One app for practice, confidence tracking, mock exams, spaced repetition and revision planning.',
    responsibilities: [
      'Built a bank of 1,500+ questions, each with a confidence-level tag (High, Medium or Low), so a candidate can tell sound conceptual decisions from guesses.',
      'Defined the product: question practice with confidence tracking, timed mock exams, SM-2 spaced-repetition flashcards, formula centre, revision planner.',
      'Designed a 22-model Prisma schema and Zod-validated API routes.',
      'Added a streaming AI explanation feature using the OpenAI API.',
      'Built insights on top of practice data: a topic performance heatmap, a learning-outcome tracker and a mistake book that sorts errors into misconceptions and knowledge gaps.',
      'Ran the work through reviewed pull requests with unit, property-based and end-to-end tests, directing AI coding agents.',
    ],
    method: [
      { t: 'Product', d: 'Learner flows and spaced repetition.' },
      { t: 'Data', d: 'Study data kept in the browser today; a 22-model Prisma schema is ready for a database.' },
      { t: 'API', d: 'Zod-validated routes.' },
      { t: 'Quality', d: 'Vitest, fast-check, Playwright.' },
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Prisma', 'Zod', 'OpenAI API', 'Vitest', 'fast-check', 'Playwright'],
    evidence: [{ label: 'Live app and screenshots', note: 'See the Product tour tab' }],
    deliverables: ['Practice and mock exam modules with 1,500+ confidence-tagged questions', 'SM-2 flashcards', 'Formula centre with 130+ formulas', 'Topic performance heatmap, learning-outcome tracker and mistake book', 'Revision planner and exam plan'],
    outcomes: [
      { v: '1,500+', l: 'practice questions with High / Medium / Low confidence tags' },
      { v: '288', l: 'commits through reviewed PRs' },
      { v: '22', l: 'database models' },
      { v: '4', l: 'months' },
    ],
    learnings: ['Property-based tests catch edge cases that examples miss.', 'A product is a set of decisions about the user, not only code.'],
  },
  {
    id: 'catalytics',
    title: 'Business and data analytics internship',
    kicker: 'Analytics internship',
    org: 'Catalytics Datum Pvt. Ltd., Bangalore',
    period: 'Mar to Apr 2024',
    role: 'Intern, Business Analytics and Data Analytics',
    scope: 'Individual',
    scopeNote: 'Individual analyst role on company datasets.',
    context: 'A data analytics company working with client datasets on revenue, cost and operations.',
    problem: 'Raw data carried gaps and inconsistencies that hid what drove revenue, cost and performance.',
    objective: 'Clean the data, find the performance drivers and show them to management.',
    responsibilities: [
      'Analysed 3 large datasets in Python to isolate revenue, cost and operational drivers.',
      'Automated EDA and data-quality checks in Jupyter on 1.2 lakh+ records.',
      'Quantified links between profitability, pricing and performance with statistical and correlation analysis.',
      'Built 10+ Power BI dashboards of financial and operational trends.',
    ],
    method: [
      { t: 'Profile', d: 'Automated EDA and quality checks.' },
      { t: 'Analyse', d: 'Correlation and driver analysis.' },
      { t: 'Visualise', d: 'Power BI dashboards.' },
      { t: 'Advise', d: 'Insights for management decisions.' },
    ],
    tools: ['Python', 'Jupyter', 'Power BI', 'Statistics'],
    evidence: [{ label: 'Dashboard samples', note: 'Available on request' }],
    deliverables: ['Automated data-quality checks', '10+ Power BI dashboards'],
    outcomes: [
      { v: '3', l: 'datasets analysed' },
      { v: '1.2 lakh+', l: 'records checked' },
      { v: '10+', l: 'dashboards' },
    ],
    learnings: ['Automate data quality first; analysis built on unchecked data is unreliable.'],
  },
  {
    id: 'reach',
    title: 'Career mentorship for people with disabilities: market sizing',
    kicker: 'Live consulting project, USA client',
    org: 'Reach Career Mentoring (USA, Remote)',
    period: 'Jan to Mar 2024',
    role: 'Business research and market analytics',
    scope: 'Individual',
    scopeNote: 'Research workstream on a live project for a US-based client.',
    context: 'Reach Career Mentoring provides career mentorship for people with disabilities.',
    problem: 'How big is the opportunity, and does targeted mentorship measurably help career advancement?',
    objective: 'Size the market and assess the mentorship-to-advancement link to support an opportunity assessment.',
    responsibilities: [
      'Sized the market from 15+ datasets.',
      'Assessed the link between targeted mentorship and career advancement.',
      'Synthesised the datasets into structured market insights.',
      'Defined audience segments and user personas.',
    ],
    method: [
      { t: 'Collect', d: '15+ datasets.' },
      { t: 'Size', d: 'TAM and wage-gap opportunity.' },
      { t: 'Test', d: 'Mentorship and promotion link.' },
      { t: 'Segment', d: 'Personas for recommendations.' },
    ],
    tools: ['Excel', 'Market research', 'Dataset synthesis'],
    evidence: [{ label: 'Market sizing summary', note: 'Available on request' }],
    deliverables: ['Market sizing', 'Opportunity assessment', 'Audience segments and personas'],
    outcomes: [
      { v: '~439K', l: 'TAM' },
      { v: '$12B+', l: 'wage-gap opportunity' },
      { v: '6x', l: 'promotion uplift linked to mentorship' },
    ],
    learnings: ['Opportunity sizing needs a clear definition of who is in the addressable market.'],
  },
  {
    id: 'capital-investus',
    title: 'Dragon fruit market entry research',
    kicker: 'Market research and business development internship',
    org: 'Capital Investus, Hyderabad',
    period: 'May to Jun 2023',
    role: 'Intern, Market Research, Business Development and Strategy',
    scope: 'Team',
    scopeNote: 'I led a 7-member team on the primary research; the wider work crossed Marketing, Research and Finance.',
    context: 'Evaluating the Indian dragon fruit market for a go-to-market strategy.',
    problem: 'Where is demand, who competes, and how do imports and tariffs shape the opportunity?',
    objective: 'Shape a go-to-market strategy from primary research and trade data.',
    responsibilities: [
      'Led a 7-member team on primary market research across 20+ Indian states.',
      'Benchmarked 6 international competitors and analysed imports, tariffs and trade patterns using TradeMap and Tridge.',
      'Ran outreach and business-development campaigns.',
      'Organised a business case competition and an industry session.',
    ],
    method: [
      { t: 'Primary', d: 'Field research across 20+ states.' },
      { t: 'Trade', d: 'TradeMap and Tridge data.' },
      { t: 'Benchmark', d: '6 international competitors.' },
      { t: 'Recommend', d: 'Go-to-market inputs.' },
    ],
    tools: ['TradeMap', 'Tridge', 'Excel', 'Survey research'],
    evidence: [{ label: 'Research summary', note: 'Available on request' }],
    deliverables: ['Market research findings', 'Competitor benchmark', 'Go-to-market inputs'],
    outcomes: [
      { v: '500+', l: 'leads generated' },
      { v: '560+', l: 'case competition participants' },
      { v: '150+', l: 'industry session attendees' },
      { v: '20+', l: 'states covered' },
    ],
    learnings: ['Primary research tells you what trade data cannot, and the reverse.'],
  },
  {
    id: 'fma',
    title: 'Financial Management Association: President',
    kicker: 'Leadership',
    org: 'FMA, IIFT Kakinada',
    period: 'Sep 2023 to Dec 2024',
    role: 'President',
    scope: 'Team',
    scopeNote: 'Results below are club results delivered by a 22-member team that I led.',
    context: 'A student finance club serving 500+ students.',
    problem: 'Students lacked hands-on modelling and live finance exposure.',
    objective: 'Build the club into a source of industry sessions, modelling training and live projects.',
    responsibilities: [
      'Led a 22-member team across 3 verticals.',
      'Delivered 15+ expert sessions and industry interactions.',
      'Built full DCF models for two listed companies and trained 30 juniors.',
      'Launched and led FinQuest, a finance case competition.',
    ],
    method: [
      { t: 'Structure', d: '3 verticals, 22 members.' },
      { t: 'Train', d: 'Modelling, DCF and fundamentals.' },
      { t: 'Engage', d: 'Expert sessions and live projects.' },
      { t: 'Launch', d: 'FinQuest.' },
    ],
    tools: ['Excel', 'Event management', 'Budget management'],
    evidence: [{ label: 'FinQuest creative and reach report', note: 'Available on request' }],
    deliverables: ['15+ expert sessions', 'FinQuest competition', 'Modelling training'],
    outcomes: [
      { v: '22', l: 'member team' },
      { v: '500+', l: 'students reached' },
      { v: '300+', l: 'FinQuest teams' },
      { v: '32K+', l: 'digital impressions' },
      { v: '3', l: 'live consulting projects won' },
      { v: '₹60K', l: 'FinQuest budget' },
    ],
    learnings: ['Delegating by vertical let the team scale.', 'A flagship event is also a recruiting and learning engine.'],
  },
  {
    id: 'nafc',
    title: '180 Degrees Consulting: telehealth and behavioural strategy',
    kicker: 'Healthcare consulting project',
    org: '180 Degrees Consulting, IIFT',
    period: 'Aug 2023 to Nov 2024',
    role: 'Project Manager',
    scope: 'Team',
    scopeNote: 'I led a 3-member project team and directed a 12-member consulting team.',
    context: 'NAFC (the National Association for Continence), a healthcare-sector client of 180 Degrees Consulting, the world\'s largest student-led consultancy for non-profit organisations.',
    problem: 'Which telehealth and behavioural strategy, partnerships and growth avenues fit the client?',
    objective: 'Deliver a strategy with partnership recommendations and growth avenues.',
    responsibilities: [
      'Led a 3-member team to develop the telehealth and behavioural strategy.',
      'Directed a 12-member consulting team across engagements.',
      'Trained 15+ consultants in valuation, financial modelling and consulting execution.',
    ],
    method: [
      { t: 'Diagnose', d: 'Client needs and context.' },
      { t: 'Design', d: 'Telehealth and behavioural strategy.' },
      { t: 'Partner', d: 'Partnership options.' },
      { t: 'Grow', d: 'Growth avenues.' },
    ],
    tools: ['Consulting frameworks', 'Excel', 'Project management'],
    evidence: [{ label: 'Anonymised project summary', note: 'Available on request' }],
    deliverables: ['Telehealth and behavioural strategy', 'Partnership recommendations', 'Growth avenues'],
    outcomes: [
      { v: '~20%', l: 'under budget on engagements' },
      { v: '12', l: 'consultants directed' },
      { v: '15+', l: 'consultants trained' },
    ],
    learnings: ['Tight financial planning keeps consulting scope realistic.'],
  },
]

const F = (k: string, alt: string): Fig => ({ ...V[k], alt })
const FIGS: Record<string, Record<string, Fig>> = {
  'ib-internship': {
    top: F('quest-corporate-environment', 'Illustration of Lakshya walking through a glass-fronted office atrium at dusk with a laptop bag'),
    role: F('quest-financial-statements', 'Illustration of Lakshya highlighting a printed financial statement at his desk'),
    method: F('quest-financial-model', 'Illustration of Lakshya building a valuation model on a laptop in an office after hours'),
    mandates: F('quest-investor-screening', 'Illustration of Lakshya filtering an investor list on two monitors'),
    deliverables: F('quest-pitch-preparation', 'Illustration of Lakshya arranging printed presentation pages beside a laptop'),
    outcomes: F('quest-presenting', 'Illustration of Lakshya presenting a chart to colleagues in a conference room'),
  },
  'cg-power': { top: F('cg-presentation', 'Illustration of Lakshya presenting the CG Power equity research deck to an SCMHRD audience') },
  reach: { context: F('reach-mentorship', 'Illustration of Lakshya in a mentorship conversation with a colleague who uses a wheelchair') },
  nafc: { method: F('healthcare-research', 'Illustration of Lakshya reading an industry report beside a telehealth diagram') },
  'cfa-buddy': { context: F('cfa-study', 'Illustration of Lakshya solving a problem at a night study desk') },
  fma: {
    context: F('leadership-addressing', 'Illustration of Lakshya addressing an audience from a lectern'),
    role: F('leadership-team', 'Illustration of Lakshya delegating tasks on a whiteboard to teammates'),
  },
}
CASES.forEach((c) => { c.figs = FIGS[c.id] })

export const caseById = (id: string) => CASES.find((c) => c.id === id)
