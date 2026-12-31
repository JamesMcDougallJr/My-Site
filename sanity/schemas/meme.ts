import { defineField, defineType } from 'sanity'

// One fun AI creation (a meme, image or short clip) shown on the /slop wall.
// Kept apart from articles: it has its own type and its own Studio list.
export default defineType({
  name: 'meme',
  title: 'AI Meme',
  type: 'document',
  fields: [
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
      validation: (Rule) => Rule.required().max(160),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      description: 'An image or GIF. Use Video instead for a clip.',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          description: 'What the image shows, for screen readers.',
        }),
      ],
    }),
    defineField({
      name: 'video',
      title: 'Video',
      description: 'A short clip (MP4 or WebM). Plays muted on a loop.',
      type: 'file',
      options: { accept: 'video/mp4,video/webm' },
    }),
    defineField({
      name: 'tool',
      title: 'AI tool',
      type: 'string',
      description:
        'What made it, e.g. ChatGPT, Midjourney, Sora, Gemini or Claude. The wall builds its filter buttons from these, so spell each tool the same way every time.',
    }),
    defineField({
      name: 'prompt',
      title: 'Prompt',
      type: 'text',
      rows: 3,
      description: 'Optional. Shown when someone opens the meme.',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Posted',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'hidden',
      title: 'Hide from the wall',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  validation: (Rule) =>
    Rule.custom((doc) =>
      doc?.image || doc?.video ? true : 'Add an image or a video.'
    ),
  orderings: [
    {
      title: 'Newest first',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'caption',
      tool: 'tool',
      hidden: 'hidden',
      media: 'image',
    },
    prepare({ title, tool, hidden, media }) {
      return {
        title,
        subtitle: `${hidden ? 'Hidden · ' : ''}${tool ?? 'No tool set'}`,
        media,
      }
    },
  },
})
