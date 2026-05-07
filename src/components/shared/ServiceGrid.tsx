import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ServiceItem } from "@/types/site";

interface ServiceGridProps {
  eyebrow: string;
  title: string;
  description: string;
  services: ServiceItem[];
}

export function ServiceGrid({ eyebrow, title, description, services }: ServiceGridProps) {
  return (
    <Section id="solutions">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} maxWidth="860px" />
        <div className="service-grid">
          {services.map((service) => (
            <article key={service.title} className="service-card">
              <div className="service-card__icon">{service.iconLabel}</div>
              <div className="service-card__body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link href={service.href} className="text-link">
                  {service.ctaLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
