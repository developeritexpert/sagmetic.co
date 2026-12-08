import { pageHref } from "@/lib/navigation/site-navigation";
import type { ServicePageData } from "./service-page.types";
import { servicesPageData } from "./service-pages-data";

export const webPageData: ServicePageData = {
  slug: "web",
  metadata: {
    title: "Web Development Company & Agency | DEV.co",
    description:
      "DEV.co designs and builds custom websites, web applications, and online stores that load fast, rank well, and turn visitors into customers.",
  },
  hero: {
    badge: "Web development company",
    titleSegments: [
      { text: "Web development company\n", tone: "default" },
      { text: "for sites ", tone: "muted" },
      { text: "that have to perform.", tone: "accent" },
    ],
    description:
      "DEV.co designs and builds custom websites, web applications, and online stores that load fast, rank well, and turn visitors into customers. Senior US engineers, a fixed scope agreed up front, and a codebase you own from the first commit.",
    primaryCta: { label: "Scope your website", href: "/contact?offer=web" },
    secondaryCta: { label: "Web development services", href: "#web-services" },
    highlights: ["Fixed scope, agreed up front", "Core Web Vitals targets", "You own the code"],
    visual: servicesPageData.hero.visual,
  },
  stats: [
    { value: "12+", label: "Years building for the web", note: "Founded 2013" },
    { value: "390+", label: "Projects shipped", note: "Websites, web apps, SaaS" },
    { value: "4–12 wks", label: "Typical custom build", note: "Kickoff to launch" },
    { value: "100%", label: "Code ownership", note: "Your repo from day one" },
  ],
  gridSections: [
    {
      eyebrow: "WEB DEVELOPMENT SERVICES",
      heading: "Everything your website needs, from one team.",
      description:
        "Most web projects fail in the gaps between vendors — the designer, the developer, the host, and the SEO agency each doing their part and nobody owning the result. We cover the whole path, so there are no gaps to fall into.",
      columns: 4,
      items: [
        {
          title: "Custom website development",
          description:
            "Marketing sites built from a design system, not a theme — fast, accessible, and easy for your team to edit.",
          linkLabel: "Landing page development",
          href: "/landing-pages",
        },
        {
          title: "Web application development",
          description:
            "Portals, dashboards, and SaaS front ends with real authentication, roles, and the APIs behind them.",
          linkLabel: "React development",
          href: pageHref("React"),
        },
        {
          title: "Next.js development",
          description:
            "Server-rendered and statically generated sites that load instantly and index cleanly — our default for most builds.",
          linkLabel: "Next.js development",
          href: pageHref("Next.js"),
        },
        {
          title: "E-commerce development",
          description:
            "Shopify, headless Shopify, and custom checkouts tuned for speed, search, and conversion.",
          linkLabel: "E-commerce development",
          href: pageHref("eCommerce & Retail"),
        },
        {
          title: "WordPress and headless CMS",
          description:
            "WordPress when your team already lives in it; a headless CMS when content has to feed more than one front end.",
          linkLabel: "WordPress development",
          href: "/wordpress",
        },
        {
          title: "Website redesign and replatforming",
          description:
            "Moving an aging site to a modern stack without losing rankings: redirects, content migration, and parity testing.",
          linkLabel: "Website and application redesign",
          href: pageHref("Legacy Modernization"),
        },
        {
          title: "Design to code",
          description:
            "Figma files turned into pixel-accurate, component-based front ends your designers will recognise.",
          linkLabel: "Design-to-code development",
          href: pageHref("UI/UX Design"),
        },
        {
          title: "Hosting and maintenance",
          description:
            "Managed hosting, monitoring, backups, patching, and a team that fixes things when they break.",
          linkLabel: "Managed website hosting",
          href: pageHref("Cloud & DevOps Engineering"),
        },
      ],
    },
  ],
  numberedStandards: {
    eyebrow: "WHAT EVERY SITE WE BUILD GETS RIGHT",
    heading: "Five standards, on every project.",
    description:
      "A website is judged in seconds and ranked on signals most visitors never see. These are the standards every DEV.co build is held to before it ships.",
    items: [
      {
        number: "01",
        title: "Built to rank",
        description:
          "Search visibility is decided long before launch — by how pages render, how they are structured, and how fast they load. We build it in rather than bolting it on.",
        bullets: [
          "Server-rendered HTML that search engines and AI crawlers can read without running JavaScript",
          "Clean URL structure, XML sitemaps, canonical tags, and structured data (schema.org) on every template",
          "Redirect maps and parity checks on every migration, so a redesign never costs you rankings",
          "Search Console and analytics wired up before launch day, not after",
        ],
      },
      {
        number: "02",
        title: "Fast on every device",
        description:
          "Most of your traffic is on a phone, and Google ranks the mobile version of your site. We set performance budgets against Core Web Vitals and test against them on real devices.",
        bullets: [
          "Targets of LCP under 2.5s, INP under 200ms, and CLS under 0.1 — Google's own \"good\" thresholds",
          "Responsive layouts designed mobile-first, then scaled up",
          "Modern image formats, responsive sizes, and lazy loading below the fold",
          "Edge caching and a CDN so pages are served close to every visitor",
        ],
      },
      {
        number: "03",
        title: "Accessible by default",
        description:
          "An accessible site reaches more people, converts better, and lowers legal risk. We build to WCAG 2.2 AA and test with the tools assistive-technology users actually rely on.",
        bullets: [
          "Semantic HTML, keyboard navigation, and visible focus states on every interactive element",
          "Colour contrast checked in both light and dark themes",
          "Screen-reader testing on key flows — navigation, forms, and checkout",
        ],
      },
      {
        number: "04",
        title: "Secure from the first commit",
        description:
          "Websites are the front door to your data. We design against the OWASP Top 10 and treat security as part of the build, not a pre-launch scan.",
        bullets: [
          "Protection against injection, cross-site scripting, and request forgery by construction",
          "HTTPS everywhere, security headers, and least-privilege access to every system",
          "Dependency monitoring and patching, with SSO and audit logging where you need them",
        ],
      },
      {
        number: "05",
        title: "Designed to convert",
        description:
          "A beautiful site that doesn't generate leads is a brochure. Every page has a job, and we measure whether it does it.",
        bullets: [
          "One clear primary action per page, with copy that says exactly what happens next",
          "Forms that are short, fast, and routed to your CRM",
          "Event tracking and A/B testing so decisions come from data, not opinion",
        ],
      },
    ],
  },
  processCards: {
    eyebrow: "HOW WE WORK",
    heading: "From first call to launch in five steps.",
    steps: [
      {
        number: "01",
        title: "Discover",
        timing: "WEEK 1",
        description:
          "Goals, audience, content, and integrations. You leave with a scope, a sitemap, and a fixed plan.",
      },
      {
        number: "02",
        title: "Design",
        timing: "WEEKS 2–4",
        description:
          "Wireframes, then a component-based design system in Figma, reviewed with you at every step.",
      },
      {
        number: "03",
        title: "Build",
        timing: "WEEKS 3–10",
        description:
          "Sprints that ship to a live preview URL, so you see working pages — not status reports.",
      },
      {
        number: "04",
        title: "Launch",
        timing: "FINAL WEEK",
        description:
          "Content migration, redirects, performance and accessibility checks, then a monitored go-live.",
      },
      {
        number: "05",
        title: "Support",
        timing: "ONGOING",
        description:
          "Hosting, updates, and improvements on a monthly plan — or a clean handover to your team.",
      },
    ],
  },
  comparisonTable: {
    eyebrow: "CHOOSING A PLATFORM",
    heading: "The right platform for your site.",
    description:
      "We don't push one stack. Here is how the options compare — and we'll tell you which one fits on the first call.",
    headers: ["PLATFORM", "BEST FOR", "YOU OWN THE CODE", "WHO EDITS CONTENT"],
    rows: [
      [
        "Next.js (custom)",
        "Marketing sites and web apps that need speed, SEO, and room to grow",
        "Yes — code and infrastructure",
        "Developers, with a headless CMS for content",
      ],
      [
        "WordPress",
        "Content-heavy sites where editors already know the admin",
        "Yes",
        "Your marketing team",
      ],
      [
        "Headless CMS",
        "Content that feeds a website, an app, and other channels at once",
        "Yes",
        "Your marketing team",
      ],
      [
        "Shopify / headless Shopify",
        "Online stores, from a themed launch to a fully custom storefront",
        "Store on Shopify; storefront code is yours",
        "Your merchandising team",
      ],
      [
        "Webflow",
        "Design-led marketing sites a small team wants to edit visually",
        "Content yes; platform hosted",
        "Your marketing team",
      ],
    ],
    goDeeperLinks: [
      { label: "Next.js development", href: pageHref("Next.js") },
      { label: "WordPress development", href: "/wordpress" },
      { label: "Shopify development", href: "/shopify" },
      { label: "Webflow development", href: "/webflow" },
      { label: "CMS development", href: "/cms" },
    ],
  },
  featuredProjects: {
    eyebrow: "FEATURED PROJECTS",
    heading: "Websites and web apps in production.",
    items: [
      {
        name: "Pepsi",
        logoText: "pepsi",
        description: "A custom web meeting application for senior management.",
        accentBg: "linear-gradient(135deg, #0b1638 0%, #102a78 100%)",
        href: "/portfolio",
      },
      {
        name: "emoov",
        logoText: "emoov",
        description: "Property platform that automated 98% of customer onboarding.",
        accentBg: "linear-gradient(135deg, #f59e0b 0%, #f97316 100%)",
        href: "/portfolio",
      },
      {
        name: "Monumetric",
        logoText: "monumetric",
        description: "Affiliate management portal connecting online advertisers and publishers.",
        accentBg: "linear-gradient(135deg, #1f4e5f 0%, #5b7c86 100%)",
        href: "/portfolio",
      },
    ],
    ctaLabel: "Read the case studies",
    ctaHref: "/portfolio",
  },
  testimonials: {
    eyebrow: "WHAT OUR CLIENTS SAY",
    heading: "Fast, responsive, and always on.",
    items: [
      {
        quote:
          "Killer front-end design, great responsiveness to my specific requests on the project. Couldn't ask for more.",
        author: "Manny Arce",
        company: "Florida Personal Injury Attorney",
      },
      {
        quote:
          "You guys rock! Seriously, the speed, quality and affordability of your services is hands-down the best we have ever dealt with. We will be coming back again and again.",
        author: "Marnie Woodson",
        company: "NGU Sports Lighting",
      },
      {
        quote:
          "I really appreciate how quickly the dev team responds to and completes the requested tasks for our projects. Communication matters greatly to us and they are 'always on.'",
        author: "Douglas Massi",
        company: "United Final Expense Services",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Web development questions, answered.",
    description: "What businesses ask us before they start a website project.",
    defaultOpenIndex: 6,
    items: [
      {
        question: "What does a web development company do?",
        paragraphs: [
          "A web development company designs, architects, builds, tests, and maintains websites and web applications — covering front-end UX, back-end APIs, CMS or e-commerce integration, performance, accessibility, and hosting.",
        ],
      },
      {
        question: "What web development services do you offer?",
        paragraphs: [
          "Custom marketing sites, Next.js and React web applications, e-commerce storefronts, WordPress and headless CMS builds, full website redesigns, design-to-code, and ongoing managed hosting.",
        ],
      },
      {
        question: "How long does it take to build a website?",
        paragraphs: [
          "Most custom marketing websites launch in 4 to 8 weeks. Larger web applications, portals, or multi-integration builds typically take 8 to 12 weeks from kickoff.",
        ],
      },
      {
        question: "How much does a custom website cost?",
        paragraphs: [
          "Pricing is fixed up front based on page count, design scope, CMS requirements, and third-party integrations. After a 30-minute scoping call, you receive a written quote and timeline.",
        ],
      },
      {
        question: "Should I use WordPress or a custom-built website?",
        paragraphs: [
          "WordPress is ideal when your editorial team already works inside it daily. A custom Next.js build is better when Core Web Vitals, custom interactivity, security, or multi-channel content matter most.",
        ],
      },
      {
        question: "Will my new website rank in Google?",
        paragraphs: [
          "Yes — we build technical SEO into every template: server-rendered HTML, clean semantic markup, schema.org structured data, fast Core Web Vitals, and complete XML sitemaps.",
        ],
      },
      {
        question: "Can you redesign my site without losing SEO traffic?",
        paragraphs: [
          "Yes. Before launch we crawl the old site, map every URL to its new home, carry over titles, metadata, and structured data, and test the redirects. After launch we monitor Search Console for crawl errors and fix them quickly. Most traffic loss after a redesign comes from skipped redirects, and that step is never skipped.",
        ],
      },
      {
        question: "Do you build e-commerce websites?",
        paragraphs: [
          "Yes — including Shopify, headless Shopify storefronts, and custom checkout/catalog integrations tuned for speed and conversion.",
        ],
      },
      {
        question: "Are your websites accessible and ADA-friendly?",
        paragraphs: [
          "Yes. We build to WCAG 2.2 AA standards with semantic HTML, keyboard navigation, verified contrast ratios, and screen-reader testing on primary user flows.",
        ],
      },
      {
        question: "Who owns the website code and content?",
        paragraphs: [
          "You do, 100%. Repositories, infrastructure configs, design files, and CMS content belong to you from the first commit.",
        ],
      },
      {
        question: "Do you offer hosting and maintenance after launch?",
        paragraphs: [
          "Yes — either on a monthly support and hosting plan with monitoring and backups, or via a clean handover to your internal team.",
        ],
      },
      {
        question: "Can you work with our in-house designers or agency?",
        paragraphs: [
          "Frequently. We regularly take Figma design systems from internal teams or partner agencies and deliver production-ready front-end code.",
        ],
      },
      {
        question: "What technologies do you use for web development?",
        paragraphs: [
          "Primarily Next.js, React, TypeScript, Node.js, Python/Django, Rails, WordPress, Shopify, and headless CMS platforms deployed on AWS, Vercel, or GCP.",
        ],
      },
      {
        question: "How involved will I be in the process?",
        paragraphs: [
          "You review Figma designs, clickable staging previews every sprint, and written acceptance criteria — without needing to manage day-to-day engineering.",
        ],
      },
      {
        question: "Do you provide references and case studies?",
        paragraphs: [
          "Yes. We can share relevant production work and put you in touch with past clients on request during scoping.",
        ],
      },
    ],
  },
  bottomCta: {
    heading: "Tell us about the website you need.",
    description:
      "A senior engineer will reply within one business day with questions, a recommended platform, and a realistic timeline — not a sales sequence.",
    primaryCta: { label: "Start your project", href: "/contact?offer=web" },
    secondaryCta: { label: "All software development services", href: "/services" },
  },
};
