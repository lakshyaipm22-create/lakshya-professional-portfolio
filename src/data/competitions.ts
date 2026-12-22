/**
 * Case competitions shown in the Case Competitions section, in display order.
 * Result lines come from the matching items.ts entry (`itemId`), so each fact lives in one place.
 * Logo files live under public/logos/; `wordmark` is the text fallback when no logo file exists (FinQuest).
 * Logo sources (fetched 2026; trademarks belong to their owners):
 *  reliance.png  https://rilstaticasset.akamaized.net/sites/default/files/2022-11/reliance-industries_logo1.png (ril.com)
 *  tvs.svg       https://www.tvscredit.com/wp-content/uploads/2025/03/tvs_credit_logo.svg (tvscredit.com)
 *  lnt.svg       https://commons.wikimedia.org/wiki/File:Larsen-&-Toubro-Logo.svg
 *  airtel.svg    https://commons.wikimedia.org/wiki/File:Bharti_Airtel_logo.svg
 *  iitb.svg      https://en.wikipedia.org/wiki/File:Indian_Institute_of_Technology_Bombay_Logo.svg
 *  cfa.svg       https://commons.wikimedia.org/wiki/File:Cfa-institute-logo.svg (CC BY-SA 4.0)
 */
export interface Competition {
  id: string
  name: string
  itemId: string
  /** Path under public/, for example ./logos/reliance.svg. */
  logo?: string
  /** Text shown in place of a missing logo. */
  wordmark?: string
  badge?: string
  /** Case study or section this card opens. */
  caseId?: string
  lead?: boolean
  note?: string
}

export const COMPETITIONS: Competition[] = [
  { id: 'reliance', name: 'Reliance The Ultimate Pitch XI', itemId: 'reliance', logo: './logos/reliance.png', wordmark: 'Reliance', badge: 'Most successful entry', lead: true },
  { id: 'tvs', name: 'TVS Credit E.P.I.C 8.0 Finance', itemId: 'tvs', logo: './logos/tvs.svg', wordmark: 'TVS Credit' },
  { id: 'lnt', name: 'L&T OutThink', itemId: 'lnt', logo: './logos/lnt.svg', wordmark: 'L&T' },
  { id: 'airtel', name: 'Airtel iCreate', itemId: 'airtel', logo: './logos/airtel.svg', wordmark: 'Airtel' },
  { id: 'enviro', name: 'Enviropreneur, IIT Bombay', itemId: 'enviro', logo: './logos/iitb.svg', wordmark: 'IIT Bombay' },
  { id: 'cfarc', name: 'CFA Research Challenge', itemId: 'cfarc', logo: './logos/cfa.svg', wordmark: 'CFA Institute', caseId: 'cg-power', note: 'SCMHRD college round' },
  { id: 'finquest', name: 'FinQuest', itemId: 'finquest', logo: './logos/finquest.svg', wordmark: 'FinQuest', caseId: 'fma', badge: 'Organised, not entered', note: 'The competition I launched under FMA; 300+ teams.' },
]
