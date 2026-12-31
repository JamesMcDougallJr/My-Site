import Image from 'next/image'
import {
  getSanityRentals,
  mergeRentals,
  type Rental,
} from '../../sanity/lib/rentals'
import career from '../work/career.json'
import { localRentals } from './listings'
import { pageMetadata } from '@/app/lib/seo'

function inquiryHref(rental: Rental) {
  const subject = encodeURIComponent(`Rental inquiry: ${rental.name}`)
  return `mailto:${career.contact.email}?subject=${subject}`
}

// Pick up listing changes made in Sanity Studio without a redeploy.
export const revalidate = 300

export const metadata = pageMetadata({
  title: 'Rentals',
  description: 'Homes for rent in the Salt Lake City area.',
  path: '/rental',
})

function CtaButton({
  href,
  label,
  external = true,
}: {
  href: string
  label: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="inline-block px-6 py-3 bg-primary-color hover:bg-blue-600 dark:hover:bg-blue-500 text-white rounded-lg transition-colors duration-200 font-medium shadow-md hover:shadow-lg text-center"
    >
      {label}
    </a>
  )
}

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg p-6 shadow-sm">
      <h3 className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-500 mb-3">
        {title}
      </h3>
      <ul className="space-y-1">
        {items.map((item) => (
          <li
            key={item}
            className="text-sm text-slate-600 dark:text-slate-400 flex items-center"
          >
            <span className="w-1.5 h-1.5 bg-primary-color rounded-full mr-2 flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function detailsLine(rental: Rental) {
  return rental.details
    .map(({ label, value }) => `${value} ${label.toLowerCase()}`)
    .join(' · ')
}

// Description, amenities, lease terms and extra photos. `skipHero` leaves out
// the first photo when the caller already shows it.
function ListingBody({
  rental,
  skipHero,
}: {
  rental: Rental
  skipHero: boolean
}) {
  const photos = skipHero ? rental.photos.slice(1) : rental.photos

  return (
    <>
      {rental.description.length > 0 && (
        <div className="text-slate-600 dark:text-slate-400 mb-8 max-w-2xl space-y-4">
          {rental.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}

      {(rental.amenities.length > 0 || rental.terms.length > 0) && (
        <div className="grid gap-6 md:grid-cols-2 mb-10">
          {rental.amenities.length > 0 && (
            <ListCard title="Amenities" items={rental.amenities} />
          )}
          {rental.terms.length > 0 && (
            <ListCard title="Lease Terms" items={rental.terms} />
          )}
        </div>
      )}

      {photos.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 mb-10">
          {photos.map((photo) => (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={640}
              height={480}
              sizes="(max-width: 640px) 100vw, 336px"
              className="w-full aspect-[4/3] object-cover rounded-lg border border-slate-200 dark:border-slate-700"
            />
          ))}
        </div>
      )}
    </>
  )
}

function Listing({ rental, priority }: { rental: Rental; priority: boolean }) {
  const heroPhoto = rental.photos[0]

  return (
    <article id={rental.slug} className="scroll-mt-8">
      <h2 className="font-semibold text-2xl mb-1 tracking-tight text-slate-900 dark:text-slate-100">
        {rental.name}
      </h2>
      {rental.location && (
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
          {rental.location}
        </p>
      )}

      {heroPhoto && (
        <Image
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          width={heroPhoto.width ?? 1280}
          height={heroPhoto.height ?? 960}
          sizes="(max-width: 768px) 100vw, 672px"
          className="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 mb-8"
          priority={priority}
        />
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50">
        <div>
          {rental.rent && (
            <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {rental.rent}
            </p>
          )}
          {rental.details.length > 0 && (
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {detailsLine(rental)}
            </p>
          )}
          {rental.availability && (
            <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">
              {rental.availability}
            </p>
          )}
        </div>
        {rental.bookingUrl && (
          <CtaButton href={rental.bookingUrl} label="Schedule a Tour" />
        )}
      </div>

      <ListingBody rental={rental} skipHero />

      {rental.bookingUrl && (
        <div className="text-center py-8 border-t border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-3">
            Interested?
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm">
            Tours are 30 minutes and booked in advance.
          </p>
          <CtaButton href={rental.bookingUrl} label="Schedule a Tour" />
        </div>
      )}
    </article>
  )
}

// A leased listing: a short card with a way to ask about future
// availability, and the full details one click away.
function LeasedListing({ rental }: { rental: Rental }) {
  const photo = rental.photos[0]
  const summary = [
    rental.rent,
    rental.details.length > 0 && detailsLine(rental),
  ]
    .filter(Boolean)
    .join(' · ')

  return (
    <li
      id={rental.slug}
      className="scroll-mt-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50"
    >
      <div className="flex flex-col sm:flex-row gap-4 sm:items-center p-4">
        {photo && (
          <Image
            src={photo.src}
            alt={photo.alt}
            width={240}
            height={180}
            className="w-full sm:w-32 aspect-[4/3] object-cover rounded-md flex-shrink-0"
          />
        )}
        <div className="min-w-0 flex-1">
          <p className="font-medium text-slate-900 dark:text-slate-100">
            {rental.name}
          </p>
          {rental.location && (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {rental.location}
            </p>
          )}
          {summary && (
            <p className="text-sm text-slate-500 dark:text-slate-500">
              {summary}
            </p>
          )}
          <p className="text-xs uppercase tracking-wider text-slate-500 mt-1">
            {rental.availability || 'Currently leased'}
          </p>
        </div>
        <CtaButton
          href={inquiryHref(rental)}
          label="Ask about availability"
          external={false}
        />
      </div>
      <details className="group border-t border-slate-200 dark:border-slate-700">
        <summary className="cursor-pointer list-none flex items-center justify-between px-4 py-3 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100">
          <span>See photos and details</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-open:rotate-180"
          >
            ▾
          </span>
        </summary>
        <div className="px-4 pt-2">
          <ListingBody rental={rental} skipHero />
        </div>
      </details>
    </li>
  )
}

export default async function Page() {
  const rentals = mergeRentals(localRentals, await getSanityRentals())
  const available = rentals.filter((rental) => rental.available)
  const leased = rentals.filter((rental) => !rental.available)

  return (
    <section>
      <h1 className="font-semibold text-3xl mb-2 tracking-tighter bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
        Rentals
      </h1>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">
        {available.length > 0
          ? `${available.length} ${available.length === 1 ? 'home' : 'homes'} available in the Salt Lake City area.`
          : leased.length > 0
            ? 'Nothing is open right now. You can still ask about the homes below for when they come up again.'
            : 'Nothing is available right now. Check back soon.'}
      </p>

      {available.length > 1 && (
        <nav
          aria-label="Available rentals"
          className="flex flex-wrap gap-2 mb-10"
        >
          {available.map((rental) => (
            <a
              key={rental.slug}
              href={`#${rental.slug}`}
              className="text-sm px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary-color hover:text-primary-color transition-colors"
            >
              {rental.name}
            </a>
          ))}
        </nav>
      )}

      <div className="space-y-16">
        {available.map((rental, index) => (
          <Listing key={rental.slug} rental={rental} priority={index === 0} />
        ))}
      </div>

      {leased.length > 0 && (
        // Open by default when nothing is available, so leased homes stay
        // easy to find and ask about.
        <details
          className="group/leased mt-12 border-t border-slate-200 dark:border-slate-700 pt-6"
          open={available.length === 0}
        >
          <summary className="cursor-pointer list-none flex items-center justify-between text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100">
            <span>Currently leased ({leased.length})</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-open/leased:rotate-180"
            >
              ▾
            </span>
          </summary>
          <ul className="mt-4 space-y-3">
            {leased.map((rental) => (
              <LeasedListing key={rental.slug} rental={rental} />
            ))}
          </ul>
        </details>
      )}
    </section>
  )
}
