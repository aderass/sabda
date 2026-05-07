import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { FeatureSectionContent } from "@/types/content";
import { HomeSectionHeader } from "@/components/shared/home/HomeSectionHeader";

interface HomeValueCardsBlockProps {
  content: FeatureSectionContent;
}

export function HomeValueCardsBlock({ content }: HomeValueCardsBlockProps) {
  return (
    <Section variant="default">
      <Container>
        <HomeSectionHeader eyebrow={content.eyebrow} title={content.title} description={content.description} />
        <div className="home-card-grid">
          {content.cards.map((card) => (
            <article key={card.title} className="home-card">
              <span className="pill">{card.tag}</span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

