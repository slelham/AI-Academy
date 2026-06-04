# When to Fine-Tune vs Prompt

Advanced practitioners choose the **smallest effective intervention**:

## Start with prompting when…

- You need results **today** with no labeled dataset
- The task changes frequently (weekly policy updates)
- A strong base model already handles 80%+ of cases

## Consider fine-tuning when…

- You have **consistent, repeatable** inputs/outputs (support macros, JSON extraction, domain tone)
- Prompting costs too much at scale (long system prompts every request)
- You need **reliable style or format** that few-shot prompting cannot stabilize

## Full fine-tune vs parameter-efficient (LoRA)

| Approach | Cost | Best for |
|----------|------|----------|
| Full fine-tune | Highest | Foundation-level changes, huge bespoke datasets |
| LoRA / QLoRA | Lower | Most product teams customizing behavior |
| Prompt / RAG | Lowest | Knowledge injection without weight changes |

## Steven's rule of thumb

> If you cannot write 200 high-quality (input, output) pairs for your task, fix data and prompting before you fine-tune.

Next: how to build datasets and evaluation harnesses that survive production.