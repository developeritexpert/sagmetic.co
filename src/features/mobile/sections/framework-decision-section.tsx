import { GridCardsSection } from "@/components/services/extra-sections";
import type { GridCardsSectionData } from "@/components/services/service-page.types";

const data: GridCardsSectionData = {
  eyebrow: "THE FRAMEWORK DECISION",
  heading: "Native, React Native, Flutter, or no app at all",
  description:
    "Every one of these is a legitimate choice for the right project and a mistake for the wrong one. The decision turns on your team, your roadmap, and how much of the experience depends on the platform underneath it — not on what shipped a conference talk this year, and not on which framework a previous vendor happened to know.",
  columns: 4,
  fillerVariant: "grid",
  footnote:
    "None of these decisions are free to reverse later. Moving from React Native to native, or from a wrapper to a real mobile codebase, is closer to a rebuild than a refactor, which is why the decision belongs in week one and not somewhere around week eight when the first performance ceiling shows up.",
  items: [
    {
      title: "Native (Swift and Kotlin)",
      description:
        "Full access to the platform: camera pipelines, background location, ARKit, whatever capability ships first on a new OS release. It costs two codebases and two release trains, and it is the right call when a platform-specific capability is the product, not a feature bolted onto one.",
    },
    {
      title: "React Native",
      description:
        "One JavaScript codebase covering both platforms, with an escape hatch to native modules where you need one. It suits teams with existing web or React engineers and products where the interface matters more than squeezing the last frame out of the GPU. Heavy animation and background work still tend to need a native module eventually.",
    },
    {
      title: "Flutter",
      description:
        "Genuinely closer to native performance than React Native on graphics-heavy screens, at the cost of a smaller hiring pool and a language — Dart — your existing team probably does not know. Worth it when the UI is unusually custom and pixel-identical rendering across both platforms matters more than reusing the skills you already have in-house.",
    },
    {
      title: "Mobile web or a PWA",
      description:
        "The honest answer when the app's job is to display information or take a form, not to use the camera, run offline, or send push notifications a user actually wants. It skips app store review entirely, updates the moment you deploy, and costs a fraction of either app. Building an app anyway because a website feels less impressive is the most common overspend in this category.",
    },
    {
      title: "Webview hybrids (Capacitor, Cordova)",
      description:
        "A website wrapped in a native shell to get a store listing and a handful of device APIs — camera, push, local storage — without writing a mobile codebase. It is honest for a content-driven app that mainly needs an icon on the home screen, and a poor choice the moment the interface needs to feel like the rest of the OS, because a webview never quite does.",
    },
    {
      title: "Reusing a web codebase deliberately",
      description:
        "Teams already running Next.js or a similar React stack can sometimes share business logic and API clients between the web app and a React Native client without sharing the UI layer. This is a genuine cost saving when it is planned from the start, and a source of awkward abstractions when it is retrofitted onto a web app that was never meant to be shared.",
    },
  ],
};

export function MobileFrameworkDecisionSection() {
  return <GridCardsSection data={data} />;
}
