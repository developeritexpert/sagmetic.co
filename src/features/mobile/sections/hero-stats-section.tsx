import {
  defaultHeroTechVisual,
  ServiceHeroSection,
  ServiceStatsBar,
} from "@/components/services/hero-and-stats";
import type { ServicePageData } from "@/components/services/service-page.types";

const hero: ServicePageData["hero"] = {
  badge: "iOS · Android · React Native",
  titleSegments: [
    { text: "Mobile app development\n", tone: "default" },
    { text: "built for the OS, ", tone: "muted" },
    { text: "not around it.", tone: "accent" },
  ],
  description:
    "Native iOS and Android, React Native, or a mobile web app that never touches a store — the right answer depends on your team and your roadmap, not on which framework is newest. We will tell you when a single codebase is the smart trade, and when it quietly costs you the thing an app actually gets judged on: how it feels to hold. Either way, the quote accounts for what comes after launch, not just what it takes to reach it.",
  primaryCta: { label: "Talk to a mobile engineer", href: "/contact?offer=mobile" },
  secondaryCta: { label: "How engagements work", href: "/services#engagements" },
  highlights: [
    "Native when performance or a platform API matters",
    "App store submission handled end to end, resubmissions included",
    "Built for two years of OS updates, not just the first one",
  ],
  visual: defaultHeroTechVisual,
};

const stats: ServicePageData["stats"] = [
  { value: "8–14 wks", label: "First release", note: "Both stores, one v1" },
  { value: "Scoped", label: "Typical build", note: "Depends on native vs. shared code" },
  { value: "~50%", label: "Of lifetime cost", note: "Spent after v1 ships, not before" },
  {
    value: "100%",
    label: "Code and store accounts yours",
    note: "From the first commit",
  },
];

export function MobileHeroStatsSection() {
  return (
    <>
      <ServiceHeroSection hero={hero} />
      <ServiceStatsBar stats={stats} />
    </>
  );
}
