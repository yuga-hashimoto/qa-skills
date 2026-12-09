---
name: qa-flaky-test-fixer
description: Diagnose and permanently eliminate flaky unit, integration, and E2E tests by classifying root causes (timing, shared state, network, clock, ordering) instead of adding retries or sleeps.
---
# QA Flaky Test Fixer

Use this skill whenever a test passes locally but fails intermittently in CI.

## Diagnosis Protocol
1. **Classify Root Cause** (check in this order):
   - **Arbitrary sleeps**: `sleep()`, `waitForTimeout()`, fixed polling intervals.
   - **Shared mutable state**: Global singletons, reused DB rows, non-isolated temp dirs, leaked env vars, port collisions.
   - **Clock / Randomness**: Unmocked `Date.now()`, timezone dependence, `Math.random()` without seed.
   - **Async / Race conditions**: Unawaited promises, React state updates after unmount, animations still transitioning before click.
   - **External network / Order dependence**: Live HTTP calls, tests depending on execution order of prior tests.
2. **Verify Determinism**:
   - Reproduce under stress (`--repeat-each=20`, `go test -count=50 -race`, `pytest --count=20`).
3. **Apply Permanent Fix**:
   - Replace sleeps with condition-based waits (`expect(locator).toBeVisible()`, response promises).
   - Isolate data per test (unique IDs, transaction rollback, fresh temp dir).
   - Freeze clocks and inject deterministic seeds.

## Hard Rules
- Never "fix" flakiness by increasing timeouts blindly or wrapping assertions in retry loops without addressing the root cause.
