import { LogoCloud } from "@/components/shared/LogoCloud";
import type { LogoCloudContent } from "@/types/content";

interface HomeLogoCloudSectionProps {
  content: LogoCloudContent;
}

export function HomeLogoCloudSection({ content }: HomeLogoCloudSectionProps) {
  return <LogoCloud eyebrow={content.eyebrow} title={content.title} description={content.description} logos={content.logos} />;
}

