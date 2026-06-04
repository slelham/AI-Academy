# Deployment, Monitoring & Guardrails

Shipping a fine-tuned model is **MLOps + safety**, not a notebook export.

## Version everything

- Base model ID + adapter hash
- Dataset version and filter rules
- Training config (YAML/JSON)
- Evaluation report attached to the release

## Monitoring in production

- Request volume, latency, error rate
- **Drift** — Input length distribution, new vocabulary spikes
- **Quality proxies** — Thumbs down, human review queue, automated judges
- Cost per successful task

## Guardrails layer

Even fine-tuned models need:

- Input filters (PII, injection attempts)
- Output schema validation
- Policy classifiers or secondary safety model
- Rate limits and abuse detection

## Rollback plan

Keep the previous adapter live behind a feature flag. If error rate doubles, revert in one config change—not a panicked retrain.