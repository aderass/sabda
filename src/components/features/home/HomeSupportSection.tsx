import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { SplitCalloutContent } from "@/types/content";

interface HomeSupportSectionProps {
  content: SplitCalloutContent;
}

export function HomeSupportSection({ content }: HomeSupportSectionProps) {
  return (
    <Section variant="default">
      <Container>
        <div className="home-split-callout">
          <div className="home-split-callout__image">
            <Image src={content.imageSrc} alt={content.imageAlt} fill sizes="(max-width: 768px) 100vw, 45vw" />
          </div>
          <div className="home-split-callout__content">
            <p className="eyebrow">Support</p>
            <h2>{content.title}</h2>
            {content.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Button href={content.ctaHref} variant="primary">
              {content.ctaLabel}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}

