/**
 * Generates course-details JSON + lesson markdown for SL AI Academy.
 * Run: node scripts/generate-courses.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const detailsDir = path.join(root, "src/content/course-details");
const lessonsDir = path.join(root, "src/content/lessons");

const courses = [
  {
    slug: "introduction-to-ai",
    modules: [
      {
        title: "What is AI?",
        lessons: [
          {
            slug: "what-is-artificial-intelligence",
            title: "What is Artificial Intelligence?",
            duration: "14 min",
            body: `# What is Artificial Intelligence?

**Artificial Intelligence (AI)** is software that performs tasks that typically require human intelligence—recognizing patterns, understanding language, making predictions, or generating content.

## Narrow vs general AI

- **Narrow AI** — Excels at one task (spam filters, face unlock, ChatGPT for text). This is what we use today.
- **AGI (aspirational)** — Hypothetical human-level reasoning across all domains. Not shipped commercially.

## How modern AI learns

Most systems **learn from data** rather than hand-written rules for every case. They adjust internal parameters until outputs match examples.

## Real-world impact

Healthcare triage, climate modeling, creative tools, accessibility tech—and new risks around bias and misuse.

> **Steven's tip:** Think of AI as a powerful pattern-matching collaborator, not a conscious mind.`,
            quiz: {
              question: "Today's deployed AI systems are mostly:",
              options: [
                { id: "a", text: "Artificial General Intelligence" },
                { id: "b", text: "Narrow AI specialized for specific tasks", correct: true },
                { id: "c", text: "Fully conscious software" },
                { id: "d", text: "Only rule-based if-else programs" },
              ],
              explanation: "Commercial AI today is narrow—great at defined tasks, not general human-level cognition.",
            },
          },
          {
            slug: "history-and-milestones",
            title: "History & Key Milestones",
            duration: "12 min",
            body: `# History & Key Milestones

## Timeline highlights

| Era | Breakthrough |
|-----|----------------|
| 1950s | Turing test, early neural nets |
| 1990s–2000s | Statistical ML, web-scale data |
| 2012 | Deep learning wins ImageNet |
| 2017 | Transformer architecture |
| 2022+ | Large language models go mainstream |

## Why the transformer mattered

It processes entire sequences in parallel and learns **attention**—which words (or pixels) matter for each prediction.

## You are here

You're learning at the perfect moment: tools are accessible, but fundamentals still separate hobbyists from professionals.`,
            quiz: {
              question: "The transformer architecture primarily improved:",
              options: [
                { id: "a", text: "Only spreadsheet formulas" },
                { id: "b", text: "Sequence modeling with attention mechanisms", correct: true },
                { id: "c", text: "Manual data entry speed" },
                { id: "d", text: "Hardware cooling" },
              ],
              explanation: "Transformers revolutionized NLP and later multimodal AI via scalable attention.",
            },
          },
        ],
      },
      {
        title: "How it works",
        lessons: [
          {
            slug: "data-models-and-training",
            title: "Data, Models & Training",
            duration: "16 min",
            body: `# Data, Models & Training

## The learning loop

1. **Collect data** — Examples of inputs and desired outputs
2. **Choose a model** — Architecture with adjustable parameters
3. **Train** — Minimize error on predictions
4. **Evaluate** — Test on new data the model never saw
5. **Deploy** — Serve predictions in an app

## Key terms

- **Features** — Measurable properties (email word counts, pixel values)
- **Labels** — Correct answers for supervised learning
- **Loss** — Number measuring how wrong predictions are

## Overfitting warning

A model that memorizes training data fails on new users. Always hold out a **test set**.`,
            quiz: {
              question: "Overfitting means the model:",
              options: [
                { id: "a", text: "Works worse on training data" },
                { id: "b", text: "Memorizes training noise and fails on new data", correct: true },
                { id: "c", text: "Uses too little data" },
                { id: "d", text: "Has no parameters" },
              ],
              explanation: "Overfit models chase quirks of the training set instead of general patterns.",
            },
          },
          {
            slug: "ai-in-everyday-life",
            title: "AI in Everyday Life",
            duration: "10 min",
            body: `# AI in Everyday Life

You already use AI daily:

- **Recommendations** — Video and shopping feeds
- **Voice assistants** — Speech-to-text + language models
- **Fraud detection** — Unusual transaction patterns
- **Writing assistance** — Grammar and drafting tools

## Questions to ask any AI product

1. What data was it trained on?
2. Who is harmed if it is wrong?
3. Can I opt out or appeal decisions?

## Course quiz ahead

Complete the final quiz to lock in foundations before moving to Machine Learning Basics.`,
            quiz: {
              question: "A responsible question when using AI products is:",
              options: [
                { id: "a", text: "Who is harmed if the system is wrong?", correct: true },
                { id: "b", text: "How to disable all logging forever" },
                { id: "c", text: "Whether it is sentient" },
                { id: "d", text: "Only whether it is free" },
              ],
              explanation: "Impact analysis helps you use AI thoughtfully in real decisions.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "machine-learning-basics",
    modules: [
      {
        title: "Core concepts",
        lessons: [
          {
            slug: "supervised-learning",
            title: "Supervised Learning",
            duration: "15 min",
            demo: "ml-playground",
            body: `# Supervised Learning

You provide **labeled examples**; the model learns to map inputs → labels.

## Examples

- Email → spam or not spam
- House features → price
- X-ray → benign or malignant

## Workflow

Split data → train → validate → test. Report metrics on the **test** split only.

Use the **ML playground** below: place blue and pink points, then train to see a decision boundary.`,
            quiz: {
              question: "Supervised learning requires:",
              options: [
                { id: "a", text: "Labeled training examples", correct: true },
                { id: "b", text: "No labels at all" },
                { id: "c", text: "Only random outputs" },
                { id: "d", text: "Manual rules for every case" },
              ],
              explanation: "Labels tell the model what correct predictions look like.",
            },
          },
          {
            slug: "unsupervised-learning",
            title: "Unsupervised Learning",
            duration: "12 min",
            body: `# Unsupervised Learning

No labels—algorithms find **structure** in data.

## Common tasks

- **Clustering** — Group similar customers
- **Dimensionality reduction** — Compress features for visualization
- **Anomaly detection** — Flag unusual transactions

## When to use it

Exploratory analysis, segmentation, or when labeling is too expensive.`,
            quiz: {
              question: "Clustering is an example of:",
              options: [
                { id: "a", text: "Unsupervised learning", correct: true },
                { id: "b", text: "Supervised regression" },
                { id: "c", text: "Reinforcement learning only" },
                { id: "d", text: "Manual prompting" },
              ],
              explanation: "Clustering discovers groups without predefined labels.",
            },
          },
        ],
      },
      {
        title: "Practice",
        lessons: [
          {
            slug: "classification-vs-regression",
            title: "Classification vs Regression",
            duration: "14 min",
            demo: "ml-playground",
            body: `# Classification vs Regression

| Type | Output | Example |
|------|--------|---------|
| Classification | Category | Cat vs dog |
| Regression | Number | House price |

## Choosing metrics

- Classification → accuracy, F1, ROC-AUC
- Regression → MAE, RMSE, R²

Practice separating classes in the playground—classification intuition maps directly to many ML products.`,
            quiz: {
              question: "Predicting house price in dollars is:",
              options: [
                { id: "a", text: "Regression", correct: true },
                { id: "b", text: "Binary classification" },
                { id: "c", text: "Clustering only" },
                { id: "d", text: "Prompt engineering" },
              ],
              explanation: "Regression predicts continuous numeric values.",
            },
          },
          {
            slug: "model-evaluation",
            title: "Model Evaluation & Baselines",
            duration: "16 min",
            body: `# Model Evaluation & Baselines

Always compare against a **baseline**:

- Classification → always predict most common class
- Regression → predict the mean

If your fancy model barely beats baseline, fix data or problem framing first.

## Final course quiz

Pass the quiz below to complete Machine Learning Basics.`,
            quiz: {
              question: "A baseline helps you:",
              options: [
                { id: "a", text: "Know if your model adds real value", correct: true },
                { id: "b", text: "Skip testing entirely" },
                { id: "c", text: "Increase overfitting" },
                { id: "d", text: "Remove labels" },
              ],
              explanation: "Baselines anchor expectations—beats random/mean or it is not ready.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "generative-ai",
    modules: [
      {
        title: "Generative models",
        lessons: [
          {
            slug: "what-is-generative-ai",
            title: "What is Generative AI?",
            duration: "14 min",
            body: `# What is Generative AI?

**Generative AI** creates new content—text, images, audio, code—rather than only classifying inputs.

## Families of models

- **Autoregressive** — Predict next token (GPT-style)
- **Diffusion** — Denoise random noise into images
- **GANs** — Generator vs discriminator (older image paradigm)

## Use cases

Marketing copy, prototypes, storyboards, code scaffolding—with human review.`,
            quiz: {
              question: "Generative models primarily:",
              options: [
                { id: "a", text: "Create new samples resembling training data", correct: true },
                { id: "b", text: "Only sort labeled emails" },
                { id: "c", text: "Never use neural networks" },
                { id: "d", text: "Replace all human review" },
              ],
              explanation: "Generative models learn data distributions to produce novel outputs.",
            },
          },
          {
            slug: "text-and-image-generation",
            title: "Text & Image Generation",
            duration: "16 min",
            demo: "image-prompt",
            body: `# Text & Image Generation

**Text** models predict token sequences conditioned on prompts.

**Image** models (diffusion) iteratively refine noise guided by text embeddings.

Try the **image prompt demo**—notice how subject, style, and lighting change results.`,
            quiz: {
              question: "Diffusion models generate images by:",
              options: [
                { id: "a", text: "Gradually denoising from random noise", correct: true },
                { id: "b", text: "Copying pixels from a database only" },
                { id: "c", text: "Sorting filenames" },
                { id: "d", text: "Ignoring the prompt" },
              ],
              explanation: "Diffusion learns to reverse a noise process conditioned on text.",
            },
          },
          {
            slug: "risks-and-responsible-use",
            title: "Risks & Responsible Use",
            duration: "12 min",
            body: `# Risks & Responsible Use

- **Hallucinations** — Confident false facts
- **Bias** — Stereotypes from training data
- **Deepfakes** — Misinformation risk
- **Copyright** — Training data licensing debates

Mitigate with disclosure, human review, and policy filters.`,
            quiz: {
              question: "Hallucination in LLMs means:",
              options: [
                { id: "a", text: "Plausible-sounding but incorrect outputs", correct: true },
                { id: "b", text: "Perfect factual recall" },
                { id: "c", text: "Hardware overheating" },
                { id: "d", text: "Only image blur" },
              ],
              explanation: "Models optimize fluency—not truth—so verification is essential.",
            },
          },
          {
            slug: "generative-ai-capstone",
            title: "Capstone: Generative AI Plan",
            duration: "14 min",
            demo: "chat",
            body: `# Capstone: Generative AI Plan

Design a tiny generative feature:

1. User story
2. Model choice (text vs image)
3. Safety checks
4. Success metric

Prototype prompts in the chat demo, then pass the **final course quiz**.`,
            quiz: {
              question: "Before launching a generative feature you should define:",
              options: [
                { id: "a", text: "Success metrics, safety checks, and human review", correct: true },
                { id: "b", text: "Only viral marketing" },
                { id: "c", text: "No evaluation" },
                { id: "d", text: "Unlimited unfiltered output" },
              ],
              explanation: "Generative products need governance like any production system.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "ethics-in-ai",
    modules: [
      {
        title: "Principles",
        lessons: [
          {
            slug: "bias-and-fairness",
            title: "Bias & Fairness",
            duration: "15 min",
            body: `# Bias & Fairness

Models inherit biases from **data and design choices**.

## Mitigations

- Audit performance across demographic groups
- Improve representative data
- Add human appeals for high-stakes decisions`,
            quiz: {
              question: "Algorithmic bias often originates from:",
              options: [
                { id: "a", text: "Skewed or unrepresentative training data", correct: true },
                { id: "b", text: "Using open-source editors" },
                { id: "c", text: "Faster CPUs" },
                { id: "d", text: "Dark mode UI" },
              ],
              explanation: "Data and problem framing drive most fairness issues.",
            },
          },
          {
            slug: "transparency-and-explainability",
            title: "Transparency & Explainability",
            duration: "14 min",
            body: `# Transparency & Explainability

Users deserve to know when AI is involved and how decisions can be challenged.

Techniques: feature importance, counterfactual explanations, model cards documenting limitations.`,
            quiz: {
              question: "A model card should document:",
              options: [
                { id: "a", text: "Intended use, limitations, and evaluation results", correct: true },
                { id: "b", text: "Only marketing slogans" },
                { id: "c", text: "Secret training data sources" },
                { id: "d", text: "Nothing—opacity is best" },
              ],
              explanation: "Documentation builds trust and sets correct expectations.",
            },
          },
          {
            slug: "privacy-and-governance",
            title: "Privacy & Governance",
            duration: "13 min",
            body: `# Privacy & Governance

- Minimize data collection
- Encrypt and retention limits
- Role-based access
- Legal review for GDPR/HIPAA contexts`,
            quiz: {
              question: "Data minimization means:",
              options: [
                { id: "a", text: "Collect only what you need for the task", correct: true },
                { id: "b", text: "Store all user data forever" },
                { id: "c", text: "Share logs publicly" },
                { id: "d", text: "Skip consent" },
              ],
              explanation: "Less data reduces risk and compliance burden.",
            },
          },
          {
            slug: "ethics-capstone",
            title: "Capstone: Ethics Review",
            duration: "16 min",
            body: `# Capstone: Ethics Review

Run a 1-page ethics review on a hiring AI tool: stakeholders, harms, mitigations, go/no-go.

Complete the **final quiz** to finish Ethics in AI.`,
            quiz: {
              question: "An ethics review should happen:",
              options: [
                { id: "a", text: "Before deployment, with diverse stakeholders", correct: true },
                { id: "b", text: "Only after a scandal" },
                { id: "c", text: "Never for startups" },
                { id: "d", text: "Only for research papers" },
              ],
              explanation: "Proactive review prevents harm and regulatory surprises.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "computer-vision",
    modules: [
      {
        title: "Vision fundamentals",
        lessons: [
          {
            slug: "images-as-tensors",
            title: "Images as Tensors",
            duration: "14 min",
            body: `# Images as Tensors

Images are grids of pixels × color channels (RGB). Convolutional layers scan **filters** across the grid to detect edges, textures, and objects.`,
            quiz: {
              question: "CNNs are especially suited for images because they:",
              options: [
                { id: "a", text: "Exploit local spatial patterns with shared filters", correct: true },
                { id: "b", text: "Ignore pixel neighbors" },
                { id: "c", text: "Only work on text" },
                { id: "d", text: "Require no data" },
              ],
              explanation: "Convolutions detect local features hierarchically.",
            },
          },
          {
            slug: "classification-and-detection",
            title: "Classification & Detection",
            duration: "16 min",
            body: `# Classification & Detection

- **Classification** — One label per image
- **Object detection** — Boxes + labels for multiple objects
- **Segmentation** — Pixel-level masks`,
            quiz: {
              question: "Object detection outputs:",
              options: [
                { id: "a", text: "Bounding boxes and class labels", correct: true },
                { id: "b", text: "Only a single word" },
                { id: "c", text: "Audio waveforms" },
                { id: "d", text: "SQL queries" },
              ],
              explanation: "Detection localizes multiple objects per image.",
            },
          },
          {
            slug: "vision-applications",
            title: "Real-World Applications",
            duration: "12 min",
            body: `# Real-World Applications

Medical imaging assist, manufacturing defect detection, autonomous vehicle perception—with human oversight for safety-critical calls.`,
            quiz: {
              question: "Safety-critical vision systems should:",
              options: [
                { id: "a", text: "Include human oversight and rigorous testing", correct: true },
                { id: "b", text: "Ship without validation" },
                { id: "c", text: "Never log failures" },
                { id: "d", text: "Ignore edge cases" },
              ],
              explanation: "High-stakes domains demand redundancy and monitoring.",
            },
          },
          {
            slug: "vision-capstone",
            title: "Capstone: Vision Project Brief",
            duration: "14 min",
            body: `# Capstone

Draft a project brief for a warehouse defect detector: data, metrics, failure modes. Pass the final quiz below.`,
            quiz: {
              question: "A vision project brief should specify:",
              options: [
                { id: "a", text: "Data sources, metrics, and failure modes", correct: true },
                { id: "b", text: "Only GPU brand" },
                { id: "c", text: "Random architecture" },
                { id: "d", text: "No success criteria" },
              ],
              explanation: "Clear specs prevent expensive rework.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "natural-language-processing",
    modules: [
      {
        title: "Language models",
        lessons: [
          {
            slug: "tokenization-and-embeddings",
            title: "Tokenization & Embeddings",
            duration: "15 min",
            body: `# Tokenization & Embeddings

Text becomes **tokens** (subwords). **Embeddings** map tokens to vectors capturing meaning—similar words cluster nearby.`,
            quiz: {
              question: "Tokenization splits text into:",
              options: [
                { id: "a", text: "Subword units the model can process", correct: true },
                { id: "b", text: "Only sentences" },
                { id: "c", text: "Pixels" },
                { id: "d", text: "Database rows only" },
              ],
              explanation: "Subword tokens balance vocabulary size and coverage.",
            },
          },
          {
            slug: "transformers-for-nlp",
            title: "Transformers for NLP",
            duration: "16 min",
            body: `# Transformers for NLP

Self-attention lets each token weigh others—capturing long-range dependencies and enabling large language models.`,
            quiz: {
              question: "Self-attention allows the model to:",
              options: [
                { id: "a", text: "Relate each token to others in context", correct: true },
                { id: "b", text: "Ignore word order" },
                { id: "c", text: "Only read one word" },
                { id: "d", text: "Skip embeddings" },
              ],
              explanation: "Attention builds contextual representations per token.",
            },
          },
          {
            slug: "nlp-tasks",
            title: "Common NLP Tasks",
            duration: "13 min",
            body: `# Common NLP Tasks

Summarization, translation, sentiment, entity extraction, question answering—often solved by fine-tuning one base model.`,
            quiz: {
              question: "Sentiment analysis assigns:",
              options: [
                { id: "a", text: "Emotional tone or polarity labels", correct: true },
                { id: "b", text: "Image bounding boxes" },
                { id: "c", text: "GPU temperature" },
                { id: "d", text: "File permissions" },
              ],
              explanation: "Sentiment classifies opinion polarity in text.",
            },
          },
          {
            slug: "nlp-capstone",
            title: "Capstone: NLP Feature Spec",
            duration: "14 min",
            demo: "chat",
            body: `# Capstone

Spec a customer-support summarization feature. Test prompts in the chat demo. Complete the final quiz.`,
            quiz: {
              question: "Production NLP features need:",
              options: [
                { id: "a", text: "Evaluation sets and monitoring for drift", correct: true },
                { id: "b", text: "Only demo prompts" },
                { id: "c", text: "No privacy review" },
                { id: "d", text: "Infinite latency" },
              ],
              explanation: "NLP in prod requires ongoing measurement.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "building-ai-agents",
    modules: [
      {
        title: "Agent design",
        lessons: [
          {
            slug: "what-is-an-ai-agent",
            title: "What is an AI Agent?",
            duration: "14 min",
            body: `# What is an AI Agent?

An **agent** uses an LLM plus **tools** (search, APIs, code execution) and optional **memory** to pursue multi-step goals.`,
            quiz: {
              question: "An AI agent typically combines:",
              options: [
                { id: "a", text: "LLM reasoning with tools and memory", correct: true },
                { id: "b", text: "Only static HTML" },
                { id: "c", text: "A single if-else" },
                { id: "d", text: "No goals" },
              ],
              explanation: "Agents loop: plan → act with tools → observe → repeat.",
            },
          },
          {
            slug: "tools-and-memory",
            title: "Tools & Memory",
            duration: "16 min",
            demo: "chat",
            body: `# Tools & Memory

**Tools** must have strict schemas and permission checks.

**Memory** can be short (chat history) or long (vector database of facts).

Experiment with multi-step prompts in the chat demo.`,
            quiz: {
              question: "Tool calls should use:",
              options: [
                { id: "a", text: "Strict schemas and permission checks", correct: true },
                { id: "b", text: "Unrestricted shell on production" },
                { id: "c", text: "No validation" },
                { id: "d", text: "Random APIs" },
              ],
              explanation: "Structured tools reduce injection and accidents.",
            },
          },
          {
            slug: "planning-and-orchestration",
            title: "Planning & Orchestration",
            duration: "15 min",
            body: `# Planning & Orchestration

Patterns: ReAct (reason + act), planner/worker multi-agent, human approval gates for destructive actions.`,
            quiz: {
              question: "Human-in-the-loop is especially important when:",
              options: [
                { id: "a", text: "Actions are irreversible or high-stakes", correct: true },
                { id: "b", text: "Generating random poems" },
                { id: "c", text: "Sorting local files privately" },
                { id: "d", text: "Changing UI colors" },
              ],
              explanation: "Approve sends, payments, and deletions before execution.",
            },
          },
          {
            slug: "agents-capstone",
            title: "Capstone: Agent Architecture",
            duration: "18 min",
            demo: "chat",
            body: `# Capstone

Diagram an agent for research reports: tools, memory, guardrails. Final quiz below.`,
            quiz: {
              question: "A production agent architecture documents:",
              options: [
                { id: "a", text: "Tools, memory, guardrails, and failure handling", correct: true },
                { id: "b", text: "Only logo colors" },
                { id: "c", text: "Nothing—wing it" },
                { id: "d", text: "Only model size" },
              ],
              explanation: "Agents are systems—architecture prevents chaos.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "reinforcement-learning-and-rlhf",
    modules: [
      {
        title: "RL & alignment",
        lessons: [
          {
            slug: "rl-fundamentals",
            title: "RL Fundamentals",
            duration: "18 min",
            body: `# RL Fundamentals

**Agent** takes **actions** in an **environment** to maximize **reward**. Explore vs exploit tradeoffs matter.`,
            quiz: {
              question: "Reinforcement learning optimizes:",
              options: [
                { id: "a", text: "Cumulative reward from actions", correct: true },
                { id: "b", text: "Only static labels" },
                { id: "c", text: "Pixel brightness" },
                { id: "d", text: "Markdown syntax" },
              ],
              explanation: "Policies learn behaviors that maximize expected reward.",
            },
          },
          {
            slug: "reward-models",
            title: "Reward Models",
            duration: "16 min",
            body: `# Reward Models

Humans rank outputs; a **reward model** learns those preferences—used to score candidate completions during alignment.`,
            quiz: {
              question: "Reward models learn from:",
              options: [
                { id: "a", text: "Human preference comparisons", correct: true },
                { id: "b", text: "Only random noise" },
                { id: "c", text: "Compiler errors" },
                { id: "d", text: "DNS records" },
              ],
              explanation: "Preference data encodes human judgments at scale.",
            },
          },
          {
            slug: "rlhf-pipeline",
            title: "The RLHF Pipeline",
            duration: "20 min",
            body: `# The RLHF Pipeline

1. Pretrain base LM
2. Supervised fine-tune on demonstrations
3. Train reward model from comparisons
4. Optimize policy with RL (e.g., PPO) against reward model`,
            quiz: {
              question: "RLHF typically follows:",
              options: [
                { id: "a", text: "Pretrain → SFT → reward model → policy optimization", correct: true },
                { id: "b", text: "Only pretraining" },
                { id: "c", text: "Deleting all safety data" },
                { id: "d", text: "RGB color tuning" },
              ],
              explanation: "This stack aligns assistants with human preferences.",
            },
          },
          {
            slug: "rlhf-capstone",
            title: "Capstone: Alignment Brief",
            duration: "16 min",
            body: `# Capstone

Write an alignment brief for a tutoring bot: what to reward, what to penalize. Final quiz.`,
            quiz: {
              question: "Alignment specs should define:",
              options: [
                { id: "a", text: "Desired behaviors and clear penalties for harm", correct: true },
                { id: "b", text: "Only model color" },
                { id: "c", text: "Maximum hallucination" },
                { id: "d", text: "No human input" },
              ],
              explanation: "Explicit rewards/penalties guide training and eval.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "mlops-production-ai",
    modules: [
      {
        title: "Production",
        lessons: [
          {
            slug: "model-versioning",
            title: "Model Versioning",
            duration: "15 min",
            body: `# Model Versioning

Track datasets, code commit, hyperparameters, and metrics together—reproduce any production model.`,
            quiz: {
              question: "Model versioning should capture:",
              options: [
                { id: "a", text: "Data, code, config, and metrics together", correct: true },
                { id: "b", text: "Only the logo" },
                { id: "c", text: "Random seeds never" },
                { id: "d", text: "Nothing" },
              ],
              explanation: "Bundled metadata enables reproducibility.",
            },
          },
          {
            slug: "monitoring-and-alerts",
            title: "Monitoring & Alerts",
            duration: "16 min",
            body: `# Monitoring & Alerts

Track latency, errors, data drift, and quality proxies. Alert on SLO breaches before users flood support.`,
            quiz: {
              question: "Data drift means:",
              options: [
                { id: "a", text: "Production inputs diverging from training distribution", correct: true },
                { id: "b", text: "Faster Wi-Fi" },
                { id: "c", text: "Lower learning rate" },
                { id: "d", text: "More GPUs" },
              ],
              explanation: "Drift degrades models silently—monitor input statistics.",
            },
          },
          {
            slug: "cicd-for-ml",
            title: "CI/CD for ML",
            duration: "14 min",
            body: `# CI/CD for ML

Automate tests on data schemas, metric thresholds, and bias checks before promoting models.`,
            quiz: {
              question: "ML CI pipelines should include:",
              options: [
                { id: "a", text: "Data validation and metric gates", correct: true },
                { id: "b", text: "Skip all tests for speed" },
                { id: "c", text: "Only CSS lint" },
                { id: "d", text: "Manual-only deploys always" },
              ],
              explanation: "Gates catch regressions before production.",
            },
          },
          {
            slug: "mlops-capstone",
            title: "Capstone: Incident Runbook",
            duration: "15 min",
            body: `# Capstone

Draft an incident runbook: detect → triage → rollback → postmortem. Final quiz.`,
            quiz: {
              question: "After a model incident you should:",
              options: [
                { id: "a", text: "Rollback, communicate, and run a postmortem", correct: true },
                { id: "b", text: "Hide metrics" },
                { id: "c", text: "Never document" },
                { id: "d", text: "Blame users" },
              ],
              explanation: "Structured response restores trust and prevents repeats.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "multimodal-ai-systems",
    modules: [
      {
        title: "Multimodal",
        lessons: [
          {
            slug: "vision-language-models",
            title: "Vision-Language Models",
            duration: "17 min",
            demo: "image-prompt",
            body: `# Vision-Language Models

Models joint-embed images and text—powering captioning, visual Q&A, and doc understanding.`,
            quiz: {
              question: "Vision-language models connect:",
              options: [
                { id: "a", text: "Images and text in a shared representation", correct: true },
                { id: "b", text: "Only spreadsheets" },
                { id: "c", text: "Audio only" },
                { id: "d", text: "DNS only" },
              ],
              explanation: "Shared embeddings enable cross-modal search and QA.",
            },
          },
          {
            slug: "cross-modal-retrieval",
            title: "Cross-Modal Retrieval",
            duration: "14 min",
            body: `# Cross-Modal Retrieval

Search images with text queries (or vice versa) using embedding similarity.`,
            quiz: {
              question: "Cross-modal search typically uses:",
              options: [
                { id: "a", text: "Embedding similarity in a shared space", correct: true },
                { id: "b", text: "Manual filenames only" },
                { id: "c", text: "Random sorting" },
                { id: "d", text: "Hex color codes only" },
              ],
              explanation: "Embeddings align modalities for retrieval.",
            },
          },
          {
            slug: "building-multimodal-apps",
            title: "Building Multimodal Apps",
            duration: "16 min",
            demo: "chat",
            body: `# Building Multimodal Apps

Pipeline: ingest → preprocess → model → validate → UI with clear AI disclosure.`,
            quiz: {
              question: "Multimodal apps should:",
              options: [
                { id: "a", text: "Validate outputs and disclose AI involvement", correct: true },
                { id: "b", text: "Hide uncertainty" },
                { id: "c", text: "Skip preprocessing" },
                { id: "d", text: "Never test" },
              ],
              explanation: "Users need transparency and safeguards.",
            },
          },
          {
            slug: "multimodal-capstone",
            title: "Capstone: Multimodal PRD",
            duration: "15 min",
            body: `# Capstone

PRD for a photo-notes app: inputs, modalities, eval. Final quiz.`,
            quiz: {
              question: "A multimodal PRD defines:",
              options: [
                { id: "a", text: "Inputs per modality and evaluation metrics", correct: true },
                { id: "b", text: "Only font size" },
                { id: "c", text: "No users" },
                { id: "d", text: "Infinite cost" },
              ],
              explanation: "Per-modality specs prevent integration surprises.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "advanced-transformer-architectures",
    modules: [
      {
        title: "Architectures",
        lessons: [
          {
            slug: "attention-variants",
            title: "Attention Variants",
            duration: "18 min",
            body: `# Attention Variants

Sparse, linear, and sliding-window attention reduce compute for long sequences.`,
            quiz: {
              question: "Efficient attention variants aim to:",
              options: [
                { id: "a", text: "Reduce compute while preserving quality", correct: true },
                { id: "b", text: "Remove all context" },
                { id: "c", text: "Increase cost only" },
                { id: "d", text: "Disable GPUs" },
              ],
              explanation: "Long contexts need sub-quadratic tricks.",
            },
          },
          {
            slug: "mixture-of-experts",
            title: "Mixture of Experts (MoE)",
            duration: "17 min",
            body: `# Mixture of Experts

Route tokens to specialized **expert** subnetworks—scaling capacity without running every parameter per token.`,
            quiz: {
              question: "MoE models route tokens to:",
              options: [
                { id: "a", text: "A subset of expert subnetworks", correct: true },
                { id: "b", text: "Every parameter always" },
                { id: "c", text: "Only the tokenizer" },
                { id: "d", text: "External DNS" },
              ],
              explanation: "Routing sparsely activates experts per token.",
            },
          },
          {
            slug: "long-context-techniques",
            title: "Long-Context Techniques",
            duration: "16 min",
            body: `# Long-Context Techniques

RoPE scaling, context compression, retrieval augmentation—tradeoffs between memory and recall.`,
            quiz: {
              question: "RAG helps long documents by:",
              options: [
                { id: "a", text: "Retrieving relevant chunks into context", correct: true },
                { id: "b", text: "Deleting the prompt" },
                { id: "c", text: "Ignoring user questions" },
                { id: "d", text: "Only using 1 token" },
              ],
              explanation: "Retrieval augments limited context windows.",
            },
          },
          {
            slug: "transformers-capstone",
            title: "Capstone: Architecture Tradeoff Memo",
            duration: "15 min",
            body: `# Capstone

Compare dense vs MoE for your workload. Final quiz.`,
            quiz: {
              question: "Architecture choice should be driven by:",
              options: [
                { id: "a", text: "Latency, cost, and quality targets", correct: true },
                { id: "b", text: "Hype only" },
                { id: "c", text: "Random benchmarks" },
                { id: "d", text: "Logo design" },
              ],
              explanation: "Engineering constraints pick architectures.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "advanced-rag-systems",
    modules: [
      {
        title: "RAG",
        lessons: [
          {
            slug: "chunking-strategies",
            title: "Chunking Strategies",
            duration: "15 min",
            body: `# Chunking Strategies

Fixed-size, semantic, and document-structure-aware chunks affect recall and precision.`,
            quiz: {
              question: "Bad chunking often causes:",
              options: [
                { id: "a", text: "Missing context in retrieved passages", correct: true },
                { id: "b", text: "Faster GPUs" },
                { id: "c", text: "Better privacy" },
                { id: "d", text: "Lower token costs always" },
              ],
              explanation: "Splits can sever sentences and facts.",
            },
          },
          {
            slug: "hybrid-search",
            title: "Hybrid Search",
            duration: "16 min",
            body: `# Hybrid Search

Combine **keyword** (BM25) and **vector** search—then re-rank with a cross-encoder.`,
            quiz: {
              question: "Hybrid search combines:",
              options: [
                { id: "a", text: "Keyword and vector retrieval", correct: true },
                { id: "b", text: "Only random guesses" },
                { id: "c", text: "Image pixels only" },
                { id: "d", text: "Manual scroll" },
              ],
              explanation: "Lexical + semantic covers different failure modes.",
            },
          },
          {
            slug: "rag-evaluation",
            title: "RAG Evaluation",
            duration: "14 min",
            demo: "chat",
            body: `# RAG Evaluation

Measure retrieval recall@k, answer faithfulness, and citation accuracy on golden questions.`,
            quiz: {
              question: "RAG eval should include:",
              options: [
                { id: "a", text: "Retrieval quality and answer faithfulness", correct: true },
                { id: "b", text: "Only latency" },
                { id: "c", text: "UI color" },
                { id: "d", text: "Nothing" },
              ],
              explanation: "Both retrieval and generation must be scored.",
            },
          },
          {
            slug: "rag-capstone",
            title: "Capstone: RAG Stack Design",
            duration: "16 min",
            demo: "chat",
            body: `# Capstone

Design chunking + hybrid search for a policy handbook. Test in chat demo. Final quiz.`,
            quiz: {
              question: "Production RAG needs:",
              options: [
                { id: "a", text: "Golden eval set and regression tests", correct: true },
                { id: "b", text: "No citations" },
                { id: "c", text: "Single chunk size forever" },
                { id: "d", text: "Unlimited hallucination" },
              ],
              explanation: "Regression tests catch retrieval regressions.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "ai-safety-and-red-teaming",
    modules: [
      {
        title: "Safety",
        lessons: [
          {
            slug: "threat-modeling",
            title: "Threat Modeling for AI",
            duration: "15 min",
            body: `# Threat Modeling

Map attackers, assets, and abuse paths—jailbreaks, data exfiltration, prompt injection.`,
            quiz: {
              question: "Threat modeling identifies:",
              options: [
                { id: "a", text: "Attackers, assets, and abuse paths", correct: true },
                { id: "b", text: "Only font choices" },
                { id: "c", text: "GPU color" },
                { id: "d", text: "Office hours" },
              ],
              explanation: "Structured threat models guide defenses.",
            },
          },
          {
            slug: "red-teaming",
            title: "Red Teaming LLMs",
            duration: "16 min",
            demo: "chat",
            body: `# Red Teaming

Adversarial testers probe edge cases before launch—document failures and fixes.`,
            quiz: {
              question: "Red teaming should:",
              options: [
                { id: "a", text: "Probe edge cases before launch and track fixes", correct: true },
                { id: "b", text: "Only run after breaches" },
                { id: "c", text: "Never document findings" },
                { id: "d", text: "Skip harmful categories" },
              ],
              explanation: "Proactive testing reduces incident severity.",
            },
          },
          {
            slug: "guardrails",
            title: "Guardrails & Mitigations",
            duration: "14 min",
            body: `# Guardrails

Input/output filters, tool sandboxes, rate limits, and escalation to humans.`,
            quiz: {
              question: "Guardrails include:",
              options: [
                { id: "a", text: "Filters, sandboxes, and human escalation", correct: true },
                { id: "b", text: "Unlimited tool access" },
                { id: "c", text: "No logging" },
                { id: "d", text: "Ignoring policy" },
              ],
              explanation: "Layered defenses limit blast radius.",
            },
          },
          {
            slug: "safety-capstone",
            title: "Capstone: Safety Launch Checklist",
            duration: "15 min",
            body: `# Capstone

Complete a launch checklist: red-team report, guardrails, rollback. Final quiz.`,
            quiz: {
              question: "Before launch you need:",
              options: [
                { id: "a", text: "Red-team report, guardrails, and rollback plan", correct: true },
                { id: "b", text: "Only marketing" },
                { id: "c", text: "No monitoring" },
                { id: "d", text: "Secret vulnerabilities" },
              ],
              explanation: "Safety artifacts are ship criteria.",
            },
          },
        ],
      },
    ],
  },
];

function writeLesson(slug, lesson, moduleTitle, order) {
  const dir = path.join(lessonsDir, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, `${lesson.slug}.md`),
    lesson.body.trim() + "\n"
  );
}

for (const course of courses) {
  const modules = course.modules.map((mod) => ({
    title: mod.title,
    lessons: mod.lessons.map((l, i) => {
      writeLesson(course.slug, l, mod.title, i + 1);
      const entry = {
        id: `${course.slug}-${l.slug}`,
        slug: l.slug,
        title: l.title,
        module: mod.title,
        order: i + 1,
        duration: l.duration,
        contentFile: `${l.slug}.md`,
        demo: l.demo || null,
        quiz: l.quiz,
      };
      return entry;
    }),
  }));

  fs.writeFileSync(
    path.join(detailsDir, `${course.slug}.json`),
    JSON.stringify({ courseId: course.slug, modules }, null, 2) + "\n"
  );
}

console.log(`Generated ${courses.length} courses`);