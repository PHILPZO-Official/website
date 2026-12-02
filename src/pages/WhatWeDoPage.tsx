import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/MotionPrimitives'
import { SectionHeader } from '../components/SectionHeader'
import { SeoHead } from '../components/SeoHead'
import { TECHNOLOGY_SOLUTIONS } from '../data/services'

export function WhatWeDoPage() {
  return (
    <>
      <SeoHead
        title="Solutions — What We Do"
        description="Explore PHILPZO's technology solutions across Artificial Intelligence & Machine Learning, Generative AI & Agentic AI, Custom Software, Web Applications, Backend APIs, Data-Driven Solutions, Intelligent Automation, and Digital Product Innovation."
        path="/what-we-do"
      />

      {/* Hero */}
      <section className="border-b border-ink/10 bg-canvas bg-grid-dark py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeader
            as="h1"
            eyebrow="Technology Solutions · What We Do"
            title="Focused Technology Capabilities Built Around Real Problems."
            subtitle="PHILPZO explores eight interconnected technical disciplines—combining curiosity, structured software engineering, and practical problem-solving."
            accent="orange"
          />
        </div>
      </section>

      {/* Eight Solutions Grid */}
      <section className="border-b border-ink-dark/10 bg-light text-ink-dark py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TECHNOLOGY_SOLUTIONS.map((sol, idx) => (
              <Reveal key={sol.id} delay={idx * 0.04}>
                <article className="flex h-full flex-col justify-between border border-ink-dark/12 bg-white p-7 sm:p-9 transition-colors duration-300 hover:border-brand-pink/50">
                  <div>
                    <div className="flex items-center justify-between border-b border-ink-dark/10 pb-4">
                      <span className="font-mono text-xs font-medium text-brand-pink">
                        {sol.index}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-orange">
                        {sol.tag}
                      </span>
                    </div>
                    <h2 className="mt-5 font-serif text-2xl sm:text-3xl font-semibold text-ink-dark">
                      {sol.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-dark-muted">
                      {sol.description}
                    </p>
                  </div>
                  <p className="mt-6 border-t border-ink-dark/10 pt-4 font-mono text-xs text-ink-dark/80">
                    {sol.focusNote}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-surface text-ink py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-lime">
              Next Step
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium sm:text-4xl">
              Interested in exploring an idea or prototype together?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/innovation#projects"
              className="inline-flex min-h-12 items-center gap-2 border border-ink/20 bg-card px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-ink hover:border-brand-lime hover:text-brand-lime"
            >
              <span>View Projects</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-12 shrink-0 items-center gap-3 bg-brand-pink px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-light hover:bg-brand-orange"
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
