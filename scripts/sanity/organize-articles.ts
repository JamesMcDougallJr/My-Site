/**
 * One-time setup for the Engineering / History / Personal split.
 *
 * Dry run (prints what it would change, changes nothing):
 *   npx sanity exec scripts/sanity/organize-articles.ts --with-user-token
 *
 * Apply:
 *   npx sanity exec scripts/sanity/organize-articles.ts --with-user-token -- --apply
 *
 * It creates the "This Past Century" series, gives the existing articles a
 * section, and lists every article (published or draft) still missing one.
 */
import { getCliClient } from 'sanity/cli'
import type { SectionValue } from '../../sanity/lib/sections'

const apply = process.argv.includes('--apply')
const client = getCliClient({ apiVersion: '2024-01-01' })

const SERIES_ID = 'series-this-past-century'

const assignments: Record<
  string,
  { section: SectionValue; series?: string; seriesOrder?: number }
> = {
  'this-past-century-intro': { section: 'history', series: SERIES_ID, seriesOrder: 0 },
  'this-past-century-theses': { section: 'history', series: SERIES_ID, seriesOrder: 1 },
  'getting-started-with-sanity-cms': { section: 'engineering' },
}

interface PostRow {
  _id: string
  title?: string
  slug?: string
  section?: string
}

async function main(): Promise<void> {
  // Includes drafts ("drafts." ids) because the CLI token can read them.
  const posts = await client.fetch<PostRow[]>(
    `*[_type == "post"]{ _id, title, "slug": slug.current, section } | order(_id asc)`,
    {},
    { perspective: 'raw' }
  )

  console.log(`Found ${posts.length} post document(s), drafts included:`)
  for (const p of posts) {
    const draft = p._id.startsWith('drafts.') ? ' [DRAFT]' : ''
    console.log(`  - ${p.title ?? '(untitled)'} (${p.slug ?? 'no slug'})${draft} section=${p.section ?? 'none'}`)
  }

  const tx = client.transaction()
  tx.createIfNotExists({
    _id: SERIES_ID,
    _type: 'series',
    title: 'This Past Century',
    slug: { _type: 'slug', current: 'this-past-century' },
    section: 'history',
    description:
      'A series on the last 100 to 150 years, through the lens of the inventions that shaped it.',
  })

  let changes = 0
  for (const p of posts) {
    const target = p.slug ? assignments[p.slug] : undefined
    if (!target) continue
    const set: Record<string, unknown> = { section: target.section }
    if (target.series) {
      set.series = { _type: 'reference', _ref: target.series }
      set.seriesOrder = target.seriesOrder
    }
    console.log(`  would set ${p._id}: ${JSON.stringify(set)}`)
    tx.patch(p._id, (patch) => patch.set(set))
    changes++
  }

  const missing = posts.filter((p) => !p.section && !(p.slug && assignments[p.slug]))
  if (missing.length > 0) {
    console.log('\nStill needs a section after this (set it in Studio):')
    for (const p of missing) console.log(`  - ${p.title ?? p._id}`)
  }

  if (!apply) {
    console.log(`\nDry run: ${changes} article(s) and 1 series would change. Re-run with -- --apply.`)
    return
  }
  await tx.commit()
  console.log(`\nDone: updated ${changes} article(s) and created the series if needed.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
