export type Route =
  | { name: 'home' }
  | { name: 'case'; id: string }
  | { name: 'cv' }
  | { name: 'tup' }
  | { name: 'snippets' }
  | { name: 'season'; n: 1 | 2 }

/** Parses a location hash. Unknown or malformed hashes fall back to home. */
export function parseRoute(hash: string): Route {
  const h = hash.replace(/^#\/?/, '').replace(/\/+$/, '')
  if (h.startsWith('p/')) {
    const id = h.slice(2)
    return id && !id.includes('/') ? { name: 'case', id } : { name: 'home' }
  }
  if (h === 'cv') return { name: 'cv' }
  if (h === 'competition/tup') return { name: 'tup' }
  if (h === 'snippets') return { name: 'snippets' }
  if (h === 'season/1') return { name: 'season', n: 1 }
  if (h === 'season/2') return { name: 'season', n: 2 }
  return { name: 'home' }
}

/** Stable key per page: changes only when the visible page changes. */
export function routeKey(route: Route): string {
  switch (route.name) {
    case 'case': return `case:${route.id}`
    case 'season': return `season:${route.n}`
    default: return route.name
  }
}
