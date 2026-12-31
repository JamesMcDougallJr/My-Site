const listFields = `
  _id,
  _updatedAt,
  title,
  slug,
  publishedAt,
  summary,
  section,
  tags,
  seriesOrder,
  series->{ title, "slug": slug.current }
`

export const postsQuery = `*[_type == "post"] | order(publishedAt desc) {${listFields}}`

export const postBySlugQuery = `*[_type == "post" && slug.current == $slug][0] {
  ${listFields},
  image,
  body,
  linkedin,
  originalUrl
}`

export const postSlugsQuery = `*[_type == "post"] {
  "slug": slug.current
}`

// Other articles in the same section, newest first, for the "Keep reading"
// list under each article.
export const relatedPostsQuery = `*[_type == "post" && section == $section && slug.current != $slug] | order(publishedAt desc)[0...3] {${listFields}}`

export const postsBySectionQuery = `*[_type == "post" && section == $section] | order(publishedAt desc) {${listFields}}`
