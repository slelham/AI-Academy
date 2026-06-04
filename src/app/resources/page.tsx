import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DownloadButton } from "@/components/resources/download-button";
import { getResources } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Free AI cheat sheets, glossaries, and templates from SL AI Academy by Steven Lelham.",
};

export default function ResourcesPage() {
  const resources = getResources();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-10">
        <h1 className="text-3xl font-bold sm:text-4xl">Free Resources</h1>
        <p className="mt-3 text-[var(--muted-foreground)]">
          Cheat sheets, glossaries, and templates curated by Steven Lelham to
          accelerate your AI learning.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((r) => (
          <Card key={r.id}>
            <CardHeader>
              <FileText className="h-8 w-8 text-[var(--primary)] mb-2" />
              <CardTitle className="text-lg">{r.title}</CardTitle>
              <CardDescription>{r.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <DownloadButton title={r.title} label={r.downloadLabel} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}