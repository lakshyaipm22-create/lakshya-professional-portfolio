import { Suspense, lazy, useEffect } from 'react'
import { ArrowLeft, ArrowRight, Mail, ShieldCheck, Users, User } from 'lucide-react'
import { CASES, type Case } from './data/cases'
import { mailto } from './data/profile'
import { Count, EvidenceSlot, go } from './ui'

const Chart = lazy(() => import('./Charts'))

const TOC = [
  ['context', 'Context'], ['problem', 'Problem'], ['objective', 'Objective'], ['role', 'My role'], ['method', 'Approach'],
  ['tools', 'Tools'], ['evidence', 'Work samples'], ['deliverables', 'Deliverables'], ['outcomes', 'Outcomes'], ['learnings', 'Learnings'],
]

export default function CaseStudy({ c }: { c: Case }) {
  const i = CASES.findIndex((x) => x.id === c.id)
  const next = CASES[(i + 1) % CASES.length]
  const prev = CASES[(i - 1 + CASES.length) % CASES.length]
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${c.title} | Lakshya Jain`
    return () => { document.title = 'Lakshya Jain | MBA Finance · Investment Banking · Equity Research · Analytics' }
  }, [c])
  const jump = (id: string) => document.getElementById(`s-${id}`)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })

  const fig = (k: string) => {
    const f = c.figs?.[k]
    if (!f) return null
    return (
      <figure className={`fig ${f.h > f.w ? 'portrait' : ''}`}>
        <img src={f.src} alt={f.alt} width={f.w} height={f.h} loading="lazy" />
        <figcaption>Illustrative visual</figcaption>
      </figure>
    )
  }
  return (
    <article className="case">
      <header className="case-hero">
        <button className="back" onClick={() => go('#/')}><ArrowLeft size={16} aria-hidden="true" /> All work</button>
        <p className="kicker">{c.kicker}</p>
        <h1>{c.title}</h1>
        <dl className="meta-strip">
          <div><dt>Organisation</dt><dd>{c.org}</dd></div>
          <div><dt>Timeline</dt><dd>{c.period}</dd></div>
          <div><dt>Role</dt><dd>{c.role}</dd></div>
          <div><dt>Attribution</dt><dd className="scope">{c.scope === 'Individual' ? <User size={14} aria-hidden="true" /> : <Users size={14} aria-hidden="true" />} {c.scope}</dd></div>
        </dl>
        <p className="scope-note">{c.scopeNote}</p>
      </header>

      <div className="case-body">
        <nav className="toc" aria-label="Case study sections">
          {TOC.map(([id, l]) => <button key={id} onClick={() => jump(id)}>{l}</button>)}
        </nav>
        <div className="case-main">
          {fig('top')}
          <section id="s-context"><h2>Business context</h2><p>{c.context}</p>{fig('context')}</section>
          <section id="s-problem"><h2>Problem</h2><p>{c.problem}</p></section>
          <section id="s-objective"><h2>Objective</h2><p>{c.objective}</p></section>
          <section id="s-role"><h2>My responsibilities</h2><ul className="ticks">{c.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>{fig('role')}</section>

          <section id="s-method">
            <h2>Methodology and approach</h2>
            <ol className="flow">{c.method.map((s, k) => <li key={s.t}><span>{k + 1}</span><b>{s.t}</b><small>{s.d}</small></li>)}</ol>
            {fig('method')}
          </section>

          {c.mandates && (
            <section id="s-mandates">
              <h2>The three mandates</h2>
              <div className="mandates">
                {c.mandates.map((m) => (
                  <div key={m.sector} className="panel"><h3>{m.sector}</h3><p className="muted">{m.summary}</p><ul className="ticks">{m.did.map((d) => <li key={d}>{d}</li>)}</ul></div>
                ))}
              </div>
              {fig('mandates')}
            </section>
          )}

          <section id="s-tools"><h2>Tools and technologies</h2><ul className="pills">{c.tools.map((t) => <li key={t}>{t}</li>)}</ul></section>

          <section id="s-evidence">
            <h2>Work samples</h2>
            {c.chart && <Suspense fallback={<div className="chart-skel" aria-busy="true" />}><Chart kind={c.chart} /></Suspense>}
            <div className="slots">{c.evidence.map((e) => <EvidenceSlot key={e.label} {...e} />)}</div>
          </section>

          <section id="s-deliverables"><h2>Deliverables</h2><ul className="ticks">{c.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>{fig('deliverables')}</section>

          <section id="s-outcomes">
            <h2>Quantifiable outcomes</h2>
            <ul className="outcomes">{c.outcomes.map((o) => <li key={o.l}><b><Count value={o.v} /></b><span>{o.l}</span></li>)}</ul>
            {fig('outcomes')}
          </section>

          <section id="s-learnings"><h2>Key learnings</h2><ul className="ticks">{c.learnings.map((l) => <li key={l}>{l}</li>)}</ul></section>

          {c.confidential && <p className="conf"><ShieldCheck size={18} aria-hidden="true" /> {c.confidential}</p>}

          <div className="case-cta">
            <a className="btn red" href={mailto(`About: ${c.title}`)}><Mail size={18} aria-hidden="true" /> Discuss this work</a>
          </div>
          <div className="pn">
            <button onClick={() => go(`#/p/${prev.id}`)}><small>Previous</small>{prev.title}</button>
            <button onClick={() => go(`#/p/${next.id}`)} className="r"><small>Next</small>{next.title} <ArrowRight size={16} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </article>
  )
}
