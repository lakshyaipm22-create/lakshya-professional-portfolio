import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Layers } from 'lucide-react'
import { SITE, type Profile } from './data/profile'
import Wordmark from './Wordmark'
import RoleArt, { type Role } from './RoleArt'
import GateWall from './GateWall'

const CARDS: { id: Role | 'all'; title: string; line: string; cls: string }[] = [
  { id: 'ib', title: 'Finance', line: 'Peer comps, pitch material and 120+ investors screened. Spreadsheets are my love language.', cls: 'g-red' },
  { id: 'finance', title: 'Equity Research', line: 'I will tell you exactly why CG Power is a Reduce, and show the DCF behind it.', cls: 'g-steel' },
  { id: 'consulting', title: 'Consulting', line: 'Frameworks that survive contact with a client: 12 consultants directed, about 20% under budget.', cls: 'g-gold' },
  { id: 'analytics', title: 'Analytics', line: 'Python, SQL and Power BI, plus two finance apps I actually shipped.', cls: 'g-teal' },
  { id: 'all', title: 'Complete Profile', line: "Can't pick? Neither could my CV. Watch everything.", cls: 'g-all' },
]

export default function Gate({ onPick }: { onPick: (p: Profile) => void }) {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<'intro' | 'pick'>(reduce ? 'pick' : 'intro')
  const [chosen, setChosen] = useState<Profile | null>(null)
  const root = useRef<HTMLDivElement>(null)
  // Each role illustration plays once when the picker appears; hovering or focusing a tile replays it (remount via key).
  const [plays, setPlays] = useState<Record<string, number>>({})
  const shownAt = useRef(0)
  useEffect(() => { if (phase === 'pick') shownAt.current = performance.now() }, [phase])
  const replay = (id: string) => {
    if (performance.now() - shownAt.current < 1600) return
    setPlays(p => ({ ...p, [id]: (p[id] ?? 0) + 1 }))
  }
  useEffect(() => { root.current?.querySelector<HTMLElement>(phase === 'pick' ? '.gate-card' : '.gate-intro')?.focus() }, [phase])
  useEffect(() => {
    if (phase !== 'intro') return
    const t = setTimeout(() => setPhase('pick'), 1900)
    return () => clearTimeout(t)
  }, [phase])
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onPick('ib')
      else if (phase === 'intro' && (e.key === 'Enter' || e.key === ' ')) setPhase('pick')
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [phase, onPick])
  const pick = (p: Profile) => {
    setChosen(p)
    setTimeout(() => onPick(p), reduce ? 0 : 650)
  }
  return (
    <motion.div ref={root} className="gate" role="dialog" aria-modal="true" aria-label="Choose how to explore this portfolio" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <GateWall />
      <div className="gate-glow" aria-hidden="true" />
      {phase === 'intro' ? (
        <button className="gate-intro" onClick={() => setPhase('pick')} aria-label="Continue">
          <Wordmark text="JAINFLIX." pushIn />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.5 }}>{SITE.tagline}</motion.p>
        </button>
      ) : (
        <>
        <motion.span className="brand gate-logo" aria-hidden="true" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>JAINFLIX</motion.span>
        <div className="gate-pick">
          <motion.p className="gate-brand" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>WHO&rsquo;S WATCHING?</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>Choose your role</motion.h1>
          <ul className="gate-cards">
            {CARDS.map(({ id, title, line, cls }, i) => (
              <motion.li key={id} className={id === 'all' ? 'gate-all-li' : undefined} initial={{ opacity: 0, y: 30 }} animate={{ opacity: chosen && chosen !== id ? 0 : 1, y: 0, scale: chosen === id ? 1.06 : 1 }} transition={{ delay: chosen ? 0 : 0.1 + i * 0.09, duration: 0.45 }}>
                <button className={`gate-card ${cls}${id === 'all' ? ' gate-all' : ''}`} onClick={() => pick(id)} onMouseEnter={() => replay(id)} onFocus={() => replay(id)} aria-label={`Explore as ${title}: ${line}`}>
                  <span className="gc-ava">{id === 'all' ? <Layers size={56} strokeWidth={1.4} aria-hidden="true" /> : <RoleArt key={plays[id] ?? 0} role={id} delay={plays[id] ? 0 : 0.45 + i * 0.12} />}</span>
                  <span className="gc-text">
                    <span className="gc-title">{title}</span>
                    <span className="gc-line">{line}</span>
                  </span>
                </button>
              </motion.li>
            ))}
          </ul>
          <button className="link-btn" onClick={() => onPick('ib')}>Skip to the default view</button>
        </div>
        </>
      )}
    </motion.div>
  )
}
