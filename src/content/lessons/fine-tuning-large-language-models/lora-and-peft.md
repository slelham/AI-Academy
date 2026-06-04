# LoRA & Parameter-Efficient Fine-Tuning

**LoRA** (Low-Rank Adaptation) trains small matrices that sit alongside frozen base weights.

## Intuition

Full weight matrices are huge; updates often lie in a **lower-dimensional subspace**. LoRA learns ΔW ≈ A × B with rank `r` much smaller than full dimension.

## Why teams use it

- **Less GPU memory** — Especially with QLoRA (quantized base + adapters)
- **Faster iteration** — Swap adapter files per customer or task
- **Smaller artifacts** — Ship 50MB adapters instead of 70GB base weights

## Practical knobs

| Hyperparameter | Typical starting point |
|----------------|------------------------|
| Rank `r` | 8–64 |
| Alpha | 2× rank |
| Target modules | `q_proj`, `v_proj` (expand if underfitting) |
| Dropout | 0.05–0.1 |

## Try the chat demo

Draft a **system prompt** vs imagine a **LoRA adapter** specialized for medical chart summaries—note how adapters bake in style without 2,000 tokens of instructions every call.