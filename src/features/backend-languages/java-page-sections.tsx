"use client";

import { useState, type ReactNode } from "react";
import {
  siApachecassandra,
  siApacheflink,
  siApachekafka,
  siApachemaven,
  siApachespark,
  siApachetomcat,
  siEclipseide,
  siGradle,
  siGraphql,
  siHibernate,
  siIntellijidea,
  siJunit5,
  siKotlin,
  siOpenjdk,
  siOpentelemetry,
  siQuarkus,
  siRabbitmq,
  siScala,
  siSpring,
  siSpringboot,
  siSpringsecurity,
  siSwagger,
  siThymeleaf,
  siVaadin,
} from "simple-icons";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceHeroSection, ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

export const JAVA_HERO: ServicePageData["hero"] = {
  badge: "01 / JAVA & JVM ENGINEERING",
  titleSegments: [
    { text: "High-throughput Java\n", tone: "default" },
    { text: "systems built for\n", tone: "default" },
    { text: "enterprise scale.", tone: "accent" },
  ],
  description:
    "We architect, modernize, and operate resilient backend platforms powered by Spring Boot 3, Java 21+ Virtual Threads, Apache Kafka event streams, and GraalVM native images.",
  primaryCta: { label: "Scope a Java Build", href: "/contact?topic=java" },
  secondaryCta: { label: "Explore Virtual Threads", href: "#concurrency" },
  highlights: [
    "Java 21 LTS & Project Loom",
    "Spring Boot 3 & Quarkus",
    "Kafka & ZGC Low Latency",
  ],
  visual: {
    type: "tech-grid",
    tiles: [
      { label: "Java", short: "JV", brandIcon: siOpenjdk },
      { label: "Spring Boot", short: "SB", brandIcon: siSpringboot },
      { label: "Spring", short: "SP", brandIcon: siSpring },
      { label: "Spring Security", short: "SEC", brandIcon: siSpringsecurity },
      { label: "Quarkus", short: "QK", brandIcon: siQuarkus },
      { label: "Hibernate", short: "HB", brandIcon: siHibernate },
      { label: "Vaadin", short: "VDN", brandIcon: siVaadin },
      { label: "Thymeleaf", short: "THY", brandIcon: siThymeleaf },
      { label: "Kotlin", short: "KT", brandIcon: siKotlin },
      { label: "Scala", short: "SC", brandIcon: siScala },
      { label: "Apache Tomcat", short: "TMC", brandIcon: siApachetomcat },
      { label: "Apache Kafka", short: "KFK", brandIcon: siApachekafka },
      { label: "Apache Spark", short: "SPK", brandIcon: siApachespark },
      { label: "Apache Flink", short: "FLK", brandIcon: siApacheflink },
      { label: "Cassandra", short: "CAS", brandIcon: siApachecassandra },
      { label: "Gradle", short: "GR", brandIcon: siGradle },
      { label: "Maven", short: "MVN", brandIcon: siApachemaven },
      { label: "JUnit 5", short: "JU5", brandIcon: siJunit5 },
      { label: "IntelliJ IDEA", short: "IJ", brandIcon: siIntellijidea },
      { label: "Eclipse IDE", short: "ECL", brandIcon: siEclipseide },
      { label: "Swagger", short: "SWG", brandIcon: siSwagger },
      { label: "GraphQL", short: "GQL", brandIcon: siGraphql },
      { label: "RabbitMQ", short: "RMQ", brandIcon: siRabbitmq },
      { label: "OpenTelemetry", short: "OTEL", brandIcon: siOpentelemetry },
    ],
  },
};

const JAVA_STATS: ServicePageData["stats"] = [
  { value: "Java 21", label: "BASELINE LTS", note: "Modern Records & Loom" },
  { value: "~1M+", label: "CONCURRENCY", note: "Virtual Threads / Node" },
  { value: "99.99%", label: "RELIABILITY", note: "Uptime SLA Target" },
  { value: "<15ms", label: "TAIL LATENCY", note: "p99 GC Pause (ZGC)" },
];

const JAVA_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common Java & JVM questions.",
  description:
    "Answers on Java 21 LTS upgrades, Project Loom vs WebFlux, Spring Boot 3 vs Quarkus, and Kubernetes.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "How do you upgrade legacy Java 8 or 11 apps to Java 21 LTS safely?",
      paragraphs: [
        "We run automated dependency audits and OpenRewrite recipes behind comprehensive integration tests (Testcontainers), migrating incrementally from javax.* to jakarta.* and validating performance with shadow traffic before cutover.",
      ],
    },
    {
      question: "Should we use Java 21 Virtual Threads or Spring WebFlux?",
      paragraphs: [
        "For most CRUD, REST, and database-backed services, Virtual Threads give you comparable I/O scalability with much simpler imperative code and clean stack traces. We reserve WebFlux for true end-to-end reactive backpressure pipelines.",
      ],
    },
    {
      question: "When do you recommend Spring Boot 3 vs. Quarkus / GraalVM?",
      paragraphs: [
        "Spring Boot 3 is the best fit for rich enterprise ecosystems, existing Spring teams, and complex integrations. Quarkus with GraalVM native images shines for serverless functions, CLI tools, and fast-scaling Kubernetes microservices.",
      ],
    },
    {
      question: "Do you handle Docker, Kubernetes, and cloud deployment pipelines?",
      paragraphs: [
        "Yes. We deliver reproducible multi-stage Docker images (or Jib builds), Helm charts, Terraform infrastructure, and CI/CD pipelines for AWS EKS, GCP GKE, and Azure AKS with blue/green or canary rollouts.",
      ],
    },
  ],
};

const JAVA_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Bring the legacy monolith or greenfield spec.",
  description:
    "Speak directly with our senior Java architects to plan your Java 21 migration, Spring Boot 3 build, or Kafka event pipeline.",
  primaryCta: { label: "Scope a Java Build", href: "/contact?topic=java" },
  secondaryCta: { label: "Explore Architecture", href: "/technology-architecture" },
};

type ConcKey = "virtual" | "platform";
type JavaTabKey = "spring" | "loom" | "kafka";

const CONC_MODES: Record<
  ConcKey,
  {
    title: string;
    desc: string;
    badge: string;
    mem: string;
    memPct: string;
    memNote: string;
    io: string;
    ioPct: string;
    ioNote: string;
    ctx: string;
    ctxPct: string;
    ctxNote: string;
    res: string;
    resPct: string;
    resNote: string;
  }
> = {
  virtual: {
    title: "Project Loom Virtual Threads",
    desc: "Lightweight JVM-managed threads mounted onto a small pool of OS carrier threads. Blocking I/O calls unmount automatically so millions of tasks run concurrently.",
    badge: "JVM-Scheduled • Non-Blocking Carrier",
    mem: "~2 KB (Heap Stack)",
    memPct: "12%",
    memNote: "Dynamically resized heap-allocated continuation frames",
    io: "1,000,000+ Tasks",
    ioPct: "96%",
    ioNote: "Scales effortlessly with downstream DB and HTTP waits",
    ctx: "Minimal (User-Space)",
    ctxPct: "16%",
    ctxNote: "No OS kernel syscall required to park or resume",
    res: "98% Efficiency",
    resPct: "98%",
    resNote: "Keeps carrier cores saturated even on slow third-party APIs",
  },
  platform: {
    title: "Classic OS Platform Threads",
    desc: "1:1 mapping to operating-system threads with fixed 1 MB native stacks. High concurrency requires bounded pools, risking starvation and costly context switches.",
    badge: "1:1 OS Thread • Fixed Stack",
    mem: "~1 MB (Native Stack)",
    memPct: "88%",
    memNote: "Reserved upfront per thread regardless of call depth",
    io: "~2,000–5,000 Tasks",
    ioPct: "22%",
    ioNote: "Exhausts memory and scheduler quickly under spikes",
    ctx: "High (Kernel Syscall)",
    ctxPct: "84%",
    ctxNote: "OS preemptive scheduling triggers CPU cache thrashing",
    res: "34% Efficiency",
    resPct: "34%",
    resNote: "Blocked I/O pins the entire OS thread idle",
  },
};

const KW = (text: string) => <span className="text-[#FF7B72]">{text}</span>;
const CALL = (text: string) => <span className="text-[#79C0FF]">{text}</span>;
const STR = (text: string) => <span className="text-[#A5D6FF]">{text}</span>;

const JAVA_SAMPLES: Record<
  JavaTabKey,
  { label: string; status: string; throughput: string; raw: string; lines: ReactNode[] }
> = {
  spring: {
    label: "Spring Boot API",
    status: "200 OK • Spring Boot 3.4 / Tomcat VT",
    throughput: "118,000 req/sec • p99: 6.2ms",
    raw: `@RestController
@RequestMapping("/v1/orders")
public class OrderController {

    private final OrderService orders;

    public OrderController(OrderService orders) {
        this.orders = orders;
    }

    @PostMapping
    public ResponseEntity<OrderReceipt> create(@Valid @RequestBody OrderRequest req) {
        return ResponseEntity.ok(orders.process(req));
    }
}`,
    lines: [
      <>{KW("@RestController")}</>,
      <>
        {KW("@RequestMapping")}({STR('"/v1/orders"')})
      </>,
      <>
        {KW("public class")} {CALL("OrderController")} {"{"}
      </>,
      <>&nbsp;</>,
      <>
        {"    "}
        {KW("private final")} OrderService orders;
      </>,
      <>&nbsp;</>,
      <>
        {"    "}
        {KW("public")} {CALL("OrderController")}(OrderService orders) {"{"}
      </>,
      <>
        {"        "}
        {KW("this")}.orders = orders;
      </>,
      <>{"    }"}</>,
      <>&nbsp;</>,
      <>
        {"    "}
        {KW("@PostMapping")}
      </>,
      <>
        {"    "}
        {KW("public")} ResponseEntity&lt;OrderReceipt&gt; {CALL("create")}(
        {KW("@Valid @RequestBody")} OrderRequest req) {"{"}
      </>,
      <>
        {"        "}
        {KW("return")} ResponseEntity.{CALL("ok")}(orders.{CALL("process")}(req));
      </>,
      <>{"    }"}</>,
      <>{"}"}</>,
    ],
  },
  loom: {
    label: "Virtual Threads",
    status: "Project Loom • VirtualThreadPerTask",
    throughput: "1,000,000+ concurrent I/O tasks",
    raw: `try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    List<Future<Quote>> futures = providers.stream()
        .map(p -> executor.submit(() -> p.fetchQuote(sku)))
        .toList();

    return futures.stream()
        .map(Future::resultNow)
        .min(Comparator.comparing(Quote::price))
        .orElseThrow();
}`,
    lines: [
      <>
        {KW("try")} ({KW("var")} executor = Executors.{CALL("newVirtualThreadPerTaskExecutor")}()) {"{"}
      </>,
      <>
        {"    "}List&lt;Future&lt;Quote&gt;&gt; futures = providers.{CALL("stream")}()
      </>,
      <>
        {"        ."}
        {CALL("map")}(p -&gt; executor.{CALL("submit")}(() -&gt; p.{CALL("fetchQuote")}(sku)))
      </>,
      <>
        {"        ."}
        {CALL("toList")}();
      </>,
      <>&nbsp;</>,
      <>
        {"    "}
        {KW("return")} futures.{CALL("stream")}()
      </>,
      <>
        {"        ."}
        {CALL("map")}(Future::{CALL("resultNow")})
      </>,
      <>
        {"        ."}
        {CALL("min")}(Comparator.{CALL("comparing")}(Quote::price))
      </>,
      <>
        {"        ."}
        {CALL("orElseThrow")}();
      </>,
      <>{"}"}</>,
    ],
  },
  kafka: {
    label: "Kafka Consumer",
    status: "Kafka Streams • Exactly-Once v2",
    throughput: "64,000 events/sec • lag: 0",
    raw: `@KafkaListener(
    topics = "payments.settled",
    groupId = "ledger-writer-v3",
    concurrency = "6"
)
public void onSettlement(PaymentEvent event, Acknowledgment ack) {
    ledgerService.recordIdempotent(event);
    ack.acknowledge();
}`,
    lines: [
      <>{KW("@KafkaListener")}(</>,
      <>
        {"    topics = "}
        {STR('"payments.settled"')},
      </>,
      <>
        {"    groupId = "}
        {STR('"ledger-writer-v3"')},
      </>,
      <>
        {"    concurrency = "}
        {STR('"6"')}
      </>,
      <>{")"}</>,
      <>
        {KW("public void")} {CALL("onSettlement")}(PaymentEvent event, Acknowledgment ack) {"{"}
      </>,
      <>
        {"    "}ledgerService.{CALL("recordIdempotent")}(event);
      </>,
      <>
        {"    "}ack.{CALL("acknowledge")}();
      </>,
      <>{"}"}</>,
    ],
  },
};

export function JavaPageSections() {
  const [concMode, setConcMode] = useState<ConcKey>("virtual");
  const [codeTab, setCodeTab] = useState<JavaTabKey>("spring");
  const [copied, setCopied] = useState(false);

  const m = CONC_MODES[concMode];
  const sample = JAVA_SAMPLES[codeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sample.raw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = sample.raw;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  return (
    <>
      <ServiceHeroSection hero={JAVA_HERO} />
      <ServiceStatsBar stats={JAVA_STATS} />

      {/* SECTION 02 — INTERACTIVE CONCURRENCY SWITCHER */}
      <section
        id="concurrency"
        className="border-b border-[#E5E5E2] bg-[#F9F9F8] py-16 lg:py-24"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(229,229,226,0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(229,229,226,0.55) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                  02 / Project Loom Concurrency
                </span>
                <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl">
                Virtual Threads vs. Classic Platform Threads.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
                Java 21 virtual threads deliver reactive-grade I/O scalability using simple,
                readable imperative code—eliminating thread-pool exhaustion under traffic spikes.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 gap-1 rounded-xl border border-[#E5E5E2] bg-white p-1"
              role="group"
              aria-label="Concurrency Model Switcher"
            >
              <button
                type="button"
                onClick={() => setConcMode("virtual")}
                className={`rounded-lg px-4 py-2 font-mono text-xs transition-colors ${
                  concMode === "virtual"
                    ? "bg-[#DC2626] font-semibold text-white"
                    : "font-medium text-[#52525B] hover:text-[#09090B]"
                }`}
              >
                Virtual Threads (Java 21+)
              </button>
              <button
                type="button"
                onClick={() => setConcMode("platform")}
                className={`rounded-lg px-4 py-2 font-mono text-xs transition-colors ${
                  concMode === "platform"
                    ? "bg-[#09090B] font-semibold text-white"
                    : "font-medium text-[#52525B] hover:text-[#09090B]"
                }`}
              >
                Classic Platform Threads
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E5E2] bg-white p-6 shadow-sm sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E2] pb-6">
              <div>
                <h3 className="text-2xl font-bold text-[#09090B]">{m.title}</h3>
                <p className="mt-1 max-w-2xl text-sm text-[#52525B]">{m.desc}</p>
              </div>
              <span className="rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-1 font-mono text-xs font-semibold text-[#DC2626]">
                {m.badge}
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 font-mono text-xs md:grid-cols-2">
              <div>
                <div className="mb-2 flex justify-between">
                  <span className="tracking-wider text-[#52525B] uppercase">Memory per Thread</span>
                  <span className="font-bold text-[#DC2626]">{m.mem}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E5E5E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#DC2626] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.memPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#52525B]">{m.memNote}</div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="tracking-wider text-[#52525B] uppercase">
                    Concurrent I/O Capacity
                  </span>
                  <span className="font-bold text-[#DC2626]">{m.io}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E5E5E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#DC2626] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.ioPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#52525B]">{m.ioNote}</div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="tracking-wider text-[#52525B] uppercase">
                    Context-Switch Overhead
                  </span>
                  <span className="font-bold text-[#09090B]">{m.ctx}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E5E5E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.ctxPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#52525B]">{m.ctxNote}</div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="tracking-wider text-[#52525B] uppercase">
                    Blocking I/O Resilience
                  </span>
                  <span className="font-bold text-[#09090B]">{m.res}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E5E5E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.resPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#52525B]">{m.resNote}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — ENTERPRISE JAVA STACK MATRIX + INTERACTIVE CODE CARD */}
      <section id="stack" className="border-b border-[#E5E5E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                03 / Enterprise Stack Matrix
              </span>
              <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl">
              Proven JVM foundations for mission-critical backends.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
              We match the right framework to your operational constraints—whether optimizing for
              developer ecosystem, serverless startup speed, or distributed event throughput.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Column 1 */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E5E5E2] border-t-4 border-t-[#DC2626] bg-[#F9F9F8] p-7 shadow-sm">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#DC2626] uppercase">
                    Core Enterprise
                  </span>
                  <span className="rounded-full bg-[#DC2626] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white uppercase">
                    Most Deployed
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#09090B]">
                  Spring Boot 3 &amp; Spring Cloud
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  The industry standard for banking, SaaS, and enterprise microservices with native
                  Virtual Threads, Spring Security 6, and Actuator observability.
                </p>

                <div className="mt-6 space-y-3 font-mono text-[11px]">
                  <div>
                    <div className="mb-1 flex justify-between text-[#52525B]">
                      <span>Ecosystem Depth</span>
                      <span className="font-semibold text-[#09090B]">99%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E5E5E2] bg-white">
                      <div className="h-full rounded-full bg-[#DC2626]" style={{ width: "99%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-[#52525B]">
                      <span>Throughput</span>
                      <span className="font-semibold text-[#09090B]">94%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E5E5E2] bg-white">
                      <div className="h-full rounded-full bg-[#09090B]" style={{ width: "94%" }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-7 flex justify-between border-t border-[#E5E5E2] pt-4 font-mono text-xs text-[#52525B]">
                <span>Use Case</span>
                <span className="font-semibold text-[#09090B]">APIs &amp; Microservices</span>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E5E5E2] bg-white p-7">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#52525B] uppercase">
                    Cloud-Native
                  </span>
                  <span className="rounded-full border border-[#E5E5E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] text-[#09090B]">
                    Sub-Second Boot
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#09090B]">Quarkus &amp; GraalVM Native</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  Kubernetes-first Java compiled ahead-of-time into tiny native binaries for
                  serverless Lambdas, scale-to-zero APIs, and dense pod packing.
                </p>

                <div className="mt-6 space-y-3 font-mono text-[11px]">
                  <div>
                    <div className="mb-1 flex justify-between text-[#52525B]">
                      <span>Startup Speed</span>
                      <span className="font-semibold text-[#DC2626]">98%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E5E5E2] bg-[#F9F9F8]">
                      <div className="h-full rounded-full bg-[#DC2626]" style={{ width: "98%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-[#52525B]">
                      <span>Memory Efficiency</span>
                      <span className="font-semibold text-[#09090B]">96%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E5E5E2] bg-[#F9F9F8]">
                      <div className="h-full rounded-full bg-[#09090B]" style={{ width: "96%" }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-7 flex justify-between border-t border-[#E5E5E2] pt-4 font-mono text-xs text-[#52525B]">
                <span>Use Case</span>
                <span className="font-semibold text-[#09090B]">Serverless &amp; K8s</span>
              </div>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E5E5E2] bg-white p-7">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#52525B] uppercase">
                    Distributed Events
                  </span>
                  <span className="rounded-full border border-[#E5E5E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] text-[#09090B]">
                    Exactly-Once
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#09090B]">
                  Apache Kafka &amp; Event Streaming
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  Fault-tolerant event backbones with Kafka Streams, Schema Registry
                  (Avro/Protobuf), Debezium CDC, and dead-letter recovery.
                </p>

                <div className="mt-6 space-y-3 font-mono text-[11px]">
                  <div>
                    <div className="mb-1 flex justify-between text-[#52525B]">
                      <span>Horizontal Scale</span>
                      <span className="font-semibold text-[#09090B]">99%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E5E5E2] bg-[#F9F9F8]">
                      <div className="h-full rounded-full bg-[#09090B]" style={{ width: "99%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-[#52525B]">
                      <span>Throughput</span>
                      <span className="font-semibold text-[#DC2626]">97%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E5E5E2] bg-[#F9F9F8]">
                      <div className="h-full rounded-full bg-[#DC2626]" style={{ width: "97%" }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-7 flex justify-between border-t border-[#E5E5E2] pt-4 font-mono text-xs text-[#52525B]">
                <span>Use Case</span>
                <span className="font-semibold text-[#09090B]">CDC &amp; Real-Time ETL</span>
              </div>
            </div>
          </div>

          {/* Interactive Java Code Card */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090B] shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-[#141416] px-4 py-3">
              <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Java Code Examples">
                {(Object.keys(JAVA_SAMPLES) as JavaTabKey[]).map((key) => {
                  const active = codeTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setCodeTab(key)}
                      className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition-colors ${
                        active
                          ? "bg-[#DC2626] font-semibold text-white"
                          : "font-medium text-zinc-400 hover:text-white"
                      }`}
                    >
                      {JAVA_SAMPLES[key].label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-md bg-zinc-800 px-3 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:bg-[#DC2626] hover:text-white"
              >
                {copied ? "Copied!" : "Copy Code"}
              </button>
            </div>

            <div className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
              <table className="w-full border-collapse">
                <tbody>
                  {sample.lines.map((line, index) => (
                    <tr key={index}>
                      <td className="w-8 pr-4 text-right text-zinc-600 select-none">
                        {index + 1}
                      </td>
                      <td className="whitespace-pre">{line}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 bg-[#0F0F11] px-5 py-3.5 font-mono text-[11px]">
              <span className="flex items-center gap-2 text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>{sample.status}</span>
              </span>
              <span className="font-semibold text-[#F87171]">{sample.throughput}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — MODERNIZATION & JVM TUNING */}
      <section id="modernize" className="border-b border-[#E5E5E2] bg-[#F9F9F8] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                04 / Modernization &amp; JVM Tuning
              </span>
              <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl">
              Upgrade legacy monoliths with zero downtime.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
              Keep business logic stable while eliminating security debt, GC pauses, and bloated
              cloud compute bills.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E5E5E2] bg-white md:grid-cols-2">
            <div className="border-b border-[#E5E5E2] p-7 transition-colors hover:bg-[#F9F9F8]/60 sm:p-9 md:border-r">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">01</span>
                <span className="rounded border border-red-200 bg-[#FEF2F2] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#DC2626] uppercase">
                  OpenRewrite
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#09090B]">
                Legacy Java 8/11 &rarr; 21 LTS Migration
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Incremental upgrades from Spring Boot 2 and Java 8/11 to Spring Boot 3 and Java 21
                LTS—adopting records, sealed classes, pattern matching, and Jakarta EE 10 cleanly.
              </p>
            </div>

            <div className="border-b border-[#E5E5E2] p-7 transition-colors hover:bg-[#F9F9F8]/60 sm:p-9">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">02</span>
                <span className="rounded border border-[#E5E5E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#52525B] uppercase">
                  Low Latency
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#09090B]">ZGC &amp; G1GC Latency Tuning</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Heap profiling with JFR/async-profiler, allocation hotspot elimination, and
                generational ZGC tuning to cut p99 garbage-collection pauses below 15ms.
              </p>
            </div>

            <div className="border-b border-[#E5E5E2] p-7 transition-colors hover:bg-[#F9F9F8]/60 sm:p-9 md:border-r md:border-b-0">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">03</span>
                <span className="rounded border border-[#E5E5E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#52525B] uppercase">
                  Contracts
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#09090B]">
                Distributed Microservices &amp; gRPC
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Decompose monolithic modules into cohesive bounded contexts connected via
                strongly-typed Protobuf/gRPC, Resilience4j circuit breakers, and outbox-pattern
                messaging.
              </p>
            </div>

            <div className="p-7 transition-colors hover:bg-[#F9F9F8]/60 sm:p-9">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">04</span>
                <span className="rounded border border-[#E5E5E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#52525B] uppercase">
                  Telemetry
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#09090B]">
                Micrometer &amp; OpenTelemetry Observability
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                End-to-end distributed traces, RED latency metrics, structured JSON logs, and
                automated Grafana/Prometheus alerting instrumented across every JVM service.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordionSection faq={JAVA_FAQ} variant="split" />
      <BottomCtaSection bottomCta={JAVA_BOTTOM_CTA} />
    </>
  );
}
