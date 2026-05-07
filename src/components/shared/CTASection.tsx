import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

interface CTASectionProps {
  title: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
}

export function CTASection({ title, description, primaryCtaLabel, primaryCtaHref }: CTASectionProps) {
  return (
    <Section id="contact" variant="accent">
      <Container>
        <div className="cta">
          <div className="cta__content">
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <Button href={primaryCtaHref} variant="primary">
            {primaryCtaLabel}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
