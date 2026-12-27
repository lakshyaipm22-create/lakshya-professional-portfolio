import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, Download, Mail, Copy, Check, X, ArrowUpRight, ShieldCheck, Phone, MapPin, Rocket, TrendingUp, Users, Crown, Wallet, Trophy, Compass, Scale, PenLine, Target, Handshake, type LucideIcon } from 'lucide-react'
import { SITE, mailto, type Profile } from './data/profile'
import { viewRows, byId, type Item } from './data/items'
import { SKILL_CATS } from './data/skills'
import { TIMELINE, ERAS, eraOf, type Moment, type EraDef } from './data/timeline'
import { COMPETITIONS } from './data/competitions'
import { TUP_HASH, TUP_ITEM_IDS, TUP_PHOTOS } from './data/tup'
import { EVIDENCE, EVIDENCE_GROUPS } from './data/evidence'
import { caseById } from './data/cases'
import { OrgLogos } from './OrgLogos'
import { LOGOS, ITEM_LOGOS, ROW_LOGOS, logosForMoment } from './data/logos'
import { V } from './data/visuals'
import { PRODUCTS, type Product } from './data/products'
import { Count, Tilt, SectionHead, go, EvidenceSlot, Lightbox } from './ui'

const PITCH: Record<Profile, string> = {
  ib: 'Valuation, peer benchmarking and investor targeting for private capital raises.',
  finance: 'DCF, comps and sum-of-the-parts research, with earnings-quality checks and CFA Level I passed (1,700+ of 1,900).',
  consulting: 'Market sizing, go-to-market research and consulting project leadership.',
  analytics: 'Python, SQL and Power BI analysis, plus finance products built end to end.',
  leadership: 'Led 22-member and 12-member teams; national-level competitor in volleyball and case competitions.',
  all: 'Finance, investment banking, analytics and leadership in one profile.',
}

const STATS = [
  { v: 'CFA I', l: 'Level I passed', n: 'Aug 2026 · 1,700+ of 1,900', proof: 'See the result', to: 'ev-cfa' },
  { v: '₹100 Cr+', l: 'raised across 3 PE mandates', n: 'supported, combined', proof: 'Read the case', to: '#/p/ib-internship' },
  { v: '120+', l: 'investors screened', n: 'combined across mandates', proof: 'Read the internship', to: '#/p/ib-internship' },
  { v: 'Winner', l: 'People\u2019s Choice Award', n: 'Reliance TUP · 21,000+ registrations', proof: 'See the finals page', to: '#/competition/tup' },
]

/* ------------------------------------------------------------------ Hero */
export function Hero({ profile }: { profile: Profile }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 50])
  const goProducts = (e: { preventDefault: () => void }) => { e.preventDefault(); document.getElementById('products')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }) }
  return (
    <section className="hero" id="top" ref={ref} onMouseMove={reduce ? undefined : (e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`) }}>
      <motion.div className="hero-bg" style={{ y }} aria-hidden="true"><i /><i /><i /></motion.div>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="chip"><span className="dot" /> {SITE.availability}</p>
          <p className="kicker">MBA Finance · SCMHRD Pune · BBA Business Analytics · IIFT</p>
          <h1 className="name" aria-label={SITE.name}>
            {['LAKSHYA', 'JAIN'].map((w, wi) => (
              <span key={w} aria-hidden="true">
                {w.split('').map((ch, ci) => (
                  <motion.em key={ci} initial={reduce ? false : { y: '70%', opacity: 0, rotateX: -70 }} animate={{ y: 0, opacity: 1, rotateX: 0 }} transition={{ delay: 0.15 + (wi * 7 + ci) * 0.045, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>{ch}</motion.em>
                ))}
              </span>
            ))}
          </h1>
          <p className="tag">{SITE.tagline}</p>
          <p className="lede">{SITE.intro}</p>
          <p className="pitch" key={profile}>{PITCH[profile]}</p>
          <div className="cta">
            <a className="btn red" href={SITE.cv} download><Download size={18} aria-hidden="true" /> Download CV</a>
            <a className="btn light" href="#rows" onClick={(e) => { e.preventDefault(); document.getElementById('rows')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }) }}>Explore projects <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="btn ghost" href={mailto('Hello from your portfolio')}><Mail size={18} aria-hidden="true" /> Email me</a>
          </div>
          <p className="live-now"><span className="live-dot" aria-hidden="true" /> Live now: <a href="#products" onClick={goProducts}>Fintrinsic equity terminal</a> <i aria-hidden="true">·</i> <a href="#products" onClick={goProducts}>CFA Buddy study app</a></p>
        </div>
        <div className="portrait">
          <i className="portrait-glow" aria-hidden="true" />
          {SITE.photoCutout ? <img className="cutout" src={SITE.photoCutout} alt="Lakshya Jain" width={789} height={1150} fetchPriority="high" /> : SITE.photo ? <img className="cutout" src={SITE.photo} alt="Lakshya Jain" width={420} height={520} /> : <div className="mono" aria-hidden="true">LJ</div>}        </div>
      </div>
      <ul className="stats" aria-label="Verified career statistics">
        {STATS.map((s, i) => (
          <motion.li key={s.l} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <b><Count value={s.v} /></b><span>{s.l}</span><small>{s.n}</small>{s.proof && s.to && <a className="proof" href={s.to.startsWith('#') ? s.to : '#evidence'} onClick={(e) => { e.preventDefault(); if (s.to!.startsWith('#')) go(s.to!); else document.getElementById(s.to!)?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }}>{s.proof} <ArrowRight size={13} aria-hidden="true" /></a>}
          </motion.li>
        ))}
      </ul>
      <div className="hero-ticker" aria-hidden="true"><div className="ht-track">{[0, 1].map((k) => <ul key={k}>{TICKER.map((x) => <li key={x}>{x}</li>)}</ul>)}</div></div>
    </section>
  )
}
const TICKER = ['CFA Level I passed', 'SNAP 2024: 99.59 percentile', '3 private-equity mandates, ₹100 Cr+', '120+ investors screened', 'Reliance TUP XI: Winner, People’s Choice Award', 'Fintrinsic: 9,000+ companies covered', 'CFA Buddy: 1,500+ confidence-tagged questions', 'FinQuest: 300+ teams', 'Lean Six Sigma Green Belt']

/* ------------------------------------------------------------------ Rows */
interface RowCard { key: string; title: string; sub: string; meta: string; blurb: string; stat?: { v: string; l: string }; hue: string; match: boolean; cta: string; open: () => void; logo?: string; wordmark?: string; lead?: boolean; badge?: string }

function Row({ id, title, kicker, cards }: { id: string; title: string; kicker: string; cards: RowCard[] }) {
  const sc = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ l: true, r: false })
  const reduce = useReducedMotion()
  const upd = () => {
    const el = sc.current
    if (el) setEdge({ l: el.scrollLeft < 4, r: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }
  useEffect(() => {
    upd()
    const el = sc.current
    if (!el) return
    const ro = new ResizeObserver(upd)
    ro.observe(el)
    Array.from(el.children).forEach((c) => ro.observe(c))
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards.map((c) => c.key).join()])
  const step = (d: number) => sc.current?.scrollBy({ left: d * Math.max(260, sc.current.clientWidth * 0.8), behavior: reduce ? 'auto' : 'smooth' })
  return (
    <section className="row" aria-labelledby={`row-${id}`}>
      <div className="row-head">
        <div><p className="kicker">{kicker}</p><h3 id={`row-${id}`}>{title}</h3></div>
        <div className="arrows">
          <button onClick={() => step(-1)} disabled={edge.l} aria-label={`Scroll ${title} left`}><ChevronLeft /></button>
          <button onClick={() => step(1)} disabled={edge.r} aria-label={`Scroll ${title} right`}><ChevronRight /></button>
        </div>
      </div>
      <ul className="strip" ref={sc} onScroll={upd}>
        {cards.map((c) => (
          <li key={c.key} className={c.lead ? 'lead' : undefined}>
            <button className={`card hue-${c.hue} ${c.match ? 'match' : ''}`} onClick={c.open} aria-label={`${c.title}. ${c.cta}`}>
              {(c.logo || c.wordmark) && <span className={c.logo ? 'logo-chip org-chip' : 'logo-chip'}>{c.logo ? <img src={c.logo} alt="" loading="lazy" /> : <span className="wm">{c.wordmark}</span>}</span>}
              <span className="card-top"><span className="meta">{c.meta}</span>{c.match && <span className="badge">Top match</span>}{c.badge && <span className="badge">{c.badge}</span>}</span>
              <span className="card-title">{c.title}</span>
              <span className="card-sub">{c.sub}</span>
              <span className="card-blurb">{c.blurb}</span>
              <span className="card-foot">
                {c.stat ? <span className="stat"><b>{c.stat.v}</b><small>{c.stat.l}</small></span> : <span />}
                <span className="go">{c.cta} <ArrowUpRight size={15} aria-hidden="true" /></span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Rows({ profile, onOpenItem }: { profile: Profile; onOpenItem: (i: Item) => void }) {
  const toCard = (i: Item): RowCard => ({
    logo: COMPETITIONS.find((k) => k.itemId === i.id)?.logo ?? ROW_LOGOS[i.id]?.src, wordmark: COMPETITIONS.find((k) => k.itemId === i.id)?.wordmark,
    key: i.id, title: i.title, sub: i.sub, meta: i.meta, blurb: i.blurb, stat: i.stat, hue: i.hue,
    match: profile !== 'all' && i.tags[0] === profile, cta: i.caseId ? 'Case study' : 'Details',
    open: () => (TUP_ITEM_IDS.includes(i.id) ? go(TUP_HASH) : i.caseId ? go(`#/p/${i.caseId}`) : onOpenItem(i)),
  })
  return (
    <div id="rows" className="rows">
      {viewRows(profile).map((def) => {
        const list = def.ids.map(byId)
        const sorted = def.id === 'featured' || profile === 'all' ? list : [...list.filter((i) => i.tags.includes(profile)), ...list.filter((i) => !i.tags.includes(profile))]
        return <Row key={profile + def.id} id={def.id} title={def.title} kicker={def.kicker} cards={sorted.map(toCard)} />
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ Case competitions */
export function CaseCompetitions({ onOpenItem }: { onOpenItem: (i: Item) => void }) {
  const cards: RowCard[] = COMPETITIONS.map((k) => {
    const i = byId(k.itemId)
    return {
      key: k.id, title: k.name, sub: i.sub, meta: i.meta, blurb: k.note ?? i.blurb, stat: i.stat, hue: i.hue, match: false,
      cta: k.caseId ? 'Case study' : 'Details', open: () => (TUP_ITEM_IDS.includes(k.itemId) ? go(TUP_HASH) : k.caseId ? go(`#/p/${k.caseId}`) : onOpenItem(i)),
      logo: k.logo, wordmark: k.wordmark, lead: k.lead, badge: k.badge,
    }
  })
  return (
    <section id="competitions" className="sec comp">
      <SectionHead kicker="Case competitions" title="Competing at national level" sub="Six competitions entered and one that I organised." />
      <Row id="competitions" title="Results" kicker="Entered and organised" cards={cards} />
      <div className="tup-strip">
        <ul className="tup-photos" aria-label="Photos from Reliance The Ultimate Pitch">
          {TUP_PHOTOS.map((p) => <li key={p.src}><img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" /></li>)}
        </ul>
        <div className="tup-strip-copy">
          <p className="kicker">TUP finals</p>
          <h3>Reliance The Ultimate Pitch XI</h3>
          <p className="muted">Winner of the People&rsquo;s Choice Award and National Finalist, from 21,000+ registrations. See the finals pitch and the photos from the stage.</p>
          <button className="btn red sm" onClick={() => go(TUP_HASH)}>Open the TUP page <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ Detail dialog */
export function Detail({ item, onClose }: { item: Item | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (item && !d.open) d.showModal()
    if (!item && d.open) d.close()
  }, [item])
  return (
    <dialog ref={ref} className="detail" onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose() }} aria-labelledby="detail-title">
      {item && (
        <div className="detail-in">
          <button className="x" onClick={onClose} aria-label="Close"><X /></button>
          {ITEM_LOGOS[item.id] && <OrgLogos logos={ITEM_LOGOS[item.id]} />}
          <p className="kicker">{item.meta}</p>
          <h3 id="detail-title">{item.title}</h3>
          <p className="muted">{item.sub}</p>
          {item.stat && <p className="detail-stat"><b>{item.stat.v}</b> {item.stat.l}</p>}
          <ul className="ticks">{(item.facts ?? [item.blurb]).map((f) => <li key={f}>{f}</li>)}</ul>
          <p className="muted small">Supporting documents are available on request.</p>
          <a className="btn red sm" href={mailto(`Question about: ${item.title}`)}><Mail size={15} aria-hidden="true" /> Ask about this</a>
        </div>
      )}
    </dialog>
  )
}

/* ------------------------------------------------------------------ Skill universe */
﻿export function SkillUniverse({ cat, onCat }: { cat: string; onCat: (id: string) => void }) {
  const reduce = useReducedMotion()
  const [hover, setHover] = useState<string | null>(null)
  const cur = SKILL_CATS.find((c) => c.id === cat) ?? SKILL_CATS[0]
  // Geometry: categories sit on a ring around the centre. Edges join categories that share a skill.
  const W = 920, H = 660, CX = W / 2, CY = H / 2, R = 226
  const nodes = SKILL_CATS.map((c, i) => {
    const a = -Math.PI / 2 + (i / SKILL_CATS.length) * Math.PI * 2
    return { c, a, x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R, r: 26 + c.skills.length * 1.4, used: c.skills.filter((s) => s.e).length }
  })
  const edges: { a: number; b: number; n: number }[] = []
  for (let i = 0; i < SKILL_CATS.length; i++) for (let j = i + 1; j < SKILL_CATS.length; j++) {
    const set = new Set(SKILL_CATS[i].skills.map((s) => s.n.toLowerCase()))
    const n = SKILL_CATS[j].skills.filter((s) => set.has(s.n.toLowerCase())).length
    if (n) edges.push({ a: i, b: j, n })
  }
  const active = hover ?? cur.id
  const activeIdx = SKILL_CATS.findIndex((c) => c.id === active)
  const select = (id: string) => { onCat(id) }
  return (
    <section id="skills" className="sec">
      <SectionHead kicker="Skill universe" title="What I work with" sub="Every skill appears on my CV or in a project on this site. Lines join categories that share a skill; red marks skills I can point to evidence for. The new AI and Product Building ring comes from Fintrinsic and CFA Buddy." />
      <div className="uni2">
        <div className="uni-map">
          <div className="uni-chips" role="group" aria-label="Skill disciplines">{SKILL_CATS.map((c) => <button key={c.id} type="button" aria-pressed={c.id === cur.id} className={c.id === cur.id ? 'on' : ''} onClick={() => select(c.id)}>{c.label} <small>{c.skills.length}</small></button>)}</div>
          <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Skill constellation. Select a discipline.">
            <defs>
              <radialGradient id="uni-core" cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#ff3b45" /><stop offset="1" stopColor="#7a050b" /></radialGradient>
              <radialGradient id="uni-halo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#e5091455" /><stop offset="1" stopColor="#e5091400" /></radialGradient>
            </defs>
            <circle cx={CX} cy={CY} r={R + 70} fill="url(#uni-halo)" />
            <g className={reduce ? '' : 'uni-spin'} style={{ transformOrigin: `${CX}px ${CY}px` }}>
              <circle cx={CX} cy={CY} r={R + 52} className="uni-ring2" />
              <circle cx={CX} cy={CY} r={R} className="uni-ring" />
              <circle cx={CX} cy={CY} r={R - 70} className="uni-ring2" />
            </g>
            {nodes.map((n) => <line key={'s' + n.c.id} x1={CX} y1={CY} x2={n.x} y2={n.y} className={`uni-spoke ${n.c.id === active ? 'on' : ''}`} />)}
            {edges.map((e) => {
              const A = nodes[e.a], B = nodes[e.b]
              const on = e.a === activeIdx || e.b === activeIdx
              return <path key={e.a + '-' + e.b} d={`M${A.x},${A.y} Q${CX},${CY} ${B.x},${B.y}`} className={`uni-edge ${on ? 'on' : ''}`} strokeWidth={on ? 1.5 + e.n * 0.8 : 0.8 + e.n * 0.4} />
            })}
            <circle cx={CX} cy={CY} r={62} fill="url(#uni-core)" className={reduce ? '' : 'uni-pulse'} />
            <text x={CX} y={CY + 2} textAnchor="middle" className="uni-core-t">LJ</text>
            {nodes.map((n) => {
              const dx = Math.cos(n.a), dy = Math.sin(n.a)
              const lx = n.x + dx * (n.r + 12), ly = n.y + dy * (n.r + 12) + (Math.abs(dx) < 0.25 ? (dy < 0 ? -2 : 12) : 5)
              const anchor = dx > 0.25 ? 'start' : dx < -0.25 ? 'end' : 'middle'
              const sel = n.c.id === cur.id
              return (
                <g key={n.c.id} role="button" tabIndex={0} aria-pressed={sel} aria-label={`${n.c.label}, ${n.c.skills.length} skills`} className={`uni-node ${sel ? 'sel' : ''}`}
                  onClick={() => select(n.c.id)} onMouseEnter={() => setHover(n.c.id)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(n.c.id)} onBlur={() => setHover(null)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(n.c.id) } }}>
                  <circle cx={n.x} cy={n.y} r={n.r + 8} className="uni-glow" />
                  <circle cx={n.x} cy={n.y} r={n.r} className="uni-disc" />
                  {n.used > 0 && <circle cx={n.x} cy={n.y} r={n.r - 4} className="uni-used" pathLength={100} strokeDasharray={`${(n.used / n.c.skills.length) * 100} 100`} transform={`rotate(-90 ${n.x} ${n.y})`} />}
                  <text x={n.x} y={n.y + 5} textAnchor="middle" className="uni-n">{n.c.skills.length}</text>
                  <text x={lx} y={ly} textAnchor={anchor} className="uni-l">{n.c.label}</text>
                </g>
              )
            })}
          </svg>
        </div>
        <div className="u-panel" id="u-panel" aria-live="polite">
          <AnimatePresence mode="wait">
              <motion.div key={cur.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                <p className="kicker">{cur.skills.filter((s) => s.e).length} of {cur.skills.length} backed by a project</p>
                <h3>{cur.label}</h3>
                <p className="muted">{cur.blurb}</p>
                <ul className="skill-grid">
                  {[...cur.skills].sort((a, b) => Number(!!b.e) - Number(!!a.e)).map((s, i) => (
                    <motion.li key={s.n} className={s.e ? 'used' : ''} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.025 }}>
                      <b>{s.n}</b>{s.e && <small>{s.e}</small>}{s.e && (/Fintrinsic/.test(s.e) || /CFA Buddy/.test(s.e)) && <span className="ptags">{/Fintrinsic/.test(s.e) && <i>Fintrinsic</i>}{/CFA Buddy/.test(s.e) && <i>CFA Buddy</i>}</span>}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
/* ------------------------------------------------------------------ Products */
function ProductCard({ p, flip }: { p: Product; flip: boolean }) {
  const [k, setK] = useState(0)
  const [lb, setLb] = useState<number | null>(null)
  const s = p.shots[k]
  const items = p.shots.map((x) => ({ src: x.src, title: `${p.name}: ${x.title}`, sub: x.note }))
  return (
    <motion.article className={`prod ${flip ? 'flip' : ''}`} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
      <div className="prod-copy">
        <p className="kicker">{p.kicker}</p>
        <h3>{p.name}</h3>
        <p className="prod-line">{p.line}</p>
        <p className="muted">{p.blurb}</p>
        <ul className="prod-facts">{p.facts.map((f) => <li key={f}>{f}</li>)}</ul>
        <div className="prod-cta">
          <a className="btn red" href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Open the live ${p.name} app in a new tab`}>Open the live app <ArrowUpRight size={18} aria-hidden="true" /></a>
          <button type="button" className="btn ghost" onClick={() => go(`#/p/${p.caseId}`)}>Read the case study <ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
      <div className="prod-stage">
        <div className="browser">
          <div className="b-bar" aria-hidden="true"><i /><i /><i /><span>{p.name} / {s.title}</span></div>
          <button type="button" className="b-shot" onClick={() => setLb(k)} aria-label={`View larger: ${s.title}`}>
            <AnimatePresence mode="wait"><motion.img key={s.src} src={s.src} alt={`${p.name} screenshot: ${s.title}`} width={s.w} height={s.h} loading="lazy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} /></AnimatePresence>
            <span className="b-zoom" aria-hidden="true"><ArrowUpRight size={16} />View larger</span>
          </button>
        </div>
        <p className="prod-cap" aria-live="polite"><b>{s.title}.</b> {s.note}</p>
        <div className="prod-thumbs" role="tablist" aria-label={`${p.name} screens`}>
          {p.shots.map((x, i) => (
            <button key={x.src} type="button" role="tab" aria-selected={i === k} aria-label={x.title} className={i === k ? 'on' : ''} onClick={() => setK(i)}><img src={x.src} alt="" width={120} height={70} loading="lazy" /></button>
          ))}
        </div>
      </div>
      <div className="prod-under">
        <div className="prod-skills">
          <div><h4>Finance skills shown</h4><ul>{p.finance.map((s) => <li key={s}>{s}</li>)}</ul></div>
          <div><h4>AI skills shown</h4><ul>{p.ai.map((s) => <li key={s}>{s}</li>)}</ul></div>
        </div>
        <ul className="prod-dec">
          {p.decisions.map((d) => <li key={d.t}><b>{d.t}</b><span>{d.d}</span></li>)}
        </ul>
      </div>
      <Lightbox items={items} index={lb} onIndex={setLb} onClose={() => setLb(null)} />
    </motion.article>
  )
}
export function Products() {
  return (
    <section id="products" className="sec products">
      <SectionHead kicker="Products I built" title="Finance tools, shipped and live" sub="Two working web apps I specified and built with AI coding agents. Open them, or step through the screens here." />
      {PRODUCTS.map((p, i) => <ProductCard key={p.id} p={p} flip={false} />)}
    </section>
  )
}
/* ------------------------------------------------------------------ IB room */
const ROOM_STATS = [
  { v: '3', l: 'live mandates', s: 'run in parallel' },
  { v: '\u20b9100 Cr+', l: 'raises supported', s: 'combined' },
  { v: '120+', l: 'investors screened', s: 'combined' },
  { v: '50+', l: 'IM pages contributed', s: 'combined' },
]
const STEP_ICONS: LucideIcon[] = [Compass, Scale, PenLine, Target, Handshake]
export function IBRoom() {
  const c = caseById('ib-internship')!
  const [i, setI] = useState(0)
  const m = c.mandates![i]
  return (
    <section id="room" className="sec room">
      <OrgLogos logos={[LOGOS.quest]} />
      <SectionHead kicker="Core finance project" title="Quest Profin: three live capital-raising mandates" sub="The case study goes deep: ownership boundaries, mandate-by-mandate workstreams, what I did and did not do. Anonymised by design, so sectors and methods are shown and client identities are not." />
      <div className="rh-wrap">
        <motion.figure className="rh-fig" initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6 }}>
          <img src={V['quest-presenting'].src} alt="Illustration of Lakshya presenting a chart to colleagues in a conference room" width={V['quest-presenting'].w} height={V['quest-presenting'].h} loading="lazy" />
          <figcaption><span className="rh-live"><i aria-hidden="true" />Investment banking internship</span><b>May to Jul 2026</b><small>Advisory for private capital raising</small></figcaption>
        </motion.figure>
        <ul className="rh-stats" aria-label="Quest Profin in four figures">
          {ROOM_STATS.map((x, k) => (
            <motion.li key={x.l} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.45, delay: k * 0.08 }}>
              <b><Count value={x.v} /></b><span>{x.l}</span><small>{x.s}</small>
            </motion.li>
          ))}
        </ul>
      </div>
      <p className="rflow-label kicker">How each mandate ran</p>
      <ol className="rflow" aria-label="Fundraising workflow">
        {c.method.map((s, k) => { const Ic = STEP_ICONS[k] ?? Compass; return (
          <motion.li key={s.t} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.45, delay: k * 0.07 }}>
            <span className="rf-ic"><Ic size={20} aria-hidden="true" /></span>
            <em aria-hidden="true">{String(k + 1).padStart(2, '0')}</em>
            <b>{s.t}</b><small>{s.d}</small>
          </motion.li>
        ) })}
      </ol>
      <div className="room-grid">
        <div className="tabs" role="tablist" aria-label="Mandates">
          {c.mandates!.map((x, k) => (
            <button key={x.sector} role="tab" id={`mandate-tab-${k}`} aria-selected={k === i} aria-controls="mandate-panel" tabIndex={k === i ? 0 : -1} className={k === i ? 'on' : ''} onClick={() => setI(k)} onKeyDown={(e) => {
              const last = c.mandates!.length - 1
              const n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i === last ? 0 : i + 1) : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i === 0 ? last : i - 1) : e.key === 'Home' ? 0 : e.key === 'End' ? last : -1
              if (n < 0) return
              e.preventDefault()
              setI(n)
              setTimeout(() => document.getElementById(`mandate-tab-${n}`)?.focus(), 0)
            }}><em aria-hidden="true">{String(k + 1).padStart(2, '0')}</em><span><small>Mandate {k + 1}</small>{x.sector}</span></button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} id="mandate-panel" className="panel mandate-panel" role="tabpanel" aria-labelledby={`mandate-tab-${i}`} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <p className="kicker">Mandate {i + 1} of {c.mandates!.length}</p>
            <h3 className="mp-title">{m.sector}</h3>
            <p className="lede-sm">{m.summary}</p>
            <h4>What I did</h4>
            <ul className="mp-did">{m.did.map((d) => <li key={d}><Check size={16} aria-hidden="true" /><span>{d}</span></li>)}</ul>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="honest">
        <ShieldCheck aria-hidden="true" />
        <p><b>Ownership, stated plainly.</b> The workstreams above were mine. Investor outreach, negotiation and deal decisions belonged to the deal team. I do not claim to have closed any raise.</p>
      </div>
      <div className="cta room-cta"><button className="btn red big" onClick={() => go('#/p/ib-internship')}>Open the full case study <ArrowRight size={18} aria-hidden="true" /></button><p className="muted small">Includes ownership boundaries and per-mandate detail</p></div>
    </section>
  )
}
/* ------------------------------------------------------------------ Timeline */
function Season({ s, moments }: { s: EraDef; moments: Moment[] }) {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)) }), { rootMargin: '-40% 0px -50% 0px' })
    refs.current.forEach((r) => r && io.observe(r))
    return () => io.disconnect()
  }, [])
  const cur = moments[active]
  return (
    <div className="season">
      <header className="season-head">
        <figure className="poster">
          <img src={s.poster} alt={s.alt} width={482} height={647} loading="lazy" />
        </figure>
        <div className="season-copy">
          <p className="kicker">Season {s.n} · {moments.length} episodes</p>
          <h3>{s.title}</h3>
          <p className="lede">{s.line}, {s.span}.</p>
          <ul className="kinds" aria-label="Episodes by type">
            {Object.entries(moments.reduce<Record<string, number>>((a, m) => { a[m.kind] = (a[m.kind] ?? 0) + 1; return a }, {})).map(([k, n]) => <li key={k} data-kind={k}><b>{n}</b> {k}</li>)}
          </ul>
          {s.wide && (
            <figure className="wide">
              <img src={s.wide} alt={s.wideAlt} width={1200} height={930} loading="lazy" />
                </figure>
          )}
        </div>
      </header>
      <div className="j-grid">
        <div className="j-left" aria-hidden="true">
          <div className="j-sticky">
            <AnimatePresence mode="popLayout"><motion.div key={cur.year} className="j-year" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.3 }}>{cur.year}</motion.div></AnimatePresence>
            <p>{cur.when}</p>
            <div className="j-rail">{moments.map((m, i) => <span key={`${m.when}-${m.title}`} className={i <= active ? 'on' : ''} />)}</div>
          </div>
        </div>
        <ol className="j-list">
          {moments.map((m, i) => (
            <li key={`${m.when}-${m.title}`} data-i={i} data-kind={m.kind} ref={(el) => { refs.current[i] = el }} className={i === active ? 'on' : i < active ? 'past' : ''}>
              <span className="j-node" aria-hidden="true" />
              <p className="kicker"><span className="kind-pill">{m.kind}</span> {m.when}</p>
              <h3>{m.title}</h3>
              {(() => { const lg = m.logos ?? logosForMoment(m.title, m.org, m.text); return lg.length ? <div className="org-line"><OrgLogos logos={lg} /><p className="org">{m.org}</p></div> : <p className="org">{m.org}</p> })()}
              <p>{m.text}</p>
              {m.img && (
                <figure className="ep-img">
                  <img src={m.img} alt={m.imgAlt} width={1200} height={800} loading="lazy" />
                        </figure>
              )}
              {m.caseId && <button className="link-btn" onClick={() => go(`#/p/${m.caseId}`)}>Read the case study <ArrowRight size={14} aria-hidden="true" /></button>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export function Journey() {
  const eras = [0, 1, 2] as const
  return (
    <section id="journey" className="sec journey">
      <SectionHead kicker="Career timeline" title="Two seasons, one story" sub="Dates are from my CV and documents." />
      <ul className="deeper" aria-label="Go deeper">
        {eras.map((n) => {
          const e = ERAS[n]
          const count = TIMELINE.filter((m) => eraOf(m) === n).length
          const href = n === 0 ? '#/snippets' : `#/season/${n}`
          return (
            <li key={n}>
              <button className="deeper-card" onClick={() => go(href)}>
                <img src={e.poster} alt="" width={96} height={96} loading="lazy" />
                <span><small>Go deeper · {e.span}</small><b>{e.title}</b><em>{count} episodes</em></span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </li>
          )
        })}
      </ul>
      {([1, 2] as const).map((n) => <Season key={n} s={ERAS[n]} moments={TIMELINE.filter((m) => (n === 2 ? eraOf(m) === 2 : eraOf(m) !== 2))} />)}
    </section>
  )
}
/* ------------------------------------------------------------------ Beyond the boardroom */
const NUMBERS: { v: string; l: string; tag: string; Icon: LucideIcon }[] = [
  { v: '300+', l: 'teams in FinQuest, the case competition I launched', tag: 'Founded', Icon: Rocket },
  { v: '38%', l: 'female sports participation at Aikyam, up from 10%', tag: 'Grew', Icon: TrendingUp },
  { v: '560+', l: 'participants in a business case competition I organised', tag: 'Organised', Icon: Users },
  { v: '22', l: 'members led as FMA President', tag: 'Led', Icon: Crown },
  { v: '~20%', l: 'under budget across 180DC engagements', tag: 'Delivered', Icon: Wallet },
  { v: '21,000+', l: 'registrations in the Reliance pitch competition; People\u2019s Choice winner', tag: 'Won', Icon: Trophy },
]
const SPORT_IMG: Record<string, string> = { vb: 'sport-volleyball', cricket: 'sport-cricket', 'aikyam-win': 'sport-celebration', 'sports-comm': 'sport-committee' }
export function Beyond({ onOpenItem }: { onOpenItem: (i: Item) => void }) {
  const sport = ['vb', 'cricket', 'aikyam-win', 'sports-comm'].map(byId)
  return (
    <section id="beyond" className="sec beyond">
      <SectionHead kicker="Beyond the boardroom" title="Competing and leading" sub="Team sport and campus leadership are where I learned to run people, events and budgets." />
      <ul className="numbers">
        {NUMBERS.map((n, i) => (
          <motion.li key={n.l} className={i === 0 ? 'lead' : ''} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.45, delay: i * 0.06 }}>
            <span className="num-tag"><n.Icon size={15} aria-hidden="true" />{n.tag}</span>
            <b><Count value={n.v} /></b>
            <span className="num-l">{n.l}</span>
          </motion.li>
        ))}
      </ul>
      <div className="row-head ev-head"><div><p className="kicker">On the field</p><h3>Team sport and leadership</h3></div></div>
      <ul className="sport-grid">
        {sport.map((s, i) => (
          <li key={s.id} className={i === 0 ? 'wide-1' : ''}><Tilt max={5}><button className={`sport ${SPORT_IMG[s.id] ? 'has-img' : ''}`} style={SPORT_IMG[s.id] ? ({ '--img': `url(${new URL(V[SPORT_IMG[s.id]].src, document.baseURI).href})` } as CSSProperties) : undefined} onClick={() => onOpenItem(s)}><small>{s.meta}</small><b>{s.title}</b><span>{s.sub}</span><i className="sport-go" aria-hidden="true"><ArrowUpRight size={18} /></i></button></Tilt></li>
        ))}
      </ul>
    </section>
  )
}
/* ------------------------------------------------------------------ Evidence */
const EV_ORDER = ['cfa', 'snap', 'cg', 'lss', 'emh', 'iim', 'intern', 'vb', 'cricket']
const EV_STATS = [
  { v: '99.59', l: 'percentile', s: 'SNAP 2024' },
  { v: 'Passed', l: 'CFA Level I', s: 'Aug 2026' },
  { v: '9', l: 'documents', s: 'shown as issued' },
  { v: '2nd', l: 'in a national article contest', s: 'IIM Rohtak, Kaizen' },
]
export function EvidenceGallery() {
  const [lb, setLb] = useState<number | null>(null)
  const [f, setF] = useState('all')
  const docs = EV_ORDER.map((id) => EVIDENCE.find((x) => x.id === id)!).filter((e) => e && e.src)
  const lbItems = docs.map((e) => ({ src: e.src!, title: e.title, sub: `${e.issuer} · ${e.date}` }))
  const groupOf = (id: string) => EVIDENCE_GROUPS.find((g) => g.ids.includes(id))?.id ?? 'academics'
  const shown = docs.filter((e) => f === 'all' || groupOf(e.id) === f)
  return (
    <section id="evidence" className="sec evx">
      <SectionHead kicker="Evidence" title="Proof, not claims" sub="Real certificates, score cards and publications, shown as issued. Sensitive details (ID numbers, the exact CFA score line, e-mail addresses, a parent's name) are masked." />
      <ul className="evx-stats">
        {EV_STATS.map((s) => <li key={s.l}><b><Count value={s.v} /></b><span>{s.l}</span><small>{s.s}</small></li>)}
      </ul>
      <div className="evx-filter" role="group" aria-label="Filter documents">
        {[{ id: 'all', title: 'All' }, ...EVIDENCE_GROUPS].map((g) => (
          <button key={g.id} type="button" aria-pressed={f === g.id} className={f === g.id ? 'on' : ''} onClick={() => setF(g.id)}>{g.title}<small>{g.id === 'all' ? docs.length : docs.filter((e) => groupOf(e.id) === g.id).length}</small></button>
        ))}
      </div>
      <ul className="evx-wall">
        <AnimatePresence mode="popLayout">
          {shown.map((e, i) => (
            <motion.li key={e.id} id={`ev-${e.id}`} layout initial={{ opacity: 0, scale: 0.94, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.3) }} className={`evx-card ${i === 0 && f === 'all' ? 'wide' : ''}`}>
              <Tilt max={5}>
                <button type="button" className="evx-img" onClick={() => setLb(docs.findIndex((d) => d.id === e.id))} aria-label={`View larger: ${e.title}`}>
                  <img src={e.src} alt={e.title} loading="lazy" />
                  <span className="evx-kind">{e.kind}</span>
                  <span className="evx-zoom" aria-hidden="true"><ArrowUpRight size={16} /> View larger</span>
                </button>
                <div className="evx-meta">
                  <h4>{e.title}</h4>
                  <p className="evx-by"><b>{e.issuer}</b><span>{e.date}</span></p>
                  <p className="small">{e.note}</p>
                </div>
              </Tilt>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <Lightbox items={lbItems} index={lb} onIndex={setLb} onClose={() => setLb(null)} />
    </section>
  )
}
/* ------------------------------------------------------------------ Contact */
export function Contact() {
  const [copied, setCopied] = useState('')
  const copy = async (t: string) => { try { await navigator.clipboard.writeText(t); setCopied(t); setTimeout(() => setCopied(''), 1800) } catch { /* clipboard unavailable */ } }
  const reduce = useReducedMotion()
  const LI = <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" /></svg>
  const FACTS = ['CFA Level I passed', 'CMA Intermediate Group II', 'Lean Six Sigma Green Belt', 'SNAP 2024: 99.59 percentile', '\u20b9100 Cr+ across 3 PE mandates', '120+ investors screened', 'Reliance TUP: People\u2019s Choice Award winner', 'CFA Research Challenge: 2nd runner-up', 'FinTrinsic: 9,000+ companies covered']
  const fade = (i: number) => reduce ? {} : { initial: { opacity: 0, y: 26 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-8%' }, transition: { delay: i * 0.08, duration: 0.5 } }
  return (
    <section id="contact" className="sec contact c2" style={{ ['--cbg' as string]: `url(${V['contact-skyline'].src})` }}>
      <div className="c2-orb" aria-hidden="true"><i /><i /></div>
      <div className="c2-head">
        <p className="kicker">Let&rsquo;s talk</p>
        <h2 className="big">If this looks useful for your team, I would like to hear from you.</h2>
        <p className="lede"><span className="c2-live" aria-hidden="true" />{SITE.availability}. Based in {SITE.city}, open to relocation across India.</p>
        <ul className="c2-roles" aria-label="Roles I am looking at">
          {['Investment banking', 'Equity research', 'Strategy & consulting', 'Analytics'].map((r) => <li key={r}>{r}</li>)}
        </ul>
      </div>
      <div className="c2-grid">
        <motion.div className="c2-card c2-main" {...fade(0)}>
          <a className="c2-hit" href={mailto('Opportunity for Lakshya')} aria-label={`Email ${SITE.emails.primary}`} />
          <span className="c2-ic"><Mail size={22} aria-hidden="true" /></span>
          <small>Fastest way to reach me</small>
          <b>{SITE.emails.primary}</b>
          <span className="c2-go">Write an email <ArrowUpRight size={16} aria-hidden="true" /></span>
          <button type="button" className="c2-copy" onClick={() => copy(SITE.emails.primary)} aria-label={`Copy ${SITE.emails.primary}`}>{copied === SITE.emails.primary ? <><Check size={15} /> Copied</> : <><Copy size={15} /> Copy</>}</button>
        </motion.div>
        <motion.a className="c2-card" href={SITE.linkedin} target="_blank" rel="noopener noreferrer" {...fade(1)}>
          <span className="c2-ic">{LI}</span><small>LinkedIn</small><b>Connect with me</b><span className="c2-go">Open profile <ArrowUpRight size={16} aria-hidden="true" /></span>
        </motion.a>
        <motion.a className="c2-card" href={`tel:${SITE.phone.tel}`} {...fade(2)}>
          <span className="c2-ic"><Phone size={22} aria-hidden="true" /></span><small>Call or WhatsApp</small><b>{SITE.phone.display}</b><span className="c2-go">Call now <ArrowUpRight size={16} aria-hidden="true" /></span>
        </motion.a>
        <motion.a className="c2-card c2-cv" href={SITE.cv} download {...fade(3)}>
          <span className="c2-ic"><Download size={22} aria-hidden="true" /></span><small>One page, PDF</small><b>Download my CV</b><span className="c2-go">Get the CV <ArrowUpRight size={16} aria-hidden="true" /></span>
        </motion.a>
        <motion.div className="c2-card c2-where" {...fade(4)}>
          <span className="c2-ic"><MapPin size={22} aria-hidden="true" /></span><small>Where and when</small><b>{SITE.city}</b><span className="c2-note">MBA completes March 2027. Open to relocation across India.</span>
        </motion.div>
      </div>
      <div className="c2-marquee" aria-label="Credentials at a glance">
        <div className={`c2-track ${reduce ? 'still' : ''}`}>
          {[0, 1].map((k) => <ul key={k} aria-hidden={k === 1}>{FACTS.map((f) => <li key={f}>{f}</li>)}</ul>)}
        </div>
      </div>
      <p className="muted small" role="status">{copied ? 'Copied to clipboard' : ''}</p>
      <p className="muted small verify">Verify any claim: every document is under <a href="#evidence" onClick={(e) => { e.preventDefault(); document.getElementById('evidence')?.scrollIntoView({ behavior: 'smooth' }) }}>Evidence</a>, with IDs masked. Originals, the CFA result link and referee contacts are available on request.</p>
    </section>
  )
}
export function Footer() {
  return (
    <footer className="foot">
      <p>© 2026 Lakshya Jain. Client and employer identities are withheld for confidentiality.</p>
      <p>Illustrations on this site are AI-generated scenes, not photographs of real events.</p>
      <p><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href={SITE.cv} download>CV</a> · <a href={`mailto:${SITE.emails.primary}`}>Email</a></p>
    </footer>
  )
}


