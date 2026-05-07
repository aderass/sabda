import type { ContentCard, HeroStat, LogoItem, NavLink, ServiceItem, Testimonial } from "@/types/site";

export interface SiteMetadata {
  title: string;
  description: string;
}

export interface BrandIdentity {
  name: string;
  email: string;
  accent: string;
  logoWordmarkSrc: string;
  logoMarkSrc: string;
}

export interface NavigationContent {
  solutionsLabel: string;
  menuLabel: string;
  contactLabel: string;
  navLinks: NavLink[];
  solutionLinks: NavLink[];
  contactHref: string;
}

export interface HeroSectionContent {
  eyebrow: string;
  title: string;
  description: string;
  primaryCtaHref: string;
  secondaryCtaHref: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  imageSrc: string;
  imageAlt: string;
  stats: HeroStat[];
  stampSrc: string;
}

export interface LogoCloudContent {
  eyebrow: string;
  title: string;
  description: string;
  logos: LogoItem[];
}

export interface SplitCalloutContent {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string[];
  ctaHref: string;
  ctaLabel: string;
}

export interface AboutSectionContent {
  eyebrow: string;
  title: string;
  description: string[];
}

export interface ChecklistSectionContent {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
}

export interface FeatureSectionContent {
  eyebrow: string;
  title: string;
  description: string;
  cards: ContentCard[];
}

export interface ServicesSectionContent {
  eyebrow: string;
  title: string;
  description: string;
  services: ServiceItem[];
}

export interface InsightSectionContent {
  eyebrow: string;
  title: string;
  description: string;
  articles: ContentCard[];
  ctaHref: string;
  ctaLabel: string;
}

export interface PortfolioSectionContent {
  eyebrow: string;
  title: string;
  description: string;
  projects: ContentCard[];
}

export interface ContactSectionContent {
  eyebrow: string;
  title: string;
  description: string;
  email: string;
  phone: string;
  website: string;
  address: string;
}

export interface CTASectionContent {
  title: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
}

export interface FooterContent {
  socialLabel: string;
  socialHref: string;
  privacyHref: string;
  termsHref: string;
  copyrightLabel: string;
}

export interface HomePageContent {
  metadata: SiteMetadata;
  brand: BrandIdentity;
  navigation: NavigationContent;
  hero: HeroSectionContent;
  partnerLogos: LogoCloudContent;
  supportCallout: SplitCalloutContent;
  whySabda: FeatureSectionContent;
  services: ServicesSectionContent;
  clients: LogoCloudContent;
  testimonial: Testimonial;
  insights: InsightSectionContent;
  cta: CTASectionContent;
  footer: FooterContent;
}
