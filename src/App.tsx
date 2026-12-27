import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import Gate from './Gate'
import Nav from './Nav'
import CaseStudy from './CaseStudy'
import CvPrint from './CvPrint'
import JourneyPage from './JourneyPage'
import TupPage from './TupPage'
import Transition from './Transition'
import { BackToTop, Ambient, CvFab } from './ui'
import { Hero, Rows, SkillUniverse, IBRoom, Products, Journey, CaseCompetitions, Beyond, EvidenceGallery, Contact, Footer, Detail } from './Home'
import { parseRoute, routeKey } from './route'
import { caseById } from './data/cases'
import type { Item } from './data/items'
import { PROFILES } from './data/profile'
import type { Profile } from './data/profile'
const read = <T,>(k: string, d: T) => { try { return (localStorage.getItem(k) as T) || d } catch { return d } }
function useRoute() {
  const [h, setH] = useState(window.location.hash)
  useEffect(() => {
    const f = () => setH(window.location.hash)
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  return h
}
export default function App() {
  const hash = useRoute()
  const [profile, setProfile] = useState<Profile>(() => { const v = read<string>('lj-profile', 'ib'); return PROFILES.some((p) => p.id === v) ? (v as Profile) : 'ib' })
  const [gate, setGate] = useState(() => !sessionStorage.getItem('lj-gate') && parseRoute(window.location.hash).name === 'home')
  const [cat, setCat] = useState('ib')
  const [item, setItem] = useState<Item | null>(null)
  const choose = useCallback((p: Profile) => {
    setProfile(p)
    try { localStorage.setItem('lj-profile', p); sessionStorage.setItem('lj-gate', '1') } catch { /* storage disabled */ }
    setGate(false)
  }, [])
  const route = parseRoute(hash)
  const c = route.name === 'case' ? caseById(route.id) : undefined
  const isCv = route.name === 'cv'
  const isTup = route.name === 'tup'
  const era = route.name === 'snippets' ? 0 : route.name === 'season' ? route.n : null
  const home = !c && !isCv && !isTup && era === null
  const toSection = useCallback((id: string) => {
    const run = () => (id === 'top' ? window.scrollTo({ top: 0 }) : document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }))
    if (!home) {
      window.location.hash = '#/'
      const t0 = performance.now()
      const poll = () => {
        if (id === 'top' || document.getElementById(id)) run()
        else if (performance.now() - t0 < 1500) requestAnimationFrame(poll)
      }
      requestAnimationFrame(poll)
    } else run()
  }, [home])
  useEffect(() => { if (home) window.scrollTo(0, 0) }, [home])
  const locked = gate && home
  if (isCv) return <CvPrint />
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
      <AnimatePresence>{gate && home && <Gate key="gate" onPick={choose} />}</AnimatePresence>
      <Transition routeKey={routeKey(route)} />
      <div inert={locked}><Nav profile={profile} onProfile={choose} onSection={toSection} home={home} /></div>
      {home && <Ambient />}
      <main id="main" tabIndex={-1} inert={locked}>
        <AnimatePresence mode="wait">
          {c ? (
            <motion.div key={routeKey(route)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}><CaseStudy c={c} /></motion.div>
          ) : isTup ? (
            <motion.div key={routeKey(route)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}><TupPage /></motion.div>
          ) : era !== null ? (
            <motion.div key={routeKey(route)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}><JourneyPage era={era} /></motion.div>
          ) : (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>
              <Hero profile={profile} />
              <Rows profile={profile} onOpenItem={setItem} />
              <IBRoom />`n              <Products />
              <Journey />
              <CaseCompetitions onOpenItem={setItem} />
              <Beyond onOpenItem={setItem} />
              <EvidenceGallery />
              <SkillUniverse cat={cat} onCat={setCat} />
              <Contact />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
          <BackToTop />
          <CvFab />
      <Detail item={item} onClose={() => setItem(null)} />
    </MotionConfig>
  )
}
