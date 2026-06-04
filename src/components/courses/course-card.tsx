import Link from "next/link";
import { Clock, BookOpen } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Course } from "@/types/content";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Card className="flex flex-col overflow-hidden h-full">
      <div
        className={`h-32 bg-gradient-to-br ${course.imageGradient} opacity-90`}
        aria-hidden
      />
      <CardHeader>
        <div className="flex flex-wrap gap-2 mb-2">
          <Badge variant="secondary">{course.level}</Badge>
          <Badge variant="outline">{course.topic}</Badge>
        </div>
        <CardTitle className="text-xl">{course.title}</CardTitle>
        <CardDescription className="line-clamp-3">{course.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex gap-4 text-sm text-[var(--muted-foreground)]">
        <span className="flex items-center gap-1">
          <Clock className="h-4 w-4" aria-hidden />
          {course.duration}
        </span>
        <span className="flex items-center gap-1">
          <BookOpen className="h-4 w-4" aria-hidden />
          {course.lessonsCount} lessons
        </span>
      </CardContent>
      <CardFooter className="mt-auto">
        <Button asChild className="w-full">
          <Link
            href={
              course.slug === "introduction-to-prompt-engineering"
                ? `/learn/${course.slug}`
                : `/courses#${course.slug}`
            }
          >
            Enroll
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}