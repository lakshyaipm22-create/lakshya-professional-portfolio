/** Original synthesized "landing" hit (sub drop + short bright swell). Web Audio, no asset. Call only after a user gesture. */
let ctx: AudioContext | null = null
export function primeAudio() {
  try {
    ctx ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    if (ctx.state === 'suspended') void ctx.resume()
  } catch { /* audio unavailable */ }
}
export function playLanding() {
  if (!ctx) return
  const t = ctx.currentTime
  const out = ctx.createGain()
  out.gain.setValueAtTime(0.0001, t)
  out.gain.exponentialRampToValueAtTime(0.5, t + 0.02)
  out.gain.exponentialRampToValueAtTime(0.0001, t + 0.9)
  out.connect(ctx.destination)
  const sub = ctx.createOscillator()
  sub.type = 'sine'
  sub.frequency.setValueAtTime(140, t)
  sub.frequency.exponentialRampToValueAtTime(48, t + 0.5)
  sub.connect(out)
  sub.start(t); sub.stop(t + 0.95)
  for (const f of [220, 330]) {
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'triangle'; o.frequency.value = f
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.04)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7)
    o.connect(g); g.connect(out)
    o.start(t); o.stop(t + 0.75)
  }
}
