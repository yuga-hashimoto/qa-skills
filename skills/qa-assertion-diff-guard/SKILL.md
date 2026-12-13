---
name: qa-assertion-diff-guard
description: Audit git diffs and pull requests specifically for quietly weakened, deleted, or skipped test assertions—the #1 blind spot of AI code reviewers. Use before approving any PR that modifies test files.
license: MIT
---
# QA Assertion Diff Guard

Use this skill whenever a pull request edits existing test files, especially when an AI coding agent "fixed" a failing test.

## High-Risk Diff Patterns to Flag
1. **Assertion Downgrade**: Exact checks replaced with weaker ones (`toEqual` → `toBeDefined`, `assert x == 200` → `assert x is not None`, exact error message check removed).
2. **Silent Deletion**: Removed `expect(...)`, `assert`, `t.Fatal`, or entire negative-path test cases without a matching specification change.
3. **Bypass Additions**: Newly added `.skip`, `.only`, `xit`, `@pytest.mark.skip`, `t.Skip`, `testlint-ignore`, or empty `catch {}` / `except: pass`.
4. **Expectation Fitting**: Hardcoded expected outputs blindly changed to match broken implementation output (e.g., snapshot updates or swapped expected constants without explaining why the requirement changed).
5. **Broadened Error Matching**: `pytest.raises(ValueError, match=...)` loosened to `pytest.raises(Exception)` or `toThrow("specific")` loosened to `toThrow()`.

## Verification Steps
1. Run `git diff origin/main...HEAD -- '*test*' '*spec*' '*_test.go' 'test_*.py'` to isolate all test changes.
2. Optionally run `npx github:yuga-hashimoto/testlint-ai . --strict` to catch static test-theater patterns automatically.
3. For every removed or loosened assertion, verify whether an explicit product/API requirement change justifies it.

## Audit Output
- **Verdict**: `PASS` / `BLOCK_MERGE`
- **Flagged Diffs**: File, line, before → after assertion, and risk explanation.
- **Required Restoration**: Exact assertion to restore or strengthen before merge.
