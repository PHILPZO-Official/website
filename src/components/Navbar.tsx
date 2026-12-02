import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BrandLogo } from './BrandMark'

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Innovations', to: '/innovation' },
  { label: 'Solutions', to: '/what-we-do' },
  { label: 'Projects', to: '/innovation#projects' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [openForPath, setOpenForPath] = useState<string | null>(null)
  const location = useLocation()
  const prefersReduced = useReducedMotion()
  const currentKey = `${location.pathname}${location.hash}`
  const mobileOpen = openForPath === currentKey

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenForPath(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const isNavItemActive = (to: string) => {
    if (to === '/') return location.pathname === '/'
    if (to === '/innovation#projects') {
      return location.pathname === '/innovation' && location.hash === '#projects'
    }
    if (to === '/innovation') {
      return location.pathname === '/innovation' && location.hash !== '#projects'
    }
    return location.pathname === to
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-ink/12 bg-canvas/95 backdrop-blur-md'
          : 'border-b border-ink/8 bg-canvas/88 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="inline-flex shrink-0 items-center focus-visible:outline-brand-pink"
          aria-label="PHILPZO Home"
        >
          <BrandLogo size="sm" className="bg-logo-black px-2 py-1 border border-ink/10" />
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item.to)
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-2 text-xs font-medium uppercase tracking-[0.15em] transition-colors ${
                  active ? 'text-ink font-semibold' : 'text-ink-muted hover:text-ink'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'nav-underline'}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] brand-accent-bar"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 border border-brand-pink/80 bg-brand-pink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-light transition-colors hover:bg-brand-orange hover:border-brand-orange"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() =>
            setOpenForPath((prev) => (prev === currentKey ? null : currentKey))
          }
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center border border-ink/20 text-ink lg:hidden hover:border-brand-pink hover:text-brand-pink"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink/12 bg-surface lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col px-5 py-6 sm:px-8">
              {NAV_ITEMS.map((item) => {
                const active = isNavItemActive(item.to)
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpenForPath(null)}
                    className={`flex min-h-12 items-center justify-between border-b border-ink/10 py-3 text-sm font-medium uppercase tracking-[0.16em] ${
                      active ? 'text-brand-lime font-semibold' : 'text-ink/85'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-brand-pink" />
                  </Link>
                )
              })}
              <Link
                to="/contact"
                onClick={() => setOpenForPath(null)}
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 bg-brand-pink px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-light hover:bg-brand-orange"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
