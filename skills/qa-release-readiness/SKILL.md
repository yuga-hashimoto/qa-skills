---
name: qa-release-readiness
description: Run a structured Go/No-Go release readiness assessment covering blast radius, migration safety, rollback path, smoke tests, and monitoring alerts.
---
# QA Release Readiness

Use this skill before shipping a major feature, database migration, or production release.

## Go / No-Go Gates
1. **Change Scope & Blast Radius**: Summarize all user-facing and infrastructure changes since last release tag.
2. **Data & Schema Safety**: Are DB migrations backward-compatible with the currently running app version (expand-and-contract)?
3. **Critical Path Smoke Suite**: Auth, core transaction/CRUD, payments/billing, and webhook/background jobs verified on staging.
4. **Rollback Plan**: Document exact rollback command, feature flag kill-switch, and data recovery steps.
5. **Observability**: Dashboards and alerts ready for error rate, p95 latency, saturation, and business KPIs.

## Output
Produce a concise **Release Readiness Scorecard** (`PASS` / `WARN` / `BLOCK`) with owner and mitigation for every non-PASS item.
