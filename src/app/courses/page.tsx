import type { Metadata } from "next";
import { CoursesGrid } from "@/components/courses/courses-grid";
import { getCourses } from "@/lib/content";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Browse AI courses at SL AI Academy by Steven Lelham — from intro to AI and prompt engineering to ethics and computer vision.",
};

export default function CoursesPage() {
  const courses = getCourses();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-10">
        <h1 className="text-3xl font-bold sm:text-4xl">AI Courses</h1>
        <p className="mt-3 text-[var(--muted-foreground)]">
          Structured paths designed by Steven Lelham—from beginner foundations to
          advanced fine-tuning, MLOps, and multimodal systems. Filter by level and
          topic to find your next step.
        </p>
      </div>
      <CoursesGrid courses={courses} />
    </div>
  );
}