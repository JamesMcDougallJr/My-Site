import { BlogPosts } from 'app/components/posts'
import { Suspense } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { LoadingSpinner } from './components/loading-spinner'
import { MapShowcase } from './components/map-showcase'
import { projects } from './projects/project-data'
import { siteConfig, pageMetadata } from './lib/seo'
import { baseUrl } from './sitemap'
import type { Metadata } from 'next'

const historicalMap = projects.find((project) => project.slug === 'historical-map')
const mapUrl = historicalMap?.liveUrl
const yearsUrl = mapUrl ? new URL('/years', mapUrl).toString() : undefined

// The home page uses the full name with Jr so it stands apart from other
// people named James McDougall in search results and share cards.
const homeMetadata = pageMetadata({ path: '/' })
export const metadata: Metadata = {
  ...homeMetadata,
  title: { absolute: siteConfig.alternateName },
  openGraph: { ...homeMetadata.openGraph, title: siteConfig.alternateName },
  twitter: { ...homeMetadata.twitter, title: siteConfig.alternateName },
}

export default function Page(): JSX.Element {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            '@id': `${baseUrl}/#person`,
            name: siteConfig.name,
            alternateName: siteConfig.alternateName,
            url: baseUrl,
            image: `${baseUrl}/profile.jpeg`,
            jobTitle: 'Software Engineer & AI Builder',
            description: siteConfig.description,
            worksFor: { '@type': 'Organization', name: 'Realm Alliance' },
            sameAs: [siteConfig.social.linkedin, siteConfig.social.github],
            knowsAbout: [
              'Software Engineering',
              'Artificial Intelligence',
              'Computer Vision',
              'AI Evaluation',
              'Web Development',
              'Education',
            ],
            address: {
              '@type': 'PostalAddress',
              addressLocality: siteConfig.location.city,
              addressRegion: siteConfig.location.region,
              addressCountry: siteConfig.location.country,
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: siteConfig.name,
            alternateName: siteConfig.alternateName,
            url: baseUrl,
            publisher: { '@id': `${baseUrl}/#person` },
          }),
        }}
      />
      <section className="mb-12">
        <Image
          src="/profile.jpeg"
          alt="James McDougall Jr"
          width={160}
          height={160}
          className="rounded-full mb-6 border-2 border-slate-200 dark:border-slate-700"
          priority
        />
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
          James McDougall Jr
        </h1>
        <p className="text-xl font-medium text-slate-700 dark:text-slate-300 mb-4">
          Building AI for mining at Realm Alliance
        </p>
        <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl">
          I&apos;m a software engineer working on vision models that watch
          conveyor belts at mine sites, and on the evals that tell us whether
          they catch the rare problem that matters. Before that I built secure
          LLM tooling and real-time maps at GA Intelligence.
        </p>
        <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl mt-4">
          On the side, I help small businesses put AI to practical use and tutor
          students in computer science, history, and English.
        </p>
        <div className="flex flex-wrap gap-3 mt-6 text-sm font-medium">
          <Link
            href="/work"
            className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
          >
            See my work
          </Link>
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* Service Cards */}
      <section className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <a
          href="https://calendly.com/jamesimcdougalljr/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:shadow-lg transition-all duration-300"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                AI for Business
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Practical AI integration for small businesses
              </p>
            </div>
          </div>
          <span className="absolute bottom-4 right-4 text-sm text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
            Book a call →
          </span>
        </a>

        <a
          href="/tutoring"
          className="group relative p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:shadow-lg transition-all duration-300"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                Tutoring
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Computer Science, History & English
              </p>
            </div>
          </div>
          <span className="absolute bottom-4 right-4 text-sm text-purple-600 dark:text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity">
            Learn more →
          </span>
        </a>
      </section>

      <p className="-mt-6 mb-12 text-sm text-slate-600 dark:text-slate-400">
        Not sure where AI fits your business?{' '}
        <Link
          href="/ai-fit"
          className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
        >
          Take the one-minute quiz
        </Link>
      </p>

      {mapUrl && yearsUrl && (
        <MapShowcase mapUrl={mapUrl} yearsUrl={yearsUrl} />
      )}

      <section className="relative mt-8">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-2xl -z-10" />
        <div className="relative p-8">
          <h2 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-slate-100">
            Recent Posts
          </h2>
          <Suspense
            fallback={
              <div className="flex items-center justify-center p-8">
                <LoadingSpinner size="md" />
              </div>
            }
          >
            <BlogPosts />
          </Suspense>
        </div>
      </section>
    </>
  )
}
