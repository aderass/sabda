export interface NavLink {
  label: string;
  href: string;
}

export interface HeroStat {
  label: string;
  value: string;
}

export interface LogoItem {
  src: string;
  alt: string;
  className?: string;
}

export interface ContentCard {
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  tag?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  href: string;
  iconLabel: string;
  ctaLabel: string;
}

export interface Testimonial {
  quote: string;
  client: string;
  role: string;
  logoSrc: string;
  logoAlt: string;
}
