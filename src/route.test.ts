import { describe, expect, it } from 'vitest'
import { parseRoute, routeKey } from './route'

describe('parseRoute', () => {
  it('parses every known route', () => {
    expect(parseRoute('#/')).toEqual({ name: 'home' })
    expect(parseRoute('')).toEqual({ name: 'home' })
    expect(parseRoute('#/p/ib-internship')).toEqual({ name: 'case', id: 'ib-internship' })
    expect(parseRoute('#/cv')).toEqual({ name: 'cv' })
    expect(parseRoute('#/competition/tup')).toEqual({ name: 'tup' })
    expect(parseRoute('#/competition/tup/')).toEqual({ name: 'tup' })
    expect(parseRoute('#/snippets')).toEqual({ name: 'snippets' })
    expect(parseRoute('#/season/1')).toEqual({ name: 'season', n: 1 })
    expect(parseRoute('#/season/2')).toEqual({ name: 'season', n: 2 })
  })
  it('falls back to home for unknown hashes', () => {
    for (const h of ['#/nope', '#/season/3', '#/season', '#/p/', '#/p/a/b', '#rows', '#/cvx', '#/competition', '#/competition/other', '#/competition/tup/x']) expect(parseRoute(h)).toEqual({ name: 'home' })
  })
})

describe('routeKey', () => {
  it('is distinct per page and stable for the same page', () => {
    const keys = ['#/', '#/p/a', '#/p/b', '#/cv', '#/snippets', '#/season/1', '#/season/2', '#/competition/tup'].map((h) => routeKey(parseRoute(h)))
    expect(new Set(keys).size).toBe(keys.length)
    expect(routeKey(parseRoute('#/p/a'))).toBe('case:a')
    expect(routeKey(parseRoute('#/unknown'))).toBe(routeKey(parseRoute('#/')))
  })
})
