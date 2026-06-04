"use client";

import { useState } from "react";
import { Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const MOCK_RESPONSES: Record<string, string> = {
  default:
    "I'm a mock LLM at SL AI Academy! Try asking about prompt engineering, few-shot examples, or chain-of-thought reasoning.",
  prompt:
    "Great question! A strong prompt includes: **role**, **context**, **task**, and **format**. Example: 'You are a patient tutor. Explain transformers in 3 bullets for a beginner.'",
  fewshot:
    "Few-shot prompting means showing the model examples before your real question:\n\nInput: 'great product' → Positive\nInput: 'broken on arrival' → Negative\n\nNow classify: 'decent but overpriced'",
  cot: "Chain-of-thought: Let's solve step by step.\n1) Identify the problem\n2) Break into sub-steps\n3) Answer only after reasoning\n\nThis often improves math and logic accuracy!",
};

function getMockReply(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("few") || lower.includes("shot")) return MOCK_RESPONSES.fewshot;
  if (lower.includes("chain") || lower.includes("step")) return MOCK_RESPONSES.cot;
  if (lower.includes("prompt")) return MOCK_RESPONSES.prompt;
  return MOCK_RESPONSES.default;
}

export function ChatDemo() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm your practice assistant. Ask me about prompts, few-shot learning, or chain-of-thought!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const send = () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((m) => [...m, { role: "user", content: userMsg }]);
    setLoading(true);
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: getMockReply(userMsg) },
      ]);
      setLoading(false);
    }, 600 + Math.random() * 400);
  };

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden">
      <div className="border-b border-[var(--border)] px-4 py-2 text-sm font-medium flex items-center gap-2">
        <Bot className="h-4 w-4 text-[var(--primary)]" />
        Mock LLM Chat Demo
      </div>
      <div
        className="h-64 overflow-y-auto p-4 space-y-3"
        role="log"
        aria-live="polite"
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-2 ${msg.role === "user" ? "justify-end" : ""}`}
          >
            {msg.role === "assistant" && (
              <Bot className="h-5 w-5 shrink-0 text-[var(--primary)]" />
            )}
            <div
              className={`max-w-[85%] rounded-lg px-3 py-2 text-sm whitespace-pre-wrap ${
                msg.role === "user"
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "bg-[var(--muted)]"
              }`}
            >
              {msg.content}
            </div>
            {msg.role === "user" && (
              <User className="h-5 w-5 shrink-0 text-[var(--muted-foreground)]" />
            )}
          </div>
        ))}
        {loading && (
          <p className="text-sm text-[var(--muted-foreground)] animate-pulse">
            Thinking...
          </p>
        )}
      </div>
      <div className="flex gap-2 border-t border-[var(--border)] p-3">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Try: 'Explain few-shot prompting'"
          aria-label="Chat message"
        />
        <Button size="icon" onClick={send} disabled={loading} aria-label="Send">
          <Send />
        </Button>
      </div>
    </div>
  );
}