import type { MetadataRoute } from "next";
import { getBlogPosts, getCourses } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://slaiacademy.com";
  const courses = getCourses();
  const posts = getBlogPosts();

  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/courses`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/learn`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/demos`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/resources`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/community`, changeFrequency: "monthly", priority: 0.6 },
    ...courses.map((c) => ({
      url: `${base}/courses#${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}