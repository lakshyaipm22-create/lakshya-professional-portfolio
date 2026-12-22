export function SkillUniverse({ cat, onCat }: { cat: string; onCat: (id: string) => void }) {
  const reduce = useReducedMotion()
  const [q, setQ] = useState('')
  const [hover, setHover] = useState<string | null>(null)
  const cur = SKILL_CATS.find((c) => c.id === cat) ?? SKILL_CATS[0]
  const query = q.trim().toLowerCase()
  const total = new Set(SKILL_CATS.flatMap((c) => c.skills.map((s) => s.n.toLowerCase()))).size
  const proven = new Set(SKILL_CATS.flatMap((c) => c.skills.filter((s) => s.e).map((s) => s.n.toLowerCase()))).size
  // Geometry: categories sit on a ring around the centre. Edges join categories that share a skill.
  const W = 760, H = 640, CX = W / 2, CY = H / 2, R = 190
  const nodes = SKILL_CATS.map((c, i) => {
    const a = -Math.PI / 2 + (i / SKILL_CATS.length) * Math.PI * 2
    const hits = query ? c.skills.filter((s) => `${s.n} ${s.e ?? ''}`.toLowerCase().includes(query)).length : 0
    return { c, a, x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R, r: 20 + c.skills.length * 1.3, hits, used: c.skills.filter((s) => s.e).length }
  })
  const edges: { a: number; b: number; n: number }[] = []
  for (let i = 0; i < SKILL_CATS.length; i++) for (let j = i + 1; j < SKILL_CATS.length; j++) {
    const set = new Set(SKILL_CATS[i].skills.map((s) => s.n.toLowerCase()))
    const n = SKILL_CATS[j].skills.filter((s) => set.has(s.n.toLowerCase())).length
    if (n) edges.push({ a: i, b: j, n })
  }
  const active = hover ?? cur.id
  const activeIdx = SKILL_CATS.findIndex((c) => c.id === active)
  const matches = query ? SKILL_CATS.flatMap((c) => c.skills.filter((s) => `${s.n} ${s.e ?? ''}`.toLowerCase().includes(query)).map((s) => ({ ...s, cat: c }))) : []
  const select = (id: string) => { onCat(id) }
  return (
    <section id="skills" className="sec">
      <SectionHead kicker="Skill universe" title="What I work with" sub="Every skill appears on my CV or in a project on this site. Lines join categories that share a skill; red marks skills I can point to evidence for." />
      <div className="uni-top">
        <div className="uni-stats" aria-label="Skill totals">
          <span><b><Count value={String(total)} /></b> skills</span>
          <span><b><Count value={String(SKILL_CATS.length)} /></b> disciplines</span>
          <span className="red"><b><Count value={String(proven)} /></b> with proof</span>
        </div>
        <label className="uni-search"><Search size={16} aria-hidden="true" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a skill, e.g. DCF, Power BI, Python" aria-label="Search skills" />{q && <button type="button" onClick={() => setQ('')} aria-label="Clear search"><X size={14} /></button>}</label>
      </div>
      <div className="uni2">
        <div className="uni-map">
          <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Skill constellation. Select a discipline.">
            <defs>
              <radialGradient id="uni-core" cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#ff3b45" /><stop offset="1" stopColor="#7a050b" /></radialGradient>
              <radialGradient id="uni-halo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#e5091455" /><stop offset="1" stopColor="#e5091400" /></radialGradient>
            </defs>
            <circle cx={CX} cy={CY} r={R + 70} fill="url(#uni-halo)" />
            <g className={reduce ? '' : 'uni-spin'} style={{ transformOrigin: `${CX}px ${CY}px` }}>
              <circle cx={CX} cy={CY} r={R + 52} className="uni-ring2" />
              <circle cx={CX} cy={CY} r={R} className="uni-ring" />
              <circle cx={CX} cy={CY} r={R - 70} className="uni-ring2" />
            </g>
            {nodes.map((n) => <line key={'s' + n.c.id} x1={CX} y1={CY} x2={n.x} y2={n.y} className={`uni-spoke ${n.c.id === active ? 'on' : ''}`} />)}
            {edges.map((e) => {
              const A = nodes[e.a], B = nodes[e.b]
              const on = e.a === activeIdx || e.b === activeIdx
              return <path key={e.a + '-' + e.b} d={`M${A.x},${A.y} Q${CX},${CY} ${B.x},${B.y}`} className={`uni-edge ${on ? 'on' : ''}`} strokeWidth={on ? 1.5 + e.n * 0.8 : 0.8 + e.n * 0.4} />
            })}
            <circle cx={CX} cy={CY} r={54} fill="url(#uni-core)" className={reduce ? '' : 'uni-pulse'} />
            <text x={CX} y={CY + 2} textAnchor="middle" className="uni-core-t">LJ</text>
            <text x={CX} y={CY + 24} textAnchor="middle" className="uni-core-s">{total} skills</text>
            {nodes.map((n) => {
              const dx = Math.cos(n.a), dy = Math.sin(n.a)
              const lx = n.x + dx * (n.r + 12), ly = n.y + dy * (n.r + 12) + (Math.abs(dx) < 0.25 ? (dy < 0 ? -2 : 12) : 5)
              const anchor = dx > 0.25 ? 'start' : dx < -0.25 ? 'end' : 'middle'
              const sel = n.c.id === cur.id
              const dim = query && !n.hits
              return (
                <g key={n.c.id} role="button" tabIndex={0} aria-pressed={sel} aria-label={`${n.c.label}, ${n.c.skills.length} skills`} className={`uni-node ${sel ? 'sel' : ''} ${dim ? 'dim' : ''} ${query && n.hits ? 'hit' : ''}`}
                  onClick={() => select(n.c.id)} onMouseEnter={() => setHover(n.c.id)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(n.c.id)} onBlur={() => setHover(null)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(n.c.id) } }}>
                  <circle cx={n.x} cy={n.y} r={n.r + 8} className="uni-glow" />
                  <circle cx={n.x} cy={n.y} r={n.r} className="uni-disc" />
                  {n.used > 0 && <circle cx={n.x} cy={n.y} r={n.r - 4} className="uni-used" pathLength={100} strokeDasharray={`${(n.used / n.c.skills.length) * 100} 100`} transform={`rotate(-90 ${n.x} ${n.y})`} />}
                  <text x={n.x} y={n.y + 5} textAnchor="middle" className="uni-n">{query ? n.hits : n.c.skills.length}</text>
                  <text x={lx} y={ly} textAnchor={anchor} className="uni-l">{n.c.label}</text>
                </g>
              )
            })}
          </svg>
          <p className="uni-hint">Select a discipline. The ring inside each node shows how much of it is backed by a project.</p>
        </div>
        <div className="u-panel" id="u-panel" aria-live="polite">
          <AnimatePresence mode="wait">
            {query ? (
              <motion.div key={'q' + query} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <h3>{matches.length ? `${matches.length} match${matches.length === 1 ? '' : 'es'}` : 'No match'}</h3>
                <p className="muted">{matches.length ? `Skills containing "${q.trim()}" across all disciplines.` : 'Try a tool name or a method, such as DCF or Python.'}</p>
                <ul className="skill-grid">
                  {matches.map((s) => <li key={s.cat.id + s.n} className={s.e ? 'used' : ''}><b>{s.n}</b>{s.e && <small>{s.e}</small>}<em>{s.cat.label}</em></li>)}
                </ul>
              </motion.div>
            ) : (
              <motion.div key={cur.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                <p className="kicker">{cur.skills.filter((s) => s.e).length} of {cur.skills.length} backed by a project</p>
                <h3>{cur.label}</h3>
                <p className="muted">{cur.blurb}</p>
                <ul className="skill-grid">
                  {[...cur.skills].sort((a, b) => Number(!!b.e) - Number(!!a.e)).map((s, i) => (
                    <motion.li key={s.n} className={s.e ? 'used' : ''} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.025 }}>
                      <b>{s.n}</b>{s.e && <small>{s.e}</small>}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
