import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

interface FooterProps {
  brandName: string;
  brandLogoSrc: string;
  email: string;
  socialLabel: string;
  socialHref: string;
  privacyHref: string;
  termsHref: string;
  copyrightLabel: string;
}

export function Footer({
  brandName,
  brandLogoSrc,
  email,
  socialLabel,
  socialHref,
  privacyHref,
  termsHref,
  copyrightLabel,
}: FooterProps) {
  return (
    <footer className="footer">
      <Container>
        <div className="footer__top">
          <Link href="/" aria-label={brandName} className="footer__brand">
            <Image src={brandLogoSrc} alt={`${brandName} logo`} width={160} height={42} />
          </Link>
          <div className="footer__links">
            <a href={`mailto:${email}`}>{email}</a>
            <a href={socialHref} target="_blank" rel="noreferrer">
              {socialLabel}
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>{copyrightLabel}</p>
          <div className="footer__legal">
            <Link href={privacyHref}>Privacy Policy</Link>
            <Link href={termsHref}>Terms of Service</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
