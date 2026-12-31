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
