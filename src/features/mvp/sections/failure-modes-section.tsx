import { GridCardsSection } from "@/components/services/extra-sections";
import type { GridCardsSectionData } from "@/components/services/service-page.types";
import { pageHref } from "@/lib/navigation/site-navigation";

const failureModes: GridCardsSectionData = {
  eyebrow: "Where MVPs go wrong",
  heading: "Five failure modes we are asked to rescue",
  description:
    "Most of our rescue engagements start six months after someone else built the first version.",
  columns: 3,
  fillerVariant: "grid",
  items: [
    {
      title: "Minimum got confused with cheap",
      description:
        "A bargain build skips tests, types, and clean data modeling. Adding the second feature takes three times longer than the first because every change breaks something nearby.",
    },
    {
      title: "It was built for the investor, not the user",
      description:
        "Twenty screens of polished mockups backed by hardcoded states look fine in a pitch deck and fall apart the moment an actual customer creates an account.",
    },
    {
      title: "No decision was defined before launch",
      description:
        "Without a clear hypothesis — retention, activation, or willingness to pay — teams keep adding features after launch instead of learning from the first cohort.",
    },
    {
      title: "The prototype became the product",
      description:
        "No-code or throwaway scripts validated demand, then stayed in production under real customer load until outages forced a full rewrite under time pressure.",
    },
    {
      title: "Scaling was designed for on day one",
      description:
        "Premature microservices, multi-region replication, and custom event buses eat the budget before a single paying user signs in.",
    },
  ],
};

const related: GridCardsSectionData = {
  eyebrow: "Related",
  heading: "Related services",
  columns: 3,
  items: [
    {
      title: "Building a client's product as an agency",
      description:
        "Quiet white-label engineering capacity when your agency sells the engagement and needs senior delivery behind the scenes.",
      linkLabel: "White-label development",
      href: pageHref("White-Label Development"),
    },
    {
      title: "Architecture review before you commit",
      description:
        "Validate data models, stack choices, and build vs. buy decisions before locking in a multi-month roadmap.",
      linkLabel: "Technology architecture",
      href: pageHref("Technology Architecture"),
    },
    {
      title: "SaaS product development",
      description:
        "Multi-tenant isolation, Stripe Billing, usage metering, and role-based access control built for recurring revenue.",
      linkLabel: "SaaS development",
      href: pageHref("SaaS Product Development"),
    },
  ],
};

export function MvpFailureModesSection() {
  return (
    <>
      <GridCardsSection data={failureModes} />
      <GridCardsSection data={related} />
    </>
  );
}
