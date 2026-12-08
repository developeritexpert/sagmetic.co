import { GridCardsSection } from "@/components/services/extra-sections";
import type { GridCardsSectionData } from "@/components/services/service-page.types";

const data: GridCardsSectionData = {
  eyebrow: "The stack decision",
  heading: "Choosing the stack, and why it isn't the first decision",
  description:
    "Framework debates are rarely where software projects succeed or fail. Team maintainability, data integrity, and external integrations decide the architecture.",
  columns: 4,
  fillerVariant: "code",
  items: [
    {
      title: "Server-rendered vs. single-page",
      description:
        "Content-heavy portals and multi-step forms benefit from server rendering; dense interactive canvases justify client state. Most apps combine both cleanly.",
    },
    {
      title: "Relational vs. document databases",
      description:
        "Business workflows almost always have structured relationships, permissions, and reporting — which is why Postgres is our default unless a workload proves otherwise.",
    },
    {
      title: "Monolith vs. services, decided by team size",
      description:
        "A well-structured modular monolith ships faster, debugs easier, and scales further than premature microservices for nearly every application team.",
    },
    {
      title: "The framework should match who maintains it after us",
      description:
        "If your in-house engineers work in TypeScript, Python, or Ruby, we build in that ecosystem so handoff never requires hiring a second team.",
    },
    {
      title: "Integrations decide more of the architecture than the UI does",
      description:
        "Rate limits, webhook reliability, idempotency, and retry queues around your ERP, CRM, or payment provider shape the backend far more than screen count.",
    },
    {
      title: "Build vs. extend an existing platform",
      description:
        "When an off-the-shelf tool handles 80% of the job cleanly, we tell you to keep it and build only the custom service layer around the missing 20%.",
    },
  ],
};

export function AppsStackDecisionSection() {
  return <GridCardsSection data={data} />;
}
