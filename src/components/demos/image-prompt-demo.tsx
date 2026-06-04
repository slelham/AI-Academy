"use client";

import { useMemo, useState } from "react";
import { Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const STYLES = [
  { keywords: ["photo", "realistic", "photograph"], gradient: "from-slate-600 to-slate-800", label: "Photorealistic" },
  { keywords: ["anime", "cartoon", "illustration"], gradient: "from-pink-400 to-purple-600", label: "Illustration" },
  { keywords: ["oil", "painting", "watercolor"], gradient: "from-amber-600 to-orange-800", label: "Fine Art" },
  { keywords: ["3d", "render", "cgi"], gradient: "from-cyan-500 to-blue-700", label: "3D Render" },
  { keywords: ["neon", "cyber", "futuristic"], gradient: "from-fuchsia-600 to-indigo-900", label: "Cyberpunk" },
];

function detectStyle(prompt: string) {
  const lower = prompt.toLowerCase();
  for (const s of STYLES) {
    if (s.keywords.some((k) => lower.includes(k))) return s;
  }
  return { gradient: "from-violet-500 to-indigo-700", label: "AI Generated" };
}

export function ImagePromptDemo() {
  const [prompt, setPrompt] = useState(
    "A friendly robot tutor in a futuristic classroom, digital illustration, soft lighting, warm mood"
  );
  const [seed, setSeed] = useState(0);

  const style = useMemo(() => detectStyle(prompt), [prompt, seed]);

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden">
      <div className="border-b border-[var(--border)] px-4 py-2 text-sm font-medium flex items-center gap-2">
        <Wand2 className="h-4 w-4 text-[var(--primary)]" />
        Image Prompt Tester (Mock)
      </div>
      <div
        className={`aspect-video bg-gradient-to-br ${style.gradient} flex items-center justify-center transition-all duration-500`}
      >
        <div className="text-center text-white p-6 drop-shadow-lg">
          <p className="text-xs uppercase tracking-widest opacity-80">
            {style.label}
          </p>
          <p className="mt-2 text-sm max-w-md line-clamp-3">{prompt || "Enter a prompt..."}</p>
        </div>
      </div>
      <div className="p-4 space-y-3">
        <Input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe subject, style, lighting..."
          aria-label="Image generation prompt"
        />
        <Button className="w-full" onClick={() => setSeed((s) => s + 1)}>
          Generate Preview
        </Button>
        <p className="text-xs text-[var(--muted-foreground)]">
          Mock demo: gradient style changes based on keywords like &quot;anime&quot;, &quot;photo&quot;, or &quot;neon&quot;.
        </p>
      </div>
    </div>
  );
}