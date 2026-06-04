"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/courses/course-card";
import type { Course } from "@/types/content";

export function FeaturedCourses({ courses }: { courses: Course[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.85;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Featured Courses</h2>
            <p className="mt-2 text-[var(--muted-foreground)]">
              Hand-picked paths to start your AI journey today
            </p>
          </div>
          <div className="hidden sm:flex gap-2">
            <Button
              variant="outline"
              size="icon"
              aria-label="Scroll courses left"
              onClick={() => scroll("left")}
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Scroll courses right"
              onClick={() => scroll("right")}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-thin"
        >
          {courses.map((course) => (
            <div
              key={course.id}
              className="min-w-[300px] max-w-[340px] flex-shrink-0 snap-start"
            >
              <CourseCard course={course} />
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/courses">View all courses</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}