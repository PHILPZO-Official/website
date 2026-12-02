import { Reveal } from './MotionPrimitives'

interface SectionHeaderProps {
  eyebrow: string
  title: string
  subtitle?: string
  theme?: 'dark' | 'light'
  align?: 'left' | 'center'
  accent?: 'pink' | 'orange' | 'lime'
  as?: 'h1' | 'h2'
  className?: string
}

const ACCENT_LINE = {
  pink: 'bg-brand-pink',
  orange: 'bg-brand-orange',
  lime: 'bg-brand-lime',
} as const

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  theme = 'dark',
  align = 'left',
  accent = 'pink',
  as = 'h2',
  className = '',
}: SectionHeaderProps) {
  const isLight = theme === 'light'
  const alignClass =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start'
  const HeadingTag = as

  return (
    <Reveal className={`flex flex-col max-w-3xl ${alignClass} ${className}`}>
      <div className="inline-flex items-center gap-3 mb-4">
        <span className={`h-[2px] w-8 ${ACCENT_LINE[accent]}`} aria-hidden="true" />
        <span
          className={`font-mono text-xs uppercase tracking-[0.22em] ${
            isLight ? 'text-brand-pink' : 'text-brand-lime'
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <HeadingTag
        className={`font-serif font-medium leading-[1.08] ${
          as === 'h1'
            ? 'text-[2.25rem] sm:text-5xl lg:text-[3.5rem]'
            : 'text-3xl sm:text-4xl lg:text-5xl'
        } ${isLight ? 'text-ink-dark' : 'text-ink'}`}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed max-w-2xl ${
            isLight ? 'text-ink-dark-muted' : 'text-ink-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
