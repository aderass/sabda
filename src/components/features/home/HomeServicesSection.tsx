import { ServiceGrid } from "@/components/shared/ServiceGrid";
import type { ServicesSectionContent } from "@/types/content";

interface HomeServicesSectionProps {
  content: ServicesSectionContent;
}

export function HomeServicesSection({ content }: HomeServicesSectionProps) {
  return <ServiceGrid eyebrow={content.eyebrow} title={content.title} description={content.description} services={content.services} />;
}

