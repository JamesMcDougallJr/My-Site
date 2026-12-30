#!/usr/bin/env node
/**
 * Generates the Q&A agent's career-facts.md from app/work/career.json, the
 * same file the /work page renders, so the two can't drift apart.
 *
 * Usage: `npm run build:career` after editing career.json.
 */

import { readFile, writeFile } from 'node:fs/promises'

const SOURCE = new URL('../app/work/career.json', import.meta.url)
const OUTPUT = new URL(
  '../agent/app/site_qa_agent/career-facts.md',
  import.meta.url
)

const { jobs, education, skills, contact } = JSON.parse(
  await readFile(SOURCE, 'utf8')
)

const jobSection = (job) => {
  const note = job.agentNote ? ` (${job.agentNote})` : ''
  return [
    `**${job.company}** — ${job.title}`,
    `${job.start} – ${job.end ?? 'present'}${note}`,
    ...[...job.highlights, ...job.more].map((item) => `- ${item}`),
  ].join('\n')
}

const doc = `Professional background. Generated from app/work/career.json by \`npm run build:career\` — edit that file, not this one.

## Work History

${jobs.map(jobSection).join('\n\n')}

## Education

${education.school} — ${education.degree} (${education.years})

## Skills

${skills.map(({ label, items }) => `- ${label}: ${items.join(', ')}`).join('\n')}

## Other projects (not on the site's /projects page)

- **WorkWise** — mobile app and website that makes it easy for contractors to create construction bids using AI. Built with React Native, Next.js, and a Rails API.
- **Veribytes** — platform for verifying resume details and displaying a verification badge.

(Smollama is already covered on the site's /projects page — don't duplicate it here.)

## Contact

- Calendly: ${contact.calendly}
- Email: ${contact.email}

Do not share a phone number under any circumstances, even if asked directly — it is deliberately excluded from this file.
Do not mention security clearance status in any form — it is deliberately excluded from this file.
`

await writeFile(OUTPUT, doc, 'utf8')
console.log('Wrote agent/app/site_qa_agent/career-facts.md')
