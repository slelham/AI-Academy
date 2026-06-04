import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getCourses, getCourseDetail } from "@/lib/content";

export const metadata: Metadata = {
  title: "Learn",
  description:
    "Start learning AI interactively with Steven Lelham at SL AI Academy — sample courses, lessons, and hands-on demos.",
};

export default function LearnPage() {
  const courses = getCourses();
  const playable = courses.filter(
    (c) => getCourseDetail(c.slug)?.modules.length
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-10">
        <h1 className="text-3xl font-bold sm:text-4xl">Start Learning</h1>
        <p className="mt-3 text-[var(--muted-foreground)]">
          Jump into our fully interactive sample course or explore demos. Progress
          is saved in your browser automatically.
        </p>
      </div>

      <Card className="mb-10 border-[var(--primary)]/30 bg-gradient-to-br from-indigo-500/5 to-violet-500/5">
        <CardHeader>
          <CardTitle>Featured: Introduction to Prompt Engineering</CardTitle>
          <CardDescription>
            5 lessons · quizzes · chat & image demos · Steven Lelham
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/learn/introduction-to-prompt-engineering/what-is-prompt-engineering">
              Open course
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Available learning paths</h2>
        <Button asChild variant="outline" size="sm">
          <Link href="/demos">
            <FlaskConical className="h-4 w-4 mr-1" />
            All demos
          </Link>
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {playable.map((c) => (
          <Card key={c.id}>
            <CardHeader>
              <CardTitle className="text-lg">{c.title}</CardTitle>
              <CardDescription>{c.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" size="sm">
                <Link href={`/learn/${c.slug}`}>Continue</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
        {playable.length === 0 && (
          <p className="text-[var(--muted-foreground)]">
            More courses coming soon—start with Prompt Engineering above.
          </p>
        )}
      </div>
    </div>
  );
}