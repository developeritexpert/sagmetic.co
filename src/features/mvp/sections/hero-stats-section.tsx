import {
  defaultHeroTechVisual,
  ServiceHeroSection,
  ServiceStatsBar,
} from "@/components/services/hero-and-stats";
import type { ServicePageData } from "@/components/services/service-page.types";

const hero: ServicePageData["hero"] = {
  badge: "First release in 6–10 weeks",
  titleSegments: [
    { text: "MVP development" },
    { text: "\n" },
    { text: "that ships something real." },
  ],
  description:
    "One workflow, taken end to end, in production, that a real user can finish without help. Narrow scope and full quality — which is the opposite of the cheap build most people get when they ask for a minimum viable product.",
  primaryCta: { label: "Scope your MVP", href: "/contact" },
  secondaryCta: { label: "How engagements work", href: "/services#engagements" },
  highlights: [
    "Fixed scope and price",
    "Production infrastructure",
    "Code yours from commit one",
  ],
  visual: defaultHeroTechVisual,
};

const stats: ServicePageData["stats"] = [
  { value: "6–10 wks", label: "First release", note: "Usable, not a demo" },
  { value: "Scoped", label: "Typical MVP", note: "Fixed scope, fixed price" },
  {
    value: "1",
    label: "Workflow done properly",
    note: "Not five done partially",
  },
  {
    value: "100%",
    label: "Code yours at launch",
    note: "From the first commit",
  },
];

export function MvpHeroStatsSection() {
  return (
    <>
      <ServiceHeroSection hero={hero} />
      <ServiceStatsBar stats={stats} />
    </>
  );
}
