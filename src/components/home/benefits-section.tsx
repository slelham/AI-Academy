import {
  Brain,
  Gamepad2,
  Users,
  Shield,
  Zap,
  HeartHandshake,
} from "lucide-react";

const benefits = [
  {
    icon: Brain,
    title: "Clear, structured learning",
    description:
      "Every course follows a logical path—from fundamentals to practice—designed by educator Steven Lelham.",
  },
  {
    icon: Gamepad2,
    title: "Interactive demos",
    description:
      "Experiment with mock LLMs, image prompts, and ML playgrounds without leaving your browser.",
  },
  {
    icon: Zap,
    title: "Learn at your pace",
    description:
      "Short lessons, instant quiz feedback, and progress saved locally so you can pick up anytime.",
  },
  {
    icon: Users,
    title: "Supportive community",
    description:
      "Connect with fellow learners on Discord and grow together through shared challenges.",
  },
  {
    icon: Shield,
    title: "Ethics built in",
    description:
      "Responsible AI isn't an afterthought—fairness, transparency, and safety are woven into the curriculum.",
  },
  {
    icon: HeartHandshake,
    title: "Personal mentorship tone",
    description:
      "Steven's encouraging voice guides you like a mentor, not a textbook—perfect for beginners.",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold sm:text-3xl text-center">
          Why SL AI Academy?
        </h2>
        <p className="mt-2 text-center text-[var(--muted-foreground)] max-w-2xl mx-auto">
          A modern platform built for humans learning one of humanity&apos;s most
          transformative technologies
        </p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 transition-transform hover:-translate-y-1"
            >
              <b.icon className="h-10 w-10 text-[var(--primary)] mb-4" aria-hidden />
              <h3 className="font-semibold text-lg">{b.title}</h3>
              <p className="mt-2 text-sm text-[var(--muted-foreground)] leading-relaxed">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}