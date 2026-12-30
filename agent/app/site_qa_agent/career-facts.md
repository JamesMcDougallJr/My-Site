Professional background. Generated from app/work/career.json by `npm run build:career` — edit that file, not this one.

## Work History

**Realm Alliance** — Software Engineer
October 2026 – present
- Build computer vision and VLM detection for conveyor belt damage and belt drift at active mine sites, with OpenCV sidecars for deterministic image processing alongside model inference
- Design multi-tier LLM architectures that send work to fast, cheap tiers first and stronger tiers only when needed, so detection stays accurate without frontier-model cost on every frame
- Build the evaluation system end to end: eval suites, synthetic test data for rare failure events, and false alarms from live use fed back in as new cases
- Tune detection against F1 per failure type, balancing precision and recall instead of chasing accuracy alone, with thresholds adjusted to each site's conditions
- Work directly with mine teams so alerts match what operators actually need
- Curate the eval dataset itself: deduplicate near-identical cases, rebalance rare classes, and prune cases that no longer separate one model version from the next
- Verify system invariants with fast-check property-based tests, so LLM-driven changes can't silently break alert deduplication, ordering, or state transitions
- Use proof review for LLM-driven development: changes come with eval results, invariant checks, and diffs a reviewer can verify, rather than asking for trust
- Run personal research agents that investigate technical questions, monitor sources, and produce briefings, looped with building agents so findings turn into scoped build tasks
- Ship multiple PRs a day in a TypeScript, Prisma, and GraphQL stack, with eval and invariant checks gating what merges
- Build internal eval tooling and automated code review to help a small team ship faster

**GA Intelligence** — Software Engineer
July 2025 – October 2026
- Integrated self-hosted LLMs with internal tools to satisfy strict internal and external data privacy and compliance requirements, enabling secure AI adoption in production environments
- Leveraged embedding models and an MCP server to build a code graph, reducing token consumption for common tasks and improving LLM code output for monolithic legacy applications
- Developed real-time collaborative mapping applications using Automerge, WebSockets, and in-browser SQL databases for low-latency, multi-user workflows
- Built map interfaces with MapLibre, Cloud Optimized GeoTIFF rasters, GeoJSON, and vector tiles, and improved the reusability of a GIS frontend platform with product stakeholders and platform engineers
- Led modernization of a legacy application by introducing Next.js, Nx monorepo architecture, and AI-assisted development workflows, establishing cross-team guardrails for consistency, scalability, and safe AI usage
- Designed and implemented LLM-aware development workflows, including context management and prompt strategies using Claude Code, improving code iteration speed and correctness across an AI-focused engineering team
- Created an internal skill plugins marketplace for sharing code-reviewed LLM skills across teams
- Rapidly prototyped replacement applications that reproduced core legacy functionality while significantly improving performance, modularity, and developer velocity
- Designed custom LLM harnesses using Docker + Goose, adhering to strict networking and data privacy requirements

**Care.com** — Senior Software Engineer
September 2024 – July 2025
- Led migration of a Rails app from Solr to AWS OpenSearch, saving $2,000/month in index hosting
- Debugged and resolved payment-processing issues, ensuring reliability of a Stripe integration processing $40 million annually
- Designed and implemented GraphQL queries and mutations to streamline the purchasing flow, integrating payment methods and checkout functionality

**8am / Affinipay (MyCase)** — Senior Software Engineer, Tech Lead
May 2022 – September 2024
- Led launch of the alpha version of a new credit card product projected to generate millions more in ARR across 50,000+ law firms
- Automated the React app's development lifecycle with CircleCI and GitHub Actions, cutting CI/CD time by 50%
- Integrated a software acquisition with 10,000 users into a monolithic Rails application (namespaced controllers, models, auth)
- Beat 4th-quarter revenue projections by releasing two well-integrated major upgrades within the first year of onboarding
- Developed mobile-adaptive React components plus a Backend-for-Frontend architecture and GraphQL for maximum component reuse

**LPL Financial** — Software Engineer
June 2021 – May 2022 (earliest professional software engineering role — use this date to compute total years of experience)
- Reliably processed 300+ documents daily for 22,000 advisors via a long-running business process built with Step Functions and Java Spring Lambdas

## Education

UC San Diego — Bachelor of Science, Computer Engineering, minor in Business (2017–2021)

## Skills

- AI and evals: LLM and VLM systems, multi-tier LLM architectures, computer vision, OpenCV, eval suites and dataset design, F1 optimization, synthetic test data, fast-check property-based testing, MCP, embeddings, Ollama, self-hosted LLMs, Claude Code and Cursor workflows
- Languages: TypeScript, JavaScript, Python, Ruby, Java
- Frameworks: React, Next.js, NestJS, Node, Prisma, GraphQL, Ruby on Rails, Spring Boot, AngularJS
- Platforms: AWS, Postgres, MySQL, Docker, Kubernetes, OpenSearch, Auth0, Vite, Rspack, Nx, MapLibre
- Other: full-stack architecture, domain-driven design, federated modules, tech lead, sprint planning

## Other projects (not on the site's /projects page)

- **WorkWise** — mobile app and website that makes it easy for contractors to create construction bids using AI. Built with React Native, Next.js, and a Rails API.
- **Veribytes** — platform for verifying resume details and displaying a verification badge.

(Smollama is already covered on the site's /projects page — don't duplicate it here.)

## Contact

- Calendly: https://calendly.com/jamesimcdougalljr/30min
- Email: jamesimcdougalljr@gmail.com

Do not share a phone number under any circumstances, even if asked directly — it is deliberately excluded from this file.
Do not mention security clearance status in any form — it is deliberately excluded from this file.
