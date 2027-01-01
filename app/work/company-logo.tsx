import Image from 'next/image'

export interface CompanyLogoData {
  src: string
  alt: string
  /** Tile color behind the logo. Defaults to white so brand colors read the same in both themes. */
  background?: string
  /** Leave a margin around the logo instead of filling the tile edge to edge. */
  padding?: boolean
  /** The source is a wide lockup: show only its left edge, where the symbol sits. */
  cropLeft?: boolean
}

const sizes = {
  sm: { box: 'h-8 w-8', px: 32 },
  md: { box: 'h-11 w-11', px: 44 },
} as const

function initials(company: string): string {
  return company
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('')
}

/**
 * A small square tile with a company's logo. Falls back to the company's
 * initials when no logo is set. Hidden in print so the printed resume stays
 * plain text.
 */
export function CompanyLogo({
  company,
  logo,
  size = 'md',
}: {
  company: string
  logo?: CompanyLogoData
  size?: keyof typeof sizes
}): JSX.Element {
  const { box, px } = sizes[size]
  const tile = `${box} flex-shrink-0 overflow-hidden rounded-lg ring-1 ring-slate-200 dark:ring-slate-700 print:hidden`

  if (!logo) {
    return (
      <span
        aria-hidden="true"
        className={`${tile} flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300`}
      >
        {initials(company)}
      </span>
    )
  }

  const inner = logo.padding ? Math.round(px * 0.64) : px

  return (
    <span
      className={`${tile} flex items-center justify-center`}
      style={{ backgroundColor: logo.background ?? '#ffffff' }}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={inner}
        height={inner}
        unoptimized
        className={
          logo.cropLeft ? 'object-cover object-left' : 'object-contain'
        }
        style={{ width: inner, height: inner }}
      />
    </span>
  )
}
