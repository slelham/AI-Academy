import coursesData from "@/content/courses.json";
import blogData from "@/content/blog.json";
import resourcesData from "@/content/resources.json";
import type { BlogPost, Course, Resource, Testimonial } from "@/types/content";

export function getCourses(): Course[] {
  return coursesData as Course[];
}

export function getCourseBySlug(slug: string): Course | undefined {
  return getCourses().find((c) => c.slug === slug);
}

export function getFeaturedCourses(): Course[] {
  return getCourses().filter((c) => c.featured);
}

export function getAdvancedCourses(): Course[] {
  return getCourses().filter((c) => c.level === "Advanced");
}

/** Slugs with course-details/*.json — keep in sync when adding interactive courses */
export const PLAYABLE_COURSE_SLUGS = [
  "introduction-to-prompt-engineering",
  "fine-tuning-large-language-models",
] as const;

export function isCoursePlayable(slug: string): boolean {
  return (PLAYABLE_COURSE_SLUGS as readonly string[]).includes(slug);
}

export function getBlogPosts(): BlogPost[] {
  return blogData as BlogPost[];
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return getBlogPosts().find((p) => p.slug === slug);
}

export function getResources(): Resource[] {
  return resourcesData as Resource[];
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Maria Chen",
    role: "Product Manager",
    quote:
      "Steven makes AI feel approachable. I went from confused to confident in prompt engineering within a weekend.",
    avatar: "MC",
  },
  {
    id: "2",
    name: "James Okonkwo",
    role: "Software Developer",
    quote:
      "The interactive demos are brilliant. Finally understood how ML classification works without drowning in math.",
    avatar: "JO",
  },
  {
    id: "3",
    name: "Priya Sharma",
    role: "Marketing Lead",
    quote:
      "SL AI Academy is the most personal AI course platform I've used. It feels like Steven is mentoring you directly.",
    avatar: "PS",
  },
  {
    id: "4",
    name: "Alex Rivera",
    role: "Student",
    quote:
      "Clear lessons, fun quizzes, and real examples. I enrolled in three courses and finished my first in a week.",
    avatar: "AR",
  },
];

export const siteStats = {
  students: "12,500+",
  courses: "15",
  successRate: "94%",
};