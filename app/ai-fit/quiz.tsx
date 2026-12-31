'use client'

import { useState } from 'react'

const CALL_URL = 'https://calendly.com/jamesimcdougalljr/30min'

type Area = 'messages' | 'paperwork' | 'scheduling' | 'insight'
type Size = 'solo' | 'small' | 'medium' | 'large'
type Tools = 'paper' | 'email' | 'software' | 'custom'
type Worry = 'cost' | 'mistakes' | 'privacy' | 'start'

interface Option<T> {
  label: string
  value: T
}

interface Question<T> {
  key: 'busywork' | 'slowWeek' | 'size' | 'tools' | 'worry'
  prompt: string
  options: Option<T>[]
}

const busywork: Question<Area> = {
  key: 'busywork',
  prompt: 'Where does most of the busywork in your week go?',
  options: [
    { label: 'Answering the same customer questions', value: 'messages' },
    { label: 'Typing up invoices, forms, or quotes', value: 'paperwork' },
    { label: 'Booking, rescheduling, and reminders', value: 'scheduling' },
    { label: 'Pulling numbers together for reports', value: 'insight' },
  ],
}

const slowWeek: Question<Area> = {
  key: 'slowWeek',
  prompt: 'What usually slows a week down?',
  options: [
    { label: 'An inbox that never gets to zero', value: 'messages' },
    { label: 'Copying details from one place to another', value: 'paperwork' },
    { label: 'No-shows and calendar back-and-forth', value: 'scheduling' },
    { label: 'Not knowing which work actually pays off', value: 'insight' },
  ],
}

const size: Question<Size> = {
  key: 'size',
  prompt: 'How many people work in the business?',
  options: [
    { label: 'Just me', value: 'solo' },
    { label: '2 to 10', value: 'small' },
    { label: '11 to 50', value: 'medium' },
    { label: 'More than 50', value: 'large' },
  ],
}

const tools: Question<Tools> = {
  key: 'tools',
  prompt: 'What do you mostly run the business on today?',
  options: [
    { label: 'Paper and spreadsheets', value: 'paper' },
    { label: 'Email and a few apps', value: 'email' },
    { label: 'Business software, like a CRM or booking system', value: 'software' },
    { label: 'Systems built for us', value: 'custom' },
  ],
}

const worry: Question<Worry> = {
  key: 'worry',
  prompt: 'What gives you the most pause about AI?',
  options: [
    { label: 'What it will cost', value: 'cost' },
    { label: 'It getting things wrong', value: 'mistakes' },
    { label: 'Keeping customer data private', value: 'privacy' },
    { label: 'Not knowing where to start', value: 'start' },
  ],
}

const questions = [busywork, slowWeek, size, tools, worry] as const

const areaResults: Record<Area, { title: string; body: string; example: string }> = {
  messages: {
    title: 'A helper for customer questions',
    body: 'Most of your time goes to questions people ask again and again. A good first project drafts replies from your own policies and past answers, so you review and send instead of writing from scratch.',
    example: 'For example: a drafted answer to "Do you have openings Saturday?" ready in your inbox.',
  },
  paperwork: {
    title: 'Paperwork that fills itself in',
    body: 'Your week goes to retyping details. A good first project reads the emails, photos, or PDFs you already get and fills in the invoice, quote, or form for you to check.',
    example: 'For example: a supplier invoice turned into a line in your books, waiting for your OK.',
  },
  scheduling: {
    title: 'Scheduling that runs itself',
    body: 'Booking and reminders eat your time. A good first project handles the back-and-forth, sends reminders, and offers open slots when someone cancels.',
    example: 'For example: a text that offers a cancelled 2 PM slot to the next person on the waitlist.',
  },
  insight: {
    title: 'A weekly report you can trust',
    body: 'You want to know what is working without building spreadsheets. A good first project pulls your numbers together each week and explains the changes in plain words.',
    example: 'For example: a Monday note that says which services brought in the most last week, and why.',
  },
}

const toolNotes: Record<Tools, string> = {
  paper: 'Since much of your work lives on paper or in spreadsheets, the first step is getting it into one place AI can read. That step pays off on its own.',
  email: 'Email and everyday apps are a good starting point, since most AI tools connect to them directly.',
  software: 'Your business software probably has data AI can use right away, and may already have AI features worth turning on before building anything.',
  custom: 'Custom systems give the most room to fit AI exactly to how you work, with a little engineering up front.',
}

const sizeNotes: Record<Size, string> = {
  solo: 'As a one-person business, the goal is giving you back hours, so start with one task you do every day.',
  small: 'With a small team, start with one shared task so everyone sees the benefit in the first month.',
  medium: 'At your size, a short pilot with one team shows what works before you roll it out.',
  large: 'At your size, a pilot with clear measures of success makes it easier to roll out with confidence.',
}

const worryNotes: Record<Worry, string> = {
  cost: 'On cost: many first projects use tools you may already pay for, so they start small and grow only once they prove useful.',
  mistakes: 'On mistakes: keep a person approving the output at first, and measure how often it is right before letting it run alone.',
  privacy: 'On privacy: some setups keep data inside your own accounts, and some never send it to outside services. That choice comes first.',
  start: 'On where to start: pick the one task above, try it for a few weeks, and decide from there.',
}

type Answers = {
  busywork?: Area
  slowWeek?: Area
  size?: Size
  tools?: Tools
  worry?: Worry
}

export function AiFitQuiz(): JSX.Element {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})

  const current = questions[step]

  if (!current) {
    const area = answers.busywork ?? answers.slowWeek ?? 'messages'
    const result = areaResults[area]
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-6 max-w-2xl">
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-1">
          Your best first project
        </p>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
          {result.title}
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-2">{result.body}</p>
        <p className="text-slate-500 dark:text-slate-400 italic mb-4">{result.example}</p>
        <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-400 mb-6">
          {answers.tools && <li>{toolNotes[answers.tools]}</li>}
          {answers.size && <li>{sizeNotes[answers.size]}</li>}
          {answers.worry && <li>{worryNotes[answers.worry]}</li>}
        </ul>
        <div className="flex flex-wrap gap-3 text-sm font-medium">
          <a
            href={CALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
          >
            Talk it through with me
          </a>
          <button
            type="button"
            onClick={() => {
              setAnswers({})
              setStep(0)
            }}
            className="px-5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Start over
          </button>
        </div>
      </div>
    )
  }

  const choose = (value: string): void => {
    setAnswers((previous) => ({ ...previous, [current.key]: value }) as Answers)
    setStep((previous) => previous + 1)
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
            style={{ width: `${(step / questions.length) * 100}%` }}
          />
        </div>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {step + 1} of {questions.length}
        </span>
      </div>
      <fieldset>
        <legend className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
          {current.prompt}
        </legend>
        <div className="grid gap-3">
          {current.options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => choose(option.value)}
              className="text-left px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>
      {step > 0 && (
        <button
          type="button"
          onClick={() => setStep((previous) => previous - 1)}
          className="mt-4 text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
        >
          ← Back
        </button>
      )}
    </div>
  )
}
