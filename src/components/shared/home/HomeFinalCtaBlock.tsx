import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { CTASectionContent } from "@/types/content";

interface HomeFinalCtaBlockProps {
  content: CTASectionContent;
}

export function HomeFinalCtaBlock({ content }: HomeFinalCtaBlockProps) {
  return (
    <Section variant="accent">
      <Container>
        <div className="home-final-cta">
          <div>
            <p className="eyebrow">Final CTA</p>
            <h2>{content.title}</h2>
            <p>{content.description}</p>
          </div>
          <Button href={content.primaryCtaHref} variant="primary">
            {content.primaryCtaLabel}
          </Button>
        </div>
      </Container>
    </Section>
  );
}

