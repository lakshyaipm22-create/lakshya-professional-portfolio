import { useEffect } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { TIMELINE, ERAS, eraOf, type Era } from './data/timeline'
import { byId } from './data/items'
import { go } from './ui'
import { OrgLogos } from './OrgLogos'
import { logosForMoment } from './data/logos'

const NAV: Record<Era, string> = { 0: '#/snippets', 1: '#/season/1', 2: '#/season/2' }

export default function JourneyPage({ era }: { era: Era }) {
  const e = ERAS[era]
  const moments = TIMELINE.filter((m) => eraOf(m) === era)
  const prev = era > 0 ? ((era - 1) as Era) : null
  const next = era < 2 ? ((era + 1) as Era) : null
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${e.title} | Lakshya Jain`
    return () => { document.title = 'Lakshya Jain | MBA Finance · Investment Banking · Equity Research · Analytics' }
  }, [e.title])
  return (
    <article className="sec jp">
      <button className="back" onClick={() => go('#/')}><ArrowLeft size={16} aria-hidden="true" /> All seasons</button>
      <header className="jp-hero">
        <img className="jp-img" src={e.poster} alt={e.alt} width={482} height={647} />
        <div>
          <p className="kicker">{era === 0 ? 'Snippets' : `Season ${era}`} · {e.span} · {moments.length} episodes</p>
          <h1>{e.title}</h1>
          <p className="lede">{e.line}.</p>
        </div>
      </header>
      <ol className="jp-rail">
        {moments.map((m, i) => {
          const it = m.itemId ? byId(m.itemId) : undefined
          const facts = it?.facts ?? []
          return (
            <li key={`${m.when}-${m.title}`}>
              <span className="jp-n" aria-hidden="true">{i + 1}</span>
              <div className="jp-body">
                <p className="kicker">Episode {i + 1} · {m.when} · {m.kind}</p>
                <h2>{m.title}</h2>
                {(() => { const lg = m.logos ?? logosForMoment(m.title, m.org, m.text); return lg.length ? <div className="org-line"><OrgLogos logos={lg} /><p className="org">{m.org}</p></div> : <p className="org">{m.org}</p> })()}
                <p>{m.text}</p>
                {it?.stat && <p className="detail-stat"><b>{it.stat.v}</b> {it.stat.l}</p>}
                {facts.length > 0 && <ul className="ticks">{facts.map((f) => <li key={f}>{f}</li>)}</ul>}
                {m.img && <figure className="ep-img"><img src={m.img} alt={m.imgAlt} width={1200} height={800} loading="lazy" /></figure>}
                {m.caseId && <button className="link-btn" onClick={() => go(`#/p/${m.caseId}`)}>Read the case study <ArrowRight size={14} aria-hidden="true" /></button>}
              </div>
            </li>
          )
        })}
      </ol>
      <nav className="jp-pn" aria-label="Chapters">
        {prev !== null ? <button className="btn ghost" onClick={() => go(NAV[prev])}><ArrowLeft size={16} aria-hidden="true" /> Previous: {ERAS[prev].title}</button> : <span />}
        {next !== null ? <button className="btn red" onClick={() => go(NAV[next])}>Next: {ERAS[next].title} <ArrowRight size={16} aria-hidden="true" /></button> : <span />}
      </nav>
    </article>
  )
}
