import type { Metadata } from 'next'
import { siteConfig, pageMetadata } from '../lib/seo'
import career from './career.json'
import { CareerTimeline } from './career-timeline'
import { CompanyLogo } from './company-logo'
import { PrintButton } from './print-button'

function jobId(company: string): string {
  return `job-${company.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`
}

export const metadata: Metadata = pageMetadata({
  title: 'Work',
  description:
    'Work history of James McDougall, a software engineer building AI for mining at Realm Alliance.',
  path: '/work',
})

const headingClass =
  'text-2xl font-semibold mb-6 text-slate-900 dark:text-slate-100'

const linkClass =
  'px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:text-blue-600 dark:hover:text-blue-400 transition-colors'

export default function WorkPage(): JSX.Element {
  const { jobs, education, skills, contact } = career

  return (
    <article className="resume">
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
          <span className="print:hidden">Work</span>
          <span className="hidden print:inline">{siteConfig.name}</span>
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl mb-6 print:hidden">
          I&apos;m a full-stack engineer who builds AI that has to hold up in
          the real world. My work spans conveyor belt monitoring, secure
          self-hosted LLMs, collaborative maps, and payments.
        </p>
        <div className="flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-400 print:hidden">
          <PrintButton />
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            LinkedIn
          </a>
          <a href={`mailto:${contact.email}`} className={linkClass}>
            Email me
          </a>
        </div>
        <p className="hidden print:block text-sm">
          {contact.email} · {siteConfig.url.replace('https://', '')} ·{' '}
          {siteConfig.social.linkedin.replace(/^https:\/\/www\.|\/$/g, '')}
        </p>
      </header>

      <section className="mb-12">
        <h2 className={headingClass}>Experience</h2>
        <CareerTimeline
          jobs={jobs.map((job) => ({
            id: jobId(job.company),
            company: job.company,
            title: job.title,
            start: job.start,
            end: job.end,
            summary: job.summary,
            logo: job.logo,
          }))}
        />
        <ol className="space-y-10">
          {jobs.map((job) => (
            <li
              key={job.company}
              id={jobId(job.company)}
              className="scroll-mt-24 border-l-2 border-slate-200 dark:border-slate-700 pl-6"
            >
              <div className="flex items-start gap-3 mb-1">
                <CompanyLogo company={job.company} logo={job.logo} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      {job.company}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 flex-shrink-0">
                      {job.start} – {job.end ?? 'present'}
                    </p>
                  </div>
                  <p className="font-medium text-slate-700 dark:text-slate-300">
                    {job.title}
                  </p>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-3">
                {job.summary}
              </p>
              <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-400">
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
                {/* Extra highlights always print; on screen they sit behind a toggle. */}
                {job.more.map((item) => (
                  <li key={item} className="hidden print:list-item">
                    {item}
                  </li>
                ))}
              </ul>
              {job.more.length > 0 && (
                <details className="group mt-3 print:hidden">
                  <summary className="cursor-pointer list-none text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline">
                    <span className="group-open:hidden">
                      Show {job.more.length} more
                    </span>
                    <span className="hidden group-open:inline">Show less</span>
                  </summary>
                  <ul className="list-disc pl-5 space-y-2 mt-2 text-slate-600 dark:text-slate-400">
                    {job.more.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </details>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-12">
        <h2 className={headingClass}>Skills</h2>
        <dl className="space-y-3">
          {skills.map((group) => (
            <div key={group.label} className="sm:flex sm:gap-4">
              <dt className="font-medium text-slate-900 dark:text-slate-100 sm:w-40 flex-shrink-0">
                {group.label}
              </dt>
              <dd className="text-slate-600 dark:text-slate-400">
                {group.items.join(', ')}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2 className={headingClass}>Education</h2>
        <h3 className="font-semibold text-slate-900 dark:text-slate-100">
          {education.school}
        </h3>
        <p className="text-slate-600 dark:text-slate-400">
          {education.degree}, {education.years}
        </p>
      </section>
    </article>
  )
}
