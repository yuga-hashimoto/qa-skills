---
name: qa-edge-case-hunter
description: Systematically uncover hidden edge cases across data types, concurrency, timezones, Unicode, network failures, and idempotency in code or specs.
---
# QA Edge Case Hunter

Use this skill during PR review, spec review, or bug prevention audits.

## Edge Case Checklist
1. **Strings & Unicode**: Empty `""`, whitespace-only `"   "`, RTL/emoji/surrogate pairs (`"👨‍👩‍👧‍👦"`), SQL/HTML/shell metacharacters, 10KB+ payloads, leading/trailing spaces.
2. **Numbers & Money**: `0`, `-0`, negative values, `NaN`, `Infinity`, floating-point rounding (`0.1 + 0.2`), `MAX_SAFE_INTEGER`, currency minor-unit truncation.
3. **Time & Dates**: UTC vs local timezone, DST spring-forward/fall-back, leap day (`Feb 29`), month-end (`Jan 31 + 1 month`), clock skew, expired tokens mid-request.
4. **Concurrency & Idempotency**: Double-click / duplicate webhook delivery, race between read-modify-write, out-of-order events, partial batch failure.
5. **Collections & Pagination**: 0 items, 1 item, exact page-size boundary (`N`, `N+1`), duplicate IDs, unstable sort keys causing skipped/repeated rows.
6. **I/O & Network**: Timeout, 429 rate-limit, 502/503 transient failure, truncated JSON, offline mode, disk full.

## Output Format
For each discovered risk, report:
- **Location** (`file:line` or spec section)
- **Trigger** (exact input/timing)
- **Failure Mode** (what breaks)
- **Recommended Guard + Test Case**
