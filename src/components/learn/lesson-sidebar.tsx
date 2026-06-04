"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import { loadCourseProgress, getCompletionPercent } from "@/lib/progress";
import type { CourseDetail } from "@/types/content";

export function LessonSidebar({ course }: { course: CourseDetail }) {
  const pathname = usePathname();
  const [percent, setPercent] = useState(0);

  const allSlugs = course.modules.flatMap((m) =>
    m.lessons.map((l) => l.slug)
  );

  const refresh = () => {
    setPercent(getCompletionPercent(course.slug, allSlugs));
  };

  useEffect(() => {
    refresh();
    const handler = () => refresh();
    window.addEventListener("sl-progress-update", handler);
    return () => window.removeEventListener("sl-progress-update", handler);
  }, [course.slug, pathname]);

  const progress = loadCourseProgress(course.slug);

  return (
    <aside className="w-full lg:w-72 shrink-0 border border-[var(--border)] rounded-xl bg-[var(--card)] overflow-hidden h-fit lg:sticky lg:top-24">
      <div className="p-4 border-b border-[var(--border)]">
        <h2 className="font-semibold text-sm line-clamp-2">{course.title}</h2>
        <div className="mt-3">
          <div className="flex justify-between text-xs text-[var(--muted-foreground)] mb-1">
            <span>Progress</span>
            <span>{percent}%</span>
          </div>
          <div className="h-2 rounded-full bg-[var(--muted)] overflow-hidden">
            <div
              className="h-full bg-[var(--primary)] transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>
      <nav className="max-h-[60vh] overflow-y-auto p-2" aria-label="Course lessons">
        {course.modules.map((mod) => (
          <div key={mod.title} className="mb-3">
            <p className="px-2 py-1 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">
              {mod.title}
            </p>
            <ul>
              {mod.lessons.map((lesson) => {
                const href = `/learn/${course.slug}/${lesson.slug}`;
                const active = pathname === href;
                const done = progress[lesson.slug]?.completed;
                return (
                  <li key={lesson.id}>
                    <Link
                      href={href}
                      className={cn(
                        "flex items-center gap-2 rounded-lg px-2 py-2 text-sm transition-colors",
                        active && "bg-[var(--muted)] text-[var(--primary)] font-medium",
                        !active && "hover:bg-[var(--muted)]/60"
                      )}
                    >
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                      ) : (
                        <Circle className="h-4 w-4 text-[var(--muted-foreground)] shrink-0" />
                      )}
                      <span className="line-clamp-2">{lesson.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}