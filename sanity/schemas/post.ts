import { defineField, defineType } from 'sanity'
import { SECTIONS, sectionTitle } from '../lib/sections'

export default defineType({
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'section',
      title: 'Section',
      description:
        'Engineering, History or Personal. Keeps technical writing, history writing and personal essays apart.',
      type: 'string',
      options: {
        list: SECTIONS.map(({ title, value }) => ({ title, value })),
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'series',
      title: 'Series',
      description: 'Optional. Group related articles, like This Past Century.',
      type: 'reference',
      to: [{ type: 'series' }],
      options: {
        filter: ({ document }) => {
          const section = (document as { section?: string } | undefined)?.section
          return section
            ? { filter: 'section == $section', params: { section } }
            : { filter: 'defined(section)' }
        },
      },
    }),
    defineField({
      name: 'seriesOrder',
      title: 'Part number in series',
      type: 'number',
      hidden: ({ document }) => !document?.series,
      validation: (Rule) => Rule.integer().min(0),
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      description: 'Optional topics, like "history", "ai", "distributed systems".',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: 'image',
      title: 'Featured Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'linkedin',
      title: 'LinkedIn version',
      description:
        'The short, punchy LinkedIn post that points to this long-form article.',
      type: 'object',
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: 'url', title: 'LinkedIn post URL', type: 'url' }),
        defineField({
          name: 'teaser',
          title: 'Teaser text',
          type: 'text',
          rows: 4,
        }),
      ],
    }),
    defineField({
      name: 'originalUrl',
      title: 'Originally published at',
      description:
        'For imported articles: where this first appeared (for example LinkedIn). Leave empty for articles written here.',
      type: 'url',
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
            { title: 'H4', value: 'h4' },
            { title: 'Quote', value: 'blockquote' },
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
              { title: 'Code', value: 'code' },
            ],
            annotations: [
              {
                title: 'URL',
                name: 'link',
                type: 'object',
                fields: [
                  {
                    title: 'URL',
                    name: 'href',
                    type: 'url',
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'image',
          options: { hotspot: true },
        },
        {
          type: 'code',
          title: 'Code Block',
          options: {
            languageAlternatives: [
              { title: 'JavaScript', value: 'javascript' },
              { title: 'TypeScript', value: 'typescript' },
              { title: 'HTML', value: 'html' },
              { title: 'CSS', value: 'css' },
              { title: 'JSON', value: 'json' },
              { title: 'Bash', value: 'bash' },
              { title: 'Python', value: 'python' },
            ],
          },
        },
      ],
    }),
  ],
  orderings: [
    {
      title: 'Published, newest first',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
      section: 'section',
      series: 'series.title',
    },
    prepare({ title, media, section, series }) {
      const parts = [sectionTitle(section) ?? 'No section', series].filter(Boolean)
      return { title, media, subtitle: parts.join(' · ') }
    },
  },
})
