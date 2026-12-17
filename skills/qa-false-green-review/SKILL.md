---
name: qa-false-green-review
description: Detect semantic false-green tests that static linters cannot prove—mocking the unit under test, echoing mock return values, re-deriving production formulas as expected values, or asserting mock calls instead of observable outcomes. Use when auditing AI-generated or high-mock test suites.
license: MIT
---
# QA False-Green Test Review

Static linters catch structural test smells (empty tests, tautologies, sleeps), but AI-generated suites frequently pass CI while proving nothing semantically. Run this protocol in-context—no nested LLM calls required.

## Workflow
1. **Structural pass first**: If `testlint-ai` is available, run `npx github:yuga-hashimoto/testlint-ai <target> --strict` to clear mechanical smells first.
2. **Classify each test's real claim**: State in one sentence what production behavior should break this test if regressed.
3. **Hunt the 6 semantic false-green patterns**:
   - **Mocking the Subject Under Test (SUT)**: Stubbing the function/method being tested or replacing its core collaborator with a mock that encodes the expected answer.
   - **Mock Echo / Mirroring**: Setting `mock.returnValue = X` and asserting `result === X` without exercising any transformation or state change.
   - **Formula Re-derivation**: Copying production calculation logic into the test to compute `expected`, so a bug in the formula passes both sides identically.
   - **Interaction-Only Theater**: Asserting only `toHaveBeenCalled()` / `toHaveBeenCalledTimes(1)` while ignoring arguments, side effects, or persisted state.
   - **Spec-Contradicting Setup**: Hardcoding impossible fixtures or bypassing validation layers so the test passes on inputs that fail in production.
   - **Vacuous Loop / Conditional Assertions**: Putting assertions inside `for` loops over potentially empty arrays or `if` branches that silently skip when the condition is false.
4. **Adversarial verification**: For every suspicious test, ask: *"If I delete the core business rule in production code, does this test still pass?"* If yes, mark it as **False-Green (High)**.

## Output Format
- **Verdict**: `X false-green test(s) found across Y file(s)`
- **Findings Table**: File & line, test name, pattern category, why it stays green when broken, and concrete behavioral replacement assertion.
- **Keep vs. Rewrite Priority**: Rank fixes by business-logic risk (auth, billing, data integrity first).
