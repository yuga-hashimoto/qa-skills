---
name: qa-security-smoke
description: Perform a fast, developer-friendly security smoke check on PRs for IDOR, injection, auth bypass, secret leaks, SSRF, and unsafe deserialization.
---
# QA Security Smoke

Use this skill as a lightweight pre-merge security sanity check (authorized codebases only).

## High-Signal Checks
1. **Authorization (IDOR / BOLA)**: Does every endpoint fetching or mutating a resource by ID verify ownership/tenant scope?
2. **Injection**: Any raw SQL string interpolation, shell `exec` with user input, unsafe `dangerouslySetInnerHTML`, or template injection?
3. **Secrets & PII**: Hardcoded keys, tokens in logs, PII leaked in error responses or client bundles?
4. **SSRF & Open Redirect**: User-controlled URLs fetched server-side without allowlist/private-IP blocking?
5. **Rate Limiting & Mass Assignment**: Auth/reset endpoints rate-limited? Request bodies explicitly allowlisted instead of spreading raw JSON into ORM models?
