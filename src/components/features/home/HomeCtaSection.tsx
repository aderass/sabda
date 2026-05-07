import { CTASection } from "@/components/shared/CTASection";
import type { CTASectionContent } from "@/types/content";

interface HomeCtaSectionProps {
  content: CTASectionContent;
}

export function HomeCtaSection({ content }: HomeCtaSectionProps) {
  return (
    <CTASection
      title={content.title}
      description={content.description}
      primaryCtaLabel={content.primaryCtaLabel}
      primaryCtaHref={content.primaryCtaHref}
    />
  );
}

