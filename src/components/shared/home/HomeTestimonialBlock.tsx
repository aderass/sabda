import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { Testimonial } from "@/types/site";

interface HomeTestimonialBlockProps {
  content: Testimonial;
}

export function HomeTestimonialBlock({ content }: HomeTestimonialBlockProps) {
  return (
    <Section variant="muted">
      <Container>
        <div className="home-testimonial-block">
          <div className="home-testimonial-block__quote">“{content.quote}”</div>
          <div className="home-testimonial-block__meta">
            <div className="home-testimonial-block__logo">
              <Image src={content.logoSrc} alt={content.logoAlt} fill sizes="72px" />
            </div>
            <div>
              <strong>{content.client}</strong>
              <p>{content.role}</p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

