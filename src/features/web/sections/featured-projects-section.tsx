import { FeaturedProjectsSection } from "@/components/services/extra-sections";
import type { FeaturedProjectsSectionData } from "@/components/services/service-page.types";

const data: FeaturedProjectsSectionData = {
  eyebrow: "FEATURED PROJECTS",
  heading: "Websites and web apps in production.",
  items: [
    {
      name: "Pepsi",
      logoText: "pepsi",
      description: "A custom web meeting application for senior management.",
      accentBg: "linear-gradient(145deg, #ffffff 0%, #f5f5f3 100%)",
      href: "/portfolio",
      imageSrc: "/projects/video-meet.webp",
    },
    {
      name: "emoov",
      logoText: "emoov",
      description: "Property platform that automated 98% of customer onboarding.",
      accentBg: "linear-gradient(145deg, #faf9f7 0%, #f2efec 100%)",
      href: "/portfolio",
      imageSrc: "/projects/real-estate.webp",
    },
    {
      name: "Monumetric",
      logoText: "monumetric",
      description:
        "Affiliate management portal connecting online advertisers and publishers.",
      accentBg: "linear-gradient(145deg, #f8f9fa 0%, #eef1f3 100%)",
      href: "/portfolio",
      imageSrc: "/projects/analytics.webp",
    },
  ],
  ctaLabel: "Read the case studies",
  ctaHref: "/portfolio",
};

export function WebFeaturedProjectsSection() {
  return <FeaturedProjectsSection data={data} />;
}
