import type { Metadata } from 'next'
import { getMemes } from '@/sanity/lib/memes'
import { pageMetadata } from '@/app/lib/seo'
import { MemeWall } from './meme-wall'

// Pick up new memes added in Sanity Studio without a redeploy.
export const revalidate = 300

export const metadata: Metadata = pageMetadata({
  title: 'AI slop',
  description:
    'Fun things I made with AI: memes, odd images and short clips, with the tool and prompt behind each one.',
  path: '/slop',
})

export default async function SlopPage(): Promise<JSX.Element> {
  const memes = await getMemes()

  return (
    <section>
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 bg-clip-text text-transparent">
        AI slop
      </h1>
      <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl mb-8">
        Not everything I make with AI is serious. This is the fun stuff:
        memes, strange images and short clips. Tap one to see the tool and
        the prompt behind it.
      </p>
      <MemeWall memes={memes} />
    </section>
  )
}
