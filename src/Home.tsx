import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, Download, Mail, Copy, Check, X, ArrowUpRight, ShieldCheck } from 'lucide-react'
import { SITE, mailto, type Profile } from './data/profile'
import { ROWS, ROW_ORDER, FEATURED, byId, type Item } from './data/items'
import { SKILL_CATS } from './data/skills'
import { TIMELINE, type Moment } from './data/timeline'
import { EVIDENCE } from './data/evidence'
import { caseById } from './data/cases'
import { V } from './data/visuals'
import { Count, Tilt, SectionHead, go, EvidenceSlot } from './ui'

const PITCH: Record<Profile, string> = {
  ib: 'Valuation, peer benchmarking and investor targeting for private capital raises.',
  finance: 'DCF, comps and sum-of-the-parts research, with earnings-quality checks and CFA Level I passed.',
  consulting: 'Market sizing, go-to-market research and consulting project leadership.',
  analytics: 'Python, SQL and Power BI analysis, plus finance products built end to end.',
  leadership: 'Led 22-member and 12-member teams; national-level competitor in volleyball and case competitions.',
  all: 'Finance, investment banking, analytics and leadership in one profile.',
}

const STATS = [
  { v: '3', l: 'PE fundraising mandates', n: '₹100 Cr+ combined' },
  { v: '120+', l: 'investors screened', n: 'combined across mandates' },
  { v: '10+', l: 'peers benchmarked', n: 'growth, margins, multiples' },
  { v: 'CFA I', l: 'Level I passed', n: 'Aug 2026' },
]

/* ------------------------------------------------------------------ Hero */
export function Hero({ profile }: { profile: Profile }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 50])
  return (
    <section className="hero" id="top" ref={ref}>
      <motion.div className="hero-bg" style={{ y }} aria-hidden="true"><i /><i /><i /></motion.div>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="chip"><span className="dot" /> {SITE.availability}</p>
          <p className="kicker">MBA Finance · SCMHRD Pune · BBA Business Analytics · IIFT</p>
          <h1 className="name" aria-label={SITE.name}><span>LAKSHYA</span><span>JAIN</span></h1>
          <p className="tag">{SITE.tagline}</p>
          <p className="lede">{SITE.intro}</p>
          <p className="pitch" key={profile}>{PITCH[profile]}</p>
          <div className="cta">
            <a className="btn red" href={SITE.cv} download><Download size={18} aria-hidden="true" /> Download CV</a>
            <a className="btn light" href="#rows" onClick={(e) => { e.preventDefault(); document.getElementById('rows')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }) }}>Explore projects <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="btn ghost" href={mailto('Hello from your portfolio')}><Mail size={18} aria-hidden="true" /> Email me</a>
          </div>
        </div>
        <motion.div className="portrait" style={{ y: y2 }}>
          <Tilt>
            <div className="frame">
              {SITE.photo ? <img src={SITE.photo} alt="Lakshya Jain" width={420} height={520} /> : <div className="mono" aria-hidden="true">LJ</div>}
              <div className="frame-cap"><strong>Lakshya Jain</strong><span>Pune, India</span></div>
            </div>
          </Tilt>
        </motion.div>
      </div>
      <ul className="stats" aria-label="Verified career statistics">
        {STATS.map((s, i) => (
          <motion.li key={s.l} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <b><Count value={s.v} /></b><span>{s.l}</span><small>{s.n}</small>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

/* ------------------------------------------------------------------ Rows */
interface RowCard { key: string; title: string; sub: string; meta: string; blurb: string; stat?: { v: string; l: string }; hue: string; match: boolean; cta: string; open: () => void }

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
          <li key={c.key}>
            <button className={`card hue-${c.hue} ${c.match ? 'match' : ''}`} onClick={c.open} aria-label={`${c.title}. ${c.cta}`}>
              <span className="card-top"><span className="meta">{c.meta}</span>{c.match && <span className="badge">Top match</span>}</span>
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

export function Rows({ profile, onOpenItem, onSkill }: { profile: Profile; onOpenItem: (i: Item) => void; onSkill: (id: string) => void }) {
  const toCard = (i: Item): RowCard => ({
    key: i.id, title: i.title, sub: i.sub, meta: i.meta, blurb: i.blurb, stat: i.stat, hue: i.hue,
    match: profile !== 'all' && i.tags[0] === profile, cta: i.caseId ? 'Case study' : 'Details',
    open: () => (i.caseId ? go(`#/p/${i.caseId}`) : onOpenItem(i)),
  })
  const order = ROW_ORDER[profile]
  return (
    <div id="rows" className="rows">
      {order.map((rid) => {
        const def = ROWS.find((r) => r.id === rid)!
        let cards: RowCard[]
        if (rid === 'featured') cards = FEATURED[profile].map((id) => toCard(byId(id)))
        else if (rid === 'skills') {
          cards = SKILL_CATS.map((c) => ({ key: c.id, title: c.label, sub: `${c.skills.length} skills and tools`, meta: 'Skill universe', blurb: c.blurb, hue: 'ink', match: false, cta: 'Open', open: () => onSkill(c.id) }))
        } else {
          const list = def.ids.map(byId)
          const sorted = profile === 'all' ? list : [...list.filter((i) => i.tags.includes(profile)), ...list.filter((i) => !i.tags.includes(profile))]
          cards = sorted.map(toCard)
        }
        return <Row key={profile + rid} id={rid} title={def.title} kicker={def.kicker} cards={cards} />
      })}
    </div>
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
export function SkillUniverse({ cat, onCat }: { cat: string; onCat: (id: string) => void }) {
  const cur = SKILL_CATS.find((c) => c.id === cat) ?? SKILL_CATS[0]
  return (
    <section id="skills" className="sec">
      <SectionHead kicker="Skill universe" title="What I work with" sub="Every skill below appears on my CV or in a project on this site. Highlighted tags show where it was used." />
      <div className="universe">
        <div className="u-list" role="tablist" aria-label="Skill categories" aria-orientation="vertical">
          {SKILL_CATS.map((c) => (
            <button key={c.id} role="tab" id={`tab-${c.id}`} aria-selected={c.id === cur.id} aria-controls="u-panel" tabIndex={c.id === cur.id ? 0 : -1} className={c.id === cur.id ? 'on' : ''} onClick={() => onCat(c.id)}
              onKeyDown={(e) => {
                const i = SKILL_CATS.findIndex((x) => x.id === cur.id)
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                  e.preventDefault()
                  const n = SKILL_CATS[(i + (e.key === 'ArrowDown' ? 1 : -1) + SKILL_CATS.length) % SKILL_CATS.length]
                  onCat(n.id)
                  setTimeout(() => document.getElementById(`tab-${n.id}`)?.focus(), 0)
                }
              }}>
              <span>{c.label}</span><small>{c.skills.length}</small>
            </button>
          ))}
        </div>
        <div className="u-panel" id="u-panel" role="tabpanel" aria-labelledby={`tab-${cur.id}`}>
          <AnimatePresence mode="wait">
            <motion.div key={cur.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              <h3>{cur.label}</h3>
              <p className="muted">{cur.blurb}</p>
              <ul className="skill-grid">
                {cur.skills.map((s, i) => (
                  <motion.li key={s.n} className={s.e ? 'used' : ''} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.03 }}>
                    <b>{s.n}</b>{s.e && <small>{s.e}</small>}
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

/* ------------------------------------------------------------------ IB room */
export function IBRoom() {
  const c = caseById('ib-internship')!
  const [i, setI] = useState(0)
  const m = c.mandates![i]
  return (
    <section id="room" className="sec room">
      <SectionHead kicker="Investment banking case-study room" title="Three mandates, one workflow" sub="Anonymised by design: sector and method are shown, client identities and documents are not." />
      <ol className="flow" aria-label="Fundraising workflow">
        {c.method.map((s, k) => (<li key={s.t}><span>{k + 1}</span><b>{s.t}</b><small>{s.d}</small></li>))}
      </ol>
      <div className="room-grid">
        <div className="tabs" role="tablist" aria-label="Mandates">
          {c.mandates!.map((x, k) => (
            <button key={x.sector} role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => setI(k)}><small>Mandate {k + 1}</small>{x.sector}</button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} className="panel" role="tabpanel" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <p className="lede-sm">{m.summary}</p>
            <h4>What I did</h4>
            <ul className="ticks">{m.did.map((d) => <li key={d}>{d}</li>)}</ul>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="honest">
        <ShieldCheck aria-hidden="true" />
        <p><b>Ownership, stated plainly.</b> The workstreams above were mine. Investor outreach, negotiation and deal decisions belonged to the deal team. I do not claim to have closed any raise.</p>
      </div>
      <div className="cta"><button className="btn red" onClick={() => go('#/p/ib-internship')}>Open the full case study <ArrowRight size={18} aria-hidden="true" /></button></div>
    </section>
  )
}

/* ------------------------------------------------------------------ Timeline */
const SEASONS = [
  { n: 1, title: 'The Foundations', line: 'BBA (Business Analytics), IIFT Kakinada', span: '2022 to 2025', poster: './visuals/web/season1-keyart.webp', alt: 'Illustration of Lakshya on a university campus holding a notebook, with analytics charts in the sky', wide: './visuals/web/iift-campus-walk.webp', wideAlt: 'Illustration of Lakshya walking across a green campus path' },
  { n: 2, title: 'The Management Chapter', line: 'MBA (Finance), SCMHRD Pune', span: '2025 to 2027', poster: './visuals/web/season2-keyart.webp', alt: 'Illustration of Lakshya in a navy blazer outside a management school with a rising chart behind him' },
]

function Season({ s, moments }: { s: (typeof SEASONS)[number]; moments: Moment[] }) {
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
          <figcaption>Illustrative visual</figcaption>
        </figure>
        <div className="season-copy">
          <p className="kicker">Season {s.n} · {moments.length} episodes</p>
          <h3>{s.title}</h3>
          <p className="lede">{s.line}, {s.span}.</p>
          {s.wide && (
            <figure className="wide">
              <img src={s.wide} alt={s.wideAlt} width={1200} height={930} loading="lazy" />
              <figcaption>Illustrative visual</figcaption>
            </figure>
          )}
        </div>
      </header>
      <div className="j-grid">
        <div className="j-left" aria-hidden="true">
          <div className="j-sticky">
            <AnimatePresence mode="popLayout"><motion.div key={cur.year} className="j-year" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.3 }}>{cur.year}</motion.div></AnimatePresence>
            <p>{cur.when}</p>
          </div>
        </div>
        <ol className="j-list">
          {moments.map((m, i) => (
            <li key={`${m.when}-${m.title}`} data-i={i} ref={(el) => { refs.current[i] = el }} className={i === active ? 'on' : ''}>
              <p className="kicker">{m.when} · {m.kind}</p>
              <h3>{m.title}</h3>
              <p className="org">{m.org}</p>
              <p>{m.text}</p>
              {m.img && (
                <figure className="ep-img">
                  <img src={m.img} alt={m.imgAlt} width={1200} height={800} loading="lazy" />
                  <figcaption>Illustrative visual</figcaption>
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
  return (
    <section id="journey" className="sec journey">
      <SectionHead kicker="Career timeline" title="Two seasons, one story" sub="Dates are from my CV and documents. Pictures marked illustrative are generated scenes, not photographs of real events." />
      {SEASONS.map((s) => <Season key={s.n} s={s} moments={TIMELINE.filter((m) => (Number(m.year) >= 2025 ? 2 : 1) === s.n)} />)}
    </section>
  )
}

/* ------------------------------------------------------------------ Beyond the boardroom */
const NUMBERS = [
  { v: '300+', l: 'teams in FinQuest, the case competition I launched' },
  { v: '38%', l: 'female sports participation at Aikyam, up from 10%' },
  { v: '560+', l: 'participants in a business case competition I organised' },
  { v: '22', l: 'members led as FMA President' },
  { v: '~20%', l: 'under budget across 180DC engagements' },
  { v: '11,000+', l: 'teams in the Reliance pitch field; People\u2019s Choice winner' },
]
const SPORT_IMG: Record<string, string> = { vb: 'sport-volleyball', cricket: 'sport-cricket', 'aikyam-win': 'sport-celebration' }
export function Beyond({ onOpenItem }: { onOpenItem: (i: Item) => void }) {
  const sport = ['vb', 'cricket', 'aikyam-win', 'sports-comm'].map(byId)
  return (
    <section id="beyond" className="sec beyond">
      <SectionHead kicker="Beyond the boardroom" title="Competing and leading" sub="Team sport and campus leadership are where I learned to run people, events and budgets." />
      <ul className="numbers">
        {NUMBERS.map((n) => (<li key={n.l}><b><Count value={n.v} /></b><span>{n.l}</span></li>))}
      </ul>
      <ul className="sport-grid">
        {sport.map((s) => (
          <li key={s.id}><Tilt><button className={`sport ${SPORT_IMG[s.id] ? 'has-img' : ''}`} style={SPORT_IMG[s.id] ? { backgroundImage: `linear-gradient(180deg, #0b0b0c10 25%, #0b0b0cf0), url(${V[SPORT_IMG[s.id]].src})` } : undefined} onClick={() => onOpenItem(s)}><small>{s.meta}</small><b>{s.title}</b><span>{s.sub}</span>{SPORT_IMG[s.id] && <em className="ill">Illustrative visual</em>}</button></Tilt></li>
        ))}
      </ul>
    </section>
  )
}

/* ------------------------------------------------------------------ Evidence */
export function EvidenceGallery() {
  const hasImages = EVIDENCE.some((e) => e.src)
  const [priv, setPriv] = useState(false)
  return (
    <section id="evidence" className="sec">
      <SectionHead kicker="Evidence" title="Certificates and publications" sub="Originals carry personal identifiers, so they are shared on request instead of being posted publicly." />
      {hasImages && (
        <label className="switch"><input type="checkbox" checked={priv} onChange={(e) => setPriv(e.target.checked)} /> Privacy mode (blur scans)</label>
      )}
      <ul className="ev-grid">
        {EVIDENCE.map((e) => (
          <li key={e.id} className={`ev ${priv ? 'priv' : ''}`}>
            {e.src ? <img src={e.src} alt={e.title} loading="lazy" width={400} height={280} /> : <EvidenceSlot label={e.kind} note={e.date} />}
            <h4>{e.title}</h4>
            <p className="muted small">{e.issuer} · {e.date}</p>
            <p className="small">{e.note}</p>
            <a className="link-btn" href={mailto(`Request: ${e.title}`)}>Request a copy <ArrowUpRight size={14} aria-hidden="true" /></a>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ------------------------------------------------------------------ Contact */
export function Contact() {
  const [copied, setCopied] = useState('')
  const copy = async (t: string) => { try { await navigator.clipboard.writeText(t); setCopied(t); setTimeout(() => setCopied(''), 1800) } catch { /* clipboard unavailable */ } }
  return (
    <section id="contact" className="sec contact" style={{ ['--cbg' as string]: `url(${V['contact-skyline'].src})` }}>
      <p className="kicker">Let&rsquo;s talk</p>
      <h2 className="big">If this looks useful for your team, I would like to hear from you.</h2>
      <p className="lede">{SITE.availability}. Based in {SITE.city}, open to relocation across India.</p>
      <div className="cta">
        <a className="btn red" href={mailto('Opportunity for Lakshya')}><Mail size={18} aria-hidden="true" /> {SITE.emails.primary}</a>
        <a className="btn light" href={SITE.linkedin} target="_blank" rel="noopener noreferrer"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg> LinkedIn</a>
        <a className="btn ghost" href={SITE.cv} download><Download size={18} aria-hidden="true" /> Download CV</a>
        <a className="btn ghost" href={`tel:${SITE.phone.tel}`}>{SITE.phone.display}</a>
        {SITE.github && <a className="btn ghost" href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
      </div>
      <ul className="mails">
        {[SITE.emails.primary, SITE.emails.institute].map((m) => (
          <li key={m}><a href={`mailto:${m}`}>{m}</a><button onClick={() => copy(m)} aria-label={`Copy ${m}`}>{copied === m ? <Check size={16} /> : <Copy size={16} />}</button></li>
        ))}
      </ul>
      <p className="muted small" role="status">{copied ? 'Copied to clipboard' : ''}</p>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <p>© 2026 Lakshya Jain. Client and employer identities are withheld for confidentiality.</p>
      <p><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href={SITE.cv} download>CV</a> · <a href={`mailto:${SITE.emails.primary}`}>Email</a></p>
    </footer>
  )
}


