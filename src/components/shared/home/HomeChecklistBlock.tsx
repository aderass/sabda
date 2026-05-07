import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { ChecklistSectionContent } from "@/types/content";
import { HomeSectionHeader } from "@/components/shared/home/HomeSectionHeader";

interface HomeChecklistBlockProps {
  content: ChecklistSectionContent;
}

export function HomeChecklistBlock({ content }: HomeChecklistBlockProps) {
  return (
    <Section id="why-us" variant="muted">
      <Container>
        <div className="home-checklist-block">
          <HomeSectionHeader eyebrow={content.eyebrow} title={content.title} description={content.description} />
          <ul className="home-checklist-block__list">
            {content.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

