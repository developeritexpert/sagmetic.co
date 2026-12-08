import { GridCardsSection } from "@/components/services/extra-sections";
import type { GridCardsSectionData } from "@/components/services/service-page.types";
import { pageHref } from "@/lib/navigation/site-navigation";

const data: GridCardsSectionData = {
  eyebrow: "WEB DEVELOPMENT SERVICES",
  heading: "Everything your website needs, from one team.",
  description:
    "Most web projects fail in the gaps between vendors — the designer, the developer, the host, and the SEO agency each doing their part and nobody owning the result. We cover the whole path, so there are no gaps to fall into.",
  columns: 4,
  items: [
    {
      title: "Custom website development",
      description:
        "Marketing sites built from a design system, not a theme — fast, accessible, and easy for your team to edit.",
      linkLabel: "Landing page development",
      href: "/landing-pages",
    },
    {
      title: "Web application development",
      description:
        "Portals, dashboards, and SaaS front ends with real authentication, roles, and the APIs behind them.",
      linkLabel: "React development",
      href: pageHref("React"),
    },
    {
      title: "Next.js development",
      description:
        "Server-rendered and statically generated sites that load instantly and index cleanly — our default for most builds.",
      linkLabel: "Next.js development",
      href: pageHref("Next.js"),
    },
    {
      title: "E-commerce development",
      description:
        "Shopify, headless Shopify, and custom checkouts tuned for speed, search, and conversion.",
      linkLabel: "E-commerce development",
      href: pageHref("eCommerce & Retail"),
    },
    {
      title: "WordPress and headless CMS",
      description:
        "WordPress when your team already lives in it; a headless CMS when content has to feed more than one front end.",
      linkLabel: "WordPress development",
      href: "/wordpress",
    },
    {
      title: "Website redesign and replatforming",
      description:
        "Moving an aging site to a modern stack without losing rankings: redirects, content migration, and parity testing.",
      linkLabel: "Website and application redesign",
      href: pageHref("Legacy Modernization"),
    },
    {
      title: "Design to code",
      description:
        "Figma files turned into pixel-accurate, component-based front ends your designers will recognise.",
      linkLabel: "Design-to-code development",
      href: pageHref("UI/UX Design"),
    },
    {
      title: "Hosting and maintenance",
      description:
        "Managed hosting, monitoring, backups, patching, and a team that fixes things when they break.",
      linkLabel: "Managed website hosting",
      href: pageHref("Cloud & DevOps Engineering"),
    },
  ],
};

export function WebServicesGridSection() {
  return <GridCardsSection data={data} />;
}
