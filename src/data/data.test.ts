import { describe, expect, it } from 'vitest'
import { SITE, CFA_SCORE } from './profile'
import { CASES } from './cases'
import { ITEMS, ROWS, FEATURED, ROW_ORDER, viewRows } from './items'
import { SKILL_CATS } from './skills'
import { TIMELINE, ERAS, eraOf } from './timeline'
import { EVIDENCE, EVIDENCE_GROUPS } from './evidence'
import { COMPETITIONS } from './competitions'
import { TUP_PITCH, TUP_PHOTOS, TUP_HASH, TUP_ITEM_IDS } from './tup'
const tupFiles = Object.keys(import.meta.glob('/public/tup/*.jpg'))
import type { Profile } from './profile'

const PROFILE_IDS = Object.keys(ROW_ORDER) as Profile[]

describe('profile facts', () => {
  it('uses the supplied contact details and no invented GitHub URL', () => {
    expect(SITE.linkedin).toBe('https://www.linkedin.com/in/lakshya-jain-scmhrd/')
    expect(SITE.emails.primary).toBe('melakshyajain007@gmail.com')
    expect(SITE.emails.institute).toBe('lakshyajain_mba2025@scmhrd.edu')
    expect(SITE.github).toBe('')
  })
  it('states the confirmed CFA score and availability wording', () => {
    expect(CFA_SCORE).toBe('1,700+ (out of 1,900 max)')
    expect(SITE.availability).toBe('MBA completes March 2027, open to opportunities before and after')
  })
  it('has no retired facts in items, cases, timeline or site data', () => {
    const text = JSON.stringify({ ITEMS, CASES, TIMELINE, SITE })
    for (const bad of ['11,000', '107 commits', '10 April', 'Available from']) expect(text).not.toContain(bad)
  })
  it('never says the CFA Research Challenge was won', () => {
    const ids = new Set(['cfarc', 'cg', 'cg-power'])
    const text = JSON.stringify([...ITEMS.filter((i) => ids.has(i.id)), ...CASES.filter((c) => ids.has(c.id))])
    expect(text.toLowerCase()).not.toMatch(/\bwon\b|\bwin(s|ner)?\b/)
    expect(text).toContain('2nd')
  })
})

describe('case studies', () => {
  it.each(CASES)('$id has every required section', (c) => {
    for (const k of ['context', 'problem', 'objective', 'scopeNote', 'org', 'period'] as const) expect(c[k].length).toBeGreaterThan(5)
    for (const k of ['responsibilities', 'method', 'tools', 'evidence', 'deliverables', 'outcomes', 'learnings'] as const) expect(c[k].length).toBeGreaterThan(0)
  })
  it('does not name confidential clients', () => {
    const text = JSON.stringify(CASES)
    for (const bad of ['Rasayan', 'Rainmatter', 'Piramal', 'Premji', 'Goalpara', 'Assam', 'Zerodha', 'GK Energy', 'NEIDS', 'Merck', 'Azelis', 'IMCD', 'PI Industries', 'Ecozen']) expect(text).not.toContain(bad)
  })
  it('fills the deep Quest Profin page with three mandates', () => {
    const deep = CASES.find((c) => c.id === 'ib-internship')!.deep!
    expect(deep.mandates.map((m) => m.tag)).toEqual(['Mandate 1', 'Mandate 2', 'Mandate 3'])
    expect(deep.boundaries.claim.length).toBeGreaterThan(0)
    expect(deep.boundaries.notClaim.length).toBeGreaterThan(0)
    expect(deep.scale).toHaveLength(4)
    expect(deep.workstreams).toHaveLength(6)
  })
})

describe('cards and rows', () => {
  const ids = new Set(ITEMS.map((i) => i.id))
  const caseIds = new Set(CASES.map((c) => c.id))
  it('every row and featured id resolves', () => {
    for (const r of ROWS) for (const id of r.ids) expect(ids.has(id)).toBe(true)
    for (const list of Object.values(FEATURED)) for (const id of list) expect(ids.has(id)).toBe(true)
  })
  it('every case link resolves', () => {
    for (const i of ITEMS) if (i.caseId) expect(caseIds.has(i.caseId)).toBe(true)
  })
  it('every view shows a short, valid row list and links every case study', () => {
    const rowIds = new Set(ROWS.map((r) => r.id))
    const inTimeline = new Set(TIMELINE.map((m) => m.caseId).filter(Boolean))
    for (const [profile, o] of Object.entries(ROW_ORDER)) {
      if (profile === 'all') expect(o).not.toContain('featured')
      else expect(o[0]).toBe('featured')
      expect(new Set(o).size).toBe(o.length)
      expect(o.length).toBeLessThanOrEqual(profile === 'all' ? 7 : 4)
      for (const r of o) expect(rowIds.has(r)).toBe(true)
      const linked = new Set<string | undefined>(inTimeline)
      if (profile !== 'all') for (const id of FEATURED[profile as keyof typeof FEATURED]) linked.add(ITEMS.find((i) => i.id === id)?.caseId)
      for (const r of ROWS.filter((x) => o.includes(x.id))) for (const id of r.ids) linked.add(ITEMS.find((i) => i.id === id)?.caseId)
      for (const c of CASES) expect(linked.has(c.id)).toBe(true)
    }
  })
  it('has ten skill categories', () => expect(SKILL_CATS).toHaveLength(10))
  it('every item without a case study is still shown in some view\u2019s rows or featured list', () => {
    for (const i of ITEMS) {
      if (i.caseId) continue
      const visible = Object.entries(ROW_ORDER).some(([profile, o]) => {
        if (profile !== 'all' && FEATURED[profile as keyof typeof FEATURED].includes(i.id)) return true
        return ROWS.filter((r) => o.includes(r.id)).some((r) => r.ids.includes(i.id))
      })
      expect(visible, `item "${i.id}" is not reachable from any view`).toBe(true)
    }
  })
})

describe('viewRows de-duplication', () => {
  it.each(PROFILE_IDS)('%s view has no empty row and no repeated card', (profile) => {
    const rows = viewRows(profile)
    const all = rows.flatMap((r) => r.ids)
    for (const r of rows) expect(r.ids.length, `row "${r.id}" is empty`).toBeGreaterThan(0)
    expect(new Set(all).size).toBe(all.length)
  })
  it.each(PROFILE_IDS.filter((p) => p !== 'all'))('%s featured row has 4+ cards that appear in no other row', (profile) => {
    const rows = viewRows(profile)
    const featured = rows.find((r) => r.id === 'featured')!
    expect(featured.ids.length).toBeGreaterThanOrEqual(4)
    const themed = new Set(rows.filter((r) => r.id !== 'featured').flatMap((r) => r.ids))
    for (const id of featured.ids) expect(themed.has(id)).toBe(false)
    const raw = new Set(ROWS.filter((r) => ROW_ORDER[profile].includes(r.id) && r.id !== 'featured').flatMap((r) => r.ids))
    for (const id of FEATURED[profile]) expect(raw.has(id), `${profile}: featured "${id}" is in a themed row`).toBe(false)
  })
  it('the sports row holds only sport cards', () => {
    expect(ROWS.find((r) => r.id === 'sports')).toMatchObject({ title: 'Sports', ids: ['vb', 'cricket', 'aikyam-win'] })
  })
})

describe('timeline eras', () => {
  it('splits every moment into exactly one non-empty era', () => {
    const counts = { 0: 0, 1: 0, 2: 0 }
    for (const m of TIMELINE) counts[eraOf(m)]++
    expect(counts[0] + counts[1] + counts[2]).toBe(TIMELINE.length)
    for (const n of [0, 1, 2] as const) {
      expect(counts[n], `era ${n} is empty`).toBeGreaterThan(0)
      expect(ERAS[n].n).toBe(n)
    }
  })
  it('puts school, certificate and entrance-exam moments in Snippets', () => {
    const era = (title: string) => eraOf(TIMELINE.find((m) => m.title === title)!)
    expect(era('Class X, 88.2%')).toBe(0)
    expect(era('IPMAT and CUET 2022')).toBe(0)
    expect(era('Joined IIFT Kakinada')).toBe(1)
    expect(era('Aikyam Winter 2023 Champion')).toBe(1)
    expect(era('Investment banking intern')).toBe(2)
    expect(era('MBA completes')).toBe(2)
  })
  it('every itemId resolves to an item', () => {
    const ids = new Set(ITEMS.map((i) => i.id))
    for (const m of TIMELINE) if (m.itemId) expect(ids.has(m.itemId)).toBe(true)
  })
  it('ends with the MBA completion moment dated Mar 2027', () => {
    expect(TIMELINE[TIMELINE.length - 1]).toMatchObject({ title: 'MBA completes', when: 'Mar 2027' })
  })
})

describe('evidence groups', () => {
  it('lists all nine evidence ids exactly once, in the fixed order', () => {
    expect(EVIDENCE_GROUPS.map((g) => g.title)).toEqual(['Academics and credentials', 'Research and publications', 'Experience and sport'])
    expect(EVIDENCE_GROUPS.flatMap((g) => g.ids)).toEqual(['snap', 'cfa', 'lss', 'cg', 'emh', 'iim', 'intern', 'cricket', 'vb'])
    expect(new Set(EVIDENCE.map((e) => e.id))).toEqual(new Set(EVIDENCE_GROUPS.flatMap((g) => g.ids)))
  })
  it('shows the CFA score on the CFA evidence note', () => {
    expect(EVIDENCE.find((e) => e.id === 'cfa')!.note).toContain(CFA_SCORE)
  })
})

describe('competitions', () => {
  it('follow the planned order and resolve to items', () => {
    expect(COMPETITIONS.map((c) => c.id)).toEqual(['reliance', 'tvs', 'lnt', 'airtel', 'enviro', 'cfarc', 'finquest'])
    const ids = new Set(ITEMS.map((i) => i.id))
    const caseIds = new Set(CASES.map((c) => c.id))
    for (const c of COMPETITIONS) {
      expect(ids.has(c.itemId)).toBe(true)
      if (c.caseId) expect(caseIds.has(c.caseId)).toBe(true)
    }
  })
})
describe('journey edits', () => {
  it('has no Airtel iCreate moment but keeps the Airtel item and competition card', () => {
    expect(TIMELINE.some((m) => /Airtel/.test(m.title))).toBe(false)
    expect(ITEMS.some((i) => i.id === 'airtel')).toBe(true)
    expect(COMPETITIONS.some((c) => c.id === 'airtel')).toBe(true)
  })
  it('starts the case competition circuit with TUP and keeps its logos', () => {
    const m = TIMELINE.find((x) => x.title === 'Case competition circuit')!
    expect(m.text.startsWith('TUP (Reliance The Ultimate Pitch XI)')).toBe(true)
    expect(m.logos).toHaveLength(4)
  })
  it('gives the Quest Profin moment a photo', () => {
    const m = TIMELINE.find((x) => x.caseId === 'ib-internship')!
    expect(m.img).toContain('quest-')
    expect(m.imgAlt).toBeTruthy()
  })
  it('describes CFA Buddy clearly in items, cases and timeline, keeping the facts', () => {
    const item = ITEMS.find((i) => i.id === 'cfabuddy')!
    expect(item.blurb).toContain('1,500+')
    expect(item.blurb).toMatch(/High, Medium or Low/)
    expect(item.stat).toEqual({ v: '288', l: 'commits' })
    const m = TIMELINE.find((x) => x.caseId === 'cfa-buddy')!
    expect(m.text).toContain('288 commits')
    expect(m.text).toContain('1,500+')
    expect(CASES.find((c) => c.id === 'cfa-buddy')!.context).toMatch(/High, Medium or Low/)
  })
})
describe('TUP page data', () => {
  it('routes the Reliance card to the TUP page', () => {
    expect(TUP_HASH).toBe('#/competition/tup')
    expect(TUP_ITEM_IDS).toContain('reliance')
    expect(ITEMS.some((i) => i.id === 'reliance')).toBe(true)
  })
  it('has structured pitch sections from the deck, with no placeholder text', () => {
    expect(TUP_PITCH.map((s) => s.id)).toEqual(['problem', 'research', 'solution', 'model', 'gtm', 'market', 'financials', 'impact'])
    for (const s of TUP_PITCH) expect((s.blocks?.length ?? 0) + (s.table ? 1 : 0) + (s.stats?.length ?? 0)).toBeGreaterThan(0)
    expect(JSON.stringify(TUP_PITCH).toLowerCase()).not.toMatch(/pending|lorem|tbd/)
  })
  it('ships both photos', () => {
    expect(TUP_PHOTOS).toHaveLength(2)
    for (const p of TUP_PHOTOS) expect(tupFiles).toContain(`/public/${p.src.replace('./', '')}`)
  })
})
describe('evidence documents', () => {
  it('has a real image for every evidence id', () => {
    for (const e of EVIDENCE) expect(e.src, `${e.id} has no image`).toBeTruthy()
  })
})