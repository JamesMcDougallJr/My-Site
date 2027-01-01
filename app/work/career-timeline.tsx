'use client'

import { useState } from 'react'
import { CompanyLogo, type CompanyLogoData } from './company-logo'

export interface TimelineJob {
  id: string
  company: string
  title: string
  start: string
  end: string | null
  summary: string
  logo?: CompanyLogoData
}

const MONTHS = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
]

// Dates in career.json read like "October 2026". Returns months since year 0.
function toMonthIndex(value: string): number | null {
  const [monthName, yearText] = value.trim().split(/\s+/)
  const month = MONTHS.indexOf((monthName ?? '').toLowerCase())
  const year = Number(yearText)
  if (month < 0 || !Number.isFinite(year)) return null
  return year * 12 + month
}

const colors = [
  'bg-blue-500',
  'bg-purple-500',
  'bg-teal-500',
  'bg-amber-500',
  'bg-rose-500',
  'bg-slate-500',
]

export function CareerTimeline({ jobs }: { jobs: TimelineJob[] }): JSX.Element | null {
  const now = new Date()
  const nowIndex = now.getFullYear() * 12 + now.getMonth()

  const spans = jobs
    .map((job, index) => {
      const start = toMonthIndex(job.start)
      const end = job.end ? toMonthIndex(job.end) : nowIndex
      if (start === null || end === null) return null
      return {
        job,
        start,
        end: Math.max(end, start + 1),
        color: colors[index % colors.length] ?? 'bg-slate-500',
      }
    })
    .filter((span): span is NonNullable<typeof span> => span !== null)

  const [selectedId, setSelectedId] = useState(spans[0]?.job.id ?? '')

  if (spans.length === 0) return null

  const first = Math.min(...spans.map((span) => span.start))
  const last = Math.max(...spans.map((span) => span.end))
  const total = last - first
  const firstYear = Math.floor(first / 12)
  const lastYear = Math.floor(last / 12)
  const years: number[] = []
  for (let year = firstYear + 1; year <= lastYear; year++) years.push(year)

  const selected = spans.find((span) => span.job.id === selectedId) ?? spans[0]

  const select = (id: string, scroll: boolean): void => {
    setSelectedId(id)
    if (scroll) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const months = selected ? selected.end - selected.start : 0
  const yearsPart = Math.floor(months / 12)
  const monthsPart = months % 12
  const length = [
    yearsPart > 0 ? `${yearsPart} yr${yearsPart > 1 ? 's' : ''}` : '',
    monthsPart > 0 ? `${monthsPart} mo` : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="mb-10 print:hidden">
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
        Tap a stretch of the timeline to jump to that role.
      </p>
      <div className="relative">
        <div className="flex h-10 w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
          {[...spans]
            .sort((a, b) => a.start - b.start)
            .map((span) => {
              const isSelected = span.job.id === selected?.job.id
              return (
                <button
                  key={span.job.id}
                  type="button"
                  onClick={() => select(span.job.id, true)}
                  onMouseEnter={() => select(span.job.id, false)}
                  onFocus={() => select(span.job.id, false)}
                  aria-label={`${span.job.company}, ${span.job.start} to ${span.job.end ?? 'present'}`}
                  aria-pressed={isSelected}
                  className={`${span.color} h-full border-r-2 border-white dark:border-slate-900 last:border-r-0 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 ${
                    isSelected ? 'opacity-100' : 'opacity-40 hover:opacity-70'
                  }`}
                  style={{ width: `${((span.end - span.start) / total) * 100}%` }}
                />
              )
            })}
        </div>
        <div className="relative h-5 mt-1 text-xs text-slate-500 dark:text-slate-400">
          {years.map((year) => (
            <span
              key={year}
              className="absolute -translate-x-1/2"
              style={{ left: `${((year * 12 - first) / total) * 100}%` }}
            >
              {year}
            </span>
          ))}
        </div>
      </div>
      {selected && (
        <div className="mt-3 rounded-lg border border-slate-200 dark:border-slate-700 p-4" aria-live="polite">
          <div className="flex items-start gap-3">
            <CompanyLogo company={selected.job.company} logo={selected.job.logo} size="sm" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {selected.job.company}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {selected.job.start} – {selected.job.end ?? 'present'}
                  {length ? ` · ${length}` : ''}
                </p>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">{selected.job.title}</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{selected.job.summary}</p>
        </div>
      )}
    </div>
  )
}
