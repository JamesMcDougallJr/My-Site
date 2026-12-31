import type { PortableTextBlock, ImageAsset } from 'sanity'

export interface SeriesRef {
  title: string
  slug: string | null
}

export interface PostListItem {
  _id: string
  _updatedAt?: string
  title: string
  slug: { current: string }
  publishedAt: string
  summary: string
  /** 'engineering' | 'history' | 'personal'; null until the post is given a section. */
  section: string | null
  tags: string[] | null
  seriesOrder: number | null
  series: SeriesRef | null
}

export interface Post extends PostListItem {
  image?: {
    asset: ImageAsset
  }
  body: PortableTextBlock[]
  linkedin: { url?: string; teaser?: string } | null
  originalUrl: string | null
}
