import {
  defaultHeroTechVisual,
  ServiceHeroSection,
  ServiceStatsBar,
} from "@/components/services/hero-and-stats";
import type { ServicePageData } from "@/components/services/service-page.types";

const hero: ServicePageData["hero"] = {
  badge: "Web apps · internal tools · customer platforms",
  titleSegments: [
    { text: "Custom app development services," },
    { text: "\n" },
    { text: "built around how the work actually happens." },
  ],
  description:
    "Most businesses outgrow off-the-shelf software long before they realize it. We design and engineer custom applications around your real operational workflows, permissions, and integrations — without forcing your team into a generic template.",
  primaryCta: { label: "Talk to an engineer about your app", href: "/contact" },
  secondaryCta: { label: "How engagements work", href: "/services#engagements" },
  highlights: [
    "Scoped around your actual workflow, not a template",
    "Security and access control built in, not bolted on",
    "You own the repository from the first commit",
  ],
  visual: defaultHeroTechVisual,
};

const stats: ServicePageData["stats"] = [
  { value: "10 bus. days", label: "To start", note: "Senior engineers assigned" },
  { value: "100%", label: "Code and infra", note: "In your GitHub and cloud" },
  { value: "Every sprint", label: "A working build", note: "Deployed to staging" },
  {
    value: "Fixed scope",
    label: "Agreed before we build",
    note: "Written architecture first",
  },
];

export function AppsHeroStatsSection() {
  return (
    <>
      <ServiceHeroSection hero={hero} />
      <ServiceStatsBar stats={stats} />
    </>
  );
}
