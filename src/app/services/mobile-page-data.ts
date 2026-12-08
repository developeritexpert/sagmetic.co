import { pageHref } from "@/lib/navigation/site-navigation";
import type { ServicePageData } from "./service-page.types";
import { servicesPageData } from "./service-pages-data";

export const mobilePageData: ServicePageData = {
  slug: "mobile",
  metadata: {
    title: "Mobile App Development Company & Agency | DEV.co",
    description:
      "Native iOS and Android, React Native, or mobile web — senior US mobile engineers with fixed scope and full code and store account ownership.",
  },
  hero: {
    badge: "iOS · Android · React Native",
    titleSegments: [
      { text: "Mobile app development\n", tone: "default" },
      { text: "built for the OS, ", tone: "muted" },
      { text: "not around it.", tone: "accent" },
    ],
    description:
      "Native iOS and Android, React Native, or a mobile web app that never touches a store — the right answer depends on your team and your roadmap, not on which framework is newest. We will tell you when a single codebase is the smart trade, and when it quietly costs you the thing an app actually gets judged on: how it feels to hold. Either way, the quote accounts for what comes after launch, not just what it takes to reach it.",
    primaryCta: { label: "Talk to a mobile engineer", href: "/contact?offer=mobile" },
    secondaryCta: { label: "How engagements work", href: "/services#engagements" },
    highlights: [
      "Native when performance or a platform API matters",
      "App store submission handled end to end, resubmissions included",
      "Built for two years of OS updates, not just the first one",
    ],
    visual: servicesPageData.hero.visual,
  },
  stats: [
    { value: "8–14 wks", label: "First release", note: "Both stores, one v1" },
    { value: "Scoped", label: "Typical build", note: "Depends on native vs. shared code" },
    { value: "~50%", label: "Of lifetime cost", note: "Spent after v1 ships, not before" },
    { value: "100%", label: "Code and store accounts yours", note: "From the first commit" },
  ],
  gridSections: [
    {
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
    },
    {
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
    },
  ],
  comparisonTable: {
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
  },
  textGridTop: {
    eyebrow: "OFFLINE, SYNC, AND PUSH",
    heading: "The parts that make an app feel native instead of a website in a frame",
    description:
      "None of this shows up in a wireframe, and all of it shows up in the first week of real usage — usually as a support ticket about data that 'disappeared' when it was really just unsynced.",
    items: [
      {
        title: "Offline-first is a design decision, not a feature flag",
        description:
          "A local database on the device — SQLite, WatermelonDB, or Realm depending on the stack — with a defined rule for what happens when two edits collide. Deciding whether the server or the device wins, and when, has to happen before the first screen is built, because retrofitting it later means rebuilding the data layer.",
      },
      {
        title: "Conflict resolution is the part nobody wants to decide",
        description:
          "Last-write-wins is simple and wrong for anything a user would notice losing, like a form they filled in twice on two devices. A CRDT-based approach or field-level merging costs more to build and is the honest answer once more than one device can edit the same record, which is most business apps within a year of launch.",
      },
      {
        title: "Push notifications need a backend, not just a library",
        description:
          "APNs for iOS and FCM for Android both require a service that tracks device tokens, handles token rotation when a user reinstalls, and retries delivery. The library on the client is the easy 10 percent; the token lifecycle and the send pipeline are the other 90.",
      },
      {
        title: "Background execution is the platform's decision, not yours",
        description:
          "iOS suspends background work aggressively to protect battery, and a sync job you assumed would run every fifteen minutes may run once an hour, or not at all, if the OS decides the app is not in active use. Design for eventual sync on foreground, not for a background job you cannot guarantee runs.",
      },
      {
        title: "Testing offline behavior means simulating a bad network, not no network",
        description:
          "The failure that actually happens in the field is a flaky subway connection or a spotty warehouse Wi-Fi, not a phone in airplane mode. Test against throttled and intermittent connectivity, because a sync engine that only handles the clean on/off case will misbehave on the messy case users actually hit.",
      },
    ],
  },
  textGridBottom: {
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
  },
  timeline: {
    eyebrow: "HOW AN ENGAGEMENT RUNS",
    heading: "From framework decision to a build in both stores",
    description:
      "The framework decision happens before anything is estimated, because it changes both the cost and the timeline above. After that, delivery follows the same two-week cadence as any other build here: a working app on a device you can hold, every increment, rather than a status update describing one — and the app you hold in week four is on the same architecture that ships to the store, not a throwaway prototype rebuilt later.",
    phases: servicesPageData.timeline!.phases,
  },
  relatedGrid: {
    eyebrow: "RELATED",
    heading: "Related services",
    description: "What mobile projects usually need alongside the app itself.",
    columns: 3,
    items: [
      {
        title: "mobile work for agencies and their clients",
        description:
          "Apps built for your client, shipped under your brand, with the account relationship left where it belongs.",
        href: pageHref("White-Label Development"),
      },
      {
        title: "API development and integration",
        description:
          "An app is a client for something; that something is usually the larger job.",
        href: pageHref("API Development & Integration"),
      },
      {
        title: "QA and software testing services",
        description: "Store review is a poor place to discover a regression.",
        href: pageHref("QA & Software Testing"),
      },
    ],
  },
  faq: {
    eyebrow: "QUESTIONS",
    heading: "Questions",
    description: "What teams ask before a first call.",
    defaultOpenIndex: 0,
    items: [
      {
        question: "How much does it cost to build a mobile app?",
        paragraphs: [
          "A single-platform MVP is the smallest of these, a cross-platform React Native build covering both stores sits in the middle, and a fully native iOS and Android build is the largest. None of them assume you already have designs, since design is usually the missing piece when someone asks.",
          "Integration count and whether the app works offline are what move a mobile quote most. A scoping call produces a figure faster than any range on a page would.",
        ],
      },
      {
        question: "Should we build native, React Native, or Flutter?",
        paragraphs: [
          "Choose React Native when you want one team shipping to both stores and your product doesn't depend on bleeding-edge OS or GPU pipelines. Choose native Swift and Kotlin when hardware APIs, background execution, or platform-level polish are the product itself. Choose Flutter when you want custom cross-platform rendering and are comfortable staffing Dart.",
        ],
      },
      {
        question: "Do we actually need an app, or would a mobile website work?",
        paragraphs: [
          "If your app mostly displays information or collects forms without offline sync, camera pipelines, or push notifications, a responsive web app or PWA skips store review, deploys instantly, and costs significantly less.",
        ],
      },
      {
        question: "How long does App Store review take, and can it delay launch?",
        paragraphs: [
          "Apple review typically takes 24–48 hours per submission, and rejections reset the clock. Google Play clears faster but scrutinizes data safety declarations closely. We always budget a buffer week and handle resubmissions end to end.",
        ],
      },
      {
        question: "What does mobile app maintenance cost after launch?",
        paragraphs: [
          "Plan for yearly iOS and Android SDK updates, deprecated API replacements, crash monitoring, and third-party dependency bumps. Roughly half of an app's lifetime engineering cost happens after v1 ships.",
        ],
      },
      {
        question: "Do we own the code and the app store accounts?",
        paragraphs: [
          "Yes, 100%. Both the Apple Developer and Google Play Console accounts stay under your company's ownership, and all source code and CI/CD pipelines live in your repositories from commit one.",
        ],
      },
    ],
  },
  bottomCta: {
    heading: "Not sure whether this needs to be an app yet?",
    description:
      "Thirty minutes with a mobile engineer, before anything is scoped. You will leave knowing whether native, React Native, or a mobile website is the honest answer for your product, what App Store review is likely to flag before it flags it, and roughly what a real build and its first maintenance year cost — whether or not you build it with us.",
    primaryCta: { label: "Talk to a mobile engineer", href: "/contact?offer=mobile" },
    secondaryCta: { label: "All software development services", href: "/services" },
  },
};
