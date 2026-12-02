import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { BrandLogo } from './BrandMark'

export function PageIntroLoader() {
  const prefersReduced = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.sessionStorage.setItem('philpzo_intro_seen', '1')
      return false
    }
    return !window.sessionStorage.getItem('philpzo_intro_seen')
  })

  useEffect(() => {
    if (!visible) return
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem('philpzo_intro_seen', '1')
      setVisible(false)
    }, 850)
    return () => window.clearTimeout(timer)
  }, [visible])

  if (prefersReduced) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="philpzo-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-logo-black text-ink px-6"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <BrandLogo size="lg" />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="h-[2px] w-32 origin-left brand-accent-bar"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
