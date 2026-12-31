import { SectionPage, sectionMetadata } from '../section-page'

export const revalidate = 3600

export const metadata = sectionMetadata('engineering')

export default function Page(): Promise<JSX.Element> {
  return SectionPage({ value: 'engineering' })
}
