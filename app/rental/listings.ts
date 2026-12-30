import type { Rental } from '../../sanity/lib/rentals'

// Listings kept in the repo. Listings can also be added in Sanity Studio
// (/studio → Rental Listing); a Sanity listing with the same slug replaces
// the one here. Set `available: false` to move a listing into the collapsed
// "No longer available" section.
export const localRentals: Rental[] = [
  {
    // Details and photos come from the Zumper listing; the CTA links to Zillow.
    slug: 'liberty-wells-bungalow',
    name: 'Liberty Wells Bungalow',
    available: true,
    tagline: '2 bed · 2 bath house for rent',
    location: 'Central City–Liberty Wells, Salt Lake City',
    rent: '$2,495/month',
    availability: 'Available December 16, 2026',
    description: [
      'A classic brick-and-stucco bungalow in Central City–Liberty Wells, a few minutes from downtown Salt Lake City. Inside you’ll find hardwood floors, a living room built around a stone fireplace with built-in shelving, and a kitchen with granite counters.',
      'Out back is a fenced yard with a large deck and pergola. Solar panels, in-home laundry, and air conditioning keep it comfortable year-round, and the State St / Hampton Ave bus stop is just around the corner.',
    ],
    bookingUrl:
      'https://www.zillow.com/homedetails/151-E-Hampton-Ave-S-Salt-Lake-City-UT-84111/2071443884_zpid/?view=public',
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
      {
        src: '/rental/photo-4.jpg',
        alt: 'Bathroom with a tiled walk-in shower',
      },
    ],
  },
]
