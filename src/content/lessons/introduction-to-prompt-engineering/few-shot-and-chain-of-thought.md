# Few-Shot & Chain-of-Thought

## Few-shot prompting

Show the model **examples** of input → output pairs before your real request:

```
Input: "happy" → Sentiment: positive
Input: "terrible service" → Sentiment: negative
Input: "It's okay I guess" → Sentiment:
```

The model learns the pattern from your examples and applies it to new inputs.

## Chain-of-thought (CoT)

Ask the model to **think step by step** before answering:

```
Solve: If a café sells 24 muffins in 3 hours, how many per hour?
Let's work through this step by step:
```

CoT often improves accuracy on math, logic, and planning tasks.

## Try the demo

Use the **Chat Demo** below to experiment with few-shot and CoT prompts. Compare responses with and without explicit reasoning steps.