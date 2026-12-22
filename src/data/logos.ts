/**
 * Organisation and client logos, shown beside the organisation name for identification.
 * Files live under public/logos/. Trademarks belong to their owners.
 * Sources: logo files supplied by the site owner (2026), including ndim.png (NDIM Anusandhaan).
 * Competition and CFA logos (tvs, lnt, iitb, reliance, cfa) are the files sourced in competitions.ts.
 * The FMA mark used is the IIFT chapter badge ("Financial Management Association, Indian Institute of Foreign Trade").
 */
export interface OrgLogo { src: string; alt: string }
const L = (file: string, alt: string): OrgLogo => ({ src: `./logos/${file}`, alt })
export const LOGOS = {
  dc180: L('180dc.png', '180 Degrees Consulting logo'),
  nafc: L('nafc.png', 'National Association for Continence logo'),
  quest: L('quest-profin.png', 'Quest Profin Advisor logo'),
  capinv: L('capital-investus.png', 'Capital Investus logo'),
  catalytics: L('catalytics.png', 'Catalytics Datum logo'),
  cgPower: L('cg-power.png', 'CG Power and Industrial Solutions logo'),
  fma: L('fma.png', 'Financial Management Association, IIFT logo'),
  iift: L('iift.png', 'Indian Institute of Foreign Trade logo'),
  scmhrd: L('scmhrd.png', 'SCMHRD, Pune logo'),
  sports: L('sports-committee.png', 'SCMHRD Sports Committee logo'),
  reach: L('reach.png', 'Reach Career Mentoring logo'),
  ndim: L('ndim.png', 'NDIM Anusandhaan logo'),
  tvs: L('tvs.svg', 'TVS Credit logo'),
  lnt: L('lnt.svg', 'Larsen & Toubro logo'),
  iitb: L('iitb.svg', 'IIT Bombay logo'),
  reliance: L('reliance.png', 'Reliance Industries logo'),
  cfa: L('cfa.svg', 'CFA Institute logo'),
  grantThornton: L('grant-thornton.png', 'Grant Thornton logo'),
  symbiosis: L('symbiosis.png', 'Symbiosis International logo'),
  icmai: L('icmai.png', 'ICMAI logo'),
  iimIndore: L('iim-indore.png', 'IIM Indore logo'),
  fintrinsic: L('fintrinsic.svg', 'FinTrinsic wordmark'),
  cfaBuddy: L('cfa-buddy.svg', 'CFA Buddy wordmark'),
  aikyam: L('aikyam.svg', 'Aikyam Club wordmark'),
  finquest: L('finquest.svg', 'FinQuest wordmark'),
  dca: L('dca-churu.svg', 'District Cricket Association, Churu wordmark'),
}
/** Logos for each case study header, client first. */
export const CASE_LOGOS: Record<string, OrgLogo[]> = {
  'ib-internship': [LOGOS.quest],
  'cg-power': [LOGOS.cgPower, LOGOS.scmhrd],
  'valuation-dcf': [LOGOS.iift, LOGOS.fma],
  catalytics: [LOGOS.catalytics],
  reach: [LOGOS.reach],
  'capital-investus': [LOGOS.capinv],
  fma: [LOGOS.fma],
  nafc: [LOGOS.nafc, LOGOS.dc180],
  'emh-crypto': [LOGOS.ndim],
}
/** One logo per homepage row card, by item id. Items without an entry show no logo. Competition items use competitions.ts. */
export const ROW_LOGOS: Record<string, OrgLogo> = {
  ib: LOGOS.quest, cg: LOGOS.cgPower, val: LOGOS.iift, emh: LOGOS.ndim, catalytics: LOGOS.catalytics, nafc: LOGOS.nafc,
  reach: LOGOS.reach, capinv: LOGOS.capinv, fma: LOGOS.fma, finquest: LOGOS.finquest, 'sports-comm': LOGOS.sports,
  scmhrd: LOGOS.scmhrd, iift: LOGOS.iift, cfa: LOGOS.cfa,
  fintrinsic: LOGOS.fintrinsic, cfabuddy: LOGOS.cfaBuddy, aikyam: LOGOS.aikyam, 'aikyam-win': LOGOS.aikyam,
  vb: LOGOS.iimIndore, cricket: LOGOS.dca, cma: LOGOS.icmai, lss: LOGOS.grantThornton, snap: LOGOS.symbiosis,
}
/** Logos for the item detail dialog. */
export const ITEM_LOGOS: Record<string, OrgLogo[]> = {
  nafc: [LOGOS.nafc, LOGOS.dc180],
  fma: [LOGOS.fma],
  finquest: [LOGOS.finquest],
  scmhrd: [LOGOS.scmhrd],
  iift: [LOGOS.iift],
  'sports-comm': [LOGOS.sports],
}
/** Every matching organisation logo for a timeline moment's title, organisation and body text, client first. */
export function logosForMoment(title: string, org: string, text = ''): OrgLogo[] {
  const t = `${title} ${org} ${text}`
  const out: OrgLogo[] = []
  if (/CG Power/i.test(t)) out.push(LOGOS.cgPower)
  if (/\bNAFC\b|National Association for Continence/i.test(t)) out.push(LOGOS.nafc)
  if (/180 Degrees/i.test(t)) out.push(LOGOS.dc180)
  if (/Financial Management Association|\bFMA\b/.test(t)) out.push(LOGOS.fma)
  if (/Quest Profin/i.test(t)) out.push(LOGOS.quest)
  if (/SCMHRD/.test(t)) out.push(LOGOS.scmhrd)
  if (/IIFT/.test(t)) out.push(LOGOS.iift)
  if (/Capital Investus/i.test(t)) out.push(LOGOS.capinv)
  if (/Reach Career Mentoring/i.test(t)) out.push(LOGOS.reach)
  if (/Catalytics Datum/i.test(t)) out.push(LOGOS.catalytics)
  if (/CFA Institute|CFA Research Challenge/.test(t)) out.push(LOGOS.cfa)
  if (/NDIM/.test(t)) out.push(LOGOS.ndim)
  return out
}
/** First matching organisation logo, kept for callers that only show one mark. */
export function logoForMoment(title: string, org: string, text = ''): OrgLogo | undefined {
  return logosForMoment(title, org, text)[0]
}
