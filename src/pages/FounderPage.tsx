import { ArrowRight, Briefcase, Code2, ExternalLink, Globe, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FounderPortraitFrame } from '../components/FounderPortraitFrame'
import { Reveal } from '../components/MotionPrimitives'
import { SectionHeader } from '../components/SectionHeader'
import { SeoHead } from '../components/SeoHead'
import { BRAND } from '../config/brand'

export function FounderPage() {
  return (
    <>
      <SeoHead
        title={`Founder — ${BRAND.founder.name}`}
        description={`Meet ${BRAND.founder.name}, Founder of PHILPZO and B.Tech Artificial Intelligence and Data Science student at VSB College of Engineering and Technical Campus, Coimbatore, Tamil Nadu, India.`}
        path="/founder"
      />

      {/* Profile Hero */}
      <section className="border-b border-ink/10 bg-canvas bg-grid-dark py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <Reveal className="lg:col-span-5">
            <FounderPortraitFrame aspect="editorial" className="max-w-md mx-auto lg:mx-0" />
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeader
              as="h1"
              eyebrow={BRAND.founder.title}
              title={BRAND.founder.name}
              subtitle={`${BRAND.founder.education.degree} · ${BRAND.founder.education.location}`}
              accent="lime"
            />

            {/* Education Card */}
            <Reveal delay={0.08} className="mt-6 flex items-start gap-3 border border-ink/15 bg-card p-4">
              <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-brand-lime" />
              <div className="text-sm leading-relaxed">
                <p className="font-medium text-ink">
                  {BRAND.founder.education.degree} ({BRAND.founder.education.status})
                </p>
                <p className="text-ink-muted">
                  {BRAND.founder.education.institution}, {BRAND.founder.education.location}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-ink-muted">
              {BRAND.founder.introduction.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            {/* Verified External Links */}
            <Reveal delay={0.16} className="mt-8 flex flex-wrap gap-3">
              <a
                href={BRAND.founder.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 bg-brand-pink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-light transition-colors hover:bg-brand-orange"
              >
                <Briefcase className="h-4 w-4" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-85" />
              </a>
              <a
                href={BRAND.founder.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 border border-ink/20 bg-surface px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-brand-orange hover:text-brand-orange"
              >
                <Code2 className="h-4 w-4 text-brand-orange" />
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
              <a
                href={BRAND.founder.links.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 border border-ink/20 bg-surface px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-brand-lime hover:text-brand-lime"
              >
                <Globe className="h-4 w-4 text-brand-lime" />
                <span>Personal Portfolio</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Philosophy Quote Band */}
      <section className="border-b border-ink/10 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-brand-orange">
              Founder Philosophy
            </p>
            <blockquote className="mt-4 font-serif text-2xl italic leading-relaxed text-ink sm:text-4xl">
              “{BRAND.founder.philosophy}”
            </blockquote>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              — {BRAND.founder.name}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Interests & Technical Skills (Light Section) */}
      <section className="border-b border-ink-dark/10 bg-light text-ink-dark py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8 lg:px-12">
          <div>
            <SectionHeader
              theme="light"
              eyebrow="Areas of Focus"
              title="Technology & Innovation Interests."
              subtitle="Domains Sujan explores across academic study, hackathons, and collaborative software development."
              accent="pink"
            />

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {BRAND.founder.interests.map((interest, idx) => (
                <Reveal
                  key={interest}
                  delay={idx * 0.03}
                  className="flex items-center justify-between border border-ink-dark/12 bg-white px-5 py-4"
                >
                  <span className="text-sm font-medium text-ink-dark">{interest}</span>
                  <span className="font-mono text-[11px] text-brand-pink">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="border-t border-ink-dark/12 pt-16">
            <SectionHeader
              theme="light"
              eyebrow="Working Stack"
              title="Technologies & Skills in Active Practice."
              subtitle="Languages, frameworks, databases, and tools Sujan works with and continues developing."
              accent="orange"
            />

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {BRAND.founder.skillGroups.map((group, idx) => (
                <Reveal
                  key={group.label}
                  delay={idx * 0.05}
                  className="border border-ink-dark/12 bg-white p-6"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-pink">
                    {group.label}
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-ink-dark">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 bg-brand-orange" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-canvas text-ink py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-lime">
              Connect
            </p>
            <h2 className="mt-2 font-serif text-3xl text-ink">
              Interested in collaborating or discussing ideas with Sujan?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/innovation#projects"
              className="inline-flex min-h-11 items-center gap-2 border border-ink/20 bg-surface px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-ink hover:border-brand-lime hover:text-brand-lime"
            >
              <span>View Projects</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center gap-2 bg-brand-pink px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-light hover:bg-brand-orange"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
