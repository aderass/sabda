import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { ServicesSectionContent } from "@/types/content";
import { HomeSectionHeader } from "@/components/shared/home/HomeSectionHeader";

interface HomeServicesBlockProps {
  content: ServicesSectionContent;
}

export function HomeServicesBlock({ content }: HomeServicesBlockProps) {
  return (
    <Section id="services" variant="muted">
      <Container>
        <HomeSectionHeader eyebrow={content.eyebrow} title={content.title} description={content.description} />
        <div className="home-service-grid">
          {content.services.map((service) => (
            <article key={service.title} className="home-service-card">
              <div className="home-service-card__icon">{service.iconLabel}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link href={service.href} className="text-link">
                {service.ctaLabel}
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

