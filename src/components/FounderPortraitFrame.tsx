import { Camera } from 'lucide-react'
import { BRAND } from '../config/brand'

interface FounderPortraitFrameProps {
  aspect?: 'portrait' | 'editorial'
  className?: string
}

/**
 * Displays the authentic founder photograph once personally uploaded and approved
 * in BRAND.founder.portraitUrl. Otherwise renders an honest, clearly labelled
 * portrait placeholder so no face is ever fabricated or substituted.
 */
export function FounderPortraitFrame({
  aspect = 'portrait',
  className = '',
}: FounderPortraitFrameProps) {
  const aspectClass = aspect === 'editorial' ? 'aspect-[4/5]' : 'aspect-[3/4]'
  const hasPortrait = Boolean(BRAND.founder.portraitUrl)

  if (hasPortrait) {
    return (
      <figure
        className={`relative overflow-hidden border border-ink/15 bg-card ${aspectClass} ${className}`}
      >
        <img
          src={BRAND.founder.portraitUrl}
          alt={BRAND.founder.portraitAlt}
          className="h-full w-full object-cover object-top"
          loading="lazy"
        />
        <figcaption className="sr-only">{BRAND.founder.portraitAlt}</figcaption>
      </figure>
    )
  }

  return (
    <div
      role="img"
      aria-label="Placeholder for official founder portrait of Sujan S."
      className={`relative overflow-hidden border border-ink/15 bg-card text-ink flex flex-col justify-between p-6 sm:p-8 ${aspectClass} ${className}`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] brand-accent-bar" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-4 border border-ink/8"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-lime">
          Founder Portrait Placeholder
        </span>
        <span className="h-2 w-2 rounded-full bg-brand-pink" aria-hidden="true" />
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center text-center px-2">
        <div className="mb-5 flex h-16 w-16 items-center justify-center border border-brand-pink/40 bg-surface text-brand-orange">
          <Camera className="h-6 w-6" strokeWidth={1.5} />
        </div>
        <p className="font-serif text-2xl text-ink tracking-tight">
          {BRAND.founder.name}
        </p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
          {BRAND.founder.title} · {BRAND.founder.location}
        </p>
        <p className="mt-4 max-w-xs text-xs leading-relaxed text-ink-muted">
          Official founder portrait will appear here once uploaded and approved. No synthetic face is generated.
        </p>
      </div>

      <div className="relative z-10 border-t border-ink/12 pt-4 text-left">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-orange">
          Awaiting Asset Upload
        </p>
        <p className="mt-1 font-mono text-[11px] text-ink/80 break-all">
          public/images/founder-portrait.jpg
        </p>
      </div>
    </div>
  )
}
