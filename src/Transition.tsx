import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import Wordmark from './Wordmark'

/** Black overlay with the red J, shown for 0.8 s whenever the page (routeKey) changes. Never blocks input. */
export default function Transition({ routeKey }: { routeKey: string }) {
  const reduce = useReducedMotion()
  const prev = useRef(routeKey)
  const [run, setRun] = useState(0)
  const [on, setOn] = useState(false)
  useLayoutEffect(() => {
    if (prev.current === routeKey) return
    prev.current = routeKey
    if (reduce) return
    setRun((n) => n + 1)
    setOn(true)
  }, [routeKey, reduce])
  if (reduce || !on) return null
  return (
    <motion.div
      key={run}
      className="route-veil"
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: 0.8, times: [0, 0.5625, 1], ease: 'linear' }}
      onAnimationComplete={() => setOn(false)}
    >
      <Wordmark text="J" size="xl" delay={0} />
    </motion.div>
  )
}
