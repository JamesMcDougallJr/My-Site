import { sanityFetch } from '../sanity.client'

export interface RentalPhoto {
  src: string
  alt: string
  width?: number
  height?: number
}

export interface Rental {
  slug: string
  name: string
  available: boolean
  availability?: string
  order?: number
  tagline?: string
  location?: string
  rent?: string
  description: string[]
  bookingUrl?: string
  details: { label: string; value: string }[]
  amenities: string[]
  terms: string[]
  photos: RentalPhoto[]
}

export const rentalsQuery = `*[_type == "rental" && defined(slug.current)] {
  "slug": slug.current,
  name,
  "available": coalesce(available, true),
  availability,
  order,
  tagline,
  location,
  rent,
  "description": coalesce(description, []),
  bookingUrl,
  "details": coalesce(details[]{label, value}, []),
  "amenities": coalesce(amenities, []),
  "terms": coalesce(terms, []),
  "photos": coalesce(photos[defined(asset)]{
    "src": asset->url,
    "alt": coalesce(alt, ""),
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height
  }, [])
}`

// Listings from Sanity, or an empty list if Sanity isn't set up or the
// request fails, so the page still shows the listings kept in the repo.
export async function getSanityRentals(): Promise<Rental[]> {
  try {
    return (await sanityFetch<Rental[]>(rentalsQuery)) ?? []
  } catch (error) {
    console.error('Failed to fetch rentals from Sanity', error)
    return []
  }
}

// Repo listings first, with any Sanity listing of the same slug replacing it.
// Sorted by `order` (missing order goes last), keeping the original order
// otherwise.
export function mergeRentals(local: Rental[], remote: Rental[]): Rental[] {
  const bySlug = new Map<string, Rental>()
  for (const rental of local) bySlug.set(rental.slug, rental)
  for (const rental of remote) bySlug.set(rental.slug, rental)
  return Array.from(bySlug.values())
    .map((rental, index) => ({ rental, index }))
    .sort(
      (a, b) =>
        (a.rental.order ?? Infinity) - (b.rental.order ?? Infinity) ||
        a.index - b.index
    )
    .map(({ rental }) => rental)
}
