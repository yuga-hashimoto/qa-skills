---
name: qa-pr-test-audit
description: Audit pull requests—especially AI-generated PRs—for test theater, weak assertions, over-mocking, untested error branches, and silent regressions.
---
# QA PR Test Audit

Use this skill to review tests in any pull request before approval.

## Red Flags to Catch
1. **Test Theater**: Tests that call a function and only assert `toBeDefined()` or `not.toThrow()`, or contain zero meaningful assertions.
2. **Over-Mocking**: Mocking the unit under test or mocking so heavily that the test only verifies mock wiring, not real logic.
3. **Tautologies**: Asserting mock return values back against themselves (`expect(mockResult).toBe(mockResult)`).
4. **Missing Negative Paths**: Happy path covered, but error handling, permission checks, and fallback branches untouched.
5. **Snapshot Abuse**: Giant unreadable snapshots blindly updated without verifying behavioral intent.

## Audit Output
- **Verdict**: `APPROVE` / `CHANGES_REQUESTED`
- **Coverage Gaps**: Specific changed lines/branches lacking behavioral assertions.
- **Concrete Patch**: Exact test cases to add or rewrite.
