import type React from 'react'
import type { Profile } from './data/profile'

/** Full-tile illustrations for the four role cards on the profile gate. Decorative: the card button carries the label. */
export type Role = Extract<Profile, 'ib' | 'finance' | 'consulting' | 'analytics'>

/** Per-element animation offset (seconds), added to the card-level --d delay in CSS. */
const t = (s: number) => ({ '--t': `${s.toFixed(2)}s` }) as React.CSSProperties

const COINS: [number, number][] = [[34, 2], [60, 4], [86, 6]]

function Finance() {
  return (
    <>
      <g fill="#0000004d">
        <rect x="4" y="56" width="16" height="64" /><rect x="22" y="40" width="14" height="80" />
        <rect x="84" y="46" width="14" height="74" /><rect x="100" y="60" width="16" height="60" />
      </g>
      <g fill="#ffffff26">
        <rect x="26" y="46" width="3" height="3" /><rect x="31" y="46" width="3" height="3" /><rect x="26" y="54" width="3" height="3" />
        <rect x="88" y="52" width="3" height="3" /><rect x="93" y="52" width="3" height="3" /><rect x="93" y="60" width="3" height="3" />
      </g>
      {COINS.map(([cx, n], s) => (
        <g key={cx}>
          {Array.from({ length: n }, (_, j) => {
            const y = 102 - j * 6
            return (
              <g key={j} className="ra-coin" style={t(s * 0.22 + j * 0.07)}>
                <ellipse cx={cx} cy={y + 5} rx="12" ry="4" fill="#9a5f06" />
                <rect x={cx - 12} y={y} width="24" height="5" fill="#d99a1e" />
                <ellipse cx={cx} cy={y} rx="12" ry="4" fill="#ffd45c" />
              </g>
            )
          })}
        </g>
      ))}
      <g className="ra-arrow">
        <polyline className="ra-line" points="12,84 38,64 56,72 96,34" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <polygon className="ra-head" points="104,25 89,28 103,40" fill="#fff" />
      </g>
    </>
  )
}

const CANDLES: [number, number, number, number, number][] = [
  [16, 84, 74, 90, 70], [30, 74, 80, 84, 68], [44, 78, 64, 82, 60], [58, 64, 70, 74, 58],
  [72, 68, 52, 72, 48], [86, 52, 58, 62, 46], [100, 56, 38, 60, 34],
]

function EquityResearch() {
  return (
    <>
      <g stroke="#ffffff1f" strokeWidth="1">
        <line x1="6" y1="30" x2="114" y2="30" /><line x1="6" y1="50" x2="114" y2="50" />
        <line x1="6" y1="70" x2="114" y2="70" /><line x1="6" y1="90" x2="114" y2="90" />
      </g>
      {CANDLES.map(([x, open, close, high, low], i) => {
        const up = close < open
        const c = up ? '#3ddc97' : '#ff5a5f'
        return (
          <g key={x} className="ra-candle" style={t(i * 0.08)}>
            <line x1={x} y1={high} x2={x} y2={low} stroke={c} strokeWidth="1.6" />
            <rect x={x - 4} y={Math.min(open, close)} width="8" height={Math.abs(open - close)} rx="1" fill={c} />
          </g>
        )
      })}
      <g className="ra-lens">
        <line x1="86" y1="74" x2="106" y2="94" stroke="#0b1424" strokeWidth="13" strokeLinecap="round" />
        <line x1="86" y1="74" x2="106" y2="94" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        <circle cx="70" cy="58" r="24" fill="#ffffff2e" stroke="#fff" strokeWidth="6" />
        <path d="M53 52 a18 18 0 0 1 13 -12" fill="none" stroke="#ffffffcc" strokeWidth="3" strokeLinecap="round" />
      </g>
    </>
  )
}

function Consulting() {
  return (
    <>
      <g stroke="#ffffff33" strokeWidth="1.2" strokeDasharray="3 4">
        <line x1="60" y1="8" x2="60" y2="112" /><line x1="8" y1="60" x2="112" y2="60" />
      </g>
      <g className="ra-target">
        <circle cx="56" cy="66" r="38" fill="#fff" />
        <circle cx="56" cy="66" r="30" fill="#1d2740" />
        <circle cx="56" cy="66" r="22" fill="#fff" />
        <circle cx="56" cy="66" r="14" fill="#1d2740" />
        <circle cx="56" cy="66" r="6" fill="#e50914" />
      </g>
      <g className="ra-dart">
        <line x1="58" y1="64" x2="98" y2="24" stroke="#2b1d05" strokeWidth="4.5" strokeLinecap="round" />
        <polygon points="98,24 112,21 106,31" fill="#fff" />
        <polygon points="98,24 101,10 91,16" fill="#fff" />
      </g>
      <g className="ra-spark" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
        <line x1="40" y1="44" x2="35" y2="38" /><line x1="76" y1="84" x2="82" y2="90" /><line x1="34" y1="70" x2="27" y2="71" />
      </g>
    </>
  )
}

const BARS: [number, number][] = [[62, 18], [72, 30], [82, 24], [92, 38]]

function Analytics() {
  const C = 2 * Math.PI * 14
  return (
    <>
      <rect x="12" y="20" width="96" height="80" rx="8" fill="#062420cc" stroke="#ffffff45" />
      <circle cx="21" cy="28" r="2" fill="#ff5f57" /><circle cx="28" cy="28" r="2" fill="#febc2e" /><circle cx="35" cy="28" r="2" fill="#28c840" />
      <g className="ra-donut" transform="rotate(-90 36 60)" fill="none" strokeWidth="8">
        <circle cx="36" cy="60" r="14" stroke="#ffffff22" />
        <circle cx="36" cy="60" r="14" stroke="#7ef0d6" strokeDasharray={`${C * 0.55} ${C}`} />
        <circle cx="36" cy="60" r="14" stroke="#ffd166" strokeDasharray={`${C * 0.25} ${C}`} strokeDashoffset={-C * 0.55} />
        <circle cx="36" cy="60" r="14" stroke="#ff6b8b" strokeDasharray={`${C * 0.2} ${C}`} strokeDashoffset={-C * 0.8} />
      </g>
      <rect x="22" y="82" width="28" height="3" rx="1.5" fill="#ffffff66" />
      <rect x="22" y="88" width="18" height="3" rx="1.5" fill="#ffffff40" />
      {BARS.map(([x, h], i) => (
        <rect key={x} className="ra-bar" style={t(i * 0.1)} x={x} y={92 - h} width="7" height={h} rx="1.5" fill={i === BARS.length - 1 ? '#ffd166' : '#7ef0d6'} />
      ))}
      <polyline className="ra-trend" points="60,46 70,40 80,43 92,32 101,35" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="ra-dot" cx="92" cy="32" r="3" fill="#fff" />
    </>
  )
}

const ART: Record<Role, typeof Finance> = { ib: Finance, finance: EquityResearch, consulting: Consulting, analytics: Analytics }

/** `delay` (s) offsets the whole illustration's animation; remount (change `key`) to replay it. */
export default function RoleArt({ role, delay = 0 }: { role: Role; delay?: number }) {
  const Art = ART[role]
  return (
    <svg className="gc-art" style={{ '--d': `${delay.toFixed(2)}s` } as React.CSSProperties} viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <Art />
    </svg>
  )
}
