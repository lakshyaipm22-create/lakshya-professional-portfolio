import { motion, useReducedMotion } from 'motion/react'

const RIBBON_H = [46, 72, 58, 90, 64, 82, 52, 76, 60]

type Props = {
  text: string
  size?: 'xl' | 'lg'
  stagger?: number
  delay?: number
  glow?: boolean
  /** Camera push-in exit (scale up and fade) starting at 2.4 s. Used by the Gate intro. */
  pushIn?: boolean
  className?: string
}

/** Netflix-style red wordmark: per-letter expo-out reveal, glow, one restrained flicker, ribbons, optional push-in. */
export default function Wordmark({ text, size = 'xl', stagger = 0.11, delay = 0.2, glow = true, pushIn = false, className = '' }: Props) {
  const reduce = useReducedMotion()
  const chars = text.split('')
  const settle = delay + (chars.length - 1) * stagger + 0.55
  const ribbons = chars.length > 1
  return (
    <motion.div
      className={`jfx jfx-${size} ${className}`.trim()}
      initial={false}
      animate={pushIn && !reduce ? { scale: [1, 1.9], opacity: [1, 0] } : undefined}
      transition={{ duration: 0.7, delay: 2.4, ease: [0.55, 0, 1, 0.45] }}
    >
      {ribbons && (
        <span className="jfx-ribbons" aria-hidden="true">
          {RIBBON_H.map((h, i) => (
            <motion.i
              key={i}
              style={{ height: `${h}%` }}
              initial={reduce ? false : { opacity: 0, scaleX: 1 }}
              animate={reduce ? undefined : { opacity: [0, 0.7, 0.7], scaleX: [1, 1, 3] }}
              transition={{ delay: 1.7, duration: 1.4, times: [0, 0.2, 1], ease: 'easeOut' }}
            />
          ))}
        </span>
      )}
      <motion.h1
        className="jfx-text"
        aria-label={text}
        initial={false}
        animate={reduce ? undefined : { opacity: [1, 0.85, 1] }}
        transition={{ delay: Math.max(1.9, settle), duration: 0.14 }}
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
