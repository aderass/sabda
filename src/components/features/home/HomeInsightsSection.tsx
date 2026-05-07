import { ArticleGrid } from "@/components/shared/ArticleGrid";
import type { InsightSectionContent } from "@/types/content";

interface HomeInsightsSectionProps {
  content: InsightSectionContent;
}

export function HomeInsightsSection({ content }: HomeInsightsSectionProps) {
  return (
    <ArticleGrid
      eyebrow={content.eyebrow}
      title={content.title}
      description={content.description}
      articles={content.articles}
      ctaHref={content.ctaHref}
      ctaLabel={content.ctaLabel}
    />
  );
}

