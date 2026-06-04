import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getBlogPost } from "@/lib/content";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  return {
    title: post?.title ?? "Article",
    description: post?.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="inline-flex items-center text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] mb-8"
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to blog
      </Link>
      <p className="text-sm text-[var(--muted-foreground)]">
        {post.date} · {post.readTime} · {post.author}
      </p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{post.title}</h1>
      <div className="mt-8 prose prose-slate dark:prose-invert max-w-none">
        <p>{post.excerpt}</p>
        <p>
          This is a sample article preview for <strong>SL AI Academy</strong>.
          Full long-form content can be added as MDX files under{" "}
          <code>src/content/blog/</code> following the same pattern as lessons.
        </p>
        <p>
          Steven Lelham will expand this section with weekly insights on AI
          fundamentals, career growth, and hands-on tutorials.
        </p>
      </div>
    </article>
  );
}