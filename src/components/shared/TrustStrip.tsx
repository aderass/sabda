import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { LogoItem } from "@/types/site";

interface TrustStripProps {
  eyebrow: string;
  logos: LogoItem[];
}

export function TrustStrip({ eyebrow, logos }: TrustStripProps) {
  return (
    <Section>
      <Container>
        <div className="trust-strip">
          <p className="eyebrow">{eyebrow}</p>
          <div className="trust-strip__logos">
            {logos.map((logo, index) => (
              <div key={`${logo.alt}-${index}`} className="trust-strip__logo">
                <Image src={logo.src} alt={logo.alt} fill sizes="120px" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
