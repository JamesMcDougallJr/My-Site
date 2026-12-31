import { notFound } from 'next/navigation'
import { sanityFetch, isSanityConfigured } from '@/sanity/sanity.client'
import { postBySlugQuery, postSlugsQuery, relatedPostsQuery } from '@/sanity/lib/queries'
import { PostList } from '@/app/components/posts'
import Link from 'next/link'
import { BlogPortableText } from '@/app/components/portable-text'
import { baseUrl } from 'app/sitemap'
import { siteConfig, ogImageUrl, rssAlternate } from '@/app/lib/seo'
import type { Metadata } from 'next'
import type { Post, PostListItem } from '@/sanity/lib/types'
import { sectionTitle } from '@/sanity/lib/sections'

export const revalidate = 3600

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  if (!isSanityConfigured) return []
  const slugs = await sanityFetch<{ slug: string }[]>(postSlugsQuery)
  return slugs?.map((item) => ({ slug: item.slug })) ?? []
}

type Params = Promise<{ slug: string }>

interface PageProps {
  params: Params
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata | undefined> {
  const { slug } = await params
  const post = await sanityFetch<Post>(postBySlugQuery, { slug })

  if (!post) return

  const ogImage = `${baseUrl}${ogImageUrl(post.title)}`
  const path = `/blog/${post.slug.current}`

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: path, types: rssAlternate },
    openGraph: {
      title: post.title,
      description: post.summary,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post._updatedAt ?? post.publishedAt,
      authors: [baseUrl],
      section: sectionTitle(post.section) ?? undefined,
      tags: post.tags ?? undefined,
      url: path,
      siteName: siteConfig.name,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.summary,
      images: [ogImage],
    },
  }
}

export default async function Blog({
  params,
}: PageProps): Promise<JSX.Element> {
  const { slug } = await params
  const post = await sanityFetch<Post>(postBySlugQuery, { slug })

  if (!post) {
    notFound()
  }

  const related = post.section
    ? ((await sanityFetch<PostListItem[]>(relatedPostsQuery, {
        section: post.section,
        slug: post.slug.current,
      })) ?? [])
    : []
  const relatedSection = sectionTitle(post.section)

  return (
    <section className="bg-card border border-slate-200 dark:border-slate-700 rounded-lg p-8 shadow-md">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            datePublished: post.publishedAt,
            dateModified: post._updatedAt ?? post.publishedAt,
            description: post.summary,
            articleSection: sectionTitle(post.section) ?? undefined,
            keywords: post.tags?.length ? post.tags.join(', ') : undefined,
            image: `${baseUrl}${ogImageUrl(post.title)}`,
            url: `${baseUrl}/blog/${post.slug.current}`,
            mainEntityOfPage: `${baseUrl}/blog/${post.slug.current}`,
            isPartOf: post.series
              ? { '@type': 'CreativeWorkSeries', name: post.series.title }
              : undefined,
            author: {
              '@type': 'Person',
              '@id': `${baseUrl}/#person`,
              name: siteConfig.name,
              alternateName: siteConfig.alternateName,
              url: baseUrl,
              sameAs: [siteConfig.social.linkedin, siteConfig.social.github],
            },
          }),
        }}
      />
      <h1 className="title font-semibold text-3xl tracking-tighter mb-2 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
        {post.title}
      </h1>
      <div className="flex flex-wrap justify-between items-center gap-2 mt-2 mb-8 text-sm">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {formatDate(post.publishedAt)}
        </p>
        {(sectionTitle(post.section) ?? post.series) && (
          <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {[
              sectionTitle(post.section),
              post.series
                ? `${post.series.title}${
                    post.seriesOrder != null ? `, part ${post.seriesOrder}` : ''
                  }`
                : null,
            ]
              .filter(Boolean)
              .join(' · ')}
          </p>
        )}
      </div>
      <article className="prose dark:prose-invert max-w-none">
        <BlogPortableText content={post.body} />
      </article>
      {(post.originalUrl || post.linkedin?.url) && (
        <footer className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-400 space-y-1">
          {post.originalUrl && (
            <p>
              Originally published at{' '}
              <a
                href={post.originalUrl}
                className="text-blue-600 dark:text-blue-400 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {new URL(post.originalUrl).hostname.replace(/^www\./, '')}
              </a>
              .
            </p>
          )}
          {post.linkedin?.url && post.linkedin.url !== post.originalUrl && (
            <p>
              <a
                href={post.linkedin.url}
                className="text-blue-600 dark:text-blue-400 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Discuss the short version on LinkedIn
              </a>
            </p>
          )}
        </footer>
      )}
      {related.length > 0 && relatedSection && (
        <aside className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-700" aria-labelledby="keep-reading">
          <h2 id="keep-reading" className="text-xl font-semibold mb-4 text-slate-900 dark:text-slate-100">
            More in{' '}
            <Link href={`/blog/${post.section}`} className="hover:text-primary-color">
              {relatedSection}
            </Link>
          </h2>
          <PostList posts={related} label={`More ${relatedSection} articles`} />
        </aside>
      )}
    </section>
  )
}
