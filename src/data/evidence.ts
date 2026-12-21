/**
 * Proof images: drop files into public/evidence/ named after the id below (e.g. vb.png, cricket.jpg, snap.png).
 * They appear automatically. Entries without a file show a labelled card, never a fake image.
 */
import { CFA_SCORE } from './profile'

export interface Evidence { id: string; title: string; issuer: string; date: string; kind: 'Certificate' | 'Score card' | 'Publication' | 'Report'; src?: string; note: string }

const files = import.meta.glob('/public/evidence/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const byName: Record<string, string> = {}
for (const [path, url] of Object.entries(files)) byName[path.split('/').pop()!.replace(/\.[^.]+$/, '')] = url.replace(/^\/public/, '.')

const base: Evidence[] = [
  { id: 'vb', title: 'Certificate of Merit: National Finalist, men\'s volleyball', issuer: 'Atharv Ranbhoomi, IIM Indore', date: 'Atharv Ranbhoomi\'23', kind: 'Certificate', note: 'National Finalist position.' },
  { id: 'cricket', title: 'State championship participation certificate', issuer: 'District Cricket Association Churu', date: '2016-17', kind: 'Certificate', note: 'Played at Bikaner.' },
  { id: 'snap', title: 'SNAP 2024 score card: 99.5914 percentile', issuer: 'Symbiosis International', date: 'Dec 2024', kind: 'Score card', note: 'Overall percentile 99.5914.' },
  { id: 'emh', title: 'Analyzing Efficient Market Hypothesis in Crypto Currency Market', issuer: 'NDIM Anusandhaan', date: 'Dec 2024', kind: 'Publication', note: 'Full text on request.' },
  { id: 'cg', title: 'Equity Research Report: CG Power & Industrial Solutions', issuer: 'SCMHRD team of five', date: '23 Jul 2026', kind: 'Report', note: 'Built from public information; full report on request.' },
  { id: 'cfa', title: 'CFA Level I result', issuer: 'CFA Institute', date: 'Aug 2026', kind: 'Certificate', note: `Score: ${CFA_SCORE}. Exact score line masked in the image; verifiable with the CFA Institute on request.` },
  { id: 'lss', title: 'Lean Six Sigma Green Belt Certification', issuer: 'Grant Thornton Bharat', date: '16 to 19 Feb 2026', kind: 'Certificate', note: 'Signed by a Grant Thornton Bharat partner. Certification ID masked.' },
  { id: 'intern', title: 'Certificate of Internship: Live Project Internship', issuer: 'Capital InvestUs', date: '18 May to 4 Jul 2023', kind: 'Certificate', note: 'Signed by the Founder and CEO. Certificate ID masked.' },
  { id: 'iim', title: 'Article placed second and published in Kaizen magazine', issuer: 'IIM Rohtak', date: '13 Jul 2025', kind: 'Certificate', note: 'Article: How Quick Commerce is Disrupting Traditional Supply Chains, June 2025 edition.' },
]

export const EVIDENCE: Evidence[] = base.map((e) => ({ ...e, src: byName[e.id] }))

/** Display groups for the evidence section. Order and members are fixed. */
export const EVIDENCE_GROUPS: { id: string; title: string; ids: string[] }[] = [
  { id: 'academics', title: 'Academics and credentials', ids: ['snap', 'cfa', 'lss'] },
  { id: 'research', title: 'Research and publications', ids: ['cg', 'emh', 'iim'] },
  { id: 'experience', title: 'Experience and sport', ids: ['intern', 'cricket', 'vb'] },
]