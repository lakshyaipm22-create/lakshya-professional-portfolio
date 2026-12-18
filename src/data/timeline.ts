import { V } from './visuals'
export interface Moment { year: string; when: string; title: string; org: string; kind: string; text: string; caseId?: string; img?: string; imgAlt?: string }

export const TIMELINE: Moment[] = [
  { year: '2019', when: '2019', title: 'Class X, 88.2%', org: 'Little Flower School, Churu (CBSE)', kind: 'Education', text: 'School years in Churu, Rajasthan.' },
  { year: '2021', when: '2021', title: 'Class XII Commerce, 92.4%', org: 'Kendriya Vidyalaya Churu (CBSE)', kind: 'Education', text: 'Commerce stream.' },
  { year: '2022', when: '2022', title: 'Joined IIFT Kakinada', org: 'BBA (Business Analytics), 2022 to 2025', kind: 'Education', text: 'Cleared IPMAT 2022 and scored the 100th percentile in English and General Test in CUET 2022.', img: './visuals/web/iift-study.webp', imgAlt: 'Illustration of Lakshya studying statistics in a university library with a notebook and laptop' },
  { year: '2023', when: 'May to Jun 2023', title: 'Market research and strategy intern', org: 'Capital Investus, Hyderabad', kind: 'Experience', text: 'Led a 7-member team on dragon fruit market research across 20+ states.', caseId: 'capital-investus' },
  { year: '2023', when: 'Aug 2023 to Nov 2024', title: 'Project Manager', org: '180 Degrees Consulting, IIFT', kind: 'Consulting', text: 'Telehealth and behavioural strategy for a healthcare client; directed 12 consultants.', caseId: 'nafc' },
  { year: '2023', when: 'Sep 2023 to Dec 2024', title: 'President', org: 'Financial Management Association, IIFT', kind: 'Leadership', text: 'Led 22 members, delivered 15+ expert sessions, launched FinQuest.', caseId: 'fma' },
  { year: '2024', when: 'Jan to Mar 2024', title: 'Business research and market analytics', org: 'Reach Career Mentoring (USA, Remote)', kind: 'Consulting', text: 'Sized the market for career mentorship for people with disabilities.', caseId: 'reach' },
  { year: '2024', when: 'Mar to Apr 2024', title: 'Business and data analytics intern', org: 'Catalytics Datum, Bangalore', kind: 'Experience', text: '10+ Power BI dashboards and automated data-quality checks.', caseId: 'catalytics' },
  { year: '2024', when: 'Dec 2024', title: 'Research paper published', org: 'NDIM Anusandhaan', kind: 'Research', text: 'Efficient Market Hypothesis in crypto markets, co-authored.', caseId: 'emh-crypto' },
  { year: '2025', when: '2025 to 2027', title: 'MBA (Finance)', org: 'SCMHRD, Pune', kind: 'Education', text: 'Corporate finance, valuation and investment analysis. Sports Committee member from Jul 2025.', img: V['scmhrd-case-room'].src, imgAlt: 'Illustration of Lakshya discussing a printed business case with classmates' },
  { year: '2026', when: 'May to Jul 2026', title: 'Investment banking intern', org: 'Quest Profin Advisor Pvt. Ltd.', kind: 'Experience', text: 'Three PE capital-raising mandates: peers, valuation, investor screening, dashboards.', caseId: 'ib-internship' },
  { year: '2026', when: 'Jun 2026', title: 'Fintrinsic', org: 'Personal project', kind: 'Product', text: 'Equity research web app built in 10 days.', caseId: 'fintrinsic' },
  { year: '2026', when: 'Jul 2026', title: 'CFA Research Challenge', org: 'SCMHRD college round', kind: 'Research', text: 'CG Power equity research report, 2nd runner-up.', caseId: 'cg-power' },
  { year: '2026', when: 'Jul to Nov 2026', title: 'CFA Buddy', org: 'Personal project', kind: 'Product', text: 'CFA Level I study platform, 288 commits.', caseId: 'cfa-buddy' },
  { year: '2026', when: 'Aug 2026', title: 'CFA Level I passed', org: 'CFA Institute', kind: 'Credential', text: 'Also Lean Six Sigma Green Belt (Grant Thornton Bharat, 2026).' },
  { year: '2027', when: '31 Mar 2027', title: 'MBA completes', org: 'SCMHRD, Pune', kind: 'Next', text: 'Available to join from 10 April 2027.' },
]
