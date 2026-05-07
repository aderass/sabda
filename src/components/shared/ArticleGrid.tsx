import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ContentCard } from "@/types/site";

interface ArticleGridProps {
  eyebrow: string;
  title: string;
  description: string;
  articles: ContentCard[];
  ctaHref: string;
  ctaLabel: string;
}

export function ArticleGrid({ eyebrow, title, description, articles, ctaHref, ctaLabel }: ArticleGridProps) {
  return (
    <Section id="insights">
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          suffix={<Link href={ctaHref} className="text-link">{ctaLabel}</Link>}
        />
        <div className="article-grid">
          {articles.map((article) => (
            <article key={article.title} className="article-card">
              {article.imageSrc ? (
                <div className="article-card__image">
                  <Image src={article.imageSrc} alt={article.imageAlt ?? article.title} fill sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
              ) : null}
              {article.tag ? <span className="pill">{article.tag}</span> : null}
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              <Link href={article.href} className="text-link">
                {article.ctaLabel}
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
