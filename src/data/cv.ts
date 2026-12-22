import { CFA_SCORE, EMPLOYER, SITE } from './profile'

export interface Entry { head: string; role?: string; when: string; bullets: string[] }

export const CV = {
  summary:
    'MBA (Finance) candidate at SCMHRD, Pune with a BBA in Business Analytics from IIFT. Hands-on DCF, trading-comparables and peer-benchmarking valuation from an investment banking internship (3 private equity mandates, INR 100 Cr+) and equity research projects. CFA Level I passed (score 1,700+ of 1,900 max); CMA Intermediate (Group II). Python, SQL, Power BI, Excel, S&P Capital IQ, Bloomberg and Thomson Reuters.',
  education: [
    { head: 'Symbiosis Centre for Management and Human Resource Development (SCMHRD), Pune', role: 'MBA (Finance), 75.5% (current). Expected completion March 2027', when: '2025 - 2027', bullets: ['Coursework: Corporate Finance, Financial Management, Investment Analysis, Valuation, Financial Markets, Business Strategy, Analytics'] },
    { head: 'Indian Institute of Foreign Trade (IIFT)', role: 'BBA (Business Analytics), 70.2%', when: '2022 - 2025', bullets: ['Coursework: Quantitative Methods, Statistics, Economics, Market Research, Business Analytics'] },
    { head: 'Kendriya Vidyalaya Churu (CBSE)', role: 'Class XII (Commerce), 92.4%', when: '2021', bullets: [] },
    { head: 'Little Flower School, Churu (CBSE)', role: 'Class X, 88.2%', when: '2019', bullets: [] },
  ] as Entry[],
  experience: [
    { head: EMPLOYER, role: 'Investment Banking Intern, Advisory for Private Capital Raising', when: 'May 2026 - Jul 2026', bullets: [
      'Executed analysis for 3 private equity fundraising mandates totalling INR 100 Cr+ across specialty chemicals / pharma CDMO, biofuels and renewable energy',
      "Benchmarked 10+ comparable companies on growth, margins and valuation multiples to position each client's investment case",
      'Supported DCF valuation work on existing models; a client\'s implied valuation moved by about 10% after incentive estimates were incorporated',
      'Developed trading-comparables analyses on valuation multiples to benchmark clients against listed peers',
      'Produced 50+ pages of investor memorandum, company profile and fundraising collateral (combined across mandates)',
      'Screened and prioritised 120+ PE / VC investors (combined across mandates) by sector, cheque size and fit',
      'Built Power BI dashboards on client sales data and public scheme data',
      'Supported investor calls, raising mandate-specific follow-up questions on business and transaction requirements',
    ] },
    { head: 'Catalytics Datum Pvt. Ltd., Bangalore', role: 'Intern, Business Analytics and Data Analytics', when: 'Mar 2024 - Apr 2024', bullets: [
      'Analysed 3 large datasets in Python to isolate revenue, cost and operational performance drivers',
      'Automated EDA and data-quality checks in Python (Jupyter) on 1.2 lakh+ records',
      'Quantified links between profitability, pricing and performance using statistical and correlation analysis',
      'Built 10+ Power BI dashboards visualising financial and operational trends for management decisions',
    ] },
    { head: 'Reach Career Mentoring (USA, Remote)', role: 'Live Project, Business Research and Market Analytics', when: 'Jan 2024 - Mar 2024', bullets: [
      'Sized the career-mentoring market from 15+ datasets: TAM of about 439K and a wage-gap opportunity of $12B+',
      'Assessed the link between targeted mentorship and career advancement, including a 6x promotion uplift',
      'Defined target-audience segments and user personas from market research',
    ] },
    { head: 'Capital Investus, Hyderabad', role: 'Intern, Market Research, Business Development and Strategy', when: 'May 2023 - Jun 2023', bullets: [
      'Led a 7-member team running primary market research across 20+ Indian states to evaluate the dragon fruit market',
      'Benchmarked 6 international competitors and analysed imports, tariffs and trade patterns (TradeMap, Tridge)',
      'Generated 500+ leads through structured outreach; organised a business case competition (560+ participants) and an industry session (150+ attendees)',
    ] },
  ] as Entry[],
  projects: [
    { head: 'Equity Research Report: CG Power & Industrial Solutions', role: 'CFA Research Challenge, team of 5', when: 'Jul 2026', bullets: [
      'Contributed to a team report (22 pages, 43-slide deck): segment economics, margins, returns, liquidity, solvency, working capital; DuPont, Altman Z, Beneish M and Piotroski F scores',
      'Worked on the DCF (bottom-up segment forecast, regression beta vs Nifty 500, WACC, sensitivity), forward peer multiples and segment SOTP behind a 30/40/30 weighted target price',
      'Reduce / Sell recommendation with bull and bear cases',
    ] },
    { head: 'Equity Valuation: Tata Motors and Sun Pharma (DCF)', when: '', bullets: ['Forecast revenue, profitability and free cash flows from historical statements; tested terminal-value and growth assumptions'] },
    { head: 'Research Paper: Efficient Market Hypothesis in Crypto Markets', role: 'NDIM Anusandhaan', when: 'Dec 2024', bullets: ['Co-authored a published study on Bitcoin, Ethereum and Binance Coin daily returns (Apr 2021 - Mar 2024) using log returns and variance-ratio tests'] },
    { head: 'Fintrinsic: Equity Research Web App', role: 'Personal project', when: 'Jun 2026', bullets: ['Python, FastAPI, pandas; Next.js, TypeScript; ratio analysis, screening, peer comparison, explainable DCF with sensitivity matrix', 'Screener and DCF/relative-valuation platform covering 9,000+ companies, built with AI coding agents (Kiro) on free data'] },
    { head: 'CFA Buddy: CFA Level I Study Web App', role: 'Personal project', when: 'Jul - Nov 2026', bullets: ['Next.js, React, TypeScript, Tailwind; SM-2 spaced repetition, timed mocks, formula centre, revision planner', '1,500+ practice questions, each with a High/Medium/Low confidence tag; 22-model Prisma schema, Zod-validated APIs, streaming AI explanations; 288 commits through reviewed pull requests with unit, property-based and end-to-end tests'] },
  ] as Entry[],
  leadership: [
    { head: 'Financial Management Association (FMA), IIFT', role: 'President', when: 'Sep 2023 - Dec 2024', bullets: ['Led a 22-member team across 3 verticals; 15+ expert sessions for 500+ students', 'Trained 30 juniors in modelling, DCF and fundamental analysis; won 3 live finance consulting projects', 'Launched FinQuest case competition: INR 60K budget, 300+ teams, 32K+ digital impressions'] },
    { head: '180 Degrees Consulting, IIFT', role: 'Project Manager', when: 'Aug 2023 - Nov 2024', bullets: ['Led a 3-member team on a telehealth and behavioural strategy with partnership recommendations and growth avenues', 'Directed a 12-member consulting team, about 20% under budget; trained 15+ consultants'] },
    { head: 'Sports Committee, SCMHRD, Pune', role: 'Member', when: 'Jul 2025 - Present', bullets: ['Plan and run inter-college, intra-college and corporate sports events; player selection for university teams'] },
    { head: 'Aikyam Club, IIFT', role: 'Co-Founder', when: '2023', bullets: ['Co-founded a student sports club; raised female sports participation from 10% to 38%; trained 20+ volunteers'] },
  ] as Entry[],
  certifications: [`CFA Level I Passed, CFA Institute (August 2026), score ${CFA_SCORE}`, 'CMA Intermediate Group II Passed, ICMAI (June 2024); CMA Foundation (330/400)', 'Lean Six Sigma Green Belt, Grant Thornton Bharat (2026)'],
  achievements: [
    "Third position (People's Choice Award) and National Finalist, Reliance The Ultimate Pitch Season XI (21,000+ registrations) (2026)",
    '2nd Runner-Up, CFA Research Challenge, SCMHRD College Round (2026)',
    'National Semi-Finalist, TVS Credit E.P.I.C 8.0 Finance (2026)',
    'National Semi-Finalist, L&T OutThink (2026)',
    'National Semi-Finalist, Airtel iCreate (2025)',
    '2nd Runner-Up, Enviropreneur, IIT Bombay (2026)',
    "Research paper 'EMH in Crypto Markets', NDIM Anusandhaan (Dec 2024)",
    'SNAP 2024: 99.59 percentile; CUET 2022: 100 percentile in English and General Test; cleared IPMAT 2022',
    "National Volleyball Finalist, Atharv Ranbhoomi, IIM Indore",
    'District-level cricket representation; Aikyam Winter 2023 Champion: Cricket and Badminton',
  ],
  contact: `${SITE.emails.primary} | ${SITE.emails.institute} | ${SITE.phone.display} | linkedin.com/in/lakshya-jain-scmhrd/ | ${SITE.city}`,
}
