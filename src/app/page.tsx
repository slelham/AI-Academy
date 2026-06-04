import { HeroSection } from "@/components/home/hero-section";
import { StatsSection } from "@/components/home/stats-section";
import { FeaturedCourses } from "@/components/home/featured-courses";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { BenefitsSection } from "@/components/home/benefits-section";
import { AboutSection } from "@/components/home/about-section";
import { getFeaturedCourses } from "@/lib/content";

export default function HomePage() {
  const featured = getFeaturedCourses();

  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturedCourses courses={featured} />
      <BenefitsSection />
      <TestimonialsSection />
      <AboutSection />
    </>
  );
}