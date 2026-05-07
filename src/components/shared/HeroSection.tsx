import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HeroStat } from "@/types/site";

interface HeroSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryCtaHref: string;
  secondaryCtaHref: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  imageSrc: string;
  imageAlt: string;
  stats: HeroStat[];
  stampSrc: string;
}

export function HeroSection({
  eyebrow,
  title,
  description,
  primaryCtaHref,
  secondaryCtaHref,
  primaryCtaLabel,
  secondaryCtaLabel,
  imageSrc,
  imageAlt,
  stats,
  stampSrc,
}: HeroSectionProps) {
  return (
    <Section className="hero" variant="default">
      <Container className="container--xlarge">
        <div className="hero__grid">
          <div className="hero__content">
            <SectionHeading eyebrow={eyebrow} title={title} description={description} className="hero__heading" as="h1" />
            <div className="hero__actions">
              <Button href={primaryCtaHref} variant="primary">
                {primaryCtaLabel}
              </Button>
              <Button href={secondaryCtaHref} variant="secondary">
                {secondaryCtaLabel}
              </Button>
            </div>
            <div className="hero__stats">
              {stats.map((stat) => (
                <div key={stat.label} className="hero__stat">
                  <span>{stat.label}</span>
                  <strong>{stat.value}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__image-frame">
              <Image src={imageSrc} alt={imageAlt} fill priority sizes="(max-width: 768px) 100vw, 45vw" className="hero__image" />
            </div>
            <div className="hero__stamp">
              <Image src={stampSrc} alt="" fill sizes="160px" />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
