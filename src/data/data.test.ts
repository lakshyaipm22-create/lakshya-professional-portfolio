import { describe, expect, it } from 'vitest'
import { SITE } from './profile'
import { CASES } from './cases'
import { ITEMS, ROWS, FEATURED, ROW_ORDER } from './items'
import { SKILL_CATS } from './skills'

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
    for (const bad of ['Rasayan', 'Rainmatter', 'Piramal', 'Premji', 'Goalpara', 'Assam', 'Zerodha', 'GK Energy', 'Quest Profin']) expect(text).not.toContain(bad)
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
  it('every view orders every row', () => {
    for (const o of Object.values(ROW_ORDER)) expect([...o].sort()).toEqual(ROWS.map((r) => r.id).sort())
  })
  it('has ten skill categories', () => expect(SKILL_CATS).toHaveLength(10))
})
