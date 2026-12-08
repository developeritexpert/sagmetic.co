import { TextGridSection } from "@/components/services/extra-sections";
import type { TextGridSectionData } from "@/components/services/service-page.types";

const data: TextGridSectionData = {
  eyebrow: "What you actually get",
  heading: "Everything a first release needs, and nothing it does not",
  columns: 3,
  items: [
    {
      title: "Built in",
      description:
        "Authentication, role checks, relational data modeling, structured logging, error tracking, and automated CI/CD deploys to production.",
    },
    {
      title: "Built in",
      description:
        "A dedicated staging environment, core analytics events, and automated tests covering the critical user workflow.",
    },
    {
      title: "Deliberately deferred",
      description:
        "Multi-region failover, distributed caching layers, and microservice splits that solve traffic problems you do not have yet.",
    },
    {
      title: "Deliberately deferred",
      description:
        "Exhaustive admin portals, custom report builders, and self-serve white-labeling before your first customers ask for them.",
    },
    {
      title: "Chosen for boredom",
      description:
        "Proven stacks — React, Next.js, Rails, Django, Postgres, and Terraform — so hiring your next engineer is straightforward.",
    },
    {
      title: "Chosen for your team",
      description:
        "If you already have engineers or a preferred language, we match your stack so handoff requires zero rewrites.",
    },
  ],
  footnote:
    "Every deliverable lives in your GitHub organization and cloud account from day one.",
};

export function MvpDeliverablesSection() {
  return <TextGridSection data={data} />;
}
