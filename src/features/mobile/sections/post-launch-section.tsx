import { TextGridSection } from "@/components/services/extra-sections";
import type { TextGridSectionData } from "@/components/services/service-page.types";

const data: TextGridSectionData = {
  eyebrow: "WHAT SHIPS AFTER V1",
  heading: "Shipping v1 is roughly half the lifetime cost",
  description:
    "The build is the part everyone quotes. The two years of OS releases after it are the part that decides whether the app is still working, and it is where most agencies stop talking, because it does not fit neatly into a fixed-price pitch.",
  items: [
    {
      title: "OS version churn is a recurring bill, not a one-time risk",
      description:
        "Apple ships a major iOS version every September and Google ships Android on a similar yearly cadence, and both deprecate APIs on a schedule you do not control. An app that stops targeting a current SDK version within roughly a year gets flagged, then delisted — maintenance is not optional here, it is a subscription.",
    },
    {
      title: "Android fragmentation is still real",
      description:
        "Dozens of manufacturers ship their own modifications to stock Android, with different defaults for battery optimization, notification permissions, and background restrictions. An app tested on a Pixel can behave differently on a Samsung device with aggressive battery management switched on by default.",
    },
    {
      title: "Battery and performance are the reviews you actually get",
      description:
        "Users rarely leave a review about a missing feature. They leave one when the app drains the battery or a screen stutters. Profiling battery draw and frame rate on mid-range devices, not just the newest phone on your desk, is what keeps that review from happening.",
    },
    {
      title: "A device lab matters more than a bigger simulator fleet",
      description:
        "A simulator catches layout bugs; it does not catch the thermal throttling, the real GPS drift, or the background-kill behavior that actually shows up on a user's phone. An older iOS version and a three-year-old Samsung or mid-range Android phone belongs in the test plan, not just the CI pipeline.",
    },
  ],
};

export function MobilePostLaunchSection() {
  return <TextGridSection data={data} />;
}
