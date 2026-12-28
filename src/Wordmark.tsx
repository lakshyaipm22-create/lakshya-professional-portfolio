import { motion, useReducedMotion } from 'motion/react'

const RIBBON_H = [46, 72, 58, 90, 64, 82, 52, 76, 60]

type Props = {
  text: string
  size?: 'xl' | 'lg'
  stagger?: number
  delay?: number
  glow?: boolean
  /** Camera push-in exit (scale up and fade) starting at 1.35 s, plus a landing pulse at the end of the reveal. Used by the Gate intro. */
  pushIn?: boolean
  className?: string
}

/** Netflix-style red wordmark: per-letter expo-out reveal, glow, one restrained flicker, ribbons, optional push-in. */
export default function Wordmark({ text, size = 'xl', stagger, delay, glow = true, pushIn = false, className = '' }: Props) {
  const reduce = useReducedMotion()
  const chars = text.split('')
  // pushIn (Gate intro) runs a compressed ~1.8 s timeline; other uses keep the original pacing.
  stagger ??= pushIn ? 0.07 : 0.11
  delay ??= pushIn ? 0.1 : 0.2
  const settle = delay + (chars.length - 1) * stagger + (pushIn ? 0.4 : 0.55)
  const ribbons = chars.length > 1
  return (
    <motion.div
      className={`jfx jfx-${size} ${className}`.trim()}
      initial={pushIn && !reduce ? { scale: 1, opacity: 1 } : false}
      animate={pushIn && !reduce ? { scale: [1, 1.9], opacity: [1, 0] } : undefined}
      transition={{ duration: 0.45, delay: 1.35, ease: [0.55, 0, 1, 0.45] }}
    >
      {ribbons && (
        <span className="jfx-ribbons" aria-hidden="true">
          {RIBBON_H.map((h, i) => (
            <motion.i
              key={i}
              style={{ height: `${h}%` }}
              initial={reduce ? false : { opacity: 0, scaleX: 1 }}
              animate={reduce ? undefined : { opacity: [0, 0.7, 0.7], scaleX: [1, 1, 3] }}
              transition={{ delay: pushIn ? 0.95 : 1.7, duration: pushIn ? 0.8 : 1.4, times: [0, 0.2, 1], ease: 'easeOut' }}
            />
          ))}
        </span>
      )}
      <motion.h1
        className="jfx-text"
        aria-label={text}
        initial={false}
        animate={reduce ? undefined : pushIn ? { opacity: [1, 0.8, 1], scale: [1, 1.05, 1], textShadow: ['0 0 0px #e5091400', '0 0 60px #e50914', '0 0 0px #e5091400'] } : { opacity: [1, 0.85, 1] }}
        transition={{ delay: pushIn ? settle : Math.max(1.9, settle), duration: pushIn ? 0.32 : 0.14 }}
      >
        {chars.map((c, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0, scale: 1.4, y: -14, filter: 'blur(10px)', textShadow: '0 0 0px #e5091400' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', textShadow: glow ? '0 0 28px #e5091499' : '0 0 0px #e5091400' }}
            transition={{ delay: delay + i * stagger, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            {c === ' ' ? '\u00A0' : c}
          </motion.span>
        ))}
      </motion.h1>
    </motion.div>
  )
}
