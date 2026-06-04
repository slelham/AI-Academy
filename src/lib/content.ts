import fs from "fs";
import path from "path";
import matter from "gray-matter";
import coursesData from "@/content/courses.json";
import blogData from "@/content/blog.json";
import resourcesData from "@/content/resources.json";
import type {
  BlogPost,
  Course,
  CourseDetail,
  Lesson,
  Resource,
  Testimonial,
} from "@/types/content";

const CONTENT_DIR = path.join(process.cwd(), "src/content");

export function getCourses(): Course[] {
  return coursesData as Course[];
}

export function getCourseBySlug(slug: string): Course | undefined {
  return getCourses().find((c) => c.slug === slug);
}

export function getFeaturedCourses(): Course[] {
  return getCourses().filter((c) => c.featured);
}

/** Load full course structure including modules/lessons from JSON detail file */
export function getCourseDetail(slug: string): CourseDetail | null {
  const course = getCourseBySlug(slug);
  if (!course) return null;

  const detailPath = path.join(
    CONTENT_DIR,
    "course-details",
    `${slug}.json`
  );

  if (!fs.existsSync(detailPath)) {
    return { ...course, modules: [] };
  }

  const raw = JSON.parse(fs.readFileSync(detailPath, "utf-8")) as {
    modules: { title: string; lessons: Lesson[] }[];
  };

  return { ...course, modules: raw.modules };
}

export function getLessonContent(
  courseSlug: string,
  contentFile: string
): { content: string; data: Record<string, unknown> } {
  const filePath = path.join(
    CONTENT_DIR,
    "lessons",
    courseSlug,
    contentFile
  );

  if (!fs.existsSync(filePath)) {
    return {
      content: `# Content coming soon\n\nThis lesson is being prepared by Steven Lelham.`,
      data: {},
    };
  }

  const file = fs.readFileSync(filePath, "utf-8");
  const { content, data } = matter(file);
  return { content, data: data as Record<string, unknown> };
}

export function getAllLessonsForCourse(slug: string): Lesson[] {
  const detail = getCourseDetail(slug);
  if (!detail) return [];
  return detail.modules.flatMap((m) => m.lessons);
}

export function getLessonBySlug(
  courseSlug: string,
  lessonSlug: string
): { lesson: Lesson; moduleTitle: string } | null {
  const detail = getCourseDetail(courseSlug);
  if (!detail) return null;

  for (const mod of detail.modules) {
    const lesson = mod.lessons.find((l) => l.slug === lessonSlug);
    if (lesson) return { lesson, moduleTitle: mod.title };
  }
  return null;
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
  courses: "8",
  successRate: "94%",
};