import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { AzurePageSections } from "@/features/cloud-data/azure-page-sections";

export const metadata: Metadata = {
  title: "Microsoft Azure Cloud & Enterprise Engineering | Sagmetic Infotech",
  description:
    "Geo-paired Azure architectures, Bicep & Terraform Landing Zones, AKS, Container Apps, Azure Functions, Entra ID zero-trust security, and Azure AI Foundry.",
};

export default function AzurePage() {
  return (
    <SitePageShell>
      <AzurePageSections />
    </SitePageShell>
  );
}
