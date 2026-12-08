import type { Metadata } from "next";
import { ServicePageView } from "@/app/services/_components/service-page-view";
import { saasPageData } from "@/app/services/saas-page-data";

export const metadata: Metadata = {
  title: saasPageData.metadata.title,
  description: saasPageData.metadata.description,
};

export default function SaasPage() {
  return <ServicePageView data={saasPageData} />;
}
