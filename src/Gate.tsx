import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Landmark, LineChart, Compass, Layers, BarChart3 } from 'lucide-react'
import { SITE, type Profile } from './data/profile'
import Wordmark from './Wordmark'
import { primeAudio, playLanding } from './sfx'

const CARDS: { id: Profile; title: string; line: string; Icon: typeof Landmark; cls: string }[] = [
  { id: 'ib', title: 'Finance', line: 'Peer comps, pitch material and 120+ investors screened. Spreadsheets are my love language.', Icon: Landmark, cls: 'g-red' },
  { id: 'finance', title: 'Equity Research', line: 'I will tell you exactly why CG Power is a Reduce, and show the DCF behind it.', Icon: LineChart, cls: 'g-steel' },
  { id: 'consulting', title: 'Consulting', line: 'Frameworks that survive contact with a client: 12 consultants directed, about 20% under budget.', Icon: Compass, cls: 'g-gold' },
  { id: 'analytics', title: 'Analytics', line: 'Python, SQL and Power BI, plus two finance apps I actually shipped.', Icon: BarChart3, cls: 'g-teal' },
  { id: 'all', title: 'Complete Profile', line: "Can't pick? Neither could my CV. Watch everything.", Icon: Layers, cls: 'g-all' },
]

export default function Gate({ onPick }: { onPick: (p: Profile) => void }) {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<'intro' | 'pick'>(reduce ? 'pick' : 'intro')
  const [chosen, setChosen] = useState<Profile | null>(null)
  // Sound is opt-in per visit (not persisted): nothing plays unless the visitor presses the Sound toggle.
  const [sound, setSound] = useState(false)
  const landed = useRef(false)
  const soundOn = useRef(false)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => { root.current?.querySelector<HTMLElement>(phase === 'pick' ? '.gate-card' : '.gate-intro')?.focus() }, [phase])
  useEffect(() => {
    if (phase !== 'intro') return
    const land = setTimeout(() => { landed.current = true; if (soundOn.current) playLanding() }, 1060)
    const t = setTimeout(() => setPhase('pick'), 1900)
    return () => { clearTimeout(land); clearTimeout(t) }
  }, [phase])
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onPick('ib')
      else if (phase === 'intro' && (e.key === 'Enter' || e.key === ' ')) setPhase('pick')
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [phase, onPick])
  const toggleSound = () => {
    const on = !sound
    setSound(on); soundOn.current = on
    if (on) { primeAudio(); if (landed.current || phase === 'pick') playLanding() }
  }
  const pick = (p: Profile) => {
    setChosen(p)
    setTimeout(() => onPick(p), reduce ? 0 : 650)
  }
  return (
    <motion.div ref={root} className="gate" role="dialog" aria-modal="true" aria-label="Choose how to explore this portfolio" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <div className="gate-glow" aria-hidden="true" />
      {phase === 'intro' ? (
        <>
        <button className="gate-intro" onClick={() => setPhase('pick')} aria-label="Continue">
          <Wordmark text="JAINFLIX." pushIn />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.5 }}>{SITE.tagline}</motion.p>
        </button>
        <button className="gate-sound" onClick={toggleSound} aria-pressed={sound}>Sound</button>
        </>
      ) : (
        <div className="gate-pick">
          <motion.p className="gate-brand" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>WHO&rsquo;S WATCHING?</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>Choose your role</motion.h1>
          <ul className="gate-cards">
            {CARDS.map(({ id, title, line, Icon, cls }, i) => (
              <motion.li key={id} className={id === 'all' ? 'gate-all-li' : undefined} initial={{ opacity: 0, y: 30 }} animate={{ opacity: chosen && chosen !== id ? 0 : 1, y: 0, scale: chosen === id ? 1.06 : 1 }} transition={{ delay: chosen ? 0 : 0.1 + i * 0.09, duration: 0.45 }}>
                <button className={`gate-card ${cls}${id === 'all' ? ' gate-all' : ''}`} onClick={() => pick(id)} aria-label={`Explore as ${title}: ${line}`}>
                  <span className="gc-ava">{id !== 'all' && <i className="gc-disc" aria-hidden="true" />}<Icon size={id === 'all' ? 56 : 48} strokeWidth={id === 'all' ? 1.4 : 1.9} aria-hidden="true" /></span>
                  <span className="gc-text">
                    <span className="gc-title">{title}</span>
                    <span className="gc-line">{line}</span>
                  </span>
                </button>
              </motion.li>
            ))}
          </ul>
          <button className="link-btn" onClick={() => onPick('ib')}>Skip to the default view</button>
          <button className="gate-sound" onClick={toggleSound} aria-pressed={sound}>Sound</button>
        </div>
      )}
    </motion.div>
  )
}
