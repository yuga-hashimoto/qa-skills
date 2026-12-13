---
name: qa-mutation-check
description: Verify that unit and integration tests actually catch real bugs by running targeted, reversible single-line mutations on changed business logic and reporting surviving mutants. Use after writing or reviewing tests for critical logic.
license: MIT
---
# QA Mutation Check

Use this skill after writing or updating tests to prove the suite fails when business logic breaks—not just that it passes on the happy path.

## Workflow
1. **Scope to changed logic**: Inspect `git diff` and pick 3–5 high-risk expressions in production code (boundary checks, auth/permission guards, arithmetic/rounding, fallback branches, error returns).
2. **Apply one minimal mutant at a time** (always revert immediately after each run):
   - **Boundary flip**: `<` ↔ `<=`, `>` ↔ `>=`, off-by-one `+ 1` / `- 1`
   - **Boolean / guard inversion**: `==` ↔ `!=`, `&&` ↔ `||`, remove an early `if (!authorized) return`
   - **Return / state sabotage**: return `0`, `null`, empty slice/array, or skip a side effect
3. **Run the narrowest relevant test suite** (prefer `testslim -- <test-cmd>` to keep output compact).
4. **Record result**:
   - **Killed**: at least one test failed for the right reason.
   - **Survived**: all tests still passed → the test suite has a real blind spot.
5. **Restore working tree**: Ensure `git diff` contains zero leftover mutations before proposing new tests.

## Output Format
- **Mutation Score**: `X / Y mutants killed`
- **Surviving Mutants Table**: File, line, mutation applied, why existing tests missed it.
- **Targeted Tests to Add**: Minimal behavioral assertions that kill each surviving mutant.
