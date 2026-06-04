# SL AI Academy — Content Guide

How to add courses, lessons, blog posts, and resources. All content lives under `src/content/`.

## Add a new course (catalog card)

1. Edit `src/content/courses.json` and add an object:

```json
{
  "id": "unique-id",
  "slug": "my-new-course",
  "title": "My New Course",
  "description": "Short description for the card.",
  "level": "Beginner",
  "topic": "Fundamentals",
  "duration": "4 hours",
  "lessonsCount": 6,
  "featured": false,
  "imageGradient": "from-blue-500 to-cyan-600"
}
```

2. The course appears on **Home** (if `featured: true`) and **Courses** automatically.

## Add lessons (interactive player)

1. Create `src/content/course-details/{slug}.json` — use the same `slug` as in `courses.json`.

2. Define modules and lessons (see `introduction-to-prompt-engineering.json` for the full shape).

3. Add markdown files under `src/content/lessons/{slug}/` — filenames must match each lesson's `contentFile`.

4. Optional per lesson:
   - `"demo": "chat" | "image-prompt" | "ml-playground"`
   - `"quiz": { "question", "options", "explanation" }`

5. Run `node scripts/generate-courses.mjs` or add files manually, then sync counts:
   `node -e` script in README or update `lessonsCount` in `courses.json`.

6. Visit `/learn/{slug}/{lesson-slug}` to preview.

All catalog courses are playable when `course-details/{slug}.json` exists. Each lesson should include a `quiz`; the last lesson shows as **Course Final Quiz** in the player.

## Lesson markdown tips

- Use standard Markdown (headings, lists, tables, blockquotes).
- Frontmatter via gray-matter is supported but optional.
- Keep demos referenced in copy when `demo` is set on the lesson.

## Blog posts

- Quick list: `src/content/blog.json`
- Full articles (future): add `src/content/blog/{slug}.md` and extend `getBlogPost()` in `src/lib/content.ts` to read MDX/Markdown like lessons.

## Resources

- Edit `src/content/resources.json`
- Place downloadable files in `public/downloads/` and wire `DownloadButton` to real URLs.

## Progress tracking

- Stored in `localStorage` under keys `sl-ai-academy-progress-{courseSlug}`
- Completed when a lesson quiz is answered correctly (see `LessonQuizComponent`)

## Auth (demo)

- Email: `demo@slaiacademy.com`
- Password: `learnai`

---

Built by **Steven Lelham** · SL AI Academy © 2026