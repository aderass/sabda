import { SectionHeading } from "@/components/ui/SectionHeading";

interface HomeSectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function HomeSectionHeader({ eyebrow, title, description, align = "left" }: HomeSectionHeaderProps) {
  return <SectionHeading eyebrow={eyebrow} title={title} description={description} align={align} />;
}

