import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 via-transparent to-transparent pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <p className="animate-fade-in-up mb-4 inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-1.5 text-sm text-[var(--muted-foreground)]">
            Personalized AI education · by Steven Lelham
          </p>
          <h1 className="animate-fade-in-up animation-delay-100 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-fuchsia-400">
            Master AI with Steven Lelham
          </h1>
          <p className="animate-fade-in-up animation-delay-200 mt-6 text-lg text-[var(--muted-foreground)] sm:text-xl">
            From curious beginner to confident practitioner—learn artificial
            intelligence through clear lessons, interactive demos, and a
            supportive community at SL AI Academy.
          </p>
          <div className="animate-fade-in-up animation-delay-300 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/learn/introduction-to-prompt-engineering">
                Start Learning Free
                <ArrowRight className="ml-1" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/courses">
                <Play className="mr-1" />
                Browse Courses
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}