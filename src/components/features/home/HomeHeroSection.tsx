import { HeroSection } from "@/components/shared/HeroSection";
import type { HeroSectionContent } from "@/types/content";

interface HomeHeroSectionProps {
  content: HeroSectionContent;
}

export function HomeHeroSection({ content }: HomeHeroSectionProps) {
  return (
    <HeroSection
      eyebrow={content.eyebrow}
      title={content.title}
      description={content.description}
      primaryCtaHref={content.primaryCtaHref}
      secondaryCtaHref={content.secondaryCtaHref}
      primaryCtaLabel={content.primaryCtaLabel}
      secondaryCtaLabel={content.secondaryCtaLabel}
      imageSrc={content.imageSrc}
      imageAlt={content.imageAlt}
      stats={content.stats}
      stampSrc={content.stampSrc}
    />
  );
}

