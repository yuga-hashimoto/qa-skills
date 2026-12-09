---
name: qa-regression-risk-matrix
description: Analyze a git diff or PR to map blast radius, impacted user journeys, and the minimal high-leverage regression test suite to run.
---
# QA Regression Risk Matrix

Use this skill to decide *what* to test when time or CI budget is limited.

## Steps
1. Inspect changed files (`git diff --stat` / dependency graph).
2. Map each changed module to:
   - **Direct callers & UI flows**
   - **Shared data models / caches / queues**
   - **External integrations / webhooks**
3. Score each impacted flow on `Likelihood (1-3) x Impact (1-3)`:
   - **High (6-9)**: Mandatory automated + exploratory check before merge.
   - **Medium (3-5)**: Targeted integration/unit test.
   - **Low (1-2)**: Existing CI coverage sufficient.
4. Output an actionable test execution plan ordered by risk score.
