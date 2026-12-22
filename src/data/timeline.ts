import { V } from './visuals'
import { CFA_SCORE } from './profile'
import { LOGOS, type OrgLogo } from './logos'

export type Era = 0 | 1 | 2

export interface Moment {
  year: string
  when: string
  title: string
  org: string
  kind: string
  text: string
  caseId?: string
  img?: string
  imgAlt?: string
  /** Overrides the era derived from `year`. */
  era?: Era
  /** Links the moment to an entry in items.ts whose facts the journey page can show. */
  itemId?: string
  /** Explicit logos, used instead of matching the title and organisation text. */
  logos?: OrgLogo[]
}

export const TIMELINE: Moment[] = [
  { year: '2016', when: '2016-17', title: 'District cricket state championship', org: 'District Cricket Association, Churu', kind: 'Sport', text: 'Certificate for participating in the state championship, played at Bikaner.', itemId: 'cricket', img: V['sport-cricket'].src, imgAlt: 'Illustration for the 2016-17 district cricket state championship' },
  { year: '2019', when: '2019', title: 'Class X, 88.2%', org: 'Little Flower School, Churu (CBSE)', kind: 'Education', text: 'School years in Churu, Rajasthan.' },
  { year: '2021', when: '2021', title: 'Class XII Commerce, 92.4%', org: 'Kendriya Vidyalaya Churu (CBSE)', kind: 'Education', text: 'Commerce stream.' },
  { year: '2022', when: '2022', title: 'IPMAT and CUET 2022', org: 'Entrance examinations', kind: 'Credential', text: 'CUET 2022: 100 percentile in English and General Test. Cleared IPMAT 2022.', era: 0, itemId: 'snap' },
  { year: '2022', when: '2022', title: 'Joined IIFT Kakinada', org: 'BBA (Business Analytics), 2022 to 2025', kind: 'Education', text: 'Started the BBA in Business Analytics.', img: V['iift-study'].src, imgAlt: 'Illustration of Lakshya studying statistics in a university library with a notebook and laptop' },
  { year: '2023', when: 'May to Jun 2023', title: 'Market research and strategy intern', org: 'Capital Investus, Hyderabad', kind: 'Experience', text: 'Led a 7-member team on dragon fruit market research across 20+ states.', caseId: 'capital-investus' },
  { year: '2023', when: 'Aug 2023 to Nov 2024', title: 'Project Manager', org: 'NAFC, via 180 Degrees Consulting, IIFT', kind: 'Consulting', text: 'Telehealth and behavioural strategy for NAFC (the National Association for Continence), a healthcare client of 180 Degrees Consulting, the world\'s largest student-led consultancy for non-profit organisations; directed 12 consultants.', caseId: 'nafc', img: V['healthcare-research'].src, imgAlt: 'Illustration of healthcare research for the NAFC telehealth project' },
  { year: '2023', when: 'Sep 2023 to Dec 2024', title: 'President', org: 'Financial Management Association, IIFT', kind: 'Leadership', text: 'Led 22 members, delivered 15+ expert sessions, launched FinQuest.', caseId: 'fma', img: V['leadership-addressing'].src, imgAlt: 'Illustration of Lakshya addressing the Financial Management Association members' },
  { year: '2023', when: 'Winter 2023', title: 'Aikyam Winter 2023 Champion', org: 'IIFT Aikyam tournament', kind: 'Sport', text: 'Champion in Cricket and Badminton.', itemId: 'aikyam-win', img: V['sport-celebration'].src, imgAlt: 'Illustration for the Aikyam Winter 2023 championship' },
  { year: '2024', when: 'Jan to Mar 2024', title: 'Business research and market analytics', org: 'Reach Career Mentoring (USA, Remote)', kind: 'Consulting', text: 'Sized the market for career mentorship for people with disabilities.', caseId: 'reach' },
  { year: '2024', when: 'Mar to Apr 2024', title: 'Business and data analytics intern', org: 'Catalytics Datum, Bangalore', kind: 'Experience', text: '10+ Power BI dashboards and automated data-quality checks.', caseId: 'catalytics' },
  { year: '2024', when: 'Dec 2024', title: 'Research paper published', org: 'NDIM Anusandhaan', kind: 'Research', text: 'Efficient Market Hypothesis in crypto markets, co-authored.', caseId: 'emh-crypto' },
  { year: '2025', when: '2025 to 2027', title: 'MBA (Finance)', org: 'SCMHRD, Pune', kind: 'Education', text: 'Corporate finance, valuation and investment analysis. Sports Committee member from Jul 2025.', img: V['scmhrd-case-room'].src, imgAlt: 'Illustration of Lakshya discussing a printed business case with classmates' },
  { year: '2026', when: 'May to Jul 2026', title: 'Investment banking intern', org: 'Quest Profin Advisor Pvt. Ltd.', kind: 'Experience', text: 'Three PE capital-raising mandates: peers, valuation, investor screening, dashboards.', caseId: 'ib-internship', img: V['quest-presenting-new'].src, imgAlt: 'Illustration of Lakshya presenting financial analysis to a team beside a Quest Profin Advisor sign' },
  { year: '2026', when: 'Jun 2026', title: 'Fintrinsic', org: 'Personal project', kind: 'Product', text: 'Screener and DCF platform covering 9,000+ companies.', caseId: 'fintrinsic' },
  { year: '2026', when: '2026', title: 'Case competition circuit', org: 'National and IIT competitions', kind: 'Competition', text: 'TUP (Reliance The Ultimate Pitch XI): People\'s Choice Award winner and National Finalist. Also National Semi-Finalist at TVS Credit E.P.I.C 8.0 Finance and L&T OutThink, and 2nd Runner-Up at Enviropreneur IIT Bombay.', logos: [LOGOS.reliance, LOGOS.tvs, LOGOS.lnt, LOGOS.iitb] },
  { year: '2026', when: 'Jul 2026', title: 'CFA Research Challenge', org: 'SCMHRD college round', kind: 'Research', text: 'CG Power equity research report, 2nd runner-up.', caseId: 'cg-power', img: V['cg-presentation'].src, imgAlt: 'Illustration of Lakshya presenting the CG Power equity research deck at SCMHRD' },
  { year: '2026', when: 'Jul to Nov 2026', title: 'CFA Buddy', org: 'Personal project', kind: 'Product', text: 'A CFA Level I study app with practice, mock exams and AI explanations. Its 1,500+ questions are each tagged High, Medium or Low confidence. 288 commits.', caseId: 'cfa-buddy' },
  { year: '2026', when: 'Aug 2026', title: 'CFA Level I passed', org: 'CFA Institute', kind: 'Credential', text: `Score: ${CFA_SCORE}. Also Lean Six Sigma Green Belt (Grant Thornton Bharat, 2026).` },
  { year: '2027', when: 'Mar 2027', title: 'MBA completes', org: 'SCMHRD, Pune', kind: 'Next', text: 'Open to opportunities before and after.' },
]

/** 0 Snippets (before 2022), 1 Season 1 (2022 to 2024), 2 Season 2 (2025 onwards). */
export const eraOf = (m: Moment): Era => m.era ?? (Number(m.year) < 2022 ? 0 : Number(m.year) >= 2025 ? 2 : 1)

export interface EraDef {
  n: Era
  title: string
  line: string
  span: string
  poster: string
  alt: string
  wide?: string
  wideAlt?: string
}

export const ERAS: Record<Era, EraDef> = {
  0: { n: 0, title: 'Snippets', line: 'School, sport and entrance exams', span: '2016 to 2022', poster: V['sport-cricket'].src, alt: 'Illustration for the 2016-17 district cricket state championship' },
  1: { n: 1, title: 'The Foundations', line: 'BBA (Business Analytics), IIFT Kakinada', span: '2022 to 2025', poster: V['season1-keyart'].src, alt: 'Illustration of Lakshya on a university campus holding a notebook, with analytics charts in the sky', wide: V['iift-campus-walk'].src, wideAlt: 'Illustration of Lakshya walking across a green campus path' },
  2: { n: 2, title: 'The Management Chapter', line: 'MBA (Finance), SCMHRD Pune', span: '2025 to 2027', poster: V['season2-keyart'].src, alt: 'Illustration of Lakshya in a navy blazer outside a management school with a rising chart behind him' },
}
