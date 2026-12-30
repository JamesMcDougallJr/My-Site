import Image from 'next/image'

// Details and photos come from the Zumper listing.
const property = {
  name: 'Liberty Wells Bungalow',
  tagline: '2 bed · 2 bath house',
  location: 'Central City–Liberty Wells, Salt Lake City',
  rent: '$2,495/month',
  availability: 'Rented through 2027',
  description: [
    'A classic brick-and-stucco bungalow in Central City–Liberty Wells, a few minutes from downtown Salt Lake City. Inside you’ll find hardwood floors, a living room built around a stone fireplace with built-in shelving, and a kitchen with granite counters.',
    'Out back is a fenced yard with a large deck and pergola. Solar panels, in-home laundry, and air conditioning keep it comfortable year-round, and the State St / Hampton Ave bus stop is just around the corner.',
  ],
  details: [
    { label: 'Bedrooms', value: '2' },
    { label: 'Baths', value: '2' },
    { label: 'Sq ft', value: '1,263' },
  ],
  amenities: [
    'Solar panels',
    'In-home washer & dryer',
    'Air conditioning',
    'Fenced backyard',
    'Deck with pergola',
    'Assigned parking',
  ],
  terms: [
    '12-month lease standard (12–24 months preferred)',
    '$2,500 security deposit',
    'Renters insurance required',
    'Pets considered case by case: $500 refundable deposit, $25/month per pet',
  ],
  photos: [
    {
      src: '/rental/photo-1.jpg',
      alt: 'Front of the bungalow with a covered brick porch',
    },
    {
      src: '/rental/photo-5.jpg',
      alt: 'Living room with a stone fireplace and built-in shelves',
    },
    {
      src: '/rental/photo-6.jpg',
      alt: 'Back deck with pergola and fenced yard',
    },
    { src: '/rental/photo-3.jpg', alt: 'Kitchen with granite counters' },
    { src: '/rental/photo-2.jpg', alt: 'Bedroom with a ceiling fan' },
    { src: '/rental/photo-4.jpg', alt: 'Bathroom with a tiled walk-in shower' },
  ],
}

export const metadata = {
  title: property.name,
  description: `${property.tagline} in ${property.location}. ${property.availability}.`,
}

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg p-6 shadow-sm">
      <h2 className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-500 mb-3">
        {title}
      </h2>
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

export default function Page() {
  const [heroPhoto, ...morePhotos] = property.photos

  return (
    <section>
      <h1 className="font-semibold text-3xl mb-2 tracking-tighter bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
        {property.name}
      </h1>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
        {property.location}
      </p>

      {heroPhoto && (
        <Image
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          width={1280}
          height={960}
          className="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 mb-8"
          priority
        />
      )}

      <div className="mb-8 p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50">
        <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {property.availability}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {property.details
            .map(({ label, value }) => `${value} ${label.toLowerCase()}`)
            .join(' · ')}
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">
          {property.rent}
        </p>
      </div>

      <div className="text-slate-600 dark:text-slate-400 mb-8 max-w-2xl space-y-4">
        {property.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 mb-10">
        <ListCard title="Amenities" items={property.amenities} />
        <ListCard title="Lease Terms" items={property.terms} />
      </div>

      {morePhotos.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 mb-10">
          {morePhotos.map((photo) => (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={640}
              height={480}
              className="w-full aspect-[4/3] object-cover rounded-lg border border-slate-200 dark:border-slate-700"
            />
          ))}
        </div>
      )}
    </section>
  )
}
