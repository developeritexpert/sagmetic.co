import type { ServicePageData } from "@/components/services/service-page.types";
import {
  defaultHeroTechVisual,
  ServiceHeroSection,
  ServiceStatsBar,
} from "@/components/services/hero-and-stats";

const hero: ServicePageData["hero"] = {
  badge: "22 disciplines · one accountable team",
  titleSegments: [
    { text: "Software development\n", tone: "default" },
    { text: "services, ", tone: "muted" },
    { text: "end to end.", tone: "accent" },
  ],
  description:
    "Discovery, design, build, QA, cloud and support — staffed in house, so nothing falls into the gap between vendors. Engage us for a fixed-scope build, a standing pod, or a couple of senior engineers inside your own team.",
  primaryCta: { label: "Scope your project", href: "/contact" },
  secondaryCta: { label: "See every service", href: "#catalogue" },
  highlights: [
    "Senior US engineers",
    "Fixed scope and price",
    "You own the code",
  ],
  visual: defaultHeroTechVisual,
};

const stats: ServicePageData["stats"] = [
  { value: "12+", label: "Years building software", note: "Founded 2013" },
  { value: "390+", label: "Projects shipped", note: "Web, mobile, SaaS, AI" },
  { value: "22", label: "Disciplines in house", note: "No subcontracted seams" },
  { value: "100%", label: "Code ownership to you", note: "From the first commit" },
];

export function ServicesHeroStatsSection() {
  return (
    <>
      <ServiceHeroSection hero={hero} />
      <ServiceStatsBar stats={stats} />
    </>
  );
}
