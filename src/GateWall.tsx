import { V } from './data/visuals'

/** Tilted, slowly drifting wall of the site's own photos behind the profile gate (decorative). */
const KEYS = [
  'season1-keyart', 'cg-presentation', 'sport-cricket', 'iift-campus-walk', 'leadership-team',
  'quest-presenting-new', 'sport-celebration', 'scmhrd-case-room', 'season2-keyart', 'cfa-study',
  'reach-mentorship', 'sport-volleyball', 'leadership-addressing', 'iift-study', 'sport-committee',
].filter(k => V[k])

const COLS = 6
const PER = 9

export default function GateWall() {
  const cols = Array.from({ length: COLS }, (_, c) =>
    Array.from({ length: PER }, (_, r) => KEYS[(c * 3 + r * 2) % KEYS.length]))
  return (
    <div className="gate-wall" aria-hidden="true">
      <div className="gw-tilt">
        {cols.map((col, c) => (
          <div key={c} className={`gw-col${c % 2 ? ' up' : ''}`} style={{ animationDuration: `${70 + c * 9}s` }}>
            {[...col, ...col].map((k, i) => (
              <img key={i} src={V[k].src} alt="" decoding="async" draggable={false} />
            ))}
          </div>
        ))}
      </div>
      <div className="gw-shade" />
    </div>
  )
}
