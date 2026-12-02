import { BRAND } from '../config/brand'

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero'
  framed?: boolean
  className?: string
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-10',
  md: 'h-12',
  lg: 'h-20',
  hero: 'w-full max-w-md',
}

/**
 * Renders the untouched official PHILPZO brand logo image with object-fit: contain
 * and original aspect ratio preserved. Never recreates, crops, or recolours the logo.
 */
export function BrandLogo({
  size = 'md',
  framed = false,
  className = '',
}: BrandLogoProps) {
  return (
    <div
      className={`inline-flex items-center justify-center ${
        framed
          ? 'overflow-hidden border border-ink/12 bg-logo-black p-2 sm:p-3'
          : ''
      } ${className}`}
    >
      <img
        src={BRAND.logo.src}
        alt={BRAND.logo.alt}
        className={`${SIZE_CLASSES[size]} w-auto object-contain select-none`}
      />
    </div>
  )
}
