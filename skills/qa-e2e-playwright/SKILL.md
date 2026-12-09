---
name: qa-e2e-playwright
description: Write maintainable, fast, zero-flake Playwright E2E tests using accessible locators, network determinism, auth storage reuse, and trace-first debugging.
---
# QA E2E Playwright

Use this skill when creating or refactoring Playwright E2E tests.

## Locator Priority (Strict Order)
1. `getByRole()` with accessible name
2. `getByLabel()` / `getByPlaceholder()`
3. `getByText()` (exact when possible)
4. `getByTestId()` (only when semantic role is unavailable)
- **Forbidden**: Brittle CSS chains (`.div > span:nth-child(3)`), dynamic class names, XPath.

## Architecture Rules
- Reuse authenticated state via `storageState` in setup projects instead of logging in through UI on every test.
- Use web-first assertions (`await expect(locator).toHaveText(...)`) — never `page.waitForTimeout()`.
- Stub only third-party unstable APIs; keep core app APIs real in critical-path E2E tests.
- Capture `trace: 'on-first-retry'` and `screenshot: 'only-on-failure'` in config.
- Keep each test atomic and independent so full parallelization (`fullyParallel: true`) never collides.
