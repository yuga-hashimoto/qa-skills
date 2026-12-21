---
name: qa-llm-eval-design
description: Design reproducible evaluation suites, golden datasets, calibrated LLM-as-a-judge rubrics, and CI regression gates for LLM and AI-powered product features. Use when testing prompts, RAG pipelines, tool-calling agents, or model upgrades.
license: MIT
---
# QA LLM & AI Feature Evaluation Design

Stochastic AI features cannot be verified with exact-string unit assertions. Use this protocol to build deterministic property checks, human-calibrated evals, and CI regression gates.

## Workflow
1. **Separate deterministic vs. semantic checks**:
   - **Deterministic layer (must pass 100%)**: JSON schema / structured output validity, tool-call argument schemas, citation URL resolution, latency & token budgets, and safety/PII blocklists.
   - **Semantic layer (thresholded)**: Groundedness/faithfulness to retrieved context, task completion, refusal accuracy on out-of-scope prompts.
2. **Build a stratified golden dataset**:
   - Cover happy paths, ambiguous queries, adversarial/prompt-injection inputs, out-of-scope fallback cases (verifying the model admits uncertainty rather than hallucinating), and real production failure traces ("trace-to-dataset").
   - Audit for PII and train/eval leakage before committing fixtures.
3. **Calibrate any LLM-as-a-judge**:
   - Never trust an uncalibrated judge—an LLM grading another LLM without human ground truth launders errors.
   - Score a held-out sample with human labels first and pin the judge prompt, model version, and explicit rubric criteria (pass/fail or 0–3 anchored scale).
4. **Eliminate AI-eval anti-patterns**:
   - No brittle exact-string assertions (`expect(reply).toBe("...")`) on free-form outputs.
   - No single-run pass claims on high-variance prompts—run multi-trial pass@k or pass^k where reliability matters.
   - Always include latency, token cost, and safety regression bounds in CI (e.g., via `promptfoo` or `DeepEval`).

## Output Format
- **Eval Matrix**: Category, sample input, deterministic assertions, semantic rubric & threshold, and target CI tool (`promptfoo` YAML or `DeepEval`/pytest).
- **CI Gate Policy**: Blocking thresholds (schema/safety 100%, groundedness floor, max latency/cost delta) vs. advisory metrics.
