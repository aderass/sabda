import type { Metadata } from "next";
import { Footer } from "@/components/shared/Footer";
import { Navbar } from "@/components/shared/Navbar";
import { HomePageSections } from "@/components/features/home/HomePageSections";
import { homePageContent } from "@/content/home";

export const metadata: Metadata = homePageContent.metadata;

export default function HomePage() {
  const { brand, navigation, footer } = homePageContent;

  return (
    <>
      <Navbar
        brandName={brand.name}
        brandLogoSrc={brand.logoWordmarkSrc}
        solutionsLabel={navigation.solutionsLabel}
        menuLabel={navigation.menuLabel}
        contactLabel={navigation.contactLabel}
        navLinks={navigation.navLinks}
        solutionLinks={navigation.solutionLinks}
        contactHref={navigation.contactHref}
      />
      <main>
        <HomePageSections content={homePageContent} />
      </main>
      <Footer
        brandName={brand.name}
        brandLogoSrc={brand.logoMarkSrc}
        email={brand.email}
        socialLabel={footer.socialLabel}
        socialHref={footer.socialHref}
        privacyHref={footer.privacyHref}
        termsHref={footer.termsHref}
        copyrightLabel={footer.copyrightLabel}
      />
    </>
  );
}

