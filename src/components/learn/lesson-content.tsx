import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ChatDemo } from "@/components/demos/chat-demo";
import { ImagePromptDemo } from "@/components/demos/image-prompt-demo";
import { MLPlaygroundDemo } from "@/components/demos/ml-playground-demo";

export function LessonMarkdown({ content }: { content: string }) {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none prose-headings:scroll-mt-20 prose-a:text-[var(--primary)] prose-code:bg-[var(--muted)] prose-code:px-1 prose-code:rounded">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </article>
  );
}

export function LessonDemo({ demo }: { demo: string | null | undefined }) {
  if (!demo) return null;
  switch (demo) {
    case "chat":
      return (
        <div className="my-8">
          <ChatDemo />
        </div>
      );
    case "image-prompt":
      return (
        <div className="my-8">
          <ImagePromptDemo />
        </div>
      );
    case "ml-playground":
      return (
        <div className="my-8">
          <MLPlaygroundDemo />
        </div>
      );
    default:
      return null;
  }
}