import type { Metadata } from 'next'
import { baseUrl } from '../sitemap'

export const siteConfig = {
  name: 'James McDougall',
  // The name as it appears in the domain and on GitHub. Used in structured
  // data and as the home page title and heading, so search engines connect
  // both forms to one person.
  alternateName: 'James McDougall Jr',
  title: 'James McDougall',
  description:
    'James McDougall is a software engineer building AI for mining at Realm Alliance. Helping businesses integrate AI into their workflows and preparing students with skills at the intersection of language, history, and technology.',
  url: baseUrl,
  location: {
    city: 'Salt Lake City',
    region: 'Utah',
    country: 'US',
  },
  social: {
    github: 'https://github.com/JamesMcDougallJr',
    linkedin: 'https://www.linkedin.com/in/james-mcdouga/',
  },
}

const shareDescription =
  'Software engineer building AI for mining, business, and education.'

export const rssAlternate = {
  'application/rss+xml': [{ url: '/rss', title: `${siteConfig.name} articles` }],
}

export function ogImageUrl(title?: string): string {
  return title ? `/og?title=${encodeURIComponent(title)}` : '/og'
}

export const defaultMetadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.name, url: baseUrl }],
  creator: siteConfig.name,
  alternates: { types: rssAlternate },
  openGraph: {
    title: siteConfig.name,
    description: shareDescription,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
    images: [{ url: ogImageUrl(), width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: shareDescription,
    images: [ogImageUrl()],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

/**
 * Metadata for one page: its canonical URL plus share-card title, text and
 * image. Next.js replaces (does not merge) openGraph and alternates from the
 * root layout, so each page sets them in full here.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string
  description?: string
  path: string
}): Metadata {
  const shareTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name
  const shareText = description ?? shareDescription
  const image = ogImageUrl(title)
  return {
    ...(title ? { title } : {}),
    description: description ?? siteConfig.description,
    alternates: { canonical: path, types: rssAlternate },
    openGraph: {
      title: shareTitle,
      description: shareText,
      url: path,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description: shareText,
      images: [image],
    },
  }
}
