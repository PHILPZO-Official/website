import { useEffect } from 'react'
import { BRAND } from '../config/brand'

interface SeoHeadProps {
  title: string
  description: string
  path: string
}

export function SeoHead({ title, description, path }: SeoHeadProps) {
  useEffect(() => {
    const fullTitle =
      path === '/' ? `${BRAND.name} — ${BRAND.tagline}` : `${title} | ${BRAND.name}`
    document.title = fullTitle

    const setMeta = (selector: string, content: string) => {
      const element = document.querySelector<HTMLMetaElement>(selector)
      if (element) element.setAttribute('content', content)
    }

    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', fullTitle)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[name="twitter:title"]', fullTitle)
    setMeta('meta[name="twitter:description"]', description)

    if (BRAND.siteUrl) {
      const normalizedBase = BRAND.siteUrl.replace(/\/$/, '')
      const canonicalHref = `${normalizedBase}${path}`
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      if (!link) {
        link = document.createElement('link')
        link.rel = 'canonical'
        document.head.appendChild(link)
      }
      link.href = canonicalHref
    }
  }, [title, description, path])

  return null
}
