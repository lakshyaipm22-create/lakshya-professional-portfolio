/**
 * Case competitions shown in the Case Competitions section, in display order.
 * Result lines come from the matching items.ts entry (`itemId`), so each fact lives in one place.
 * Logo files are added later under public/logos/; until then `wordmark` is the text fallback.
 * Logo source URLs are recorded here when the files are added.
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
  { id: 'reliance', name: 'Reliance The Ultimate Pitch XI', itemId: 'reliance', wordmark: 'Reliance', badge: 'Most successful entry', lead: true },
  { id: 'tvs', name: 'TVS Credit E.P.I.C 8.0 Finance', itemId: 'tvs', wordmark: 'TVS Credit' },
  { id: 'lnt', name: 'L&T OutThink', itemId: 'lnt', wordmark: 'L&T' },
  { id: 'airtel', name: 'Airtel iCreate', itemId: 'airtel', wordmark: 'Airtel' },
  { id: 'enviro', name: 'Enviropreneur, IIT Bombay', itemId: 'enviro', wordmark: 'IIT Bombay' },
  { id: 'cfarc', name: 'CFA Research Challenge', itemId: 'cfarc', wordmark: 'CFA Institute', caseId: 'cg-power', note: 'SCMHRD college round' },
  { id: 'finquest', name: 'FinQuest', itemId: 'finquest', wordmark: 'FinQuest', caseId: 'fma', badge: 'Organised, not entered', note: 'The competition I launched under FMA; 300+ teams.' },
]
