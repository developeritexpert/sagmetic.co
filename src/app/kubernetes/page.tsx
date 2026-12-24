import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { KubernetesPageSections } from "@/features/cloud-data/kubernetes-page-sections";

export const metadata: Metadata = {
  title: "Kubernetes & GitOps Infrastructure Engineering | Sagmetic Infotech",
  description:
    "Production EKS, GKE, and AKS Kubernetes clusters with Karpenter, KEDA autoscaling, Argo CD GitOps, Cilium Service Mesh, and OpenTelemetry.",
};

export default function KubernetesPage() {
  return (
    <SitePageShell>
      <KubernetesPageSections />
    </SitePageShell>
  );
}
