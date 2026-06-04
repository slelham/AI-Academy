# Prompt Workflow Lab

Treat prompts like **versioned code** in production:

## Recommended workflow

1. **Define success** — What does a good answer look like? Write 2–3 criteria.
2. **Draft v1** — Combine role, context, task, format.
3. **Evaluate** — Run on 5–10 test cases; note failures.
4. **Iterate** — Adjust one variable at a time (role, examples, CoT).
5. **Document** — Store prompt text, model version, and metrics.

## Metrics to track

- Accuracy on golden test set
- Average response length / cost
- User satisfaction or thumbs up/down
- Safety filter trigger rate

## Capstone exercise

Write a system prompt for a "study buddy" that:

- Only helps with learning (no doing homework outright)
- Uses encouraging tone
- Asks one follow-up question per answer
- Outputs under 150 words

Test it in the chat demo, then complete the quiz below.