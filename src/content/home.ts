import type { HomePageContent } from "@/types/content";

export const homePageContent: HomePageContent = {
  metadata: {
    title: "PT Sabda Mega Mitra Energi | Empowering Growth, Delivering Trust",
    description:
      "PT Sabda Mega Mitra Energi menyediakan layanan konstruksi, logistik, manpower, dan dukungan operasional untuk industri energi, migas, dan pertambangan di Indonesia.",
  },
  brand: {
    name: "PT Sabda Mega Mitra Energi",
    email: "office@sabda.co.id",
    accent: "#fabe03",
    logoWordmarkSrc: "/brand/logos/sabda-logo-wordmark.svg",
    logoMarkSrc: "/brand/logos/sabda-logomark.svg",
  },
  navigation: {
    solutionsLabel: "Services",
    menuLabel: "Toggle navigation menu",
    contactLabel: "Contact",
    contactHref: "#contact",
    navLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Contact", href: "#contact" },
    ],
    solutionLinks: [
      { label: "Earthwork & Civil Construction", href: "#services" },
      { label: "Heavy Transport & Logistic Support", href: "#services" },
      { label: "Skilled Manpower Supply", href: "#services" },
    ],
  },
  hero: {
    eyebrow: "Empowering Growth, Delivering Trust",
    title: "Solusi Terpercaya untuk Industri Energi, Migas & Konstruksi.",
    description:
      "PT Sabda Mega Mitra Energi hadir sebagai mitra profesional dalam layanan transportasi logistik, konstruksi sipil, penyediaan alat, manpower, hingga dukungan operasional proyek energi dan pertambangan di Indonesia.",
    primaryCtaHref: "#contact",
    secondaryCtaHref: "#services",
    primaryCtaLabel: "Konsultasi Proyek",
    secondaryCtaLabel: "Lihat Layanan",
    imageSrc: "/brand/hero/sabda-hero.webp",
    imageAlt: "Tim Sabda meninjau pekerjaan operasional di lapangan",
    stats: [],
    stampSrc: "/brand/illustrations/sabda-stamp.svg",
  },
  partnerLogos: {
    eyebrow: "Technology Simplified",
    title: "Jaringan mitra dan referensi yang mendukung eksekusi di lapangan.",
    description:
      "Kami terbiasa bekerja di lingkungan operasional yang menuntut koordinasi cepat, kepatuhan, dan kejelasan komunikasi.",
    logos: [
      { src: "/template-assets/logos/motorola-logo.svg", alt: "Motorola Solutions Logo", className: "is-small" },
      { src: "/template-assets/logos/cambium-logo.svg", alt: "Cambium Networks Logo" },
      { src: "/template-assets/logos/l3harris-logo.svg", alt: "L3Harris Logo", className: "is-small" },
      { src: "/template-assets/logos/hpe-aruba-logo.svg", alt: "HPE Aruba Networking Logo", className: "is-xsmall" },
      { src: "/template-assets/logos/athonet-logo.svg", alt: "Athonet Logo", className: "is-xxsmall" },
      { src: "/template-assets/logos/nextivity-logo.svg", alt: "Nextivity Logo", className: "is-xxsmall" },
      { src: "/template-assets/logos/bosch-logo.svg", alt: "Bosch Logo", className: "is-xsmall" },
      { src: "/template-assets/logos/milestone-logo.svg", alt: "Milestone Logo", className: "is-large" },
      { src: "/template-assets/logos/remote-energy.png", alt: "Remote Energy Logo" },
      { src: "/template-assets/logos/bluepipe-logo.png", alt: "Bluepipe Logo" },
      { src: "/template-assets/logos/dxn-logo.png", alt: "DXN Logo", className: "is-medium" },
      { src: "/template-assets/logos/future-logo.png", alt: "Future Engineering & Communication Logo", className: "is-large" },
    ],
  },
  supportCallout: {
    imageSrc: "/brand/hero/sabda-services.webp",
    imageAlt: "Tim Sabda meninjau pekerjaan lapangan",
    title: "Apakah tantangan operasional mulai menghambat target proyek?",
    description: [
      "Diskusi yang rapi, prioritas yang jelas, dan eksekusi yang disiplin membuat risiko proyek lebih mudah dikelola.",
      "Sabda membantu tim Anda fokus pada hasil, sementara kebutuhan operasional dijalankan dengan standar yang dapat dipertanggungjawabkan.",
    ],
    ctaHref: "#services",
    ctaLabel: "Lihat layanan",
  },
  whySabda: {
    eyebrow: "Our Comprehensive Solutions",
    title: "Layanan utama yang kami siapkan untuk kebutuhan proyek Anda.",
    description:
      "Kami merancang pendekatan yang praktis agar kebutuhan operasional dapat berjalan lebih sederhana, aman, dan terukur.",
    cards: [
      {
        title: "Operations & Maintenance",
        description:
          "Mendukung stabilitas operasional dengan titik koordinasi yang jelas, terukur, dan mudah ditindaklanjuti.",
        href: "#services",
        tag: "Solution",
        ctaLabel: "Learn more",
      },
      {
        title: "Retail & Manufacturing",
        description:
          "Membantu kebutuhan layanan dan produk untuk lingkungan kerja yang menuntut keandalan tinggi.",
        href: "#services",
        tag: "Solution",
        ctaLabel: "Learn more",
      },
    ],
  },
  services: {
    eyebrow: "Our Services",
    title: "Empowering industrial operations with practical support.",
    description:
      "Kami membantu perusahaan menjaga ritme kerja, menyederhanakan koordinasi, dan menekan gangguan yang tidak perlu.",
    services: [
      {
        title: "Earthwork & Civil Construction",
        description:
          "Pekerjaan konstruksi sipil dan pengolahan lahan untuk mendukung kebutuhan proyek industri, energi, dan infrastruktur.",
        href: "#contact",
        iconLabel: "01",
        ctaLabel: "Learn more",
      },
      {
        title: "Heavy Transport & Logistic Support",
        description:
          "Transportasi alat berat, material proyek, dan dukungan logistik operasional secara aman dan tepat waktu.",
        href: "#contact",
        iconLabel: "02",
        ctaLabel: "Learn more",
      },
      {
        title: "Rental Equipment Services",
        description:
          "Penyediaan unit operasional dan alat pendukung proyek dengan kondisi siap kerja dan terawat.",
        href: "#contact",
        iconLabel: "03",
        ctaLabel: "Learn more",
      },
      {
        title: "Skilled Manpower Supply",
        description:
          "Penyediaan tenaga kerja profesional dan berpengalaman untuk mendukung kebutuhan operasional proyek.",
        href: "#contact",
        iconLabel: "04",
        ctaLabel: "Learn more",
      },
      {
        title: "Site Preparation & Clean-Up Services",
        description:
          "Persiapan lokasi kerja, pembersihan area proyek, dan dukungan operasional lapangan.",
        href: "#contact",
        iconLabel: "05",
        ctaLabel: "Learn more",
      },
      {
        title: "Procurement & Material Supply",
        description:
          "Pengadaan material dan kebutuhan proyek dengan sistem distribusi yang efisien dan terpercaya.",
        href: "#contact",
        iconLabel: "06",
        ctaLabel: "Learn more",
      },
    ],
  },
  clients: {
    eyebrow: "Trusted by Industry Leaders",
    title: "Kepercayaan dibangun lewat rekam jejak dan konsistensi kerja.",
    description:
      "Logo dan referensi berikut mencerminkan lingkungan kerja yang mirip dengan kebutuhan klien yang kami layani.",
    logos: [
      { src: "/template-assets/logos/bhp-logo.svg", alt: "BHP Logo" },
      { src: "/template-assets/logos/glencore-logo.svg", alt: "Glencore Logo", className: "is-small" },
      { src: "/template-assets/logos/qcoal-logo.svg", alt: "QCoal Logo", className: "is-medium" },
      { src: "/template-assets/logos/whitehaven-logo.svg", alt: "Whitehaven Coal Logo", className: "is-small" },
      { src: "/template-assets/logos/fitzroy-logo.png", alt: "Fitzroy Logo" },
      { src: "/template-assets/logos/peabody-logo.png", alt: "Peabody Logo" },
      { src: "/template-assets/logos/stanmore-logo.png", alt: "Stanmore Logo", className: "is-large" },
      { src: "/template-assets/logos/thiess-logo.svg", alt: "Thiess Logo" },
      { src: "/template-assets/logos/macmahon-logo.svg", alt: "Macmahon Logo" },
      { src: "/template-assets/logos/sandvik-logo.svg", alt: "Sandvik Logo", className: "is-small" },
    ],
  },
  testimonial: {
    quote:
      "Tim Sabda komunikatif, cepat merespons, dan membantu kami menjaga kebutuhan operasional tetap berjalan tanpa mengganggu target proyek.",
    client: "Engineering Team",
    role: "Project Support",
    logoSrc: "/template-assets/logos/glencore-logo.svg",
    logoAlt: "Sabda client mark",
  },
  insights: {
    eyebrow: "Blog Articles",
    title: "News & insights.",
    description:
      "Cerita proyek dan wawasan lapangan yang relevan untuk tim operasional, procurement, dan stakeholder proyek.",
    ctaHref: "#contact",
    ctaLabel: "See all articles",
    articles: [
      {
        title: "Rig moving that kept project timelines under control.",
        description:
          "Pengalaman mobilisasi rig yang menekankan keselamatan, koordinasi, dan ketepatan waktu.",
        href: "#contact",
        tag: "Success story",
        ctaLabel: "Read article",
        imageSrc: "/template-assets/blog/story-01.webp",
        imageAlt: "Rig moving story",
      },
      {
        title: "Material support for long-running industrial operations.",
        description:
          "Dukungan material dan supply chain yang menjaga ritme kerja tetap stabil dari hari ke hari.",
        href: "#contact",
        tag: "Success story",
        ctaLabel: "Read article",
        imageSrc: "/template-assets/blog/story-02.webp",
        imageAlt: "Material support story",
      },
      {
        title: "Site support that helped a project hit milestones.",
        description:
          "Koordinasi layanan operasional yang lebih jelas membuat milestone lebih mudah dicapai.",
        href: "#contact",
        tag: "Success story",
        ctaLabel: "Read article",
        imageSrc: "/template-assets/blog/story-03.webp",
        imageAlt: "Support story",
      },
    ],
  },
  cta: {
    title: "Ready to improve the way your operations run?",
    description:
      "Partner with Sabda for structured execution, practical solutions, and clear communication from start to finish.",
    primaryCtaLabel: "Contact Sabda",
    primaryCtaHref: "#contact",
  },
  footer: {
    socialLabel: "LinkedIn",
    socialHref: "https://www.linkedin.com",
    privacyHref: "#",
    termsHref: "#",
    copyrightLabel: "© 2026 PT Sabda Mega Mitra Energi. All rights reserved.",
  },
} as const;
