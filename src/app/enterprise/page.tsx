import type { Metadata } from "next";
import { ServicePageView } from "@/app/services/_components/service-page-view";
import { enterprisePageData } from "@/app/services/enterprise-page-data";

export const metadata: Metadata = {
  title: enterprisePageData.metadata.title,
  description: enterprisePageData.metadata.description,
};

export default function EnterprisePage() {
  return <ServicePageView data={enterprisePageData} />;
}
