import { GridCardsSection } from "@/components/services/extra-sections";
import type { GridCardsSectionData } from "@/components/services/service-page.types";

const data: GridCardsSectionData = {
  eyebrow: "STORE REVIEW",
  heading: "App Store and Play Store review as a schedule risk, not a formality",
  description:
    "Review is not a rubber stamp, and treating a launch date as fixed before the app has actually been through it is how a shipped build becomes a missed date. It is also not a one-time event — every update after v1 goes through the same gate, on the same timeline.",
  columns: 4,
  fillerVariant: "code",
  items: [
    {
      title: "Apple's review is a real gate",
      description:
        "Typically 24 to 48 hours, but a rejection resets the clock, and the reasons range from a broken login flow to subscription-language guidelines that have nothing to do with your code. Budget a buffer week before any date you have promised to a stakeholder.",
    },
    {
      title: "Google's review is faster and less forgiving on data",
      description:
        "Play Store review often clears in hours, but its data safety declarations and permission justifications are checked more literally than Apple's, and a mismatch between what you declare and what the app actually collects gets a build pulled after launch, not before it.",
    },
    {
      title: "Staged rollouts exist for a reason",
      description:
        "A phased rollout to a percentage of Android users, or a TestFlight beta ahead of the public release, catches the crash that only shows up on a specific device or OS version. Skipping this step to save a week is the most common cause of the one-star reviews that show up in week one.",
    },
    {
      title: "In-app purchases add a second review track",
      description:
        "Any subscription or in-app purchase flow gets reviewed against pricing display rules, restore-purchase requirements, and a policy on external payment links that both platforms enforce more strictly than most first-time teams expect. It deserves its own week of testing before the release build is cut.",
    },
    {
      title: "Privacy labels are checked against what the app does, not what you say",
      description:
        "Apple's privacy nutrition label and Google's data safety section both ask you to declare exactly what the app collects and why, and reviewers spot-check those declarations against the actual network traffic the build generates. A third-party analytics SDK you forgot was collecting device identifiers is the kind of mismatch that gets a build rejected on the second look, not the first.",
    },
  ],
};

export function MobileStoreReviewSection() {
  return <GridCardsSection data={data} />;
}
