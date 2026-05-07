import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { PortfolioSectionContent } from "@/types/content";
import { HomeSectionHeader } from "@/components/shared/home/HomeSectionHeader";

interface HomePortfolioBlockProps {
  content: PortfolioSectionContent;
}

export function HomePortfolioBlock({ content }: HomePortfolioBlockProps) {
  return (
    <Section id="portfolio">
      <Container>
        <HomeSectionHeader eyebrow={content.eyebrow} title={content.title} description={content.description} />
        <div className="home-portfolio-grid">
          {content.projects.map((project) => (
            <article key={project.title} className="home-portfolio-card">
              <span className="pill">{project.tag}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <Link href={project.href} className="text-link">
                {project.ctaLabel}
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

