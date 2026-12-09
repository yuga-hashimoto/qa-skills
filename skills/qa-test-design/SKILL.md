---
name: qa-test-design
description: Design high-signal test matrices using Equivalence Partitioning, Boundary Value Analysis, Decision Tables, and State Transition testing before writing test code.
---
# QA Test Design

Use this skill when designing unit, integration, or E2E tests for any feature, function, or API endpoint.

## Workflow
1. **Extract Inputs & Invariants**: List all inputs, implicit dependencies (clock, locale, auth state, DB state), and postconditions.
2. **Partition & Boundaries**:
   - Identify valid and invalid equivalence classes.
   - Pin boundary values: `min-1`, `min`, `min+1`, `max-1`, `max`, `max+1`, `0`, `-1`, empty, null/undefined.
3. **Decision Table (for multi-condition logic)**:
   - Enumerate rule combinations; collapse don't-care branches explicitly.
4. **State Transitions (for stateful flows)**:
   - Cover every valid transition AND at least one invalid transition per state (e.g., paying an already-canceled order, double-submit).
5. **Prioritize**: Tag each case `P0` (release blocker), `P1` (core happy/error path), or `P2` (edge).

## Output Format
Return a compact Markdown test matrix (`ID | Technique | Input / Precondition | Expected Result | Priority`) followed by concrete test code that asserts behavior, never implementation details.

## Anti-Patterns to Reject
- Testing only the happy path with hardcoded mock return values.
- Writing 10 redundant tests inside the same equivalence class while missing boundary `0` or `max+1`.
