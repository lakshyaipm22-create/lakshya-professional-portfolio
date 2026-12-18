import { Bar, BarChart, CartesianGrid, Cell, LabelList, ReferenceLine, ResponsiveContainer, XAxis, YAxis } from 'recharts'

const RED = '#e50914'
const GREY = '#6b6b73'

const VAL = [
  { n: 'DCF', v: 287.4, c: GREY },
  { n: 'Comps', v: 454.8, c: GREY },
  { n: 'SOTP', v: 623.8, c: GREY },
  { n: 'Target', v: 455.3, c: RED },
  { n: 'Market', v: 883.5, c: '#f3f3f3' },
]
const EMH = [
  { n: 'Bitcoin (lag 9)', v: 0.3125 },
  { n: 'Binance Coin (lag 1)', v: 0.1749 },
  { n: 'Ethereum (lag 6)', v: 0.0555 },
]

const axis = { fill: '#a3a3a8', fontSize: 12 }

export default function Chart({ kind }: { kind: 'valuation' | 'emh' }) {
  if (kind === 'valuation') {
    return (
      <figure className="chart">
        <figcaption>Value per share (₹): three methods, weighted target and market price. Source: team report, 23 Jul 2026.</figcaption>
        <div role="img" aria-label="Bar chart: DCF 287, comps 455, SOTP 624, target 455, market price 884 rupees per share" style={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={VAL} margin={{ top: 20, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#26262a" vertical={false} />
              <XAxis dataKey="n" tick={axis} axisLine={false} tickLine={false} />
              <YAxis tick={axis} axisLine={false} tickLine={false} width={40} />
              <Bar dataKey="v" radius={[6, 6, 0, 0]} isAnimationActive>
                {VAL.map((d) => <Cell key={d.n} fill={d.c} />)}
                <LabelList dataKey="v" position="top" fill="#f3f3f3" fontSize={12} formatter={(v: unknown) => Math.round(Number(v))} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="muted small">Weights: DCF 30%, relative 40%, SOTP 30%. DCF: WACC 10.42%, terminal growth 5%.</p>
      </figure>
    )
  }
  return (
    <figure className="chart">
      <figcaption>Variance ratio test p-values. Above 0.05 the random-walk null is not rejected.</figcaption>
      <div role="img" aria-label="Bar chart of p-values: Bitcoin 0.3125, Binance Coin 0.1749, Ethereum 0.0555, with a 0.05 significance line" style={{ height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={EMH} layout="vertical" margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
            <CartesianGrid stroke="#26262a" horizontal={false} />
            <XAxis type="number" domain={[0, 0.35]} tick={axis} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="n" tick={axis} axisLine={false} tickLine={false} width={130} />
            <ReferenceLine x={0.05} stroke={RED} strokeDasharray="4 4" label={{ value: '0.05', fill: RED, fontSize: 12, position: 'top' }} />
            <Bar dataKey="v" fill={GREY} radius={[0, 6, 6, 0]}>
              <LabelList dataKey="v" position="right" fill="#f3f3f3" fontSize={12} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </figure>
  )
}
