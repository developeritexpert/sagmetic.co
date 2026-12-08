import {
  defaultHeroTechVisual,
  ServiceHeroSection,
  ServiceStatsBar,
} from "@/components/services/hero-and-stats";
import type { ServicePageData } from "@/components/services/service-page.types";

const hero: ServicePageData["hero"] = {
  badge: "Web development company",
  titleSegments: [
    { text: "Web development company\n", tone: "default" },
    { text: "for sites ", tone: "muted" },
    { text: "that have to perform.", tone: "accent" },
  ],
  description:
    "DEV.co designs and builds custom websites, web applications, and online stores that load fast, rank well, and turn visitors into customers. Senior US engineers, a fixed scope agreed up front, and a codebase you own from the first commit.",
  primaryCta: { label: "Scope your website", href: "/contact?offer=web" },
  secondaryCta: { label: "Web development services", href: "#web-services" },
  highlights: [
    "Fixed scope, agreed up front",
    "Core Web Vitals targets",
    "You own the code",
  ],
  visual: defaultHeroTechVisual,
};

const stats: ServicePageData["stats"] = [
  { value: "12+", label: "Years building for the web", note: "Founded 2013" },
  { value: "390+", label: "Projects shipped", note: "Websites, web apps, SaaS" },
  { value: "4–12 wks", label: "Typical custom build", note: "Kickoff to launch" },
  { value: "100%", label: "Code ownership", note: "Your repo from day one" },
];

export function WebHeroStatsSection() {
  return (
    <>
      <ServiceHeroSection hero={hero} />
      <ServiceStatsBar stats={stats} />
    </>
  );
}
