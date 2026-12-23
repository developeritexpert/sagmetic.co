import {
  siAndroid,
  siApple,
  siFlutter,
  siReact,
  type SimpleIcon,
} from "simple-icons";
import type {
  GridCardsSectionData,
  ServicePageData,
  TableSectionData,
} from "@/components/services/service-page.types";

export type MobileGameSlug =
  | "ios"
  | "android"
  | "react-native"
  | "flutter";

export interface MobileGameConfig {
  slug: MobileGameSlug;
  metaTitle: string;
  metaDescription: string;
  icon: Pick<SimpleIcon, "hex" | "path">;
  auraColor: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  stats: ServicePageData["stats"];
  capabilities: GridCardsSectionData;
  matrix: TableSectionData;
  faq: ServicePageData["faq"];
  bottomCta: ServicePageData["bottomCta"];
}

export const MOBILE_GAME_PAGES: Record<MobileGameSlug, MobileGameConfig> = {
  ios: {
    slug: "ios",
    metaTitle: "iOS App Development | Sagmetic.co",
    metaDescription:
      "Native Apple iOS, iPadOS, and watchOS applications engineered with Swift, SwiftUI, UIKit, CoreML, and strict App Store compliance.",
    icon: siApple,
    auraColor: "rgba(15,23,42,0.16)",
    eyebrow: "IOS ENGINEERING",
    titleLine1: "Native Apple apps built for",
    titleLine2: "speed and polish.",
    description:
      "We architect and ship native iOS, iPadOS, and visionOS applications using Swift, SwiftUI, and Apple Silicon APIs—designed for 120Hz ProMotion responsiveness, offline resilience, and seamless App Store approval.",
    primaryCta: { label: "Scope an iOS app", href: "/contact?topic=ios" },
    secondaryCta: { label: "Explore Mobile Services", href: "/mobile" },
    stats: [
      { value: "Swift 6", label: "NATIVE STACK", note: "SwiftUI + UIKit interop" },
      { value: "120Hz", label: "PRO MOTION", note: "Silky Metal & gesture UX" },
      { value: "CoreML", label: "ON-DEVICE AI", note: "Private Apple Neural Engine" },
      { value: "99.9%", label: "CRASH-FREE", note: "XCTest & TestFlight CI" },
    ],
    capabilities: {
      eyebrow: "IOS CAPABILITIES",
      heading: "What we build for the Apple ecosystem.",
      description:
        "From consumer fintech and healthcare apps to hardware-connected Bluetooth and CoreML experiences.",
      columns: 4,
      items: [
        {
          title: "SwiftUI & UIKit Architecture",
          description:
            "Modular MVVM/TCA architectures combining modern SwiftUI views with battle-tested UIKit navigation and custom transitions.",
        },
        {
          title: "CoreML & Apple Intelligence",
          description:
            "Run vision, OCR, and lightweight LLM inference directly on the Apple Neural Engine with zero cloud latency.",
        },
        {
          title: "Hardware, BLE & CarPlay",
          description:
            "Integrate CoreBluetooth IoT devices, HealthKit, StoreKit 2 subscriptions, Live Activities, and Apple Pay seamlessly.",
        },
        {
          title: "App Store & MDM Delivery",
          description:
            "Automated Fastlane / Xcode Cloud pipelines, privacy manifests, and smooth App Store or enterprise MDM rollouts.",
        },
      ],
    },
    matrix: {
      eyebrow: "APPLE STACK",
      heading: "Native iOS frameworks we ship in production.",
      description:
        "Clean, Apple-native tooling with zero bloated third-party wrappers.",
      headers: ["Layer", "Technology", "Production Advantage"],
      rows: [
        ["UI & Navigation", "SwiftUI + UIKit", "Native accessibility, Dynamic Type & 120fps animations"],
        ["Concurrency & State", "Swift Concurrency / async-await", "Data-race-free networking & background sync"],
        ["Local Persistence", "SwiftData / CoreData / SQLite", "Encrypted offline-first storage & CloudKit sync"],
        ["CI / Release", "Xcode Cloud / Fastlane", "Automated TestFlight builds & crash symbolication"],
      ],
    },
    faq: {
      eyebrow: "QUESTIONS",
      heading: "iOS development questions.",
      description: "Answers on SwiftUI, legacy Objective-C/UIKit upgrades, and App Store review.",
      defaultOpenIndex: 0,
      items: [
        {
          question: "Do you build with SwiftUI or UIKit?",
          paragraphs: [
            "We primarily build new interfaces in SwiftUI for speed and maintainability, while cleanly bridging into UIKit wherever complex collection layouts or legacy modules require it.",
          ],
        },
        {
          question: "Can you modernize an existing Objective-C or older Swift codebase?",
          paragraphs: [
            "Yes. We incrementally migrate legacy screens to modern Swift Concurrency and SwiftUI without halting feature releases.",
          ],
        },
      ],
    },
    bottomCta: {
      heading: "Ready to launch on the App Store?",
      description:
        "Share your product goals, target iOS devices, and timeline—we will map the Swift architecture and delivery plan.",
      primaryCta: { label: "Scope an iOS build", href: "/contact?topic=ios" },
      secondaryCta: { label: "Explore Mobile Services", href: "/mobile" },
    },
  },

  android: {
    slug: "android",
    metaTitle: "Android App Development | Sagmetic.co",
    metaDescription:
      "Native Android applications built with Kotlin, Jetpack Compose, Material 3, and multi-device hardware support.",
    icon: siAndroid,
    auraColor: "rgba(61,220,132,0.22)",
    eyebrow: "ANDROID ENGINEERING",
    titleLine1: "Native Android apps built for",
    titleLine2: "every screen and device.",
    description:
      "We engineer high-performance Android applications using Kotlin, Jetpack Compose, and clean multi-module architectures—tuned for phones, foldables, tablets, POS terminals, and Android TV.",
    primaryCta: { label: "Scope an Android app", href: "/contact?topic=android" },
    secondaryCta: { label: "Explore Mobile Services", href: "/mobile" },
    stats: [
      { value: "Kotlin", label: "NATIVE CORE", note: "Coroutines & Flow" },
      { value: "Compose", label: "MODERN UI", note: "Material 3 & foldables" },
      { value: "Room / Sync", label: "OFFLINE FIRST", note: "WorkManager background jobs" },
      { value: "99.9%", label: "STABILITY", note: "Play Console Vitals tracked" },
    ],
    capabilities: {
      eyebrow: "ANDROID CAPABILITIES",
      heading: "What we build for Android.",
      description:
        "Resilient, battery-friendly Kotlin applications engineered for fragmented hardware and real-world network conditions.",
      columns: 4,
      items: [
        {
          title: "Jetpack Compose & Material 3",
          description:
            "Declarative, responsive UIs that adapt cleanly across phones, foldables, tablets, and ChromeOS form factors.",
        },
        {
          title: "Offline-First Sync & WorkManager",
          description:
            "Reliable local Room databases with conflict-resolved background sync when connectivity drops.",
        },
        {
          title: "Hardware, NFC & POS Integrations",
          description:
            "Custom integrations with CameraX, Bluetooth LE, NFC tap-to-pay, biometric passkeys, and ruggedized enterprise scanners.",
        },
        {
          title: "Play Store & Staged Rollouts",
          description:
            "Gradle Convention Plugins, Baseline Profiles for faster cold starts, and automated Play Console release tracks.",
        },
      ],
    },
    matrix: {
      eyebrow: "ANDROID STACK",
      heading: "Modern Kotlin & Jetpack architecture.",
      description: "Google-recommended patterns built for long-term team velocity.",
      headers: ["Layer", "Technology", "Production Advantage"],
      rows: [
        ["UI Toolkit", "Jetpack Compose + Material 3", "Adaptive layouts & 60/120fps rendering"],
        ["Async & DI", "Kotlin Coroutines + Hilt", "Structured concurrency & clean testability"],
        ["Data & Sync", "Room + DataStore + WorkManager", "Encrypted offline storage & reliable retries"],
        ["Startup Speed", "Baseline Profiles + R8", "Up to 35% faster cold app launch"],
      ],
    },
    faq: {
      eyebrow: "QUESTIONS",
      heading: "Android development questions.",
      description: "Answers on Jetpack Compose, device testing, and Play Store compliance.",
      defaultOpenIndex: 0,
      items: [
        {
          question: "How do you test across different Android manufacturers and OS versions?",
          paragraphs: [
            "We combine automated Compose UI tests, Firebase Test Lab device matrices (Samsung, Pixel, OnePlus), and Android Vitals monitoring before every staged rollout.",
          ],
        },
        {
          question: "Can you migrate our Java/XML app to Kotlin and Jetpack Compose?",
          paragraphs: [
            "Yes. Compose interoperates directly with existing XML/Fragment screens, allowing gradual module-by-module modernization.",
          ],
        },
      ],
    },
    bottomCta: {
      heading: "Ready to ship on Google Play?",
      description:
        "Tell us about your target Android devices, offline needs, and timeline.",
      primaryCta: { label: "Scope an Android build", href: "/contact?topic=android" },
      secondaryCta: { label: "Explore Mobile Services", href: "/mobile" },
    },
  },

  "react-native": {
    slug: "react-native",
    metaTitle: "React Native Development | Sagmetic.co",
    metaDescription:
      "Cross-platform iOS and Android apps built with React Native New Architecture, TypeScript, Expo, and custom native modules.",
    icon: siReact,
    auraColor: "rgba(97,218,251,0.24)",
    eyebrow: "REACT NATIVE ENGINEERING",
    titleLine1: "One TypeScript codebase,",
    titleLine2: "true native performance.",
    description:
      "Ship simultaneously to iOS and Android using React Native's New Architecture (Fabric & TurboModules), Expo EAS, and Reanimated—with direct Swift and Kotlin bridges whenever hardware demands it.",
    primaryCta: { label: "Scope a React Native app", href: "/contact?topic=react-native" },
    secondaryCta: { label: "Explore Mobile Services", href: "/mobile" },
    stats: [
      { value: "85%+", label: "SHARED CODE", note: "iOS & Android from one repo" },
      { value: "Fabric + JSI", label: "NEW ARCH", note: "Synchronous native bridge" },
      { value: "Expo EAS", label: "OTA UPDATES", note: "Instant JS bugfix rollouts" },
      { value: "TypeScript", label: "TYPE SAFETY", note: "Shared web & mobile contracts" },
    ],
    capabilities: {
      eyebrow: "REACT NATIVE CAPABILITIES",
      heading: "What we build with React Native.",
      description:
        "Fast cross-platform velocity without sacrificing native gestures, animations, or device APIs.",
      columns: 4,
      items: [
        {
          title: "New Architecture & Hermes",
          description:
            "Leverage JSI, TurboModules, and Hermes bytecode precompilation for snappy startup times and zero bridge bottlenecks.",
        },
        {
          title: "60/120fps Gesture Animations",
          description:
            "Fluid UI-thread interactions powered by React Native Reanimated and Gesture Handler.",
        },
        {
          title: "Custom Swift & Kotlin Modules",
          description:
            "Drop down into native Swift or Kotlin for Bluetooth, background audio, biometrics, or specialized SDKs.",
        },
        {
          title: "Expo EAS & OTA Releases",
          description:
            "Automated cloud builds for App Store & Play Store plus over-the-air updates for rapid iteration.",
        },
      ],
    },
    matrix: {
      eyebrow: "CROSS-PLATFORM STACK",
      heading: "Production React Native architecture.",
      description: "Clean separation between shared TypeScript business logic and native capabilities.",
      headers: ["Layer", "Technology", "Production Advantage"],
      rows: [
        ["Framework", "React Native + Expo", "Unified iOS & Android delivery with OTA updates"],
        ["Navigation & UI", "Expo Router + Reanimated", "Native stack transitions & UI-thread gestures"],
        ["State & API", "TanStack Query + Zod", "Offline caching & end-to-end typed APIs"],
        ["Native Escape Hatch", "Swift / Kotlin TurboModules", "Full access to any iOS or Android OS API"],
      ],
    },
    faq: {
      eyebrow: "QUESTIONS",
      heading: "React Native questions.",
      description: "Answers on performance, Expo vs. bare workflow, and sharing code with Next.js.",
      defaultOpenIndex: 0,
      items: [
        {
          question: "Can we share types and API logic with our React / Next.js web app?",
          paragraphs: [
            "Yes. In a monorepo, your TypeScript types, Zod schemas, and API clients are shared directly between web and mobile.",
          ],
        },
        {
          question: "Does React Native feel noticeably slower than native Swift or Kotlin?",
          paragraphs: [
            "With the New Architecture (Fabric + Hermes) and Reanimated running gestures on the native UI thread, standard business, fintech, and social apps feel indistinguishable from fully native builds.",
          ],
        },
      ],
    },
    bottomCta: {
      heading: "Ready to ship iOS and Android from one team?",
      description:
        "Share your product roadmap and native requirements—we will scope the React Native build.",
      primaryCta: { label: "Scope a React Native build", href: "/contact?topic=react-native" },
      secondaryCta: { label: "Explore Mobile Services", href: "/mobile" },
    },
  },

  flutter: {
    slug: "flutter",
    metaTitle: "Flutter App Development | Sagmetic.co",
    metaDescription:
      "Pixel-perfect cross-platform apps built with Flutter, Dart, and the Impeller rendering engine for iOS, Android, web, and desktop.",
    icon: siFlutter,
    auraColor: "rgba(2,86,155,0.24)",
    eyebrow: "FLUTTER ENGINEERING",
    titleLine1: "Pixel-exact UI across",
    titleLine2: "every mobile & desktop screen.",
    description:
      "We build expressive, brand-consistent applications with Flutter and Dart—powered by the Impeller rendering engine for zero-jank 120fps animations on iOS, Android, web, and embedded displays.",
    primaryCta: { label: "Scope a Flutter app", href: "/contact?topic=flutter" },
    secondaryCta: { label: "Explore Mobile Services", href: "/mobile" },
    stats: [
      { value: "Impeller", label: "RENDER ENGINE", note: "Zero shader-compilation jank" },
      { value: "1 Codebase", label: "MULTI-TARGET", note: "iOS, Android, Web & Desktop" },
      { value: "Dart 3", label: "SOUND NULL-SAFE", note: "AOT compiled native ARM" },
      { value: "120fps", label: "FLUID MOTION", note: "Custom shaders & micro-UI" },
    ],
    capabilities: {
      eyebrow: "FLUTTER CAPABILITIES",
      heading: "What we build with Flutter.",
      description:
        "Custom-branded interfaces, high-density data apps, and hardware-connected mobile experiences.",
      columns: 4,
      items: [
        {
          title: "Bespoke Design Systems",
          description:
            "Build pixel-identical custom UI components, charts, and motion systems that look identical on iOS and Android.",
        },
        {
          title: "Clean Riverpod / BLoC State",
          description:
            "Predictable, testable state management with strict separation between presentation, domain, and repository layers.",
        },
        {
          title: "Native Platform Channels",
          description:
            "Pigeon-typed FFI and MethodChannels to connect Swift/Kotlin SDKs, BLE devices, biometrics, and payment terminals.",
        },
        {
          title: "Automated CI & Golden Tests",
          description:
            "Widget, integration, and pixel-diff golden tests running on Codemagic or GitHub Actions for every release.",
        },
      ],
    },
    matrix: {
      eyebrow: "FLUTTER STACK",
      heading: "Production Flutter architecture.",
      description: "Compiled directly to native ARM machine code with Impeller.",
      headers: ["Layer", "Technology", "Production Advantage"],
      rows: [
        ["Rendering", "Flutter + Impeller", "Consistent 60/120fps without OEM UI drift"],
        ["State & Routing", "Riverpod / BLoC + GoRouter", "Deep linking, clean DI & testable logic"],
        ["Local Data", "Drift (SQLite) / Isar", "Fast reactive queries & offline resilience"],
        ["Native Interop", "Pigeon / Dart FFI", "Type-safe Swift, Kotlin & C/C++ bindings"],
      ],
    },
    faq: {
      eyebrow: "QUESTIONS",
      heading: "Flutter development questions.",
      description: "Answers on Flutter vs. React Native, native SDKs, and app size.",
      defaultOpenIndex: 0,
      items: [
        {
          question: "When is Flutter a better choice than React Native?",
          paragraphs: [
            "Flutter excels when your app requires a heavily customized, brand-identical UI across iOS and Android, complex canvas/chart rendering, or desktop/kiosk targets from the same codebase.",
          ],
        },
        {
          question: "Can Flutter access native camera, Bluetooth, and Apple/Google Pay?",
          paragraphs: [
            "Yes. We use well-maintained plugins or write type-safe Pigeon platform channels directly in Swift and Kotlin.",
          ],
        },
      ],
    },
    bottomCta: {
      heading: "Ready to build a pixel-perfect Flutter app?",
      description:
        "Share your design system and target platforms—we will scope the Flutter architecture.",
      primaryCta: { label: "Scope a Flutter build", href: "/contact?topic=flutter" },
      secondaryCta: { label: "Explore Mobile Services", href: "/mobile" },
    },
  },
};
