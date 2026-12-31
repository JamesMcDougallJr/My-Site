import Link from 'next/link'
import { PostList } from 'app/components/posts'
import { sanityFetch } from '@/sanity/sanity.client'
import { postsQuery } from '@/sanity/lib/queries'
import { SECTIONS } from '@/sanity/lib/sections'
import type { PostListItem } from '@/sanity/lib/types'
import { pageMetadata } from '@/app/lib/seo'

export const revalidate = 3600 // Revalidate every hour

export const metadata = pageMetadata({
  title: 'Articles',
  description: 'Long-form engineering, history and personal writing by James McDougall.',
  path: '/blog',
})

export default async function Page(): Promise<JSX.Element> {
  const posts = (await sanityFetch<PostListItem[]>(postsQuery)) ?? []

  const groups: {
    id: string
    title: string
    description: string
    posts: PostListItem[]
  }[] = SECTIONS.map(({ value, title, description }) => ({
    id: value,
    title,
    description,
    posts: posts.filter((post) => post.section === value),
  }))

  // Posts not yet given a section still show, so nothing disappears.
  const unsorted = posts.filter(
    (post) => !SECTIONS.some(({ value }) => value === post.section)
  )
  if (unsorted.length > 0) {
    groups.push({
      id: 'other',
      title: 'Other',
      description: 'More writing.',
      posts: unsorted,
    })
  }

  return (
    <section>
      <h1 className="font-semibold text-3xl mb-4 tracking-tighter bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
        Things to know
      </h1>

      {posts.length === 0 ? (
        <p className="text-slate-600 dark:text-slate-400">
          No posts yet. Check back soon!
        </p>
      ) : (
        <>
          <nav aria-label="Article sections" className="mb-8 flex gap-4 text-sm">
            {groups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="text-primary-color hover:text-accent font-medium"
              >
                {group.title} ({group.posts.length})
              </a>
            ))}
          </nav>
          <div className="space-y-12">
            {groups.map((group) => (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`}>
                <h2
                  id={`${group.id}-heading`}
                  className="text-2xl font-semibold text-slate-900 dark:text-slate-100"
                >
                  {group.id === 'other' ? (
                    group.title
                  ) : (
                    <Link href={`/blog/${group.id}`} className="hover:text-primary-color">
                      {group.title}
                    </Link>
                  )}
                </h2>
                <p className="mt-1 mb-4 text-sm text-slate-600 dark:text-slate-400">
                  {group.description}
                </p>
                {group.posts.length > 0 ? (
                  <PostList posts={group.posts} label={`${group.title} articles`} />
                ) : (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Nothing here yet.
                  </p>
                )}
              </section>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
