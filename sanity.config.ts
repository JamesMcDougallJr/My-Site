import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { codeInput } from '@sanity/code-input'
import { schemaTypes } from './sanity/schemas'
import { structure } from './sanity/studio-structure'
import { SECTIONS } from './sanity/lib/sections'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? ''
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'

export default defineConfig({
  name: 'jamesmcdougalljr-blog',
  title: 'James McDougall Blog',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [structureTool({ structure }), codeInput()],
  schema: {
    types: schemaTypes,
    templates: (prev) => [
      ...prev,
      ...SECTIONS.map(({ value, title }) => ({
        id: `post-${value}`,
        title: `${title} article`,
        schemaType: 'post',
        value: { section: value },
      })),
    ],
  },
})
