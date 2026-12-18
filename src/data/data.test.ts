import { describe, expect, it } from 'vitest'
import { SITE } from './profile'
import { CASES } from './cases'
import { ITEMS, ROWS, FEATURED, ROW_ORDER } from './items'
import { SKILL_CATS } from './skills'
import { TIMELINE } from './timeline'

describe('profile facts', () => {
  it('uses the supplied contact details and no invented GitHub URL', () => {
    expect(SITE.linkedin).toBe('https://www.linkedin.com/in/lakshya-jain-scmhrd/')
    expect(SITE.emails.primary).toBe('melakshyajain007@gmail.com')
    expect(SITE.emails.institute).toBe('lakshyajain_mba2025@scmhrd.edu')
    expect(SITE.github).toBe('')
  })
})

describe('case studies', () => {
  it.each(CASES)('$id has every required section', (c) => {
    for (const k of ['context', 'problem', 'objective', 'scopeNote', 'org', 'period'] as const) expect(c[k].length).toBeGreaterThan(5)
    for (const k of ['responsibilities', 'method', 'tools', 'evidence', 'deliverables', 'outcomes', 'learnings'] as const) expect(c[k].length).toBeGreaterThan(0)
  })
  it('does not name confidential clients', () => {
    const text = JSON.stringify(CASES)
    for (const bad of ['Rasayan', 'Rainmatter', 'Piramal', 'Premji', 'Goalpara', 'Assam', 'Zerodha', 'GK Energy']) expect(text).not.toContain(bad)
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
      expect(o[0]).toBe('featured')
      expect(new Set(o).size).toBe(o.length)
      expect(o.length).toBeLessThanOrEqual(profile === 'all' ? 7 : 4)
      for (const r of o) expect(rowIds.has(r)).toBe(true)
      const linked = new Set<string | undefined>(inTimeline)
      for (const id of FEATURED[profile as keyof typeof FEATURED]) linked.add(ITEMS.find((i) => i.id === id)?.caseId)
      for (const r of ROWS.filter((x) => o.includes(x.id))) for (const id of r.ids) linked.add(ITEMS.find((i) => i.id === id)?.caseId)
      for (const c of CASES) expect(linked.has(c.id)).toBe(true)
    }
  })
  it('has ten skill categories', () => expect(SKILL_CATS).toHaveLength(10))
  it('every item without a case study is still shown in some view\u2019s rows or featured list', () => {
    for (const i of ITEMS) {
      if (i.caseId) continue
      const visible = Object.entries(ROW_ORDER).some(([profile, o]) => {
        if (FEATURED[profile as keyof typeof FEATURED].includes(i.id)) return true
        return ROWS.filter((r) => o.includes(r.id)).some((r) => r.ids.includes(i.id))
      })
      expect(visible, `item "${i.id}" is not reachable from any view`).toBe(true)
    }
  })
})
