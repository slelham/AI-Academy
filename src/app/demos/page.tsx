import type { Metadata } from "next";
import { ChatDemo } from "@/components/demos/chat-demo";
import { ImagePromptDemo } from "@/components/demos/image-prompt-demo";
import { MLPlaygroundDemo } from "@/components/demos/ml-playground-demo";

export const metadata: Metadata = {
  title: "Interactive Demos",
  description:
    "Try mock LLM chat, image prompt testing, and ML classification demos at SL AI Academy by Steven Lelham.",
};

export default function DemosPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-10">
        <h1 className="text-3xl font-bold sm:text-4xl">Interactive Demos</h1>
        <p className="mt-3 text-[var(--muted-foreground)]">
          Explore AI concepts hands-on—no API keys required. These demos are
          embedded in lessons throughout SL AI Academy.
        </p>
      </div>
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold mb-4">Mock LLM Chat</h2>
          <ChatDemo />
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-4">Image Prompt Tester</h2>
          <ImagePromptDemo />
        </div>
        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4">ML Classification Playground</h2>
          <MLPlaygroundDemo />
        </div>
      </div>
    </div>
  );
}