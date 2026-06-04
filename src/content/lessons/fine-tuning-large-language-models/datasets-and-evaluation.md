# Datasets & Evaluation for LLMs

Fine-tuning quality is **data-limited**, not magic.

## Dataset design

1. **Mirror production** — Same languages, lengths, edge cases, and PII patterns you will see live.
2. **Balanced labels** — Avoid 95% of one class unless that reflects reality and you measure accordingly.
3. **Train / validation / test splits** — Stratified; no duplicate near-copies across splits.
4. **Instruction format** — Consistent templates (system, user, assistant) across all rows.

## Metrics that matter

- **Task accuracy** — Exact match, F1, or human rubric scores
- **Format validity** — JSON parse rate, schema compliance
- **Safety** — Refusal rate on policy violations
- **Latency & cost** — Tokens per request after fine-tune

## Human evaluation

Sample 50–100 outputs per model version. Use a blind rubric (1–5) across reviewers. Disagreement signals unclear guidelines—fix the rubric before adding data.

## Common failure modes

- **Leakage** — Test examples too similar to training
- **Label noise** — Contradictory assistant answers
- **Synthetic-only data** — Models that fail on real user phrasing

Document dataset version `v1.2` next to every checkpoint you ship.