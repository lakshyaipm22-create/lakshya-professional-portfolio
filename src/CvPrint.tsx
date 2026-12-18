import { CV, type Entry } from './data/cv'
import { SKILL_CATS } from './data/skills'

const Block = ({ title, list }: { title: string; list: Entry[] }) => (
  <section>
    <h2>{title}</h2>
    {list.map((e) => (
      <div key={e.head + e.when} className="e">
        <p className="eh"><b>{e.head}</b>{e.role ? ` | ${e.role}` : ''}<span>{e.when}</span></p>
        {e.bullets.length > 0 && <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
      </div>
    ))}
  </section>
)

/** Print-optimised CV, rendered at #/cv and exported to public/Lakshya_Jain_CV.pdf. */
export default function CvPrint() {
  return (
    <main className="cv">
      <h1>LAKSHYA JAIN</h1>
      <p className="c">{CV.contact}</p>
      <section><h2>Professional summary</h2><p>{CV.summary}</p></section>
      <Block title="Education" list={CV.education} />
      <Block title="Professional experience" list={CV.experience.slice(0, 2)} />
      <Block title="Additional experience" list={CV.experience.slice(2)} />
      <section><h2>Certifications</h2><ul>{CV.certifications.map((c) => <li key={c}>{c}</li>)}</ul></section>
      <Block title="Projects" list={CV.projects} />
      <Block title="Leadership and positions of responsibility" list={CV.leadership} />
      <section><h2>Skills</h2>{SKILL_CATS.slice(0, 10).map((s) => <p key={s.id}><b>{s.label}:</b> {s.skills.map((k) => k.n).join(', ')}</p>)}<p><b>Languages:</b> English, Hindi</p></section>
      <section><h2>Achievements and publications</h2><ul>{CV.achievements.map((a) => <li key={a}>{a}</li>)}</ul></section>
    </main>
  )
}
