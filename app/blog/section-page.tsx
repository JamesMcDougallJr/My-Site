import Link from 'next/link'
import { PostList } from 'app/components/posts'
import { sanityFetch } from '@/sanity/sanity.client'
import { postsBySectionQuery } from '@/sanity/lib/queries'
import { SECTIONS, type SectionValue } from '@/sanity/lib/sections'
import type { PostListItem } from '@/sanity/lib/types'
import { pageMetadata } from '@/app/lib/seo'
import type { Metadata } from 'next'

const intros: Record<SectionValue, string> = {
  engineering:
    'Long-form engineering articles by James McDougall: how systems are built, the tools behind them, and lessons from shipping AI and software.',
  history:
    'History essays by James McDougall, including the This Past Century series on the people and ideas that shaped the last hundred years.',
  personal:
    'Personal essays by James McDougall on life, work and the things in between.',
}

function section(value: SectionValue) {
  const found = SECTIONS.find((s) => s.value === value)
  if (!found) throw new Error(`Unknown section ${value}`)
  return found
}

export function sectionMetadata(value: SectionValue): Metadata {
  const { title } = section(value)
  return pageMetadata({
    title: `${title} articles`,
    description: intros[value],
    path: `/blog/${value}`,
  })
}

export async function SectionPage({
  value,
}: {
  value: SectionValue
}): Promise<JSX.Element> {
  const { title } = section(value)
  const posts =
    (await sanityFetch<PostListItem[]>(postsBySectionQuery, { section: value })) ?? []

  return (
    <section>
      <p className="mb-2 text-sm">
        <Link href="/blog" className="text-primary-color hover:text-accent">
          All articles
        </Link>
      </p>
      <h1 className="font-semibold text-3xl mb-4 tracking-tighter bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
        {title}
      </h1>
      <p className="mb-8 text-slate-600 dark:text-slate-400 max-w-2xl">
        {intros[value]}
      </p>
      {posts.length > 0 ? (
        <PostList posts={posts} label={`${title} articles`} />
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">Nothing here yet.</p>
      )}
    </section>
  )
}
