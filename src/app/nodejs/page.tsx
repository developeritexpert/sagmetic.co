import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { NodeJsPageSections } from "@/features/backend-languages/nodejs-page-sections";

export const metadata: Metadata = {
  title: "Node.js 22 LTS & Distributed Systems Engineering | Sagmetic Infotech",
  description:
    "High-concurrency Node.js 22 LTS backends, Fastify & NestJS microservices, Worker Threads, BullMQ/Kafka event pipelines, and Kubernetes observability.",
};

export default function NodeJsPage() {
  return (
    <SitePageShell>
      <NodeJsPageSections />
    </SitePageShell>
  );
}
