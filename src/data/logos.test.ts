import { describe, it, expect } from 'vitest'
import { LOGOS, CASE_LOGOS, ITEM_LOGOS } from './logos'
import { CASES } from './cases'
import { ITEMS } from './items'
const FILES = Object.keys(import.meta.glob('../../public/logos/*'))
describe('organisation logos', () => {
  it('every referenced logo file exists under public/logos', () => {
    for (const l of Object.values(LOGOS)) expect(FILES.includes(`../../public/${l.src.replace('./', '')}`), l.src).toBe(true)
  })
  it('logo maps point at real cases and items', () => {
    for (const id of Object.keys(CASE_LOGOS)) expect(CASES.some((c) => c.id === id), id).toBe(true)
    for (const id of Object.keys(ITEM_LOGOS)) expect(ITEMS.some((i) => i.id === id), id).toBe(true)
  })
})
