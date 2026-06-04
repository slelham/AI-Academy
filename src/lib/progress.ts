/** Client-side progress helpers — use only in "use client" components */

export interface LessonProgress {
  completed: boolean;
  quizPassed?: boolean;
  completedAt?: string;
}

export interface CourseProgress {
  [lessonSlug: string]: LessonProgress;
}

const prefix = "sl-ai-academy-progress";

export function getProgressKey(courseSlug: string) {
  return `${prefix}-${courseSlug}`;
}

export function loadCourseProgress(courseSlug: string): CourseProgress {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(getProgressKey(courseSlug));
    return raw ? (JSON.parse(raw) as CourseProgress) : {};
  } catch {
    return {};
  }
}

export function saveLessonProgress(
  courseSlug: string,
  lessonSlug: string,
  update: Partial<LessonProgress>
) {
  const current = loadCourseProgress(courseSlug);
  current[lessonSlug] = {
    ...current[lessonSlug],
    ...update,
    completedAt: update.completed
      ? new Date().toISOString()
      : current[lessonSlug]?.completedAt,
  };
  localStorage.setItem(getProgressKey(courseSlug), JSON.stringify(current));
  window.dispatchEvent(new CustomEvent("sl-progress-update", { detail: courseSlug }));
}

export function getCompletionPercent(
  courseSlug: string,
  lessonSlugs: string[]
): number {
  if (!lessonSlugs.length) return 0;
  const progress = loadCourseProgress(courseSlug);
  const done = lessonSlugs.filter((s) => progress[s]?.completed).length;
  return Math.round((done / lessonSlugs.length) * 100);
}