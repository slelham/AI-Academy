"use client";

import { useMemo, useState } from "react";
import { CourseCard } from "@/components/courses/course-card";
import { Button } from "@/components/ui/button";
import type { Course, CourseLevel, CourseTopic } from "@/types/content";

const levels: (CourseLevel | "All")[] = ["All", "Beginner", "Intermediate", "Advanced"];
const topics: (CourseTopic | "All")[] = [
  "All",
  "Fundamentals",
  "Machine Learning",
  "Prompt Engineering",
  "Generative AI",
  "Ethics",
  "Computer Vision",
  "NLP",
  "Deep Learning",
  "MLOps",
];

export function CoursesGrid({ courses }: { courses: Course[] }) {
  const [level, setLevel] = useState<CourseLevel | "All">("All");
  const [topic, setTopic] = useState<CourseTopic | "All">("All");

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (level !== "All" && c.level !== level) return false;
      if (topic !== "All" && c.topic !== topic) return false;
      return true;
    });
  }, [courses, level, topic]);

  return (
    <div>
      <div className="flex flex-wrap gap-4 mb-8">
        <div>
          <p className="text-xs font-medium text-[var(--muted-foreground)] mb-2">
            Level
          </p>
          <div className="flex flex-wrap gap-2">
            {levels.map((l) => (
              <Button
                key={l}
                size="sm"
                variant={level === l ? "default" : "outline"}
                onClick={() => setLevel(l)}
              >
                {l}
              </Button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-medium text-[var(--muted-foreground)] mb-2">
            Topic
          </p>
          <div className="flex flex-wrap gap-2">
            {topics.map((t) => (
              <Button
                key={t}
                size="sm"
                variant={topic === t ? "default" : "outline"}
                onClick={() => setTopic(t)}
              >
                {t}
              </Button>
            ))}
          </div>
        </div>
      </div>
      {filtered.length === 0 ? (
        <p className="text-center text-[var(--muted-foreground)] py-12">
          No courses match your filters.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <div key={course.id} id={course.slug}>
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}