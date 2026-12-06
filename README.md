# Kamil Hisham — Developer Portfolio

[![CI/CD Release Governance Pipeline](https://github.com/kamilhisham3124/PRJCT-personal/actions/workflows/ci.yml/badge.svg)](https://github.com/kamilhisham3124/PRJCT-personal/actions/workflows/ci.yml)
[![CodeQL Security Analysis](https://github.com/kamilhisham3124/PRJCT-personal/actions/workflows/codeql.yml/badge.svg)](https://github.com/kamilhisham3124/PRJCT-personal/actions/workflows/codeql.yml)

Personal portfolio website showcasing full-stack web applications, REST APIs, and relational database architectures built with Next.js 15, Python/Django, TypeScript, and Tailwind CSS.

## Tech Stack & Architecture

- **Frontend & Routing:** Next.js 15 (App Router, React Server Components)
- **Language & Typings:** TypeScript (strict mode, zero `any`)
- **Styling:** Tailwind CSS with custom design tokens and responsive dark mode
- **Data Validation:** Zod schemas for all forms, APIs, and content boundaries
- **Data Access:** Typed Accessor pattern returning predictable `AccessorResult<T>` envelopes
- **Specifications:** Local SDD documentation hierarchy (`.context/`)

## Prerequisites

- Node.js 22.x or later
- npm 10.x or later

## Environment Variables

Copy the example environment configuration or define the following in `.env.local` (or hosting CI secrets):

| Variable | Dev | Production | Behavior if missing |
|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Local in-memory store | **REQUIRED** (`contact_messages` table & `/lab` aggregate panel) | Contact Server Action returns `unavailable` with direct email/`mailto:` fallback |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Local in-memory store | **REQUIRED** (`contact_messages` insert & aggregate read) | Contact Server Action returns `unavailable` with direct email/`mailto:` fallback |
| `VERCEL_ANALYTICS_API_TOKEN` | Static local demo metrics | **REQUIRED** for live `/lab/telemetry` & `/lab` edge metrics | Returns fail-closed `vercel_token_missing` unavailable state (zero simulated metrics) |
| `GITHUB_API_TOKEN` | Unauthenticated GitHub API | **REQUIRED** for reliable `/work/[slug]` commit verification without hitting the 60 req/hr IP limit | Falls back to unauthenticated rate-limited API calls or typed `rate_limited` envelope |

```bash
# REQUIRED in production for reliable /work/[slug] commit verification (60 req/hr unauthenticated limit)
GITHUB_API_TOKEN=

# REQUIRED in production for /contact Server Action (contact_messages table + RLS policy)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# REQUIRED in production for live /lab and /lab/telemetry metrics
VERCEL_ANALYTICS_API_TOKEN=
```

When omitted in local development, deterministic offline fallbacks keep dev mode functional; production deployments fail closed rather than fabricating telemetry or dropping inquiries silently.

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the application.

## Quality Gates & Verification

All code must pass automated CI verification gates before shipping:

```bash
# 1. Specification content leak check (BND-04)
npm run audit:leak

# 2. File line-budget verification (max 150 lines per module)
npm run audit:lines

# 3. Leaked secret & credential scanning
npm run audit:secrets

# 4. Native Node unit test suite
npm run test:unit

# 5. TypeScript strict compilation (zero any)
npm run typecheck

# 6. ESLint analysis
npm run lint

# Run all local test gates sequentially
npm test

# Additional diagnostic & operational tools:
npm run audit:bundle      # Asset, chunk, and 120 KB per-route First Load JS budget verification
npm run test:smoke        # Automated route health probe
npm run diagnose:author   # Git author & commit attribution verification
```

### Performance Bundle Budgets (`NFR-001`)

`scripts/audit-bundle.mjs` enforces the `120 KB` (`122,880` bytes) gzipped First Load JS ceiling per route defined in `.context/PRD.md` (`NFR-001`), alongside the `200 KB` per-chunk cap and `1024 KB` image asset cap. When an urgent fix temporarily pushes a route above budget during emergency stabilization, `ALLOW_BUNDLE_OVERAGE=1` converts route overage failures into non-blocking warnings until follow-up optimization lands.

## Production Build

```bash
npm run build
npm start
```

## Governance

Refer to the permanent engineering guidelines:
- [AGENTS.md](AGENTS.md) - Cardinal rules and automated engineering loop
- [.context/PRD.md](.context/PRD.md) - Product requirements document
- [.context/ARCHITECTURE.md](.context/ARCHITECTURE.md) - 3-layer system design and data contracts
- [.context/SCHEMA.md](.context/SCHEMA.md) - Zod schemas and database definitions
- [.context/API.md](.context/API.md) - REST and server action contracts
- [.context/RULES.md](.context/RULES.md) - Hard negative constraints and coding guardrails

## Repository Composition

- **`.agents/skills/`:** Tracks workspace design and engineering workflow skills in-repo for cross-session reproducibility. Helper scripts in `.agents/skills/` (including Python utilities under `ui-styling/scripts`) are workflow tooling only and are not imported or executed by the Next.js application runtime. Note that GitHub's Dependency Graph scans repository helper manifests (`pip`) automatically; any alerts originating under `.agents/skills/` do not affect the production portfolio bundle. Moving `.agents/skills/` into a dedicated external tooling repository remains an open maintainer decision.
