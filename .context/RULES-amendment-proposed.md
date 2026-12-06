# Proposed Governance Amendment: AGENTS.md Rule 3 Exception Process

> Status: Proposed in immediate-risk remediation pass (`2026-12-06`). Human approval required before merging into `.context/RULES.md` and `AGENTS.md`.

## Proposed Subsection (`AGENTS.md` Section 3 - Rule 3 & `.context/RULES.md` R-06)

### Rule 3 Exception Process (Security Maintenance Window)
Updating versions of **existing** declared packages or transitive lockfile resolutions in `package.json` / `package-lock.json` is permitted only under all of the following conditions:
1. The repository owner explicitly authorizes a bounded security maintenance window naming the approved package/major-version scope.
2. Each version update strictly reduces or eliminates open CVE / advisory severity counts (patch/minor bumps preferred; major-version bumps require explicit per-package sign-off and migration check).
3. No unrelated packages are added, and lockfile changes remain isolated from functional UI edits in a dedicated `fix(security): ...` commit.
4. `npm test` (spec leak audit, 150-line budget, secret scan, unit/icon/regression suites, `tsc --noEmit`, `eslint`) and `npm run build` pass after the update.
