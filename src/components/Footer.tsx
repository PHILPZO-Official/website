import { ArrowUpRight, Mail } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BRAND } from '../config/brand'
import { BrandLogo } from './BrandMark'

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Innovations', to: '/innovation' },
  { label: 'Solutions', to: '/what-we-do' },
  { label: 'Projects', to: '/innovation#projects' },
  { label: 'About', to: '/about' },
  { label: 'Founder', to: '/founder' },
  { label: 'Contact', to: '/contact' },
]

export function Footer() {
  const [currentYear] = useState(() => new Date().getFullYear())

  return (
    <footer className="border-t border-ink/12 bg-logo-black text-ink">
      <div className="h-[2px] w-full brand-accent-bar" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Official Logo & Brand Summary */}
          <div className="lg:col-span-5">
            <Link to="/" aria-label="PHILPZO Home" className="inline-block">
              <BrandLogo size="lg" />
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-muted">
              {BRAND.companyDescription[0]}
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-brand-lime">
              {BRAND.location}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-brand-pink">
              Navigation
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-y-3 gap-x-6 lg:grid-cols-1">
              {FOOTER_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-8 items-center text-sm text-ink/80 transition-colors hover:text-brand-lime"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Links & Contact */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-brand-orange">
              Connect
            </p>
            <div className="mt-5 space-y-3 text-sm">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex min-h-9 items-center gap-2.5 text-ink/90 transition-colors hover:text-brand-lime"
              >
                <Mail className="h-4 w-4 text-brand-pink" />
                <span>{BRAND.email}</span>
              </a>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={BRAND.founder.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 border border-ink/18 px-3.5 py-2 text-xs uppercase tracking-[0.14em] text-ink/85 transition-colors hover:border-brand-pink hover:text-brand-pink"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={BRAND.founder.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 border border-ink/18 px-3.5 py-2 text-xs uppercase tracking-[0.14em] text-ink/85 transition-colors hover:border-brand-orange hover:text-brand-orange"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={BRAND.founder.links.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 border border-ink/18 px-3.5 py-2 text-xs uppercase tracking-[0.14em] text-ink/85 transition-colors hover:border-brand-lime hover:text-brand-lime"
                >
                  <span>Founder Portfolio</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink/12 pt-8 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {BRAND.name}. All rights reserved.</p>
          <p className="font-mono tracking-[0.14em] uppercase text-ink-muted/80">
            Philosophy · Possibilities · Zeal · Originality
          </p>
        </div>
      </div>
    </footer>
  )
}
