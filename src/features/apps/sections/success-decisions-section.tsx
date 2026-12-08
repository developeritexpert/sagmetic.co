import { TextGridSection } from "@/components/services/extra-sections";
import type { TextGridSectionData } from "@/components/services/service-page.types";

const data: TextGridSectionData = {
  eyebrow: "What makes it succeed",
  heading: "The decisions that actually determine whether an app succeeds",
  columns: 3,
  items: [
    {
      title: "A specific problem, not a vision statement",
      description:
        "Software succeeds when it replaces a concrete bottleneck — manual reconciliation, slow quoting, or fragmented customer onboarding — with a measurable workflow.",
    },
    {
      title: "Accessibility is a requirement, not a feature request",
      description:
        "Keyboard navigation, semantic markup, contrast ratios, and clear focus states are built into every component rather than patched before an audit.",
    },
    {
      title: "Usability gets tested with real users, not assumed",
      description:
        "We put working staging builds in front of the people who will actually use the tool every day before locking downstream features.",
    },
    {
      title: "Consistent functionality means automated tests, not manual spot-checks",
      description:
        "Critical permissions, calculations, and state transitions are backed by automated integration tests so updates do not break yesterday's release.",
    },
    {
      title: "Security is a design constraint, not a pre-launch scan",
      description:
        "Least-privilege access control, tenant isolation, input validation, and audit logging belong in the data model from week one.",
    },
    {
      title: "Regular updates are a budget line, not a surprise",
      description:
        "Dependencies age, APIs deprecate, and workflows evolve. We hand over a clean, documented codebase built for steady maintenance.",
    },
  ],
};

export function AppsSuccessDecisionsSection() {
  return <TextGridSection data={data} />;
}
