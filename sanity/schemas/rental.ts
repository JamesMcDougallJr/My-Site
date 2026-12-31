import { defineArrayMember, defineField, defineType } from 'sanity'

// A rental listing shown on /rental. Listings marked as not available are
// tucked into a collapsed "No longer available" section on the page.
export default defineType({
  name: 'rental',
  title: 'Rental Listing',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description:
        'Use the same slug as a listing in app/rental/listings.ts to replace it.',
      options: { source: 'name', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'available',
      title: 'Available',
      type: 'boolean',
      description: 'Turn off to move this listing into the collapsed section.',
      initialValue: true,
    }),
    defineField({
      name: 'availability',
      title: 'Availability note',
      type: 'string',
      description: 'e.g. "Available March 1, 2027" or "Leased"',
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Lower numbers show first.',
    }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
    defineField({ name: 'location', title: 'Location', type: 'string' }),
    defineField({ name: 'rent', title: 'Rent', type: 'string' }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [defineArrayMember({ type: 'text', rows: 4 })],
    }),
    defineField({
      name: 'bookingUrl',
      title: 'Tour or listing link',
      type: 'url',
    }),
    defineField({
      name: 'details',
      title: 'Details',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'label', type: 'string' }),
            defineField({ name: 'value', type: 'string' }),
          ],
          preview: { select: { title: 'label', subtitle: 'value' } },
        }),
      ],
    }),
    defineField({
      name: 'amenities',
      title: 'Amenities',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'terms',
      title: 'Lease terms',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'photos',
      title: 'Photos',
      description: 'The first photo is the main one.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt text',
              type: 'string',
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'location',
      available: 'available',
      media: 'photos.0',
    },
    prepare({ title, subtitle, available, media }) {
      return {
        title,
        subtitle: `${available === false ? 'Not available · ' : ''}${subtitle ?? ''}`,
        media,
      }
    },
  },
})
