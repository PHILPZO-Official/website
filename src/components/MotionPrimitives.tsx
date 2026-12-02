import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { type ReactNode, useRef } from 'react'

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = '',
}: RevealProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.7, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface ParallaxFrameProps {
  children: ReactNode
  className?: string
  offset?: number
}

export function ParallaxFrame({
  children,
  className = '',
  offset = 28,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset])

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {prefersReduced ? (
        <div>{children}</div>
      ) : (
        <motion.div style={{ y }} className="will-change-transform">
          {children}
        </motion.div>
      )}
    </div>
  )
}

interface PageTransitionProps {
  children: ReactNode
}

export function PageTransition({ children }: PageTransitionProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <>{children}</>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.42, ease: ARCHITECTURAL_EASE }}
    >
      {children}
    </motion.div>
  )
}
