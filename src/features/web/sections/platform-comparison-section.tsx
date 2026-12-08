import { ComparisonTableSection } from "@/components/services/extra-sections";
import type { TableSectionData } from "@/components/services/service-page.types";
import { pageHref } from "@/lib/navigation/site-navigation";

const data: TableSectionData = {
  eyebrow: "CHOOSING A PLATFORM",
  heading: "The right platform for your site.",
  description:
    "We don't push one stack. Here is how the options compare — and we'll tell you which one fits on the first call.",
  headers: ["PLATFORM", "BEST FOR", "YOU OWN THE CODE", "WHO EDITS CONTENT"],
  rows: [
    [
      "Next.js (custom)",
      "Marketing sites and web apps that need speed, SEO, and room to grow",
      "Yes — code and infrastructure",
      "Developers, with a headless CMS for content",
    ],
    [
      "WordPress",
      "Content-heavy sites where editors already know the admin",
      "Yes",
      "Your marketing team",
    ],
    [
      "Headless CMS",
      "Content that feeds a website, an app, and other channels at once",
      "Yes",
      "Your marketing team",
    ],
    [
      "Shopify / headless Shopify",
      "Online stores, from a themed launch to a fully custom storefront",
      "Store on Shopify; storefront code is yours",
      "Your merchandising team",
    ],
    [
      "Webflow",
      "Design-led marketing sites a small team wants to edit visually",
      "Content yes; platform hosted",
      "Your marketing team",
    ],
  ],
  goDeeperLinks: [
    { label: "Next.js development", href: pageHref("Next.js") },
    { label: "WordPress development", href: "/wordpress" },
    { label: "Shopify development", href: "/shopify" },
    { label: "Webflow development", href: "/webflow" },
    { label: "CMS development", href: "/cms" },
  ],
};

export function WebPlatformComparisonSection() {
  return <ComparisonTableSection data={data} />;
}
