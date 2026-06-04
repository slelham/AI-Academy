# SL AI Academy

Modern AI education platform by **Steven Lelham**. Learn artificial intelligence from beginner to intermediate with interactive courses, demos, and community resources.

## Tech stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui-style components (Radix + CVA)
- Lucide icons
- JSON + Markdown content layer
- next-themes (dark/light)

## Getting started

```bash
cd sl-ai-academy
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Key routes

| Route | Description |
|-------|-------------|
| `/` | Home — hero, stats, featured courses |
| `/courses` | Course catalog with filters |
| `/learn` | Learning hub |
| `/learn/introduction-to-prompt-engineering/[lesson]` | Sample interactive course |
| `/demos` | Standalone interactive demos |
| `/blog` | Blog feed |
| `/resources` | Downloadable resources |
| `/community` | Community & Discord placeholder |

## Adding content

See **[CONTENT.md](./CONTENT.md)** for step-by-step instructions on courses, lessons, quizzes, and demos.

## Demo login

- **Email:** `demo@slaiacademy.com`
- **Password:** `learnai`

## Project structure

```
src/
  app/              # Routes (App Router)
  components/       # UI, layout, demos, learn
  content/          # JSON + Markdown lessons
  lib/              # content loaders, progress helpers
  types/            # TypeScript content types
```

## Build

```bash
npm run build
npm start
```

© 2026 SL AI Academy by Steven Lelham