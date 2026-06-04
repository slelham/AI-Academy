# Training Loop & Hyperparameters

A typical supervised fine-tuning loop:

1. Load base model (frozen or quantized)
2. Attach adapters (LoRA)
3. Forward pass → compute loss on assistant tokens only
4. Backprop → update adapter weights
5. Validate each N steps → checkpoint best

## Key hyperparameters

- **Learning rate** — Start ~1e-4 to 2e-4 for LoRA; lower if loss spikes
- **Batch size** — Limited by GPU; use gradient accumulation
- **Epochs** — Often 1–3; more risks memorization
- **Max sequence length** — Truncate thoughtfully; keep critical context

## Use the ML playground

Classification intuition maps to fine-tuning: **separating classes** ≈ teaching the model a decision boundary in embedding space. Overlapping clusters in the playground = overlapping labels in your JSONL.

## Watch for

- Loss down, quality flat → wrong labels or evaluation metric
- Quality up on train, down on val → overfit
- Catastrophic forgetting → mix general instruction data (~5–10%)