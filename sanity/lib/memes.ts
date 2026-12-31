import { sanityFetch } from '../sanity.client'

export interface Meme {
  _id: string
  caption: string
  tool: string | null
  prompt: string | null
  publishedAt: string | null
  image: {
    src: string
    alt: string
    width: number | null
    height: number | null
  } | null
  video: { src: string; mimeType: string | null } | null
}

export const memesQuery = `*[_type == "meme" && hidden != true && (defined(image.asset) || defined(video.asset))]
  | order(coalesce(publishedAt, _createdAt) desc) {
  _id,
  caption,
  "tool": tool,
  prompt,
  "publishedAt": coalesce(publishedAt, _createdAt),
  "image": select(defined(image.asset) => {
    "src": image.asset->url,
    "alt": coalesce(image.alt, caption, ""),
    "width": image.asset->metadata.dimensions.width,
    "height": image.asset->metadata.dimensions.height
  }, null),
  "video": select(defined(video.asset) => {
    "src": video.asset->url,
    "mimeType": video.asset->mimeType
  }, null)
}`

// Memes from Sanity, or an empty list if Sanity isn't set up or the request
// fails, so the page still renders its empty state.
export async function getMemes(): Promise<Meme[]> {
  try {
    return (await sanityFetch<Meme[]>(memesQuery)) ?? []
  } catch (error) {
    console.error('Failed to fetch memes from Sanity', error)
    return []
  }
}
