import { BRAND } from '../config/brand'

interface BrandLogoProps {
  size?: 'nav' | 'md' | 'lg' | 'hero'
  className?: string
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  nav: 'h-12 sm:h-14',
  md: 'h-14',
  lg: 'h-24',
  hero: 'w-full max-w-md',
}

/**
 * Renders the untouched official PHILPZO brand logo image with object-fit: contain
 * and original 3:2 aspect ratio preserved. Never recreates, crops, or recolours it.
 */
export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  return (
    <img
      src={BRAND.logo.src}
      alt={BRAND.logo.alt}
      className={`${SIZE_CLASSES[size]} w-auto aspect-[3/2] object-contain select-none ${className}`}
    />
  )
}
