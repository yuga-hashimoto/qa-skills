---
name: qa-api-contract-testing
description: Verify REST and GraphQL API contracts including schema strictness, auth boundaries, pagination invariants, idempotency keys, and error response consistency.
---
# QA API Contract Testing

Use this skill when testing backend endpoints or reviewing API changes.

## Contract Verification Matrix
1. **Schema & Types**: Required fields present, enum values valid, no unexpected `null` vs omitted key drift, ISO-8601 timestamps.
2. **AuthN / AuthZ Matrix**:
   - Unauthenticated -> `401`
   - Authenticated wrong role / other user's resource (IDOR) -> `403` (or `404` if existence is hidden)
   - Expired/malformed token -> `401`
3. **Validation & Error Shape**: Missing required fields, invalid types, oversized payloads -> consistent `400`/`422` error envelope without leaking stack traces.
4. **Idempotency & Concurrency**: Retrying `POST` with the same `Idempotency-Key` returns the same result without duplicate side effects; `DELETE` twice is safe.
5. **Pagination & Filtering**: Empty list, cursor boundary, invalid sort/filter params, stable ordering across pages.
