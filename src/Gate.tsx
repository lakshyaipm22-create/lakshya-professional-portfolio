import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Landmark, LineChart, Compass, Layers } from 'lucide-react'
import { SITE, type Profile } from './data/profile'
import { Tilt } from './ui'

const CARDS: { id: Profile; title: string; line: string; Icon: typeof Landmark; cls: string }[] = [
  { id: 'finance', title: 'Finance', line: 'Valuation, equity research, CFA', Icon: LineChart, cls: 'g-steel' },
  { id: 'ib', title: 'Investment Banking', line: 'Capital raising, comps, DCF', Icon: Landmark, cls: 'g-red' },
  { id: 'consulting', title: 'Strategy & Consulting', line: 'Market sizing, go-to-market', Icon: Compass, cls: 'g-gold' },
  { id: 'all', title: 'All Access', line: 'The complete profile', Icon: Layers, cls: 'g-ink' },
]

export default function Gate({ onPick }: { onPick: (p: Profile) => void }) {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<'intro' | 'pick'>(reduce ? 'pick' : 'intro')
  const [chosen, setChosen] = useState<Profile | null>(null)

  useEffect(() => {
    if (phase !== 'intro') return
    const t = setTimeout(() => setPhase('pick'), 2300)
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
    <motion.div className="gate" role="dialog" aria-modal="true" aria-label="Choose how to explore this portfolio" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <div className="gate-glow" aria-hidden="true" />
      {phase === 'intro' ? (
        <button className="gate-intro" onClick={() => setPhase('pick')} aria-label="Continue">
          <h1 className="wordmark" aria-label={SITE.name}>
            {SITE.name.toUpperCase().split('').map((c, i) => (
              <motion.span key={i} initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.15 + i * 0.07, duration: 0.6 }}>
                {c === ' ' ? '\u00A0' : c}
              </motion.span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.8 }}>{SITE.tagline}</motion.p>
        </button>
      ) : (
        <div className="gate-pick">
          <motion.p className="gate-brand" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>LAKSHYA JAIN</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>Who&rsquo;s exploring?</motion.h1>
          <ul className="gate-cards">
            {CARDS.map(({ id, title, line, Icon, cls }, i) => (
              <motion.li key={id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: chosen && chosen !== id ? 0 : 1, y: 0, scale: chosen === id ? 1.12 : 1 }} transition={{ delay: chosen ? 0 : 0.1 + i * 0.09, duration: 0.45 }}>
                <Tilt>
                  <button className={`gate-card ${cls}`} onClick={() => pick(id)} aria-label={`Explore as ${title}: ${line}`}>
                    <Icon size={44} strokeWidth={1.4} aria-hidden="true" />
                    <span className="gc-title">{title}</span>
                    <span className="gc-line">{line}</span>
                  </button>
                </Tilt>
              </motion.li>
            ))}
          </ul>
          <button className="link-btn" onClick={() => onPick('ib')}>Skip to the default view</button>
        </div>
      )}
    </motion.div>
  )
}
