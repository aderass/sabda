import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { LogoItem } from "@/types/site";

interface LogoCloudProps {
  eyebrow: string;
  title: string;
  description: string;
  logos: LogoItem[];
  variant?: "default" | "muted" | "accent";
}

export function LogoCloud({ eyebrow, title, description, logos, variant = "default" }: LogoCloudProps) {
  return (
    <Section variant={variant}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" maxWidth="760px" />
        <div className="logo-cloud" aria-label={title}>
          {logos.map((logo, index) => (
            <div key={`${logo.alt}-${index}`} className="logo-cloud__item">
              <Image src={logo.src} alt={logo.alt} fill sizes="(max-width: 768px) 50vw, 160px" className={logo.className} />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

