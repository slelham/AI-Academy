import type { Metadata } from "next";
import Link from "next/link";
import { MessageSquare, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Join the SL AI Academy community — connect with fellow AI learners guided by Steven Lelham.",
};

const discussions = [
  {
    title: "Introduce yourself!",
    replies: 142,
    category: "Welcome",
  },
  {
    title: "Best resources for learning transformers?",
    replies: 38,
    category: "Q&A",
  },
  {
    title: "Share your first prompt engineering win",
    replies: 56,
    category: "Showcase",
  },
];

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-10">
        <h1 className="text-3xl font-bold sm:text-4xl">Community</h1>
        <p className="mt-3 text-[var(--muted-foreground)]">
          Learn together with peers and get support from the SL AI Academy
          community. Full forum coming soon—join Discord today.
        </p>
      </div>

      <Card className="mb-10 bg-gradient-to-br from-indigo-500/10 to-violet-500/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-[var(--primary)]" />
            Join us on Discord
          </CardTitle>
          <CardDescription>
            Live chat, study groups, and office hours with Steven Lelham
            (placeholder link for demo).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Discord Server
            </a>
          </Button>
        </CardContent>
      </Card>

      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <MessageSquare className="h-5 w-5" />
        Discussion preview (forum placeholder)
      </h2>
      <div className="space-y-4">
        {discussions.map((d) => (
          <Card key={d.title} className="opacity-80">
            <CardContent className="py-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {d.category}
                </p>
                <p className="font-medium">{d.title}</p>
              </div>
              <p className="text-sm text-[var(--muted-foreground)]">
                {d.replies} replies
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Calendar className="h-5 w-5" />
            Upcoming events
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-[var(--muted-foreground)]">
          <ul className="space-y-2">
            <li>Jun 12, 2026 — Live Q&A: Prompt Engineering Basics</li>
            <li>Jun 26, 2026 — Workshop: Building Your First AI Agent</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}