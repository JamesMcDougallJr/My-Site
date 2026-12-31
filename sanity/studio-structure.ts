// Not named structure.ts: with tsconfig baseUrl ".", 'sanity/structure' would resolve here instead of the sanity package.
import type { StructureResolver } from 'sanity/structure'
import { SECTIONS } from './lib/sections'

/**
 * Studio sidebar: articles split by section so engineering, history and
 * personal writing never share one list.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      ...SECTIONS.map(({ value, title }) =>
        S.listItem()
          .id(`section-${value}`)
          .title(`${title} articles`)
          .child(
            S.documentTypeList('post')
              .title(`${title} articles`)
              .filter('_type == "post" && section == $section')
              .params({ section: value })
              .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }])
              .initialValueTemplates([
                S.initialValueTemplateItem(`post-${value}`),
              ])
          )
      ),
      S.listItem()
        .id('section-none')
        .title('Needs a section')
        .child(
          S.documentTypeList('post')
            .title('Needs a section')
            .filter('_type == "post" && !defined(section)')
        ),
      S.divider(),
      S.documentTypeListItem('series').title('Series'),
      S.divider(),
      S.documentTypeListItem('post').title('All articles'),
      S.divider(),
      S.documentTypeListItem('rental').title('Rental listings'),
      S.divider(),
      S.documentTypeListItem('meme').title('AI memes'),
    ])
