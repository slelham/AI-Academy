import "server-only";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { getCourseBySlug } from "@/lib/content";
import type { CourseDetail, Lesson } from "@/types/content";

const CONTENT_DIR = path.join(process.cwd(), "src/content");

export function getCourseDetail(slug: string): CourseDetail | null {
  const course = getCourseBySlug(slug);
  if (!course) return null;

  const detailPath = path.join(
    CONTENT_DIR,
    "course-details",
    `${slug}.json`
  );

  if (!fs.existsSync(detailPath)) {
    return { ...course, modules: [] };
  }

  const raw = JSON.parse(fs.readFileSync(detailPath, "utf-8")) as {
    modules: { title: string; lessons: Lesson[] }[];
  };

  return { ...course, modules: raw.modules };
}

export function getLessonContent(
  courseSlug: string,
  contentFile: string
): { content: string; data: Record<string, unknown> } {
  const filePath = path.join(
    CONTENT_DIR,
    "lessons",
    courseSlug,
    contentFile
  );

  if (!fs.existsSync(filePath)) {
    return {
      content: `# Content coming soon\n\nThis lesson is being prepared by Steven Lelham.`,
      data: {},
    };
  }

  const file = fs.readFileSync(filePath, "utf-8");
  const { content, data } = matter(file);
  return { content, data: data as Record<string, unknown> };
}

export function getAllLessonsForCourse(slug: string): Lesson[] {
  const detail = getCourseDetail(slug);
  if (!detail) return [];
  return detail.modules.flatMap((m) => m.lessons);
}

export function getLessonBySlug(
  courseSlug: string,
  lessonSlug: string
): { lesson: Lesson; moduleTitle: string } | null {
  const detail = getCourseDetail(courseSlug);
  if (!detail) return null;

  for (const mod of detail.modules) {
    const lesson = mod.lessons.find((l) => l.slug === lessonSlug);
    if (lesson) return { lesson, moduleTitle: mod.title };
  }
  return null;
}