import { GridCardsSection } from "@/components/services/extra-sections";
import type { GridCardsSectionData } from "@/components/services/service-page.types";

const data: GridCardsSectionData = {
  eyebrow: "What an MVP actually is",
  heading: "A narrow product that works, not a broad one that almost does",
  description:
    "Most MVPs fail for the same reason: someone treated minimum as a synonym for unfinished instead of a synonym for focused.",
  columns: 4,
  items: [
    {
      title: "Minimum means narrow, not unfinished",
      description:
        "Cut entire workflows, not the error handling inside the one workflow you kept. A half-built onboarding flow or a checkout without edge-case handling teaches you nothing about whether users want the product.",
    },
    {
      title: "Viable means someone would pay",
      description:
        "Or switch from a spreadsheet, or put real data in it. If a friendly beta user would bounce on day two because the core loop feels fragile, the release is a prototype, not an MVP.",
    },
    {
      title: "It is production software",
      description:
        "Auth, database migrations, automated deploys, error tracking, and backups belong in v1. Rebuilding the foundation right after you find initial traction burns the momentum you just earned.",
    },
    {
      title: "It is designed to be thrown away in part",
      description:
        "You should be able to delete or rewrite an unvalidated module without untangling the entire system. Clean module boundaries cost less than an architecture rewrite six months later.",
    },
  ],
};

export function WhatMvpIsSection() {
  return <GridCardsSection data={data} />;
}
