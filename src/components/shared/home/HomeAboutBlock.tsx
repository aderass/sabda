import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { AboutSectionContent } from "@/types/content";
import { HomeSectionHeader } from "@/components/shared/home/HomeSectionHeader";

interface HomeAboutBlockProps {
  content: AboutSectionContent;
}

export function HomeAboutBlock({ content }: HomeAboutBlockProps) {
  return (
    <Section id="about">
      <Container>
        <div className="home-about-block">
          <HomeSectionHeader eyebrow={content.eyebrow} title={content.title} />
          <div className="home-about-block__copy">
            {content.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

