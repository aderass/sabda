import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { HeroSectionContent } from "@/types/content";

interface HomeHeroBlockProps {
  content: HeroSectionContent;
}

export function HomeHeroBlock({ content }: HomeHeroBlockProps) {
  return (
    <Section className="section_home-hero-header">
      <Container className="container--xlarge">
        <div className="home-hero-block">
          <div className="home-hero-block__content">
            <div className="home-hero-block__eyebrow">
              <Image src="/brand/logos/sabda-logomark.svg" alt="" width={16} height={16} />
              <span>{content.eyebrow}</span>
            </div>
            <h1 className="home-hero-block__heading">{content.title}</h1>
            <p className="home-hero-block__description">{content.description}</p>
            <div className="home-hero-block__actions">
              <Button href={content.primaryCtaHref} variant="primary">
                {content.primaryCtaLabel}
              </Button>
              <Button href={content.secondaryCtaHref} variant="secondary">
                {content.secondaryCtaLabel}
              </Button>
            </div>
            {content.stats.length ? (
              <div className="home-hero-block__stats">
                {content.stats.map((stat) => (
                  <div key={stat.label} className="home-hero-block__stat">
                    <span>{stat.label}</span>
                    <strong>{stat.value}</strong>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
          <div className="home-hero-block__visual">
            <div className="home-hero-block__image">
              <Image src={content.imageSrc} alt={content.imageAlt} fill priority sizes="(max-width: 768px) 100vw, 44vw" />
            </div>
            <div className="home-hero-block__stamp">
              <Image src={content.stampSrc} alt="" fill sizes="160px" />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
