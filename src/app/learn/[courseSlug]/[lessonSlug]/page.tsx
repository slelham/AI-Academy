import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LessonSidebar } from "@/components/learn/lesson-sidebar";
import { LessonMarkdown, LessonDemo } from "@/components/learn/lesson-content";
import { LessonQuizComponent } from "@/components/learn/lesson-quiz";
import {
  getCourseDetail,
  getLessonBySlug,
  getLessonContent,
  getAllLessonsForCourse,
} from "@/lib/content-server";

interface Props {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { courseSlug, lessonSlug } = await params;
  const found = getLessonBySlug(courseSlug, lessonSlug);
  const course = getCourseDetail(courseSlug);
  return {
    title: found ? found.lesson.title : "Lesson",
    description: course
      ? `${found?.lesson.title} — ${course.title} at SL AI Academy by Steven Lelham`
      : undefined,
  };
}

export default async function LessonPage({ params }: Props) {
  const { courseSlug, lessonSlug } = await params;
  const course = getCourseDetail(courseSlug);
  const found = getLessonBySlug(courseSlug, lessonSlug);

  if (!course || !found) notFound();

  const { lesson, moduleTitle } = found;
  const { content } = getLessonContent(courseSlug, lesson.contentFile);
  const allLessons = getAllLessonsForCourse(courseSlug);
  const idx = allLessons.findIndex((l) => l.slug === lessonSlug);
  const prev = idx > 0 ? allLessons[idx - 1] : null;
  const next = idx < allLessons.length - 1 ? allLessons[idx + 1] : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <LessonSidebar course={course} />
        <div className="flex-1 min-w-0">
          <p className="text-sm text-[var(--muted-foreground)] mb-1">
            {moduleTitle} · {lesson.duration}
          </p>
          <h1 className="text-2xl font-bold sm:text-3xl mb-6">{lesson.title}</h1>
          <LessonMarkdown content={content} />
          <LessonDemo demo={lesson.demo} />
          {lesson.quiz && (
            <LessonQuizComponent
              quiz={lesson.quiz}
              courseSlug={courseSlug}
              lessonSlug={lessonSlug}
              isFinalLesson={!next}
            />
          )}
          <nav className="mt-10 flex justify-between gap-4 border-t border-[var(--border)] pt-6">
            {prev ? (
              <Button asChild variant="outline">
                <Link href={`/learn/${courseSlug}/${prev.slug}`}>
                  <ChevronLeft className="h-4 w-4" />
                  {prev.title}
                </Link>
              </Button>
            ) : (
              <span />
            )}
            {next ? (
              <Button asChild>
                <Link href={`/learn/${courseSlug}/${next.slug}`}>
                  {next.title}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <Button asChild variant="secondary">
                <Link href="/courses">Back to courses</Link>
              </Button>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
}