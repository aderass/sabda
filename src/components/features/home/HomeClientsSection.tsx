import { TrustStrip } from "@/components/shared/TrustStrip";
import type { LogoCloudContent } from "@/types/content";

interface HomeClientsSectionProps {
  content: LogoCloudContent;
}

export function HomeClientsSection({ content }: HomeClientsSectionProps) {
  return <TrustStrip eyebrow={content.eyebrow} logos={content.logos} />;
}

