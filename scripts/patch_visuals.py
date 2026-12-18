import re

def rw(p, fn):
    s = open(p, encoding='utf-8-sig').read()
    s2 = fn(s)
    assert s2 != s, p
    open(p, 'w', encoding='utf-8').write(s2)

# ---- cases.ts
def cases(s):
    s = s.replace("import { EMPLOYER } from './profile'", "import { EMPLOYER } from './profile'\nimport { V } from './visuals'")
    s = s.replace("  confidential?: string\n}", "  confidential?: string\n  figs?: Record<string, Fig>\n}\n\nexport interface Fig { src: string; w: number; h: number; alt: string }")
    s = s.replace("export const caseById", '''const F = (k: string, alt: string): Fig => ({ ...V[k], alt })
const FIGS: Record<string, Record<string, Fig>> = {
  'ib-internship': {
    top: F('quest-corporate-environment', 'Illustration of Lakshya walking through a glass-fronted office atrium at dusk with a laptop bag'),
    role: F('quest-financial-statements', 'Illustration of Lakshya highlighting a printed financial statement at his desk'),
    method: F('quest-financial-model', 'Illustration of Lakshya building a valuation model on a laptop in an office after hours'),
    mandates: F('quest-investor-screening', 'Illustration of Lakshya filtering an investor list on two monitors'),
    deliverables: F('quest-pitch-preparation', 'Illustration of Lakshya arranging printed presentation pages beside a laptop'),
    outcomes: F('quest-presenting', 'Illustration of Lakshya presenting a chart to colleagues in a conference room'),
  },
  reach: { context: F('reach-mentorship', 'Illustration of Lakshya in a mentorship conversation with a colleague who uses a wheelchair') },
  nafc: { method: F('healthcare-research', 'Illustration of Lakshya reading an industry report beside a telehealth diagram') },
  'cfa-buddy': { context: F('cfa-study', 'Illustration of Lakshya solving a problem at a night study desk') },
  fma: {
    context: F('leadership-addressing', 'Illustration of Lakshya addressing an audience from a lectern'),
    role: F('leadership-team', 'Illustration of Lakshya delegating tasks on a whiteboard to teammates'),
  },
}
CASES.forEach((c) => { c.figs = FIGS[c.id] })

export const caseById''')
    return s
rw('src/data/cases.ts', cases)

# ---- CaseStudy.tsx
def cs(s):
    s = s.replace("  return (\n    <article className=\"case\">", '''  const fig = (k: string) => {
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
    <article className="case">''')
    s = s.replace('<div className="case-main">', '<div className="case-main">\n          {fig(\'top\')}')
    s = s.replace('<p>{c.context}</p></section>', '<p>{c.context}</p>{fig(\'context\')}</section>')
    s = s.replace('{c.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul></section>', '{c.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>{fig(\'role\')}</section>')
    s = s.replace('<small>{s.d}</small></li>)}</ol>\n          </section>', '<small>{s.d}</small></li>)}</ol>\n            {fig(\'method\')}\n          </section>')
    s = s.replace('</div>\n            </section>\n          )}', '</div>\n              {fig(\'mandates\')}\n            </section>\n          )}')
    s = s.replace('{c.deliverables.map((d) => <li key={d}>{d}</li>)}</ul></section>', '{c.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>{fig(\'deliverables\')}</section>')
    s = s.replace('<span>{o.l}</span></li>)}</ul>\n          </section>', '<span>{o.l}</span></li>)}</ul>\n            {fig(\'outcomes\')}\n          </section>')
    return s
rw('src/CaseStudy.tsx', cs)

# ---- Home.tsx
def home(s):
    s = s.replace("import { Count, Tilt,", "import { V } from './data/visuals'\nimport { Count, Tilt,")
    s = s.replace("export function Beyond(", "const SPORT_IMG: Record<string, string> = { vb: 'sport-volleyball', cricket: 'sport-cricket', 'aikyam-win': 'sport-celebration' }\nexport function Beyond(")
    s = s.replace('''<li key={s.id}><Tilt><button className="sport" onClick={() => onOpenItem(s)}><small>{s.meta}</small><b>{s.title}</b><span>{s.sub}</span></button></Tilt></li>''',
'''<li key={s.id}><Tilt><button className={`sport ${SPORT_IMG[s.id] ? 'has-img' : ''}`} style={SPORT_IMG[s.id] ? { backgroundImage: `linear-gradient(180deg, #0b0b0c10 25%, #0b0b0cf0), url(${V[SPORT_IMG[s.id]].src})` } : undefined} onClick={() => onOpenItem(s)}><small>{s.meta}</small><b>{s.title}</b><span>{s.sub}</span>{SPORT_IMG[s.id] && <em className="ill">Illustrative visual</em>}</button></Tilt></li>''')
    s = s.replace('<section id="contact" className="sec contact">', '<section id="contact" className="sec contact" style={{ [\'--cbg\' as string]: `url(${V[\'contact-skyline\'].src})` }}>')
    return s
rw('src/Home.tsx', home)

# ---- timeline.ts
def tl(s):
    s = "import { V } from './visuals'\n" + s
    s = s.replace("text: 'Corporate finance, valuation and investment analysis. Sports Committee member from Jul 2025.' }",
                  "text: 'Corporate finance, valuation and investment analysis. Sports Committee member from Jul 2025.', img: V['scmhrd-case-room'].src, imgAlt: 'Illustration of Lakshya discussing a printed business case with classmates' }")
    return s
rw('src/data/timeline.ts', tl)

# ---- css
c = open('src/styles.css', encoding='utf-8').read()
c += '''
/* case figures, sport cards, contact backdrop */
.fig { margin: 22px 0 0; position: relative; border-radius: var(--r); overflow: hidden; border: 1px solid var(--line); background: var(--panel); }
.fig img { display: block; width: 100%; height: auto; }
.fig.portrait { max-width: 380px; }
.fig figcaption { position: absolute; right: 8px; bottom: 8px; font-size: .7rem; color: #fff; background: #000a; padding: 2px 8px; border-radius: 99px; }
.case-main > .fig:first-child { margin: 0; }
.sport.has-img { min-height: 230px; background-size: cover; background-position: center; position: relative; }
.sport .ill { position: absolute; right: 10px; top: 10px; font-style: normal; font-size: .68rem; color: #fff; background: #000a; padding: 2px 8px; border-radius: 99px; }
.contact { position: relative; isolation: isolate; overflow: hidden; border: 1px solid var(--line); border-radius: var(--r); margin-bottom: 40px; padding-block: clamp(48px, 7vw, 96px); }
.contact::before { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg, #0b0b0c 32%, #0b0b0ccc 60%, #0b0b0c33), var(--cbg) right center / cover no-repeat; }
@media (max-width: 760px) { .contact::before { background: linear-gradient(180deg, #0b0b0cf0 40%, #0b0b0c99), var(--cbg) center / cover no-repeat; } }
'''
open('src/styles.css', 'w', encoding='utf-8').write(c)
print('ok')
