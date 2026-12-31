import type { Metadata } from 'next'
import { AiFitQuiz } from './quiz'
import { pageMetadata } from '@/app/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Where could AI help your business?',
  description:
    'A one-minute quiz for small businesses that points to a practical first AI project.',
  path: '/ai-fit',
})

export default function AiFitPage(): JSX.Element {
  return (
    <section>
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
        Where could AI help your business?
      </h1>
      <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl mb-8">
        Answer five quick questions and I&apos;ll suggest a practical first
        project. Your answers stay in your browser and aren&apos;t sent
        anywhere.
      </p>
      <AiFitQuiz />
    </section>
  )
}
