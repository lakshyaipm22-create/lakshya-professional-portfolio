import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowLeft, ArrowRight, Mail } from 'lucide-react'
import { TUP_IDEA, TUP_PHOTOS, TUP_PITCH } from './data/tup'
import { byId } from './data/items'
import { LOGOS } from './data/logos'
import { OrgLogos } from './OrgLogos'
import { mailto } from './data/profile'
import { Count, go } from './ui'

const FACTS = ['Third position, People\'s Choice Award', 'National Finalist', '21,000+ registrations', '2026']

/** Dedicated page for Reliance The Ultimate Pitch XI (TUP). */
export default function TupPage() {
  const item = byId('reliance')
  const [i, setI] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${item.title} | Lakshya Jain`
    return () => { document.title = 'Lakshya Jain | MBA Finance \u00b7 Investment Banking \u00b7 Equity Research \u00b7 Analytics' }
  }, [item.title])
  const sec = TUP_PITCH[i]
  const pick = (n: number) => { setI(n); tabs.current[n]?.focus() }
  const onKey = (e: KeyboardEvent) => {
    const last = TUP_PITCH.length - 1
    if (e.key === 'ArrowRight') { e.preventDefault(); pick(i === last ? 0 : i + 1) }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); pick(i === 0 ? last : i - 1) }
    else if (e.key === 'Home') { e.preventDefault(); pick(0) }
    else if (e.key === 'End') { e.preventDefault(); pick(last) }
  }
  const stats = [
    { v: '21,000+', l: 'registrations' },
    { v: '3rd', l: 'position, People\'s Choice Award' },
    { v: 'National', l: 'Finalist, 2026' },
  ]
  return (
    <article className="tp">
      <header className="tp-hero">
        <button className="back" onClick={() => go('#/')}><ArrowLeft size={16} aria-hidden="true" /> All work</button>
        <OrgLogos logos={[LOGOS.reliance]} />
        <p className="kicker">Case competition · 2026</p>
        <h1>Reliance The Ultimate Pitch XI</h1>
        <p className="tp-lede">TUP is short for Reliance The Ultimate Pitch. My team reached the national finals with {TUP_IDEA.name} and secured third position, the People&rsquo;s Choice Award.</p>
        <ul className="tp-facts" aria-label="Result">{FACTS.map((f) => <li key={f}>{f}</li>)}</ul>
        <ul className="tp-stats">
          {stats.map((s) => <li key={s.l}><b><Count value={s.v} /></b><span>{s.l}</span></li>)}
        </ul>
      </header>
      <section className="tp-photos" aria-label="Photos from the event">
        {TUP_PHOTOS.map((p) => <figure key={p.src}><img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" /></figure>)}
      </section>
      <section className="tp-pitch" aria-labelledby="tp-pitch-h">
        <header className="tp-pitch-head">
          <p className="kicker">The pitch</p>
          <h2 id="tp-pitch-h">{TUP_IDEA.name}: {TUP_IDEA.line}</h2>
          <p className="muted">{TUP_IDEA.summary} The sections below follow the finals deck. Figures are the deck&rsquo;s own claims and projections.</p>
        </header>
        <div className="tp-tabs" role="tablist" aria-label="Sections of the finals deck" onKeyDown={onKey}>
          {TUP_PITCH.map((s, n) => (
            <button key={s.id} ref={(el) => { tabs.current[n] = el }} role="tab" id={`tp-tab-${s.id}`} aria-selected={n === i} aria-controls="tp-panel" tabIndex={n === i ? 0 : -1} className={n === i ? 'on' : ''} onClick={() => setI(n)}>
              <small>{String(n + 1).padStart(2, '0')}</small>{s.label}
            </button>
          ))}
        </div>
        <div className="tp-panel" id="tp-panel" role="tabpanel" aria-labelledby={`tp-tab-${sec.id}`}>
          <p className="kicker">{sec.slide}</p>
          <h3>{sec.headline}</h3>
          {sec.stats && (
            <ul className="tp-pstats">{sec.stats.map((s) => <li key={s.l}><b>{s.v}</b><span>{s.l}</span></li>)}</ul>
          )}
          {sec.blocks && (
            <div className="tp-blocks">
              {sec.blocks.map((b) => (
                <div key={b.title} className="panel tp-block"><h4>{b.title}</h4><ul className="ticks">{b.items.map((x) => <li key={x}>{x}</li>)}</ul></div>
              ))}
            </div>
          )}
          {sec.table && (
            <div className="ws-wrap tp-table">
              <table className="ws-table">
                <caption>{sec.table.caption}</caption>
                <thead><tr>{sec.table.head.map((h, k) => <th key={k} scope="col">{h}</th>)}</tr></thead>
                <tbody>{sec.table.rows.map((r) => <tr key={r[0]}>{r.map((c, k) => (k === 0 ? <th key={k} scope="row">{c}</th> : <td key={k}>{c}</td>))}</tr>)}</tbody>
              </table>
            </div>
          )}
          {sec.note && <p className="tp-note muted small">{sec.note}</p>}
          <div className="tp-step">
            <button onClick={() => pick(i - 1)} disabled={i === 0}><ArrowLeft size={16} aria-hidden="true" /> {i > 0 ? TUP_PITCH[i - 1].label : 'Start'}</button>
            <span aria-live="polite">{i + 1} / {TUP_PITCH.length}</span>
            <button onClick={() => pick(i + 1)} disabled={i === TUP_PITCH.length - 1}>{i < TUP_PITCH.length - 1 ? TUP_PITCH[i + 1].label : 'End'} <ArrowRight size={16} aria-hidden="true" /></button>
          </div>
        </div>
      </section>
      <div className="case-cta tp-cta">
        <a className="btn red" href={mailto('About: Reliance The Ultimate Pitch XI')}><Mail size={18} aria-hidden="true" /> Ask about TUP</a>
      </div>
    </article>
  )
}
