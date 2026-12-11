import {
  ComparisonTableSection,
  GridCardsSection,
  NumberedStandardsSection,
  ProcessCardsSection,
  TextGridSection,
} from "@/components/services/extra-sections";
import {
  ServiceHeroSection,
  ServiceStatsBar,
} from "@/components/services/hero-and-stats";
import { PricingTableSection } from "@/components/services/engagements-and-pricing";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type {
  GridCardsSectionData,
  NumberedStandardsSectionData,
  ProcessCardsSectionData,
  ServicePageData,
  TableSectionData,
  TextGridSectionData,
} from "@/components/services/service-page.types";
import { pageHref } from "@/lib/navigation/site-navigation";

const hero: ServicePageData["hero"] = {
  badge: "REST · GraphQL · webhooks · events",
  titleSegments: [
    { text: "API development\n", tone: "default" },
    { text: "and integration ", tone: "muted" },
    { text: "services.", tone: "accent" },
  ],
  description:
    "Interfaces other companies can build against, and integrations that keep working when the other side has an outage. Idempotency, rate limits and retries designed in at the start — not discovered in the incident review.",
  primaryCta: { label: "Scope an integration", href: "/contact?offer=integration" },
  secondaryCta: { label: "How engagements work", href: "#process" },
  highlights: [
    "OpenAPI from day one",
    "Per-consumer credentials",
    "Monitoring that alerts a human",
  ],
  visual: {
    type: "tech-grid",
    tiles: [
      { label: "REST", short: "REST", accent: "#2563eb" },
      { label: "GraphQL", short: "GQL", accent: "#e10098", iconSrc: "/icons-svg/graphql.svg" },
      { label: "Webhooks", short: "HOOK", accent: "#dc2e27" },
      { label: "OpenAPI", short: "OAS", accent: "#16a085" },
      { label: "AWS", short: "AWS", accent: "#ff9900", iconSrc: "/icons-svg/aws.svg" },
      { label: "Node.js", short: "JS", accent: "#339933", iconSrc: "/icons-svg/nodejs.svg" },
      { label: "Stripe", short: "S", accent: "#635bff" },
      { label: "TypeScript", short: "TS", accent: "#3178c6", iconSrc: "/icons-svg/typescript.svg" },
      { label: "PostgreSQL", short: "SQL", accent: "#4169e1", iconSrc: "/icons-svg/postgresql.svg" },
      { label: "Shopify", short: "SHP", accent: "#95bf47", iconSrc: "/icons-svg/shopify.svg" },
      { label: "OpenAI", short: "AI", accent: "#10a37f", iconSrc: "/icons-svg/openai.svg" },
      { label: "Python", short: "PY", accent: "#3776ab", iconSrc: "/icons-svg/python.svg" },
    ],
  },
};

const stats: ServicePageData["stats"] = [
  { value: "390+", label: "Projects shipped", note: "Since 2013" },
  { value: "99.9%", label: "Uptime targets", note: "With the alerting to prove it" },
  { value: "100%", label: "Docs and code yours", note: "OpenAPI from day one" },
  { value: "4", label: "Kinds of API work", note: "Scoped for different failure modes" },
];

const workTypes: GridCardsSectionData = {
  eyebrow: "WHAT YOU ARE BUYING",
  heading: "Four kinds of API work that get sold as one thing",
  description:
    "These have different risks, different costs and different failure modes. Quoting them as a single line item is how integration projects overrun.",
  items: [
    {
      title: "Building an API others consume",
      description:
        "A public or partner interface with versioning, authentication, rate limits and documentation. Every design decision becomes permanent when somebody integrates against it, so the contract deserves more care than the implementation.",
    },
    {
      title: "Integrating somebody else's",
      description:
        "Where most of the real cost lives, and almost none of the estimating attention. The difficulty is their pagination, rate limits, undocumented errors and a sandbox that behaves differently from production.",
    },
    {
      title: "Making two systems agree",
      description:
        "Synchronising data between systems that each believe they are authoritative. This is a data-modelling problem wearing an integration costume, not a nightly job that overwrites one side.",
    },
    {
      title: "Webhook and event infrastructure",
      description:
        "Reliable event delivery means signature verification, idempotency, retries with backoff and a dead-letter queue somebody actually reads. Consumers will be down; that must not lose their data.",
    },
  ],
};

const apiProperties: TextGridSectionData = {
  eyebrow: "WHAT MAKES AN API WORTH INTEGRATING AGAINST",
  heading: "The five properties consumers judge you on",
  description:
    "An API is a product with developers as its users, and they form an opinion in about twenty minutes.",
  columns: 3,
  items: [
    {
      title: "Predictable",
      description:
        "Consistent naming, pagination and errors. A developer should be able to guess the fifth endpoint correctly after reading four. Surprise is the most expensive thing an API can contain.",
    },
    {
      title: "Honest errors",
      description:
        "A machine-readable code, a human-readable message and a documented list of what can go wrong per endpoint. An empty 500 turns a ten-minute fix into a support ticket.",
    },
    {
      title: "Versioned deliberately",
      description:
        "A stated compatibility policy and deprecation window, decided before the first consumer arrives. Breaking changes without one destroy trust faster than downtime does.",
    },
    {
      title: "Documented from the source",
      description:
        "OpenAPI generated from the implementation, so the docs cannot drift. Hand-maintained documentation is accurate exactly once.",
    },
    {
      title: "Observable",
      description:
        "Per-consumer metrics and structured logs, so when somebody says the API is slow you can identify the endpoint, client and when it started.",
    },
  ],
};

const protocols: TableSectionData = {
  eyebrow: "PROTOCOLS AND PATTERNS",
  heading: "What we build with, and when each one is the right answer",
  description:
    "Most of these decisions are reversible only at significant cost, so they get made deliberately and written down rather than inherited from whatever the last project used.",
  headers: ["Approach", "When it is right", "What it costs you"],
  rows: [
    [
      "REST over HTTP",
      "The default for anything external",
      "Cacheable at the edge, debuggable with tools every developer already has, and integrable without a client library. Unless something specific argues otherwise, this is what a partner wants to receive.",
    ],
    [
      "GraphQL",
      "Many clients, very different data shapes",
      "Earns its complexity when over-fetching is a measured problem. The costs are a schema to maintain, a caching story to solve and query-depth limits to enforce.",
    ],
    [
      "Webhooks",
      "You need to tell someone something happened",
      "Signed payloads, at-least-once delivery, exponential backoff and a replay endpoint. Consumers will be down; the design has to assume it rather than hope.",
    ],
    [
      "Message queues",
      "Work must survive a restart",
      "SQS, Pub/Sub or Rabbit between services so a deploy or third-party outage delays work instead of losing it. Back-pressure becomes visible before it becomes an incident.",
    ],
    [
      "gRPC",
      "Internal service-to-service, high volume",
      "Worth the tooling cost inside your perimeter where both ends ship together. Rarely worth exposing to partners, who mostly want to curl something.",
    ],
    [
      "File and batch",
      "The other side is a bank or an ERP",
      "SFTP drops and fixed-width files still run finance and logistics. Treating that as legacy rather than a requirement is how integration projects lose a month.",
    ],
  ],
};

const process: ProcessCardsSectionData = {
  eyebrow: "HOW AN ENGAGEMENT RUNS",
  heading: "From credentials to production traffic",
  steps: [
    {
      number: "01",
      timing: "WEEK 1",
      title: "Contract discovery",
      description:
        "Read their docs, then verify actual responses: pagination, rate limits, error codes, auth expiry and where the sandbox differs from production. The main project risk is found here, not in week five.",
    },
    {
      number: "02",
      timing: "WEEK 1–2",
      title: "Data model agreement",
      description:
        "Decide which system is authoritative for each field and what happens when both change. Get it written down and agreed by someone with authority.",
    },
    {
      number: "03",
      timing: "WEEK 2–4",
      title: "Build behind a flag",
      description:
        "Idempotency keys, retry with backoff, dead-letter capture and per-consumer credentials from the first commit. Ship dark so it can run against real traffic before anything depends on it.",
    },
    {
      number: "04",
      timing: "WEEK 3–5",
      title: "Run against production shadow",
      description:
        "Exercise real volumes and edge cases without user impact. This is where rate limits, timeouts and records that break assumptions actually surface.",
    },
    {
      number: "05",
      timing: "BEFORE CUTOVER",
      title: "Monitor, then switch",
      description:
        "Dashboards, alerts on the dead-letter queue and a documented rollback come before traffic moves. An integration that goes live before it is observable is one nobody can defend at 3am.",
    },
  ],
};

const pricing: NonNullable<ServicePageData["pricing"]> = {
  eyebrow: "WHAT IT COSTS",
  heading: "API development and integration pricing",
  description:
    "Real ranges. The variable that moves a quote is not endpoint count — it is how well documented the other side is, and whether it has a sandbox that behaves like production.",
  rows: [
    {
      engagement: "Single integration",
      range: "Scoped per engagement",
      timeline: "2–5 weeks",
      whatItBuys:
        "One third-party system connected properly: auth, sync, retries, error handling and monitoring. Not a script that runs nightly and hopes.",
    },
    {
      engagement: "API build",
      range: "Scoped per engagement",
      timeline: "6–12 weeks",
      whatItBuys:
        "A REST or GraphQL interface for external consumers with versioning, rate limiting, OpenAPI docs and a developer sandbox.",
    },
    {
      engagement: "Event infrastructure",
      range: "Scoped per engagement",
      timeline: "4–10 weeks",
      whatItBuys:
        "Webhook delivery or ingestion with signatures, idempotency, retries, dead-letter handling and replay.",
    },
    {
      engagement: "Integration platform",
      range: "Scoped per engagement",
      timeline: "3–8 months",
      whatItBuys:
        "Many systems, one canonical data model, and the reconciliation that stops two sources disagreeing.",
    },
    {
      engagement: "Rescue engagement",
      range: "Scoped per engagement",
      timeline: "2–6 weeks",
      whatItBuys:
        "An integration that half works. Usually idempotency, rate limiting or error handling that was never built, found and fixed against real traffic.",
    },
  ],
  footnote:
    "Ranges assume US-based senior engineers and include testing, monitoring and documentation. An integration quoted without those three is a prototype, and the difference shows up the first time the other side has an outage.",
};

const failureModes: GridCardsSectionData = {
  eyebrow: "WHERE INTEGRATIONS FAIL",
  heading: "Five traps that turn a two-week job into a two-month one",
  description:
    "Every one of these is cheap to design for at the start and expensive to retrofit under load.",
  items: [
    {
      title: "No idempotency",
      description:
        "The same webhook arrives twice — which it will, because reputable senders retry — and you charge the customer twice. An idempotency key at the boundary costs an afternoon; reconciling duplicate financial records costs considerably more.",
    },
    {
      title: "Rate limits discovered in production",
      description:
        "The sandbox had generous limits and production does not. Backoff, queueing and a bulk strategy belong in the design, not in the incident review.",
    },
    {
      title: "Sync built as a nightly overwrite",
      description:
        "One side wins by default and edits made on the other side vanish overnight. Users stop trusting the data and start keeping a spreadsheet — the failure you were integrating to prevent.",
    },
    {
      title: "Their outage becomes your outage",
      description:
        "A synchronous third-party call inside your request path makes their downtime yours. Queue it, degrade gracefully and tell the user something true.",
    },
    {
      title: "Nobody watches the dead-letter queue",
      description:
        "Failures are captured correctly and then never looked at, so the system quietly drops data for weeks. A queue with no alert on it is a queue that does not exist.",
    },
  ],
};

const integrationSystems: TextGridSectionData = {
  eyebrow: "SYSTEMS WE INTEGRATE AGAINST MOST",
  heading: "The integrations that come up every month",
  description:
    "Not an exhaustive list — it is where we have already met the undocumented behaviour, which is the part you are really buying.",
  columns: 3,
  items: [
    {
      title: "Payments and finance",
      description:
        "Stripe, Adyen, Plaid, QuickBooks, NetSuite and Xero. Idempotency is non-negotiable: a retried webhook that charges twice is the most expensive bug in this category.",
    },
    {
      title: "CRM and sales",
      description:
        "Salesforce, HubSpot, Pipedrive and Dynamics. Custom fields differ per tenant, so a mapping layer belongs in the design rather than hard-coded field names.",
    },
    {
      title: "Commerce",
      description:
        "Shopify, WooCommerce, Magento and BigCommerce. Tax and currency handling varies by platform and store setting; getting it wrong is a reconciliation problem, not a crash.",
    },
    {
      title: "Identity",
      description:
        "Okta, Auth0, Entra ID and Google Workspace. SCIM provisioning is usually the real requirement behind “we need SSO”, and it is a meaningfully larger job than the login flow.",
    },
    {
      title: "Logistics and ERP",
      description:
        "SAP, Oracle, Dynamics, carrier APIs and EDI. Expect batch files and fixed-width formats alongside anything modern, and budget for a sandbox that may not exist.",
    },
    {
      title: "Communications and AI",
      description:
        "Twilio, SendGrid, Slack, OpenAI and Anthropic endpoints. Rate limits and token accounting need queueing under real load rather than synchronous calls.",
    },
  ],
};

const security: NumberedStandardsSectionData = {
  eyebrow: "SECURITY AND RELIABILITY",
  heading: "What has to be true before an API carries real traffic",
  description:
    "These are the checks an integration is audited against here, and the list a client can hold us to.",
  items: [
    {
      number: "01",
      title: "Per-consumer credentials",
      description:
        "Every consumer gets its own key or client, scoped to what it needs. A shared credential you cannot revoke for one customer without breaking the others is an incident waiting for a reason to happen.",
      bullets: ["Scope access to the consumer", "Revoke one client without affecting others"],
    },
    {
      number: "02",
      title: "Secrets in a managed store",
      description:
        "Parameter Store, Secret Manager or Vault, injected at runtime. Never in the repository or a committed env file, and rotatable without a deploy.",
      bullets: ["Inject secrets at runtime", "Rotate without a deployment"],
    },
    {
      number: "03",
      title: "Verify inbound signatures",
      description:
        "Verify every webhook payload against the sender's signature before parsing it, and reject replayed requests with an old timestamp. An unauthenticated inbound endpoint is a public write API.",
      bullets: ["Verify signatures before parsing", "Reject stale and replayed requests"],
    },
    {
      number: "04",
      title: "Enforce rate limits",
      description:
        "Set limits per consumer and return headers so well-behaved clients can back off. Return a 429 rather than a timeout when limits are exceeded; protecting your own database is the point.",
      bullets: ["Limit by consumer", "Return actionable rate-limit headers"],
    },
    {
      number: "05",
      title: "Set timeouts and circuit breakers",
      description:
        "Every outbound call has a timeout and a defined behaviour when it trips. A third party that hangs must not hold request threads open until the whole service falls over.",
      bullets: ["Bound every outbound request", "Define degraded behaviour for outages"],
    },
    {
      number: "06",
      title: "Alert a person",
      description:
        "Monitor error rate, latency percentiles and dead-letter depth, with alerts sent somewhere a human reads. Dashboards nobody opens are documentation, not monitoring.",
      bullets: ["Monitor errors, latency and queue depth", "Route alerts to an accountable person"],
    },
  ],
};

const relatedServices: GridCardsSectionData = {
  eyebrow: "RELATED",
  heading: "Related services",
  columns: 3,
  items: [
    {
      title: "Integration work under a partner's brand",
      description:
        "We build and maintain integrations for agencies whose clients never hear our name.",
      linkLabel: "White-label development",
      href: pageHref("White-Label Development"),
    },
    {
      title: "Cloud and DevOps engineering",
      description:
        "Queues, retries and alerting are infrastructure problems before they are product ones.",
      linkLabel: "Cloud and DevOps",
      href: pageHref("Cloud & DevOps Engineering"),
    },
    {
      title: "Technology architecture consulting",
      description:
        "Service boundaries and contracts, decided before the first consumer integrates.",
      linkLabel: "Technology architecture",
      href: pageHref("Technology Architecture"),
    },
  ],
};

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Buying API development",
  description: "What teams ask before a first call.",
  items: [
    {
      question: "What does API development and integration work include?",
      paragraphs: [
        "It can mean building a public or partner API, connecting a third-party system, synchronising data between systems, or delivering webhook and event infrastructure. Each has different risks and is scoped separately.",
      ],
    },
    {
      question: "How much does an API integration cost?",
      paragraphs: [
        "Work is scoped per engagement. The largest variables are the quality of the other system's documentation and whether its sandbox behaves like production. The pricing table above shows typical timelines and engagement shapes.",
      ],
    },
    {
      question: "How do you make an integration reliable when a provider is down?",
      paragraphs: [
        "We design for outages with bounded timeouts, retries with backoff, queues where appropriate, idempotency and dead-letter capture. Monitoring and a documented rollback are in place before cutover.",
      ],
    },
    {
      question: "Will we own the API code and documentation?",
      paragraphs: [
        "Yes. Source code and documentation belong to you, with OpenAPI generated from the implementation so the contract stays aligned with what is deployed.",
      ],
    },
    {
      question: "Can you rescue an integration that already half works?",
      paragraphs: [
        "Yes. We shadow the current behaviour, identify where it diverges from what the team believes, then fix against production evidence. Common root causes include missing idempotency, rate-limit handling or observability.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Integration half working, or not started?",
  description:
    "Thirty minutes with an engineer who has integrated against the badly documented version of whatever you are looking at. You leave with an approach and a number.",
  primaryCta: { label: "Request a technical call", href: "/contact?offer=integration" },
  secondaryCta: { label: "See every service", href: "/services" },
};

export function ApiSections() {
  return (
    <>
      <ServiceHeroSection hero={hero} />
      <ServiceStatsBar stats={stats} />
      <GridCardsSection data={workTypes} />
      <TextGridSection data={apiProperties} />
      <ComparisonTableSection data={protocols} />
      <div id="process">
        <ProcessCardsSection data={process} />
      </div>
      <div id="pricing">
        <PricingTableSection pricing={pricing} />
      </div>
      <GridCardsSection data={failureModes} />
      <TextGridSection data={integrationSystems} />
      <NumberedStandardsSection data={security} />
      <GridCardsSection data={relatedServices} />
      <FaqAccordionSection faq={faq} />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
