/**
 * Organisation and client logos, shown beside the organisation name for identification.
 * Files live under public/logos/. Trademarks belong to their owners.
 * Sources: logo files supplied by the site owner (2026).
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
}
/** Logos for the item detail dialog. */
export const ITEM_LOGOS: Record<string, OrgLogo[]> = {
  nafc: [LOGOS.nafc, LOGOS.dc180],
  fma: [LOGOS.fma],
  finquest: [LOGOS.fma],
  scmhrd: [LOGOS.scmhrd],
  iift: [LOGOS.iift],
  'sports-comm': [LOGOS.sports],
}
/** Every matching organisation logo for a timeline moment's title and organisation text, client first. */
export function logosForMoment(title: string, org: string): OrgLogo[] {
  const t = `${title} ${org}`
  const out: OrgLogo[] = []
  if (/\bNAFC\b|National Association for Continence/i.test(t)) out.push(LOGOS.nafc)
  if (/180 Degrees/i.test(t)) out.push(LOGOS.dc180)
  if (/Financial Management Association|\bFMA\b/.test(t)) out.push(LOGOS.fma)
  if (/Quest Profin/i.test(t)) out.push(LOGOS.quest)
  if (/SCMHRD/.test(t)) out.push(LOGOS.scmhrd)
  if (/IIFT/.test(t)) out.push(LOGOS.iift)
  if (/Capital Investus/i.test(t)) out.push(LOGOS.capinv)
  if (/Reach Career Mentoring/i.test(t)) out.push(LOGOS.reach)
  if (/Catalytics Datum/i.test(t)) out.push(LOGOS.catalytics)
  if (/CG Power/i.test(t)) out.push(LOGOS.cgPower)
  return out
}
/** First matching organisation logo, kept for callers that only show one mark. */
export function logoForMoment(title: string, org: string): OrgLogo | undefined {
  return logosForMoment(title, org)[0]
}
