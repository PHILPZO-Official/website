import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SeoHead } from '../components/SeoHead'

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The page you requested could not be found on PHILPZO."
        path="/404"
      />
      <section className="flex min-h-[70vh] items-center justify-center bg-canvas px-5 py-24 text-center">
        <div className="max-w-lg">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-brand-pink">
            404 · Uncharted Territory
          </p>
          <h1 className="mt-4 font-serif text-5xl font-medium text-ink">
            Page Not Found
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-muted">
            The route you followed does not exist. Return to the main site to
            continue exploring PHILPZO.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex min-h-11 items-center gap-2 bg-brand-pink px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-light hover:bg-brand-orange"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </>
  )
}
