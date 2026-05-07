import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ContentCard } from "@/types/site";

interface FeatureGridProps {
  eyebrow: string;
  title: string;
  description: string;
  cards: ContentCard[];
}

export function FeatureGrid({ eyebrow, title, description, cards }: FeatureGridProps) {
  return (
    <Section id="why-sabda">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} maxWidth="760px" />
        <div className="feature-grid">
          {cards.map((card) => (
            <article key={card.title} className="feature-card">
              {card.tag ? <span className="pill">{card.tag}</span> : null}
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <Link href={card.href} className="text-link">
                {card.ctaLabel}
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
