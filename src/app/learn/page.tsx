import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getCourses } from "@/lib/content";
import { getCourseDetail } from "@/lib/content-server";

export const metadata: Metadata = {
  title: "Learn",
  description:
    "Start learning AI interactively with Steven Lelham at SL AI Academy — full courses with lessons, demos, and quizzes.",
};

function firstLessonSlug(slug: string) {
  const detail = getCourseDetail(slug);
  return detail?.modules[0]?.lessons[0]?.slug;
}

export default function LearnPage() {
  const courses = getCourses();
  const byLevel = {
    Beginner: courses.filter((c) => c.level === "Beginner"),
    Intermediate: courses.filter((c) => c.level === "Intermediate"),
    Advanced: courses.filter((c) => c.level === "Advanced"),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-10">
        <h1 className="text-3xl font-bold sm:text-4xl">Start Learning</h1>
        <p className="mt-3 text-[var(--muted-foreground)]">
          Every course includes guided lessons, interactive demos where relevant, and a
          quiz on each lesson—with a <strong>Course Final Quiz</strong> on the last
          lesson. Progress saves in your browser automatically.
        </p>
      </div>

      <div className="flex justify-end mb-8">
        <Button asChild variant="outline" size="sm">
          <Link href="/demos">
            <FlaskConical className="h-4 w-4 mr-1" />
            Interactive demos
          </Link>
        </Button>
      </div>

      {(["Beginner", "Intermediate", "Advanced"] as const).map((level) => (
        <section key={level} className="mb-12">
          <h2 className="text-xl font-semibold mb-4">{level} courses</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {byLevel[level].map((c) => {
              const first = firstLessonSlug(c.slug);
              const href = first
                ? `/learn/${c.slug}/${first}`
                : `/learn/${c.slug}`;
              return (
                <Card key={c.id}>
                  <CardHeader>
                    <div className="flex gap-2 mb-2">
                      <Badge variant="secondary">{c.topic}</Badge>
                    </div>
                    <CardTitle className="text-lg">{c.title}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {c.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between gap-4">
                    <span className="text-xs text-[var(--muted-foreground)]">
                      {c.lessonsCount} lessons · {c.duration}
                    </span>
                    <Button asChild size="sm">
                      <Link href={href}>
                        Start Learning
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}