import { siteStats } from "@/lib/content";
import { GraduationCap, BookOpen, TrendingUp } from "lucide-react";

const stats = [
  { label: "Students", value: siteStats.students, icon: GraduationCap },
  { label: "Courses", value: siteStats.courses, icon: BookOpen },
  { label: "Success Rate", value: siteStats.successRate, icon: TrendingUp },
];

export function StatsSection() {
  return (
    <section className="border-y border-[var(--border)] bg-[var(--muted)]/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center"
            >
              <stat.icon
                className="h-8 w-8 text-[var(--primary)] mb-3"
                aria-hidden
              />
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}