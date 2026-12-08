import { ComparisonTableSection } from "@/components/services/extra-sections";
import type { TableSectionData } from "@/components/services/service-page.types";

const data: TableSectionData = {
  eyebrow: "WHAT IT COSTS",
  heading: "Mobile app development cost, by what you are actually building",
  description:
    "Real ranges for apps we have actually shipped. The variable that moves a quote is not screen count — it is how much of the app has to be native, how many backend integrations it depends on, and whether it needs to work offline. Design work, if you do not already have it, is usually a separate line rather than something buried inside these numbers.",
  headers: ["BUILD", "COMMITMENT", "TIMELINE", "WHAT'S INCLUDED"],
  rows: [
    [
      "Single-platform MVP",
      "Fixed scope",
      "6 – 10 weeks",
      "One platform (iOS or Android), one core workflow, backend, and basic push notifications.",
    ],
    [
      "Cross-platform build (React Native)",
      "Fixed scope",
      "8 – 12 weeks",
      "Both stores from one codebase, standard device APIs, and offline caching for the core screens.",
    ],
    [
      "Native iOS + Android",
      "Fixed scope",
      "12 – 18 weeks",
      "Two native codebases, platform-specific UI and performance work, and full offline/background support.",
    ],
    [
      "Migration off a webview hybrid",
      "Fixed scope",
      "8 – 14 weeks",
      "Rebuilding a Cordova or Capacitor app in React Native or native once the wrapper hits its ceiling.",
    ],
    [
      "App store rescue or resubmission",
      "Fixed scope",
      "1 – 4 weeks",
      "A rejected or stalled submission diagnosed and fixed against Apple's or Google's actual review notes, not guesswork.",
    ],
    [
      "Ongoing OS maintenance",
      "Ongoing retainer",
      "Ongoing",
      "Yearly OS upgrades, deprecated API replacement, crash monitoring, and the SDK bumps both stores eventually require.",
    ],
  ],
  footnote:
    "Ranges assume US-based senior engineers and include QA, device testing, and app store submission rather than quoting them separately. A quote well under these bands is usually missing offline handling, push infrastructure, or the maintenance year that follows launch — and that gap does not disappear, it just shows up later as a change order.",
};

export function MobileCostSection() {
  return <ComparisonTableSection data={data} />;
}
