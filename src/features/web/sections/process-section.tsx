import { ProcessCardsSection } from "@/components/services/extra-sections";
import type { ProcessCardsSectionData } from "@/components/services/service-page.types";

const data: ProcessCardsSectionData = {
  eyebrow: "HOW WE WORK",
  heading: "From first call to launch in five steps.",
  steps: [
    {
      number: "01",
      title: "Discover",
      timing: "WEEK 1",
      description:
        "Goals, audience, content, and integrations. You leave with a scope, a sitemap, and a fixed plan.",
    },
    {
      number: "02",
      title: "Design",
      timing: "WEEKS 2–4",
      description:
        "Wireframes, then a component-based design system in Figma, reviewed with you at every step.",
    },
    {
      number: "03",
      title: "Build",
      timing: "WEEKS 3–10",
      description:
        "Sprints that ship to a live preview URL, so you see working pages — not status reports.",
    },
    {
      number: "04",
      title: "Launch",
      timing: "FINAL WEEK",
      description:
        "Content migration, redirects, performance and accessibility checks, then a monitored go-live.",
    },
    {
      number: "05",
      title: "Support",
      timing: "ONGOING",
      description:
        "Hosting, updates, and improvements on a monthly plan — or a clean handover to your team.",
    },
  ],
};

export function WebProcessSection() {
  return <ProcessCardsSection data={data} />;
}
