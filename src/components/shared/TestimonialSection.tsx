import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { Testimonial } from "@/types/site";

interface TestimonialSectionProps {
  testimonial: Testimonial;
}

export function TestimonialSection({ testimonial }: TestimonialSectionProps) {
  return (
    <Section>
      <Container>
        <div className="testimonial">
          <div className="testimonial__quote">&ldquo;{testimonial.quote}&rdquo;</div>
          <div className="testimonial__meta">
            <div className="testimonial__logo">
              <Image src={testimonial.logoSrc} alt={testimonial.logoAlt} fill sizes="64px" />
            </div>
            <div>
              <strong>{testimonial.client}</strong>
              <p>{testimonial.role}</p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
