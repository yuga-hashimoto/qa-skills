# qa-skills

[![CI](https://github.com/yuga-hashimoto/qa-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/yuga-hashimoto/qa-skills/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Production-grade QA & Software Testing Agent Skills** for **Claude Code**, **Codex**, **Cursor**, **Gemini CLI**, and any [agentskills.io](https://agentskills.io) compatible agent.

AI coding agents write features fast—and write shallow, flaky, happy-path-only tests just as fast. `qa-skills` gives your agent **16 structured senior QA engineering workflows** so it designs real test matrices, hunts edge cases, eliminates flaky tests, mutation-tests critical logic, catches semantic false-green tests, designs LLM eval suites, and audits AI-generated PRs for quietly weakened assertions.

[日本語版 README](README.ja.md)

## Quickstart (1 Command)

```bash
# Claude Code Plugin Marketplace (zero Node/npx required)
/plugin marketplace add yuga-hashimoto/qa-skills
/plugin install qa-skills@qa-skills

# Universal Agent Skills CLI (works with 70+ coding agents)
npx skills add yuga-hashimoto/qa-skills

# Or use the bundled zero-dependency installer
npx github:yuga-hashimoto/qa-skills                  # Claude Code (~/.claude/skills)
npx github:yuga-hashimoto/qa-skills --agent codex    # Codex (~/.codex/skills)
npx github:yuga-hashimoto/qa-skills --agent gemini   # Gemini CLI (~/.gemini/skills)
npx github:yuga-hashimoto/qa-skills --agent cursor   # Cursor (.cursor/skills)
npx github:yuga-hashimoto/qa-skills --agent agents   # Open standard (.agents/skills)
npx github:yuga-hashimoto/qa-skills --agent all

# Install only specific skills
npx github:yuga-hashimoto/qa-skills --skill qa-mutation-check,qa-assertion-diff-guard

# Install into the current repository only
npx github:yuga-hashimoto/qa-skills --project
```

Zero dependencies. Pure Markdown skills + a single Node installer script + Claude Code Plugin manifest, CI-verified against the [agentskills.io](https://agentskills.io) AAIF specification (≤500 lines/skill) and a static safety audit (zero hidden scripts or remote-exec patterns).

## What's Included (16 Skills)

| Skill | What It Solves |
| :--- | :--- |
| `qa-test-design` | Equivalence partitioning, boundary value analysis, decision tables, and state transitions before writing code |
| `qa-edge-case-hunter` | Systematically uncovers Unicode, timezone/DST, concurrency, idempotency, pagination, and network edge cases |
| `qa-flaky-test-fixer` | Classifies root causes (timing, shared state, clock, races) and replaces sleeps with deterministic waits |
| `qa-e2e-playwright` | Accessible-first locators, `storageState` auth reuse, trace-first debugging, zero `waitForTimeout` |
| `qa-api-contract-testing` | Schema strictness, AuthN/AuthZ (IDOR) matrix, idempotency keys, pagination invariants, error envelopes |
| `qa-mobile-testing` | Android/iOS lifecycle interruptions, permission denials, offline/network transitions, font scaling |
| `qa-pr-test-audit` | Catches AI test theater: empty assertions, over-mocking, tautologies, and untested error branches |
| `qa-false-green-review` | Catches semantic false-green tests static linters miss (mocking SUT, mock echoing, formula re-derivation) |
| `qa-assertion-diff-guard` | Audits `git diff` specifically for quietly weakened, deleted, or skipped assertions before PR merge |
| `qa-mutation-check` | Runs reversible single-line mutations on changed business logic to expose surviving mutants |
| `qa-llm-eval-design` | Designs golden datasets, calibrated LLM-as-a-judge rubrics, and CI regression gates (`promptfoo` / `DeepEval`) |
| `qa-release-readiness` | Structured Go/No-Go checklist covering migrations, rollback paths, smoke suites, and observability |
| `qa-bug-triage-report` | Turns vague bug reports into minimal reproductions, severity/priority ratings, and regression test specs |
| `qa-regression-risk-matrix` | Maps `git diff` blast radius to a prioritized risk-scored regression test plan |
| `qa-security-smoke` | Pre-merge checks for IDOR, injection, secret leaks, SSRF, and mass assignment |
| `qa-performance-budget` | Catches N+1 queries, unbounded memory usage, lock contention, and UI render bloat |

## Example Prompts

Once installed, just describe what you need in natural language:

- *"Use `qa-test-design` to design a test matrix for `src/billing/refund.ts` before writing unit tests."*
- *"Run `qa-assertion-diff-guard` on my current branch diff and flag any weakened or deleted assertions."*
- *"Use `qa-mutation-check` on the discount calculation I just changed and kill any surviving mutants."*

## Related QA & AI-Agent OSS

- [testslim](https://github.com/yuga-hashimoto/testslim) — Compress verbose Go, Jest, Vitest, Pytest, Cargo, Playwright, Gradle & JUnit test logs by 80–95%
- [mobcli](https://github.com/yuga-hashimoto/mobcli) — Token-efficient Go CLI for Android ADB & iOS Simulator automation
- [testlint-ai](https://github.com/yuga-hashimoto/testlint-ai) — Zero-dependency linter & GitHub Action (with SARIF) catching AI-generated test theater

## Contributing

PRs adding real-world QA workflows or improving existing checklists are welcome. Run `npm run validate && npm test` before submitting.

## License

MIT
