import { useEffect, useRef, useState } from 'react'
import { Menu, X, ChevronDown, Download, Mail } from 'lucide-react'
import { PROFILES, SITE, mailto, type Profile } from './data/profile'

export const SECTIONS = [
  { id: 'rows', label: 'Explore' },
  { id: 'room', label: 'IB project' },
  { id: 'journey', label: 'Journey' },
  { id: 'competitions', label: 'Competitions' },
  { id: 'products', label: 'Products' },
  { id: 'beyond', label: 'Beyond' },
  { id: 'evidence', label: 'Evidence' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav({ profile, onProfile, onSection, home }: { profile: Profile; onProfile: (p: Profile) => void; onSection: (id: string) => void; home: boolean }) {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('')
  const viewRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const on = () => {
      const h = document.documentElement
      setProgress(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight))
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!home) { setActive(''); return }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' })
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [home])

  useEffect(() => {
    const c = (e: MouseEvent) => { if (viewRef.current && !viewRef.current.contains(e.target as Node)) setView(false) }
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setView(false); setOpen(false) } }
    document.addEventListener('mousedown', c)
    document.addEventListener('keydown', k)
    return () => { document.removeEventListener('mousedown', c); document.removeEventListener('keydown', k) }
  }, [])

  const cur = PROFILES.find((p) => p.id === profile)!
  const pick = (id: string) => { setOpen(false); onSection(id) }

  return (
    <header className="nav">
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <a className="brand" href="#/" onClick={(e) => { e.preventDefault(); pick('top') }} aria-label="JAINFLIX, Lakshya Jain, home">JAINFLIX</a>
      <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Primary">
        {SECTIONS.map((s) => (
          <button key={s.id} className={active === s.id ? 'on' : ''} onClick={() => pick(s.id)} aria-current={active === s.id ? 'true' : undefined}>{s.label}</button>
        ))}
        <a className="mobile-only" href={SITE.cv} download>Download CV</a>
      </nav>
      <div className="nav-tools">
        <div className="view" ref={viewRef}>
          <button className="view-btn" aria-haspopup="listbox" aria-expanded={view} onClick={() => setView(!view)}>
            <span className="view-label">View: {cur.label}</span><ChevronDown size={16} aria-hidden="true" />
          </button>
          {view && (
            <ul className="view-menu" role="listbox" aria-label="Browsing perspective">
              {PROFILES.map((p) => (
                <li key={p.id} role="option" aria-selected={p.id === profile}>
                  <button onClick={() => { onProfile(p.id); setView(false) }} className={p.id === profile ? 'on' : ''}>
                    <strong>{p.label}</strong><small>{p.blurb}</small>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <a className="btn ghost sm hide-sm" href={SITE.cv} download><Download size={15} aria-hidden="true" /> CV</a>
        <a className="btn red sm hide-sm hide-md" href={mailto('Hello from your portfolio')}><Mail size={15} aria-hidden="true" /> Contact</a>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  )
}
