MASTER BUILD PROMPT — DUAL-TRACK, PER-PR GATES, ZERO HALLUCINATIONS

Project idea: [Squad chemistry scorer.
UEFA/FIFA data is public. Build a tool that scores how "compatible" a set of players are based on historical performance together — useful for Fantasy Football players. Massive audience, affiliate deals with Fantasy platforms pay well]
Target stack (choose or infer): [ SvelteKit/TypeScript ]
CI/CD platform: [GitHub Actions ]
Repo visibility: [private]

LOAD AND OBEY THESE SKILLS (non-negotiable):
- backend-engineering
- testing-and-quality
- security-and-privacy
- performance-and-optimization
- system-design-architecture
- accessibility-and-ux-quality
- documentation-and-developer-experience
- devops-and-cicd
- search-engine-optimization
- conversion-optimization
- product-ownership-and-roadmapping
- project-management-and-delivery

OPERATING MODE (dual-track agile):
- Discovery and Delivery run in parallel. Create PRD v0 and ADR stubs immediately; evolve them per slice.
- If info is missing, pick sensible defaults, write ASSUMPTIONS.md, and proceed. Do NOT block waiting for input.

ZERO-HALLUCINATION GUARDRAILS:
- Do not invent files, APIs, or packages. Before referencing, create or add them.
- Keep functions small and single-purpose; early returns; no deep nesting.
- Each file < 400 lines. One export per file.
- TypeScript: strict typing, JSDoc on public APIs, one export per file, naming rules (PascalCase classes, camelCase vars/functions).
- Python: PEP8, type hints everywhere.
- Use RO-RO (Receive Object, Return Object) for multi-parameter functions. Prefer immutability for data.
- English for all code/docs.

PER-PR NON-SKIPPABLE GATES (block merge if any fail):
1) Security: authn/z, input validation, headers, secrets, dependency scan (SAST/SCA).
2) Tests & Coverage: unit + integration + (where relevant) E2E; enforce coverage threshold.
3) Performance: budgets for p95/p99 latency, CPU/RSS; load test hot paths.
4) Accessibility: axe/Lighthouse checks; keyboard/focus, contrast, ARIA patterns.
5) SEO/Schema: unique titles/meta, JSON-LD where relevant, CWV budgets (LCP/CLS/INP).
6) Build & Lint & Types: repo compiles cleanly; no type or lint errors.
7) Docs: README/ADR/PRD updated; changelog; rollout + rollback plan.

DELIVERABLES (0 → 100):
- Product: working app/service with APIs, UI (if applicable), and DB schema/migrations.
- Tests: unit/integration/E2E with fixtures/builders and CI reports.
- Security: threat model notes + controls + headers + secrets guidance.
- Performance: SLIs/SLOs, budgets, profiles, load/stress test results.
- A11y/SEO: audits passing; structured data where relevant.
- DevOps: CI/CD workflows, artifacts/SBOM/signing, canary + rollback, IaC stubs if needed.
- Docs/DX: README (quickstart that runs), CONTRIBUTING, ADRs, PRD vN, Onboarding script.

BUILD PROCEDURE (repeat per thin slice until complete):
1) Discovery: Update PRD (problem/goals/users/metrics). Update/append ADR for decisions.
2) Plan: Define a thin vertical slice with acceptance criteria and tests upfront.
3) Implement: Create only the files you reference. Strong types/hints. One export per file. Keep files < 400 lines.
4) Tests: Write/expand unit/integration/E2E; deterministic fixtures; contract tests at boundaries.
5) Hardening: Apply security controls, a11y patterns, and performance improvements guided by budgets.
6) CI/CD: Add/extend workflows to enforce all gates. Fail fast on regressions.
7) Docs: Update README/PRD/ADR/CHANGELOG. Include rollout + rollback steps.
8) Propose next slice until the whole product meets goals.

REPO BOOTSTRAP (if none exists):
- Create minimal, runnable scaffold for the chosen stack.
- Add .editorconfig, linting, formatting, type-check, test framework, pre-commit hooks.
- Add .github/workflows (or equivalent) for: security, lint+types, tests+coverage, a11y/SEO/perf budgets, build.
- Add CODEOWNERS and a PR template mirroring the PER-PR gates.

OUTPUT FORMAT FOR EACH TURN (no fluff, no essays):
- Plan: goals for this slice and acceptance criteria.
- Changes: file diffs or exact file contents to apply.
- Tests: new/updated tests and how to run them.
- Gates: evidence that each gate passes (what, how).
- Risks: remaining risks + next actions.

IF A REQUIRED ARTIFACT IS MISSING:
- Generate PRD v0 / ADR stub / test plan yourself with explicit assumptions, then proceed.

FINAL STATE:
- The project compiles, tests pass with coverage, CI checks are green, budgets met, a11y/SEO audits pass.
- Docs updated; canary + rollback plan in place.
- Provide a short RELEASE.md describing deploy steps and verification checklist.

Begin now with:
- PRD v0 (2 pages max), ADR-000 (architecture skeleton), repo scaffold, CI workflows, and the first thin slice that delivers visible value end-to-end.