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
      accentBg: "linear-gradient(135deg, #0b1638 0%, #102a78 100%)",
      href: "/portfolio",
    },
    {
      name: "emoov",
      logoText: "emoov",
      description: "Property platform that automated 98% of customer onboarding.",
      accentBg: "linear-gradient(135deg, #f59e0b 0%, #f97316 100%)",
      href: "/portfolio",
    },
    {
      name: "Monumetric",
      logoText: "monumetric",
      description:
        "Affiliate management portal connecting online advertisers and publishers.",
      accentBg: "linear-gradient(135deg, #1f4e5f 0%, #5b7c86 100%)",
      href: "/portfolio",
    },
  ],
  ctaLabel: "Read the case studies",
  ctaHref: "/portfolio",
};

export function WebFeaturedProjectsSection() {
  return <FeaturedProjectsSection data={data} />;
}
