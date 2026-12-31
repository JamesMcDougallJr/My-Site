import { sanityFetch } from '@/sanity/sanity.client'
import { postsQuery } from '@/sanity/lib/queries'
import type { PostListItem } from '@/sanity/lib/types'

// The apex domain redirects here, so every absolute link uses www.
export const baseUrl = 'https://www.jamesmcdougalljr.com'

export const revalidate = 86400

export default async function sitemap() {
  const posts = await sanityFetch<PostListItem[]>(postsQuery)

  const blogs = (posts ?? []).map((post) => ({
    url: `${baseUrl}/blog/${post.slug.current}`,
    lastModified: post._updatedAt ?? post.publishedAt,
  }))

  const projectRoutes = [
    '/projects',
    '/projects/smollama',
    '/projects/historical-map',
    '/projects/webcam-object-detection',
  ]

  // No lastModified on fixed pages: a date that changes every day tells
  // crawlers nothing, and they learn to ignore it.
  const routes = ['', '/work', '/blog', '/blog/engineering', '/blog/history', '/blog/personal', '/tutoring', '/ai-fit', '/slop', '/rental', ...projectRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
  }))

  return [...routes, ...blogs]
}
