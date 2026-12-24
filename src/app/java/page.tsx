import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { JavaPageSections } from "@/features/backend-languages/java-page-sections";

export const metadata: Metadata = {
  title: "Java & Spring Boot Development | Java 21 & Kafka | Sagmetic.co",
  description:
    "Enterprise Java 21 LTS and Spring Boot 3 engineering: Project Loom Virtual Threads, Quarkus + GraalVM Native, Apache Kafka streaming, and JVM modernization.",
};

export default function JavaPage() {
  return (
    <SitePageShell>
      <JavaPageSections />
    </SitePageShell>
  );
}
