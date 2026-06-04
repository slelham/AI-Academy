import Link from "next/link";
import { Button } from "@/components/ui/button";

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20 border-t border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="relative aspect-square max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-500/20 to-violet-600/20 border border-[var(--border)] flex items-center justify-center">
            <div className="text-center p-8">
              <span className="text-6xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                SL
              </span>
              <p className="mt-4 text-sm text-[var(--muted-foreground)]">
                Steven Lelham · Founder & Educator
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Meet Steven Lelham
            </h2>
            <p className="mt-4 text-[var(--muted-foreground)] leading-relaxed">
              Steven Lelham founded <strong className="text-[var(--foreground)]">SL AI Academy</strong> with a
              simple mission: make artificial intelligence accessible, ethical,
              and genuinely exciting for everyone—not just engineers with advanced
              degrees.
            </p>
            <p className="mt-4 text-[var(--muted-foreground)] leading-relaxed">
              With years of experience breaking down complex topics into
              approachable lessons, Steven combines rigorous fundamentals with
              hands-on demos and a warm, encouraging teaching style. Whether
              you&apos;re exploring your first prompt or building toward intermediate
              ML projects, you&apos;re learning from someone who believes in your
              potential.
            </p>
            <Button asChild className="mt-8">
              <Link href="/courses">Explore Steven&apos;s courses</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}