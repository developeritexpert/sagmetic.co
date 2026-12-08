import { ComparisonTableSection } from "@/components/services/extra-sections";
import type { TableSectionData } from "@/components/services/service-page.types";

const data: TableSectionData = {
  eyebrow: "Scoping",
  heading: "How we decide what goes in and what waits",
  description:
    "Every MVP starts with a short written scoping phase before a line of application code is written.",
  headers: ["Step", "What happens"],
  rows: [
    [
      "1 · One user, one job",
      "We name the primary user and the single workflow that justifies the product existing. Everything serving a secondary persona waits for v1.1.",
    ],
    [
      "2 · The path to value",
      "We trace the shortest path from first visit to completed outcome, removing every optional setting, dashboard widget, and edge-case preference.",
    ],
    [
      "3 · What must be real",
      "We separate what must be automated in production from what can stay manual behind the scenes for the first twenty customers.",
    ],
    [
      "4 · The measurement",
      "We define the few events and metrics that tell you within four weeks of launch whether to double down, pivot the workflow, or stop.",
    ],
  ],
  footnote:
    "This is discovery, it takes two to four weeks, and the document is yours whether or not you continue building with us.",
};

export function MvpScopingSection() {
  return <ComparisonTableSection data={data} />;
}
