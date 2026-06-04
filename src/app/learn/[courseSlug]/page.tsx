import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getCourseBySlug } from "@/lib/content";
import { getCourseDetail } from "@/lib/content-server";
import { Button } from "@/components/ui/button";

interface Props {
  params: Promise<{ courseSlug: string }>;
}

export default async function CourseOverviewPage({ params }: Props) {
  const { courseSlug } = await params;
  const course = getCourseBySlug(courseSlug);
  if (!course) notFound();

  const detail = getCourseDetail(courseSlug);
  const firstLesson = detail?.modules[0]?.lessons[0];

  if (firstLesson) {
    redirect(`/learn/${courseSlug}/${firstLesson.slug}`);
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <h1 className="text-2xl font-bold">{course.title}</h1>
      <p className="mt-4 text-[var(--muted-foreground)]">
        Lessons for this course are coming soon. Steven Lelham is preparing the
        content.
      </p>
      <Button asChild className="mt-8">
        <Link href="/courses">Browse other courses</Link>
      </Button>
    </div>
  );
}