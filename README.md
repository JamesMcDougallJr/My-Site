# jamesmcdougalljr.com

The source for [James McDougall's personal site](https://jamesmcdougalljr.com): work history, projects, tutoring, a rental listing, and a blog.

It is a [Next.js](https://nextjs.org) App Router site written in TypeScript and styled with Tailwind CSS v4. Blog posts live in [Sanity](https://www.sanity.io), and the site is hosted on [Vercel](https://vercel.com).

## Run it locally

You need the Node.js version in [`.nvmrc`](.nvmrc) and npm.

```bash
npm install
npm run dev
```

The site is then at http://localhost:3000.

To load blog posts, create `.env.local` with the Sanity project's details. Without it the site still runs, and the blog is empty.

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
```

`NEXT_PUBLIC_ENABLE_CHAT_AGENT=true` turns on the Q&A chat, which needs the local agent in [`agent/`](agent/README.md) to be running. It is off by default.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds for production |
| `npm start` | Serves the production build |
| `npm run lint` | Runs ESLint |
| `npm run type-check` | Checks types without building |
| `npm run format` | Formats the code with Prettier |
| `npm run build:career` | Regenerates the agent's career facts |
| `npm run build:context` | Builds the site and regenerates the agent's `site-context.md` from its pages |

Set the Sanity variables before running `build:context`. Without them it writes the file with no blog posts in it.

## Where things are

- `app/`: pages and components
- `app/projects/project-data.ts`: the projects shown on the site
- `app/work/career.json`: the work history
- `sanity/`: the blog schema, queries, and client
- `agent/`: the local Q&A agent, a separate project with its own tooling
- `docs/`: guides, including [deploying to Vercel](docs/vercel-deployment.md)

Blog posts are written in Sanity Studio, at `/studio` on the running site.

## Changes and deployment

Pull requests run lint, type-check, and build through GitHub Actions, and Vercel posts a preview. Merging to `main` deploys to production.
