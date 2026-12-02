import { ArrowRight, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BrandLogo } from '../components/BrandMark'
import { Reveal } from '../components/MotionPrimitives'
import { SectionHeader } from '../components/SectionHeader'
import { SeoHead } from '../components/SeoHead'
import { BRAND } from '../config/brand'

const APPROACH_STEPS = [
  {
    index: '01',
    title: 'Curiosity & Questioning',
    text: 'Every initiative starts by questioning assumptions and understanding the underlying problem before choosing tools or architectures.',
  },
  {
    index: '02',
    title: 'Technical Exploration',
    text: 'Continuous learning across artificial intelligence, software engineering, and full-stack web architecture through independent builds and hackathons.',
  },
  {
    index: '03',
    title: 'Practical Problem-Solving',
    text: 'Combining creativity with disciplined engineering to transform ambitious concepts into structured digital solutions.',
  },
]

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About PHILPZO"
        description="Learn about PHILPZO—an emerging technology and innovation brand founded by Sujan S. in Coimbatore, India—and its four principles: Philosophy, Possibilities, Zeal, and Originality."
        path="/about"
      />

      {/* Page Hero */}
      <section className="border-b border-ink/10 bg-canvas bg-grid-dark py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <div className="lg:col-span-7">
            <SectionHeader
              as="h1"
              eyebrow="About PHILPZO"
              title="An Emerging Technology Brand Driven by Original Thinking."
              subtitle={BRAND.aboutSummary}
              accent="pink"
            />
            <Reveal delay={0.1} className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-ink-muted">
              <p>{BRAND.companyDescription[1]}</p>
              <p>{BRAND.companyDescription[2]}</p>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="lg:col-span-5">
            <div className="border border-ink/15 bg-logo-black p-6">
              <div className="h-[2px] w-full brand-accent-bar mb-5" aria-hidden="true" />
              <div className="flex justify-center py-3">
                <BrandLogo size="hero" />
              </div>
              <p className="mt-5 border-t border-ink/12 pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted text-center">
                {BRAND.location}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What PHILPZO Represents (Alternating Light Section) */}
      <section className="border-b border-ink-dark/10 bg-light text-ink-dark py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeader
            theme="light"
            eyebrow="Brand Meaning"
            title="Four Principles Behind PHILPZO."
            subtitle="Philosophy, Possibilities, Zeal, and Originality guide how we explore technology and build ideas."
            accent="orange"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {BRAND.pillars.map((pillar, idx) => (
              <Reveal
                key={pillar.title}
                delay={idx * 0.06}
                className="border border-ink-dark/12 bg-white p-8 sm:p-10"
              >
                <div className="flex items-baseline justify-between border-b border-ink-dark/10 pb-4">
                  <span className="font-serif text-3xl font-semibold text-ink-dark">
                    {pillar.title}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-brand-pink">
                    {pillar.letter}
                  </span>
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-brand-orange">
                  {pillar.subtitle}
                </p>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-dark-muted">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-b border-ink/10 bg-surface py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <Reveal className="border border-ink/12 border-t-2 border-t-brand-pink bg-card p-8 sm:p-10">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-brand-pink">
              Vision
            </span>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-snug text-ink">
              {BRAND.vision}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="border border-ink/12 border-t-2 border-t-brand-lime bg-card p-8 sm:p-10">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-brand-lime">
              Mission
            </span>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-snug text-ink">
              {BRAND.mission}
            </h2>
          </Reveal>
        </div>
      </section>

      {/* Philosophy, Approach & Founder Link */}
      <section className="bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Philosophy & Approach"
                title={BRAND.philosophyHeadline}
                subtitle={`Founded by ${BRAND.founder.name} (${BRAND.founder.education.degree}, ${BRAND.founder.education.institution}).`}
                accent="lime"
              />
              <Reveal delay={0.12} className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/founder"
                  className="inline-flex min-h-11 items-center gap-2 bg-brand-pink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-light hover:bg-brand-orange"
                >
                  <span>Founder Profile</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={BRAND.founder.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 border border-ink/20 bg-surface px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-ink hover:border-brand-lime hover:text-brand-lime"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={BRAND.founder.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 border border-ink/20 bg-surface px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-ink hover:border-brand-pink hover:text-brand-pink"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Reveal>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {APPROACH_STEPS.map((step, idx) => (
                <Reveal
                  key={step.index}
                  delay={idx * 0.08}
                  className="flex gap-6 border border-ink/12 bg-card p-6 sm:p-8"
                >
                  <span className="font-mono text-sm font-medium text-brand-orange">
                    {step.index}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-ink-muted">
                      {step.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
