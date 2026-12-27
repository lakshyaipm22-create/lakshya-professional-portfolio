import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { Download } from 'lucide-react'
import { SITE } from './data/profile'
import { animate, useInView, useReducedMotion } from 'motion/react'

/** Animated counter that keeps prefix and suffix, e.g. "₹100 Cr+" or "32K+". */
export function Count({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const reduce = useReducedMotion()
  const m = value.match(/^([^\d-]*)(-?[\d.,]+)(.*)$/)
  const [text, setText] = useState(value)
  useEffect(() => {
    if (!m || reduce || !inView) { setText(value); return }
    const target = parseFloat(m[2].replace(/,/g, ''))
    if (Number.isNaN(target)) { setText(value); return }
    const dec = (m[2].split('.')[1] || '').length
    const c = animate(0, target, { duration: 1.4, ease: 'easeOut', onUpdate: (v) => setText(`${m[1]}${v.toFixed(dec)}${m[3]}`), onComplete: () => setText(value) })
    return () => c.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, reduce])
  return <span ref={ref} aria-label={value}>{text}</span>
}

/** 3D tilt wrapper. Only active for a precise hovering pointer and without reduced motion. */
export function Tilt({ children, className = '', max = 9 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const move = (e: MouseEvent) => {
    if (reduce || !ref.current || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg) translateZ(0)`
  }
  const leave = () => { if (ref.current) ref.current.style.transform = '' }
  return <div ref={ref} className={`tilt ${className}`} onMouseMove={move} onMouseLeave={leave}>{children}</div>
}

/** Honest evidence slot: states that the original is available instead of faking a screenshot. */
export function EvidenceSlot({ label, note }: { label: string; note: string }) {
  return (
    <figure className="slot">
      <div className="slot-art" aria-hidden="true"><span /><span /><span /></div>
      <figcaption><strong>{label}</strong><small>{note}</small></figcaption>
    </figure>
  )
}

export function SectionHead({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <header className="sec-head">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </header>
  )
}

export const go = (hash: string) => { window.location.hash = hash }

/** Modal viewer for evidence documents: Esc closes, arrows move, focus returns to the opener. */
export interface LightboxItem { src: string; title: string; sub: string }
export function Lightbox({ items, index, onIndex, onClose }: { items: LightboxItem[]; index: number | null; onIndex: (i: number) => void; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = index !== null
  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev; opener?.focus?.() }
  }, [open])
  useEffect(() => {
    if (index === null) return
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onIndex((index + 1) % items.length)
      else if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [index, items.length, onIndex, onClose])
  if (index === null) return null
  const it = items[index]
  return createPortal(
    <div className="lb" role="dialog" aria-modal="true" aria-label={it.title} onClick={onClose}>
      <div className="lb-box" onClick={(e) => e.stopPropagation()}>
        <div className="lb-top">
          <div><strong>{it.title}</strong><span>{it.sub}</span></div>
          <div className="lb-actions">
            <a href={it.src} target="_blank" rel="noopener noreferrer">Open original</a>
            <button ref={closeRef} onClick={onClose} aria-label="Close viewer">Close</button>
          </div>
        </div>
        <div className="lb-stage"><img src={it.src} alt={it.title} /></div>
        {items.length > 1 && (
          <div className="lb-nav">
            <button onClick={() => onIndex((index - 1 + items.length) % items.length)} aria-label="Previous document">Previous</button>
            <span>{index + 1} / {items.length}</span>
            <button onClick={() => onIndex((index + 1) % items.length)} aria-label="Next document">Next</button>
          </div>
        )}
      </div>
    </div>
  , document.body)
}

/** Floating button that appears after the first screen and scrolls to the top. */
export function BackToTop() {
  const [show, setShow] = useState(false)
  const reduce = useReducedMotion()
  useEffect(() => {
    const f = () => setShow(window.scrollY > window.innerHeight * 1.2)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  if (!show) return null
  return <button className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}>Top</button>
}
/** Mobile-only pill that keeps the CV one tap away on every page. */
export function CvFab() {
  return <a className="cv-fab" href={SITE.cv} download aria-label="Download CV (PDF)"><Download size={18} aria-hidden="true" /><span>Download CV</span></a>
}
/** Home-page backdrop: faint grid and two soft glows that drift with scroll, tinted by the section in view,
 *  plus a slim side index. Fixed, behind content, ignores pointer events, static under reduced motion. */
const AMBIENT: { id: string; label: string; accent: string }[] = [
  { id: 'top', label: 'Intro', accent: '#e50914' },
  { id: 'rows', label: 'Work', accent: '#e50914' },
  { id: 'room', label: 'IB project', accent: '#5b7ea8' },
  { id: 'journey', label: 'Journey', accent: '#e50914' },
  { id: 'competitions', label: 'Competitions', accent: '#d9a441' },
  { id: 'beyond', label: 'Beyond', accent: '#e50914' },
  { id: 'evidence', label: 'Evidence', accent: '#5b7ea8' },
  { id: 'skills', label: 'Skills', accent: '#d9a441' },
  { id: 'contact', label: 'Contact', accent: '#e50914' },
]
export function Ambient() {
  const ref = useRef<HTMLDivElement>(null)
  const [cur, setCur] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const paint = () => {
      raf = 0
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight)
      const p = Math.min(1, Math.max(0, scrollY / max))
      el.style.setProperty('--sp', p.toFixed(4))
      el.style.setProperty('--sy', reduce ? '0' : String(Math.round(scrollY)))
      const mid = innerHeight * 0.45
      let idx = 0
      AMBIENT.forEach((s, i) => { const n = document.getElementById(s.id); if (n && n.getBoundingClientRect().top <= mid) idx = i })
      setCur((c) => (c === idx ? c : idx))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(paint) }
    paint()
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf) }
  }, [])
  const s = AMBIENT[cur]
  return (
    <div className="ambient" ref={ref} style={{ ['--accent' as string]: s.accent }} aria-hidden="true">
      <i className="amb-grid" /><i className="amb-glow a" /><i className="amb-glow b" />
      <div className="amb-index"><span className="amb-line"><i /></span><b>{String(cur + 1).padStart(2, '0')}</b><span>{s.label}</span></div>
    </div>
  )
}