p = 'src/Home.tsx'
s = open(p, encoding='utf-8-sig').read()
a = s.index('/* ------------------------------------------------------------------ Timeline */')
b = s.index('/* ------------------------------------------------------------------ Beyond the boardroom */')
new = '''/* ------------------------------------------------------------------ Timeline */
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

'''
s = s[:a] + new + s[b:]
s = s.replace("import { TIMELINE } from './data/timeline'", "import { TIMELINE, type Moment } from './data/timeline'")
open(p, 'w', encoding='utf-8').write(s)

t = open('src/data/timeline.ts', encoding='utf-8').read()
t = t.replace('caseId?: string }', 'caseId?: string; img?: string; imgAlt?: string }')
t = t.replace("text: 'Cleared IPMAT 2022 and scored the 100th percentile in English and General Test in CUET 2022.' }",
              "text: 'Cleared IPMAT 2022 and scored the 100th percentile in English and General Test in CUET 2022.', img: './visuals/web/iift-study.webp', imgAlt: 'Illustration of Lakshya studying statistics in a university library with a notebook and laptop' }")
open('src/data/timeline.ts', 'w', encoding='utf-8').write(t)

c = open('src/styles.css', encoding='utf-8').read()
c += '''
/* seasons */
.season { margin-top: clamp(40px, 6vw, 80px); }
.season-head { display: grid; grid-template-columns: 280px 1fr; gap: clamp(20px, 4vw, 56px); align-items: end; margin-bottom: 28px; }
.poster, .wide, .ep-img { margin: 0; position: relative; border-radius: var(--r); overflow: hidden; border: 1px solid var(--line); background: var(--panel); }
.poster img, .wide img, .ep-img img { display: block; width: 100%; height: auto; }
.poster figcaption, .wide figcaption, .ep-img figcaption { position: absolute; right: 8px; bottom: 8px; font-size: .7rem; color: #fff; background: #000a; padding: 2px 8px; border-radius: 99px; }
.season-copy h3 { font: 400 clamp(2.6rem, 6vw, 5rem)/.95 var(--display); letter-spacing: .02em; margin: 6px 0 8px; }
.season-copy .wide { margin-top: 20px; max-width: 560px; }
.ep-img { margin-top: 16px; max-width: 520px; }
@media (max-width: 760px) { .season-head { grid-template-columns: 1fr; } .poster { max-width: 240px; } .season-copy .wide { display: none; } }
'''
open('src/styles.css', 'w', encoding='utf-8').write(c)
print('patched')
