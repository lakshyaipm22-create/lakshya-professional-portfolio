import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react'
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

/** 3D tilt wrapper. Disabled for coarse pointers and reduced motion. */
export function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const move = (e: MouseEvent) => {
    if (reduce || !ref.current || window.matchMedia('(pointer: coarse)').matches) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateZ(0)`
    ref.current.style.setProperty('--mx', `${(x + 0.5) * 100}%`)
    ref.current.style.setProperty('--my', `${(y + 0.5) * 100}%`)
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
