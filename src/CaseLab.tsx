import { Suspense, lazy, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Case } from './data/cases'
import { Count, EvidenceSlot, Lightbox } from './ui'
import { productById } from './data/products'

const Chart = lazy(() => import('./Charts'))

/** Cases that use the tabbed, step-through layout. */
export const LAB = new Set(['ib-internship', 'cg-power', 'valuation-dcf', 'emh-crypto', 'fintrinsic', 'cfa-buddy', 'catalytics', 'reach', 'capital-investus', 'fma', 'nafc'])

type Fig = (k: string) => ReactNode
interface Tab { id: string; label: string; hint: string; body: ReactNode }

/** Tab, step and mandate selectors share the same roving-focus keyboard model. */
function useRoving(count: number, current: number, set: (n: number) => void) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const pick = (n: number) => { set(n); refs.current[n]?.focus() }
  const onKey = (e: KeyboardEvent) => {
    const last = count - 1
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); pick(current === last ? 0 : current + 1) }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); pick(current === 0 ? last : current - 1) }
    else if (e.key === 'Home') { e.preventDefault(); pick(0) }
    else if (e.key === 'End') { e.preventDefault(); pick(last) }
  }
  return { refs, onKey }
}

function Steps({ c, fig }: { c: Case; fig: Fig }) {
  const [n, setN] = useState(0)
  const { refs, onKey } = useRoving(c.method.length, n, setN)
  const s = c.method[n]
  return (
    <div className="lab-steps">
      <div className="lab-stepbar" role="tablist" aria-label="Approach steps" onKeyDown={onKey}>
        {c.method.map((m, k) => (
          <button key={m.t} ref={(el) => { refs.current[k] = el }} role="tab" id={`step-${k}`} aria-selected={k === n} aria-controls="step-panel" tabIndex={k === n ? 0 : -1} className={k === n ? 'on' : k < n ? 'done' : ''} onClick={() => setN(k)}>
            <span>{k + 1}</span><b>{m.t}</b>
          </button>
        ))}
      </div>
      <div className="panel lab-step" id="step-panel" role="tabpanel" aria-labelledby={`step-${n}`}>
        <p className="kicker">Step {n + 1} of {c.method.length}</p>
        <h3>{s.t}</h3>
        <p>{s.d}</p>
        <div className="lab-nav">
          <button onClick={() => { setN(n - 1); refs.current[n - 1]?.focus() }} disabled={n === 0}><ArrowLeft size={16} aria-hidden="true" /> Back</button>
          <button onClick={() => { setN(n + 1); refs.current[n + 1]?.focus() }} disabled={n === c.method.length - 1}>Next step <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </div>
      {fig('method')}
    </div>
  )
}

function Mandates({ c, fig }: { c: Case; fig: Fig }) {
  const [n, setN] = useState(0)
  const ms = c.deep!.mandates
  const { refs, onKey } = useRoving(ms.length, n, setN)
  const m = ms[n]
  return (
    <div>
      <div className="lab-pills" role="tablist" aria-label="Mandates" onKeyDown={onKey}>
        {ms.map((x, k) => (
          <button key={x.tag} ref={(el) => { refs.current[k] = el }} role="tab" id={`mandate-${k}`} aria-selected={k === n} aria-controls="mandate-panel" tabIndex={k === n ? 0 : -1} className={k === n ? 'on' : ''} onClick={() => setN(k)}>
            <small>{x.tag}</small><b>{x.sector}</b>
          </button>
        ))}
      </div>
      <article className="panel deep-m" id="mandate-panel" role="tabpanel" aria-labelledby={`mandate-${n}`}>
        <p className="kicker">{m.tag}</p>
        <h3>{m.sector}</h3>
        <p className="muted">{m.business}</p>
        <div className="lab-two">
          <div><h4>What I did</h4><ul className="ticks">{m.did.map((d) => <li key={d}>{d}</li>)}</ul></div>
          <div><h4>Not mine</h4><ul className="ticks nots">{m.notMine.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
        <div className="sig"><small>Signature contribution</small><b>{m.signature.title}</b><p>{m.signature.text}</p></div>
        <p className="framing">{m.framing}</p>
      </article>
      {fig('mandates')}
    </div>
  )
}

function Tour({ id }: { id: string }) {
  const p = productById(id)!
  const [lb, setLb] = useState<number | null>(null)
  const items = p.shots.map((x) => ({ src: x.src, title: `${p.name}: ${x.title}`, sub: x.note }))
  return (
    <>
      <p>{p.blurb}</p>
      {p.live && <p><a className="btn red" href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Open the live ${p.name} app in a new tab`}>Open the live app <ArrowUpRight size={18} aria-hidden="true" /></a></p>}
      <ul className="tour-grid">
        {p.shots.map((x, i) => (
          <li key={x.src}><button type="button" onClick={() => setLb(i)} aria-label={`View larger: ${x.title}`}><span className="tg-i"><img src={x.src} alt={`${p.name}: ${x.title}`} width={x.w} height={x.h} loading="lazy" /></span><span className="tg-t"><b>{x.title}</b><small>{x.note}</small></span></button></li>
        ))}
      </ul>
      <Lightbox items={items} index={lb} onIndex={setLb} onClose={() => setLb(null)} />
    </>
  )
}
function tabsFor(c: Case, fig: Fig): Tab[] {
  const tabs: Tab[] = []
  tabs.push({
    id: 'overview', label: 'Overview', hint: 'Context, problem, objective',
    body: (
      <>
        {fig('top')}
        <div className="lab-trio">
          <div className="panel pn-1"><p className="kicker">Business context</p><p>{c.context}</p></div>
          <div className="panel pn-2"><p className="kicker">Problem</p><p>{c.problem}</p></div>
          <div className="panel pn-3"><p className="kicker">Objective</p><p>{c.objective}</p></div>
        </div>
        {fig('context')}
      </>
    ),
  })
  if (c.deep) {
    tabs.push({
      id: 'role', label: 'My role', hint: 'Responsibilities and ownership',
      body: (
        <>
          <h3>My responsibilities</h3>
          <ul className="ticks">{c.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
          <h3 className="lab-sub">Ownership, stated plainly</h3>
          <div className="own-grid">
            <div className="panel own-yes"><h4>What I can claim</h4><ul className="ticks">{c.deep.boundaries.claim.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className="panel own-no"><h4>What I do not claim</h4><ul className="ticks nots">{c.deep.boundaries.notClaim.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
          <ul className="scale-strip" aria-label="Scale, combined across the three mandates">
            {c.deep.scale.map((s) => <li key={s.l}><b>{s.v}</b><span>{s.l}</span></li>)}
          </ul>
          {fig('role')}
        </>
      ),
    })
  } else {
    tabs.push({
      id: 'role', label: 'My role', hint: 'What I led and delivered',
      body: (
        <>
          <h3>My responsibilities</h3>
          <ul className="ticks">{c.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
          {fig('role')}
          <h3 className="lab-sub">Deliverables</h3>
          <ul className="pills">{c.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
        </>
      ),
    })
  }
  tabs.push({ id: 'approach', label: 'Approach', hint: 'Step through the method', body: <Steps c={c} fig={fig} /> })
  if (c.deep) {
    tabs.push({
      id: 'mandates', label: 'Mandates', hint: 'The three mandates, one by one',
      body: <Mandates c={c} fig={fig} />,
    })
    tabs.push({
      id: 'workstreams', label: 'Workstreams', hint: 'Workstream matrix',
      body: (
        <div className="ws-wrap">
          <table className="ws-table">
            <thead><tr><th scope="col">Workstream</th><th scope="col">What I did</th><th scope="col">Mandates</th></tr></thead>
            <tbody>{c.deep.workstreams.map((w) => <tr key={w.name}><th scope="row">{w.name}</th><td>{w.what}</td><td>{w.mandates}</td></tr>)}</tbody>
          </table>
        </div>
      ),
    })
  }
  tabs.push({
    id: 'results', label: 'Results', hint: 'Outcomes, deliverables, learnings',
    body: (
      <>
        <ul className="outcomes">{c.outcomes.map((o) => <li key={o.l}><b><Count value={o.v} /></b><span>{o.l}</span></li>)}</ul>
        {fig('outcomes')}
        {c.deep && (
          <>
            <h3 className="lab-sub">Deliverables</h3>
            <ul className="ticks">{c.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
            {fig('deliverables')}
          </>
        )}
        <h3 className="lab-sub">Key learnings</h3>
        <ul className="ticks learn">{c.learnings.map((l) => <li key={l}>{l}</li>)}</ul>
      </>
    ),
  })
  if (productById(c.id)) tabs.push({ id: 'tour', label: 'Product tour', hint: 'The live app, screen by screen', body: <Tour id={c.id} /> })
  tabs.push({
    id: 'toolkit', label: 'Toolkit', hint: productById(c.id) ? 'Tools and technologies' : 'Tools and work samples',
    body: (
      <>
        <h3>Tools and technologies</h3>
        <ul className="pills">{c.tools.map((t) => <li key={t}>{t}</li>)}</ul>
        {!productById(c.id) && <h3 className="lab-sub">Work samples</h3>}
        {c.chart && <Suspense fallback={<div className="chart-skel" aria-busy="true" />}><Chart kind={c.chart} /></Suspense>}
        {!productById(c.id) && <div className="slots">{c.evidence.map((e) => <EvidenceSlot key={e.label} {...e} />)}</div>}
      </>
    ),
  })
  return tabs
}

/** Tabbed case page with a sticky navigator, a step-through approach and a mandate picker. */
export default function CaseLab({ c, fig, foot }: { c: Case; fig: Fig; foot: ReactNode }) {
  const tabs = tabsFor(c, fig)
  const [i, setI] = useState(0)
  const { refs, onKey } = useRoving(tabs.length, i, setI)
  const t = tabs[i]
  const go = (n: number) => { setI(n); refs.current[n]?.focus(); refs.current[n]?.scrollIntoView({ block: 'nearest', inline: 'center' }) }
  return (
    <div className="lab">
      <div className="lab-tabs" role="tablist" aria-label={`${c.title}, sections`} onKeyDown={onKey}>
        {tabs.map((x, k) => (
          <button key={x.id} ref={(el) => { refs.current[k] = el }} role="tab" id={`lab-tab-${x.id}`} aria-selected={k === i} aria-controls="lab-panel" tabIndex={k === i ? 0 : -1} className={k === i ? 'on' : ''} onClick={() => setI(k)}>
            <small>{String(k + 1).padStart(2, '0')}</small>{x.label}
          </button>
        ))}
      </div>
      <div className="lab-panel" id="lab-panel" role="tabpanel" aria-labelledby={`lab-tab-${t.id}`}>
        <p className="lab-hint">{t.hint}</p>
        <div key={t.id} className="lab-body">{t.body}</div>
        <div className="lab-nav lab-pager">
          <button onClick={() => go(i - 1)} disabled={i === 0}><ArrowLeft size={16} aria-hidden="true" /> {i > 0 ? tabs[i - 1].label : 'Start'}</button>
          <span aria-live="polite">{i + 1} / {tabs.length}</span>
          <button onClick={() => go(i + 1)} disabled={i === tabs.length - 1}>{i < tabs.length - 1 ? tabs[i + 1].label : 'End'} <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </div>
      <div className="lab-foot">{foot}</div>
    </div>
  )
}
