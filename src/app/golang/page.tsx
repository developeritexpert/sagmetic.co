import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { GolangPageSections } from "@/features/backend-languages/golang-page-sections";

export const metadata: Metadata = {
  title: "Go (Golang) Systems & Cloud-Native Engineering | Sagmetic Infotech",
  description:
    "High-concurrency Go 1.24+ APIs, gRPC microservices, Kafka/NATS worker pools, sqlc + pgx persistence, and distroless Kubernetes deployments.",
};

export default function GolangPage() {
  return (
    <SitePageShell>
      <GolangPageSections />
    </SitePageShell>
  );
}
