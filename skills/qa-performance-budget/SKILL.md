---
name: qa-performance-budget
description: Detect performance regressions early by checking for N+1 queries, unbounded loops, missing indexes, memory leaks, and frontend bundle or render bloat.
---
# QA Performance Budget

Use this skill when reviewing data-heavy endpoints, background jobs, or UI components.

## Checks
1. **Database**: Look for queries inside loops (N+1), `SELECT *` on wide tables, missing pagination limits, unindexed `WHERE`/`ORDER BY` columns.
2. **Memory & Streams**: Loading entire large files/datasets into memory instead of streaming; uncleaned event listeners/timers/subscriptions.
3. **Concurrency & Locking**: Holding DB transactions open across external HTTP calls; missing timeouts on outbound requests.
4. **Frontend / Mobile**: Unnecessary full-list re-renders, unoptimized images, synchronous blocking work on the main/UI thread.
5. **Verification**: Propose a concrete benchmark or load test command with explicit pass/fail latency and memory thresholds.
