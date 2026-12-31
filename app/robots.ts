import type { MetadataRoute } from 'next'
import { baseUrl } from './sitemap'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/studio', '/agent/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
