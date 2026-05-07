import { ArticleGrid } from "@/components/shared/ArticleGrid";
import { CTASection } from "@/components/shared/CTASection";
import { FeatureGrid } from "@/components/shared/FeatureGrid";
import { LogoCloud } from "@/components/shared/LogoCloud";
import { ServiceGrid } from "@/components/shared/ServiceGrid";
import { TestimonialSection } from "@/components/shared/TestimonialSection";
import { TrustStrip } from "@/components/shared/TrustStrip";
import { HomeHeroBlock } from "@/components/shared/home/HomeHeroBlock";
import { HomeSupportSection } from "@/components/shared/home/HomeSupportSection";
import type { HomePageContent } from "@/types/content";

interface HomePageSectionsProps {
  content: HomePageContent;
}

/**
 * Template-faithful home page composition.
 */
export function HomePageSections({ content }: HomePageSectionsProps) {
  return (
    <>
      <HomeHeroBlock content={content.hero} />

      <LogoCloud
        eyebrow={content.partnerLogos.eyebrow}
        title={content.partnerLogos.title}
        description={content.partnerLogos.description}
        logos={content.partnerLogos.logos}
      />

      <HomeSupportSection content={content.supportCallout} />

      <FeatureGrid
        eyebrow={content.whySabda.eyebrow}
        title={content.whySabda.title}
        description={content.whySabda.description}
        cards={content.whySabda.cards}
      />

      <ServiceGrid
        eyebrow={content.services.eyebrow}
        title={content.services.title}
        description={content.services.description}
        services={content.services.services}
      />

      <TrustStrip eyebrow={content.clients.eyebrow} logos={content.clients.logos} />

      <TestimonialSection testimonial={content.testimonial} />

      <ArticleGrid
        eyebrow={content.insights.eyebrow}
        title={content.insights.title}
        description={content.insights.description}
        articles={content.insights.articles}
        ctaHref={content.insights.ctaHref}
        ctaLabel={content.insights.ctaLabel}
      />

      <CTASection
        title={content.cta.title}
        description={content.cta.description}
        primaryCtaLabel={content.cta.primaryCtaLabel}
        primaryCtaHref={content.cta.primaryCtaHref}
      />
    </>
  );
}
