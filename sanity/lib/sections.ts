/**
 * Article sections keep long-form engineering writing apart from personal
 * writing (history, essays, life). Every post belongs to exactly one.
 */
export const SECTIONS = [
  {
    value: 'engineering',
    title: 'Engineering',
    description: 'Technical deep dives, systems, tooling and how things are built.',
  },
  {
    value: 'personal',
    title: 'Personal',
    description: 'History, essays and thoughts outside of engineering.',
  },
] as const

export type SectionValue = (typeof SECTIONS)[number]['value']

export function sectionTitle(value: string | null | undefined): string | null {
  return SECTIONS.find((s) => s.value === value)?.title ?? null
}
