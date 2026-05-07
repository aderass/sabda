import { FeatureGrid } from "@/components/shared/FeatureGrid";
import type { FeatureSectionContent } from "@/types/content";

interface HomeFeatureSectionProps {
  content: FeatureSectionContent;
}

export function HomeFeatureSection({ content }: HomeFeatureSectionProps) {
  return <FeatureGrid eyebrow={content.eyebrow} title={content.title} description={content.description} cards={content.cards} />;
}

