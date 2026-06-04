export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";
export type CourseTopic =
  | "Fundamentals"
  | "Machine Learning"
  | "Prompt Engineering"
  | "Generative AI"
  | "Ethics"
  | "Computer Vision"
  | "NLP"
  | "Deep Learning"
  | "MLOps";

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  level: CourseLevel;
  topic: CourseTopic;
  duration: string;
  lessonsCount: number;
  featured?: boolean;
  imageGradient: string;
}

export interface LessonQuizOption {
  id: string;
  text: string;
  correct?: boolean;
}

export interface LessonQuiz {
  question: string;
  options: LessonQuizOption[];
  explanation: string;
}

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  module: string;
  order: number;
  duration: string;
  contentFile: string;
  demo?: "chat" | "image-prompt" | "ml-playground" | null;
  quiz?: LessonQuiz;
}

export interface CourseDetail extends Course {
  modules: { title: string; lessons: Lesson[] }[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: "cheat-sheet" | "glossary" | "template" | "guide";
  downloadLabel: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}