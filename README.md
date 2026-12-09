# qa-skills

[![CI](https://github.com/yuga-hashimoto/qa-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/yuga-hashimoto/qa-skills/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Production-grade QA & Software Testing Agent Skills** for **Claude Code**, **Codex**, **Cursor**, and **Gemini CLI**.

AI coding agents write features fast—and write shallow, flaky, happy-path-only tests just as fast. `qa-skills` gives your agent **12 structured senior QA engineering workflows** so it designs real test matrices, hunts edge cases, eliminates flaky tests, and audits AI-generated PRs for test theater.

[日本語版 README](README.ja.md)

## Quickstart (1 Command)

```bash
# Install for Claude Code (default: ~/.claude/skills)
npx github:yuga-hashimoto/qa-skills

# Install for Codex, Gemini CLI, Cursor, or all of them
npx github:yuga-hashimoto/qa-skills --agent codex
npx github:yuga-hashimoto/qa-skills --agent gemini
npx github:yuga-hashimoto/qa-skills --agent cursor
npx github:yuga-hashimoto/qa-skills --agent all

# Install into the current repository only
npx github:yuga-hashimoto/qa-skills --project
```

Zero dependencies. Pure Markdown skills + a single Node installer script.

## What's Included (12 Skills)

| Skill | What It Solves |
| :--- | :--- |
| `qa-test-design` | Equivalence partitioning, boundary value analysis, decision tables, and state transitions before writing code |
| `qa-edge-case-hunter` | Systematically uncovers Unicode, timezone/DST, concurrency, idempotency, pagination, and network edge cases |
| `qa-flaky-test-fixer` | Classifies root causes (timing, shared state, clock, races) and replaces sleeps with deterministic waits |
| `qa-e2e-playwright` | Accessible-first locators, `storageState` auth reuse, trace-first debugging, zero `waitForTimeout` |
| `qa-api-contract-testing` | Schema strictness, AuthN/AuthZ (IDOR) matrix, idempotency keys, pagination invariants, error envelopes |
| `qa-mobile-testing` | Android/iOS lifecycle interruptions, permission denials, offline/network transitions, font scaling |
| `qa-pr-test-audit` | Catches AI test theater: empty assertions, over-mocking, tautologies, and untested error branches |
| `qa-release-readiness` | Structured Go/No-Go checklist covering migrations, rollback paths, smoke suites, and observability |
| `qa-bug-triage-report` | Turns vague bug reports into minimal reproductions, severity/priority ratings, and regression test specs |
| `qa-regression-risk-matrix` | Maps `git diff` blast radius to a prioritized risk-scored regression test plan |
| `qa-security-smoke` | Pre-merge checks for IDOR, injection, secret leaks, SSRF, and mass assignment |
| `qa-performance-budget` | Catches N+1 queries, unbounded memory usage, lock contention, and UI render bloat |

## Example Prompts

Once installed, just describe what you need in natural language:

- *"Use `qa-test-design` to design a test matrix for `src/billing/refund.ts` before writing unit tests."*
- *"Run `qa-pr-test-audit` on my current branch diff and flag any weak assertions or over-mocking."*
- *"Use `qa-flaky-test-fixer` to diagnose why `checkout.spec.ts` fails intermittently in CI."*

## Contributing

PRs adding real-world QA workflows or improving existing checklists are welcome. Run `npm run validate && npm test` before submitting.

## License

MIT
