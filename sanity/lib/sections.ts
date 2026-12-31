/**
 * Article sections keep long-form engineering writing, history writing and
 * personal essays apart. Every post belongs to exactly one.
 */
export const SECTIONS = [
  {
    value: 'engineering',
    title: 'Engineering',
    description: 'Technical deep dives, systems, tooling and how things are built.',
  },
  {
    value: 'history',
    title: 'History',
    description: 'History essays and series, like This Past Century.',
  },
  {
    value: 'personal',
    title: 'Personal',
    description: 'Essays and thoughts outside of engineering and history.',
  },
] as const

export type SectionValue = (typeof SECTIONS)[number]['value']

export function sectionTitle(value: string | null | undefined): string | null {
  return SECTIONS.find((s) => s.value === value)?.title ?? null
}
