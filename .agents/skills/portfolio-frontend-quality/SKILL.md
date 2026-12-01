---
name: portfolio-frontend-quality
description: >-
  End-to-end frontend design, engineering, content verification, accessibility,
  and browser QA workflow for this personal software engineering portfolio. Use
  when planning, designing, reshaping, auditing, or implementing UI pages,
  design tokens, components, responsive layouts, or accessibility fixes in this
  repository.
---

# Portfolio Frontend Quality Workflow

Execute this 12-stage workflow whenever designing, modifying, or auditing frontend surfaces in this portfolio repository. Keep Google Antigravity's native skill system distinct from third-party design skills: rely on Antigravity's workspace discovery (`.agents/skills/`) to load skills on demand, and activate the companion workspace skills `ui-ux-pro-max` and `frontend-design` natively when reaching their stages below instead of duplicating their guides.

## Non-Negotiable Ground Rules

### Anti-Hallucination & Content Truthfulness
Never invent, extrapolate, or embellish:
- Employment history or job titles
- Clients or freelance engagements
- Certifications or licenses
- Awards or rankings
- Project outcomes or case study claims
- Business metrics or revenue impact
- User counts or traffic figures
- Performance improvements or benchmarks
- GitHub statistics, stars, or commit counts
- Testimonials or endorsements
- Professional achievements or degree honors

Use only verified data stored in `src/content/resume.json`, `src/content/case-studies/*.json`, validated GitHub/telemetry accessors, or explicit user input. Separate outputs strictly into **Known Facts** (observed in files or tool output), **Assumptions**, and **Missing Information**. Never present an assumption as a fact; if required content is missing, halt and confirm with the user rather than writing placeholder claims.

### Anti-Slop & Governance Guardrails
Reject generic AI design patterns and enforce `AGENTS.md` plus `.context/` governance:
- Reject unnecessary decorations, generic skill progress bars, fake terminal interfaces (keep real terminal/code framing strictly scoped to interactive code sandboxes like `/lab/canvas` or explicit system error diagnostics), fake GitHub activity, random ambient animations, repetitive SaaS-style card grids, and generic portfolio copywriting.
- Follow `AGENTS.md` B-series rules and `DESIGN.md`: solid backgrounds everywhere except `<Header>` glassmorphism; no gradient overuse; `rounded-full` restricted to action buttons and status indicators; no icon-in-badge prefixes on every heading; semantic tokens from `src/app/tokens.css` and `tailwind.config.js` rather than arbitrary hex values; $\le 150$ lines per file under `src/`; zero `.context/` imports or specification IDs in app code or UI copy; zero new npm packages without explicit approval.

---

## 12-Stage Portfolio Workflow

### 1. Repository Inspection
1. Read `AGENTS.md`, `DESIGN.md`, `package.json`, `tailwind.config.js`, `src/app/tokens.css`, `src/app/typography.css`, and `src/app/globals.css`.
2. Inspect `.context/PRD.md`, `.context/ARCHITECTURE.md`, and `.context/RULES.md` to confirm frozen routes, rendering strategies (`force-static`, `force-dynamic`, `revalidate: 60`), three-layer boundaries, and negative constraints.
3. Inspect target routes under `src/app/` and components under `src/components/`.

### 2. Product and Audience Understanding
1. Confirm from `.context/PRD.md` that the product is Kamil Hisham's personal software engineering portfolio, targeting engineering leads, hiring managers, senior engineers, and technical recruiters.
2. Optimize page hierarchy and CTAs around primary conversion goals: evaluating verified backend/full-stack project depth, reviewing resume credentials (`/about`, `/resume.pdf`), and initiating contact (`/contact`).
3. Reject out-of-scope additions (blogs, CMS, auth, analytics suites, or unapproved routes).

### 3. Portfolio Content Verification
1. Read `src/content/resume.json` and `src/content/case-studies/*.json` plus Zod schemas in `src/lib/validators/`.
2. Audit all visible copy, metrics, dates, technologies, links, and labels against verified JSON fields and live accessor responses.
3. Classify every piece of copy as Known Fact, Assumption, or Missing Information before designing around it.

### 4. Visual Direction Selection
1. Derive aesthetic direction from authentic systems/backend engineering vernacular and the existing Mineral Ink & Viridian system (`src/app/tokens.css`).
2. Spend visual emphasis deliberately in one focal place per page (typographic hierarchy, structured case study presentation, or purposeful interactive module) and keep surrounding surfaces calm and editorial.

### 5. Design System Creation
1. Maintain two-tier semantic tokens (primitive scales -> semantic roles -> Tailwind utilities) across `src/app/tokens.css`, `src/app/typography.css`, and `tailwind.config.js`.
2. Verify light, dark, and system color modes, monospace tabular alignment (`font-mono`), semantic typography roles, and `DESIGN.md` icon/sizing specifications.
3. Never create or mutate `.context/` files inside `public/` or import them into `src/`.

### 6. UI/UX Pro Max Design Research
1. Activate the workspace `ui-ux-pro-max` skill (and sibling design skills in `.agents/skills/` only if needed) via Antigravity skill invocation.
2. Run focused local queries with `.agents/skills/ui-ux-pro-max/scripts/search.py` (`python` on Windows, `python3` on POSIX):
   - System direction: `search.py "<product and domain terms>" --design-system -p "Kamil Portfolio"`
   - Targeted UX/a11y outcomes first: `search.py "<specific outcome>" --domain ux` or `--domain icons`
   - Stack rules after UX outcome: `search.py "<pattern>" --stack nextjs` or `--stack html-tailwind`
3. Validate returned suggestions against `AGENTS.md`, `DESIGN.md`, and real project constraints; discard anything incompatible before editing code.

### 7. Anthropic Design Critique
1. Activate the workspace `frontend-design` skill natively and perform a two-pass design plan and critique before touching UI code.
2. Check draft layouts and copy against cliché AI tells: overuse of tracked ALL-CAPS eyebrows, repetitive cards for plain prose, decorative stat tiles without factual grounding, unmotivated hover transforms, and robotic button labels.
3. Remove non-essential visual chrome and tighten copy until every element earns its space.

### 8. Frontend Implementation
1. Preserve existing Next.js 15 App Router architecture, React Server Component boundaries, Zod validation, and typed `AccessorResult<T>` error/loading/empty states.
2. Make minimal, surgical edits strictly scoped to the task; keep every file in `src/` at or below 150 lines; use zero `any`, zero inline `style={{ ... }}`, and zero unapproved dependencies.
3. Implement genuine interactive state (Zustand stores, validated Server Actions, keyboard-operable controls) rather than static simulations.

### 9. Responsive Behavior
1. Verify fluid behavior across `320px`, `375px`, `425px`, `768px`, `1024px`, `1440px`, and `2560px` viewports.
2. Eliminate horizontal overflow without hiding clipping via `overflow-x: hidden` on `html`/`body`; verify `min-w-0` containment, table mobile card fallbacks, readable measure (`< 80ch`), and clean text wrapping without fractured badges or timestamps.

### 10. Accessibility
1. Enforce WCAG 2.2 AA targets: $\ge 4.5:1$ normal text contrast, $\ge 3:1$ UI/large-text contrast, semantic landmarks, logical heading order, and honest target framing (no unverified compliance guarantees).
2. Verify full keyboard navigation, crisp `:focus-visible` outlines (`var(--border-focus)` / `focus-visible:ring-2`), $\ge 44\times 44$px interactive touch targets, `aria-hidden="true"` on decorative icons, explicit `aria-label` on icon-only buttons, live announcements on async form changes, and full `prefers-reduced-motion: reduce` support.

### 11. Browser Verification
1. Build and serve the real app locally (`npm run build` then `npm run start`), or inspect a running preview server.
2. When browser tools are available, invoke the `browser` subagent (or project Playwright checks) to inspect desktop and mobile viewports in both light and dark modes, testing interactive flows (navigation, theme toggle, work filters, layout switcher, contact validation, keyboard focus).
3. Record observed DOM/visual behavior and fix real defects verified in screenshots before proceeding.

### 12. Final Quality Review
1. Run the full verification pipeline:
   - `npm test` (`audit:leak`, `audit:lines`, `audit:secrets`, `test:unit`, `typecheck`, `lint`)
   - `npm run build`
   - `npm run audit:bundle`
   - `npm run test:smoke` (against a live `next start` server)
2. Inspect `git status` and `git diff --stat` to confirm zero collateral edits, zero leaked secrets, and compliance with the 150-line file limit.
3. In the final summary, report only directly verified files, commands run, test outcomes, browser observations, and remaining gaps or limitations.
