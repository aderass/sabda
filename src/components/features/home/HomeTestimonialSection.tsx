import { TestimonialSection } from "@/components/shared/TestimonialSection";
import type { Testimonial } from "@/types/site";

interface HomeTestimonialSectionProps {
  content: Testimonial;
}

export function HomeTestimonialSection({ content }: HomeTestimonialSectionProps) {
  return <TestimonialSection testimonial={content} />;
}

