---
name: qa-bug-triage-report
description: Turn messy bug reports, logs, or user complaints into deterministic minimal reproductions, severity/priority ratings, root-cause hypotheses, and regression test specs.
---
# QA Bug Triage Report

Use this skill when triaging incoming bugs or writing high-signal GitHub Issues.

## Structure
1. **One-Line Impact Summary**: Who is affected, what fails, and under what condition.
2. **Severity vs Priority**:
   - `S0/S1`: Data loss, security breach, crash/outage with no workaround.
   - `S2`: Broken core flow with workaround.
   - `S3`: Minor UI/UX defect.
3. **Minimal Reproduction Steps**: Exact environment, preconditions, numbered steps, expected vs actual output.
4. **Root Cause Hypothesis**: Candidate `file:line`, recent suspect commits, and log evidence.
5. **Regression Test Spec**: The exact failing test that should be written first before fixing.
