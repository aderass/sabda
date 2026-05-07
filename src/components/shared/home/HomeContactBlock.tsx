import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { ContactSectionContent } from "@/types/content";
import { HomeSectionHeader } from "@/components/shared/home/HomeSectionHeader";

interface HomeContactBlockProps {
  content: ContactSectionContent;
}

export function HomeContactBlock({ content }: HomeContactBlockProps) {
  return (
    <Section id="contact" variant="accent">
      <Container>
        <div className="home-contact-block">
          <HomeSectionHeader eyebrow={content.eyebrow} title={content.title} description={content.description} />
          <div className="home-contact-block__grid">
            <div className="home-contact-block__details">
              <div>
                <span>Website</span>
                <strong>{content.website}</strong>
              </div>
              <div>
                <span>Email</span>
                <strong><a href={`mailto:${content.email}`}>{content.email}</a></strong>
              </div>
              <div>
                <span>Telepon</span>
                <strong><a href={`tel:${content.phone}`}>{content.phone}</a></strong>
              </div>
              <div>
                <span>Alamat</span>
                <strong>{content.address}</strong>
              </div>
            </div>
            <div className="home-contact-block__actions">
              <Button href={`mailto:${content.email}`} variant="primary">
                Kirim Email
              </Button>
              <Button href={`tel:${content.phone}`} variant="secondary">
                Hubungi Kami
              </Button>
              <Link href="#services" className="text-link">
                Lihat Semua Layanan
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

