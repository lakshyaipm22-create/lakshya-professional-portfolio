import type { Profile } from './profile'

export interface Item {
  id: string
  title: string
  sub: string
  meta: string
  blurb: string
  stat?: { v: string; l: string }
  tags: Profile[]
  caseId?: string
  skill?: string
  facts?: string[]
  hue: 'red' | 'steel' | 'gold' | 'ink'
}

export interface RowDef { id: string; title: string; kicker: string; ids: string[] }

export const ITEMS: Item[] = [
  { id: 'ib', title: 'Private capital raising', sub: 'Investment banking internship', meta: 'May to Jul 2026', blurb: 'Three live PE mandates: peers, valuation, investor screening and dashboards.', stat: { v: '₹100 Cr+', l: '3 mandates' }, tags: ['ib', 'finance'], caseId: 'ib-internship', hue: 'red' },
  { id: 'cg', title: 'CG Power equity research', sub: 'CFA Research Challenge', meta: 'Jul 2026 · team of 5', blurb: 'DCF, comps and SOTP behind a Reduce / Sell call.', stat: { v: '-48.5%', l: 'implied downside' }, tags: ['finance', 'ib'], caseId: 'cg-power', hue: 'steel' },
  { id: 'val', title: 'Tata Motors and Sun Pharma DCF', sub: 'Equity valuation', meta: 'IIFT', blurb: 'Full DCF models, with terminal value and growth tested.', stat: { v: '2', l: 'DCF models' }, tags: ['finance', 'ib'], caseId: 'valuation-dcf', hue: 'ink' },
  { id: 'emh', title: 'EMH in crypto markets', sub: 'Published research', meta: 'NDIM Anusandhaan · Dec 2024', blurb: 'Variance ratio tests on Bitcoin, Ethereum and Binance Coin.', stat: { v: '3', l: 'assets tested' }, tags: ['finance', 'analytics'], caseId: 'emh-crypto', hue: 'gold' },
  { id: 'fintrinsic', title: 'Fintrinsic', sub: 'Equity research web app', meta: 'Jun 2026', blurb: 'Screening, explainable DCF and peer comparison on free data.', stat: { v: '107', l: 'commits in 10 days' }, tags: ['analytics', 'finance'], caseId: 'fintrinsic', hue: 'red' },
  { id: 'cfabuddy', title: 'CFA Buddy', sub: 'CFA Level I study platform', meta: 'Jul to Nov 2026', blurb: 'Spaced repetition, mock exams and AI explanations, shipped as a product.', stat: { v: '288', l: 'commits' }, tags: ['analytics'], caseId: 'cfa-buddy', hue: 'steel' },
  { id: 'catalytics', title: 'Catalytics Datum', sub: 'Analytics internship', meta: 'Mar to Apr 2024', blurb: 'Automated EDA on 1.2 lakh+ records and 10+ Power BI dashboards.', stat: { v: '10+', l: 'dashboards' }, tags: ['analytics'], caseId: 'catalytics', hue: 'ink' },
  { id: 'nafc', title: '180 Degrees Consulting', sub: 'Healthcare strategy project', meta: 'Aug 2023 to Nov 2024', blurb: 'Telehealth and behavioural strategy, partnerships and growth avenues.', stat: { v: '~20%', l: 'under budget' }, tags: ['consulting', 'leadership'], caseId: 'nafc', hue: 'red' },
  { id: 'reach', title: 'Reach Career Mentoring', sub: 'Career mentorship for people with disabilities', meta: 'Jan to Mar 2024', blurb: 'Market sizing for a US client from 15+ datasets.', stat: { v: '$12B+', l: 'wage-gap opportunity' }, tags: ['consulting', 'analytics'], caseId: 'reach', hue: 'gold' },
  { id: 'capinv', title: 'Capital Investus', sub: 'Market research internship', meta: 'May to Jun 2023', blurb: 'Led a 7-member team on dragon fruit market research across 20+ states.', stat: { v: '500+', l: 'leads' }, tags: ['consulting', 'leadership'], caseId: 'capital-investus', hue: 'steel' },
  { id: 'fma', title: 'FMA President', sub: 'Financial Management Association, IIFT', meta: 'Sep 2023 to Dec 2024', blurb: 'Led 22 members, 15+ expert sessions and the FinQuest case competition.', stat: { v: '300+', l: 'FinQuest teams' }, tags: ['leadership', 'finance'], caseId: 'fma', hue: 'red' },
  { id: 'aikyam', title: 'Aikyam Club co-founder', sub: 'IIFT student sports club', meta: '2023', blurb: 'Co-founded a sports club with multi-sport tournaments and an IPL-style auction.', stat: { v: '10% to 38%', l: 'female participation' }, tags: ['leadership'], facts: ['Raised female sports participation from 10% to 38% through inclusive team formation.', 'Trained 20+ volunteers on standard operating procedures.', 'Organised multi-sport tournaments and an IPL-style player auction.'], hue: 'gold' },
  { id: 'sports-comm', title: 'Sports Committee', sub: 'SCMHRD, Pune', meta: 'Jul 2025 to present', blurb: 'Plans and runs inter-college, intra-college and corporate sports events.', tags: ['leadership'], facts: ['Plan and run inter-college, intra-college and corporate sports events.', 'Run player selection for university-level teams.'], hue: 'steel' },
  { id: 'finquest', title: 'FinQuest', sub: 'Finance case competition', meta: 'Launched under FMA', blurb: 'Budget ₹60K, 300+ teams, 32K+ digital impressions.', stat: { v: '32K+', l: 'impressions' }, tags: ['leadership', 'finance'], caseId: 'fma', hue: 'ink' },
  { id: 'vb', title: 'National Volleyball Finalist', sub: 'IIM Indore, Atharv Ranbhoomi', meta: 'National finalist, men\'s volleyball', blurb: 'Certificate of Merit for the national finalist position.', tags: ['leadership'], facts: ['National finalist position, men\'s volleyball, Atharv Ranbhoomi at IIM Indore.', 'Certificate of Merit held.'], hue: 'red' },
  { id: 'cricket', title: 'District cricket', sub: 'District Cricket Association, Churu', meta: 'Representation; state championship 2016-17', blurb: 'District-level cricket, with a certificate for the 2016-17 state championship played at Bikaner.', tags: ['leadership'], facts: ['District-level cricket representation.', 'Certificate from District Cricket Association Churu for participating in the state championship, 2016-17.'], hue: 'steel' },
  { id: 'aikyam-win', title: 'Aikyam Winter 2023 Champion', sub: 'Cricket and Badminton', meta: 'Winter 2023', blurb: 'Champion in two sports at the IIFT Aikyam tournament.', tags: ['leadership'], facts: ['Champion in Cricket and Badminton, Aikyam Winter 2023.'], hue: 'gold' },
  { id: 'reliance', title: 'Reliance The Ultimate Pitch XI', sub: 'People\'s Choice Award, National Finalist', meta: '2026 · 11,000+ teams', blurb: 'Winner of the People\'s Choice Award and a national finalist.', stat: { v: '11,000+', l: 'teams in field' }, tags: ['consulting', 'leadership', 'all'], facts: ['Winner, People\'s Choice Award and National Finalist.', 'Field of 11,000+ teams.'], hue: 'red' },
  { id: 'cfarc', title: 'CFA Research Challenge', sub: '2nd Runner-Up, SCMHRD college round', meta: '2026', blurb: 'Equity research competition on CG Power.', tags: ['finance', 'ib'], caseId: 'cg-power', hue: 'steel' },
  { id: 'tvs', title: 'TVS Credit E.P.I.C 8.0 Finance', sub: 'National Semi-Finalist', meta: '2026', blurb: 'Case competition in finance.', tags: ['finance', 'consulting'], facts: ['National Semi-Finalist, TVS Credit E.P.I.C 8.0 Finance, 2026.'], hue: 'ink' },
  { id: 'lnt', title: 'L&T OutThink', sub: 'National Semi-Finalist', meta: '2026', blurb: 'National case competition.', tags: ['consulting'], facts: ['National Semi-Finalist, L&T OutThink, 2026.'], hue: 'gold' },
  { id: 'airtel', title: 'Airtel iCreate', sub: 'National Semi-Finalist', meta: '2025', blurb: 'National innovation competition.', tags: ['consulting'], facts: ['National Semi-Finalist, Airtel iCreate, 2025.'], hue: 'ink' },
  { id: 'enviro', title: 'Enviropreneur, IIT Bombay', sub: '2nd Runner-Up', meta: '2026', blurb: 'Sustainability-themed entrepreneurship competition.', tags: ['consulting'], facts: ['2nd Runner-Up, Enviropreneur, IIT Bombay, 2026.'], hue: 'steel' },
  { id: 'scmhrd', title: 'MBA (Finance)', sub: 'SCMHRD, Pune', meta: '2025 to 2027', blurb: '75.5% so far. Corporate finance, investment analysis, valuation, financial markets.', stat: { v: '75.5%', l: 'current' }, tags: ['all', 'ib', 'finance', 'consulting'], facts: ['MBA (Finance), 2025 to 2027, expected completion March 2027.', 'Coursework: Corporate Finance, Financial Management, Investment Analysis, Valuation, Financial Markets, Business Strategy, Analytics.'], hue: 'red' },
  { id: 'iift', title: 'BBA (Business Analytics)', sub: 'IIFT Kakinada', meta: '2022 to 2025', blurb: '70.2%. Quantitative methods, statistics, economics, market research.', stat: { v: '70.2%', l: 'BBA' }, tags: ['all', 'analytics'], facts: ['BBA (Business Analytics), 2022 to 2025.', 'Coursework: Quantitative Methods, Statistics, Economics, Market Research, Business Analytics.'], hue: 'steel' },
  { id: 'cfa', title: 'CFA Level I', sub: 'CFA Institute', meta: 'Passed · Aug 2026', blurb: 'Level I passed, with a study platform built alongside.', tags: ['ib', 'finance', 'all'], facts: ['CFA Level I passed, CFA Institute, August 2026.'], hue: 'gold' },
  { id: 'cma', title: 'CMA Intermediate Group II', sub: 'ICMAI', meta: 'Passed · Jun 2024', blurb: 'With CMA Foundation (330/400).', tags: ['finance', 'all'], facts: ['CMA Intermediate Group II passed, ICMAI, June 2024.', 'CMA Foundation: 330/400.'], hue: 'ink' },
  { id: 'lss', title: 'Lean Six Sigma Green Belt', sub: 'Grant Thornton Bharat', meta: '2026', blurb: 'Process improvement certification.', tags: ['consulting', 'all'], facts: ['Lean Six Sigma Green Belt, Grant Thornton Bharat, 2026.'], hue: 'steel' },
  { id: 'snap', title: 'SNAP 2024: 99.59 percentile', sub: 'Symbiosis national test', meta: 'Dec 2024', blurb: 'Plus CUET 2022: 100 percentile in English and General Test; cleared IPMAT 2022.', stat: { v: '99.59', l: 'percentile' }, tags: ['all'], facts: ['SNAP 2024 overall percentile 99.59.', 'CUET 2022: 100 percentile in English and General Test.', 'Cleared IPMAT 2022.'], hue: 'gold' },
]

export const byId = (id: string) => ITEMS.find((i) => i.id === id)!

export const ROWS: RowDef[] = [
  { id: 'featured', title: 'Continue exploring', kicker: 'Curated for this view', ids: [] },
  { id: 'ib', title: 'Finance & Investment Banking', kicker: 'Mandates, valuation, research', ids: ['ib', 'cg', 'val', 'emh', 'cfarc', 'cfa'] },
  { id: 'projects', title: 'My projects', kicker: 'Products and analytics', ids: ['fintrinsic', 'cfabuddy', 'catalytics', 'emh', 'cg'] },
  { id: 'consulting', title: 'Strategy & Consulting', kicker: 'Research and strategy', ids: ['nafc', 'reach', 'capinv', 'reliance', 'lss'] },
  { id: 'skills', title: 'My skill universe', kicker: 'Open a category', ids: [] },
  { id: 'leadership', title: 'Leadership & achievements', kicker: 'People and programmes', ids: ['fma', 'finquest', 'aikyam', 'sports-comm', 'nafc'] },
  { id: 'sports', title: 'Sports & competitions', kicker: 'Discipline and competition', ids: ['vb', 'cricket', 'aikyam-win', 'reliance', 'cfarc', 'tvs', 'lnt', 'airtel', 'enviro'] },
  { id: 'education', title: 'Education & certifications', kicker: 'Credentials', ids: ['scmhrd', 'iift', 'cfa', 'cma', 'lss', 'snap'] },
]

/** Row order and the featured row differ by view. */
export const ROW_ORDER: Record<Profile, string[]> = {
  ib: ['featured', 'ib', 'projects', 'skills', 'consulting', 'education', 'leadership', 'sports'],
  finance: ['featured', 'ib', 'education', 'projects', 'skills', 'consulting', 'leadership', 'sports'],
  consulting: ['featured', 'consulting', 'ib', 'leadership', 'skills', 'projects', 'education', 'sports'],
  analytics: ['featured', 'projects', 'skills', 'ib', 'consulting', 'education', 'leadership', 'sports'],
  leadership: ['featured', 'leadership', 'sports', 'consulting', 'ib', 'projects', 'skills', 'education'],
  all: ['featured', 'ib', 'projects', 'consulting', 'skills', 'leadership', 'sports', 'education'],
}

export const FEATURED: Record<Profile, string[]> = {
  ib: ['ib', 'cg', 'val', 'cfa', 'reliance', 'fintrinsic', 'fma'],
  finance: ['cg', 'cfa', 'ib', 'emh', 'val', 'cma', 'fintrinsic'],
  consulting: ['nafc', 'reach', 'reliance', 'capinv', 'ib', 'lnt', 'lss'],
  analytics: ['fintrinsic', 'cfabuddy', 'catalytics', 'emh', 'ib', 'reach'],
  leadership: ['fma', 'aikyam', 'vb', 'nafc', 'sports-comm', 'aikyam-win'],
  all: ['ib', 'cg', 'fintrinsic', 'cfabuddy', 'nafc', 'fma', 'reliance', 'cfa'],
}
