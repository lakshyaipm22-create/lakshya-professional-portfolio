/** Add real files under public/evidence/ and set `src`. Anything without `src` shows a card, never a fake image. */
export interface Evidence { id: string; title: string; issuer: string; date: string; kind: 'Certificate' | 'Score card' | 'Publication' | 'Report'; src?: string; note: string }

export const EVIDENCE: Evidence[] = [
  { id: 'vb', title: 'Certificate of Merit: National Finalist, men\'s volleyball', issuer: 'Atharv Ranbhoomi, IIM Indore', date: 'Atharv Ranbhoomi\'23', kind: 'Certificate', note: 'Held by Lakshya. Shared on request.' },
  { id: 'cricket', title: 'State championship participation certificate', issuer: 'District Cricket Association Churu', date: '2016-17', kind: 'Certificate', note: 'Held by Lakshya. Shared on request.' },
  { id: 'snap', title: 'SNAP 2024 score card: 99.5914 percentile', issuer: 'Symbiosis International', date: 'Dec 2024', kind: 'Score card', note: 'Candidate ID and photo are withheld from the public site.' },
  { id: 'emh', title: 'Analyzing Efficient Market Hypothesis in Crypto Currency Market', issuer: 'NDIM Anusandhaan', date: 'Dec 2024', kind: 'Publication', note: 'Full text on request.' },
  { id: 'cg', title: 'Equity Research Report: CG Power & Industrial Solutions', issuer: 'SCMHRD team of five', date: '23 Jul 2026', kind: 'Report', note: 'Built from public information; full report on request.' },
  { id: 'cfa', title: 'CFA Level I result', issuer: 'CFA Institute', date: 'Aug 2026', kind: 'Certificate', note: 'Verifiable with the CFA Institute on request.' },
]
