import type { Metadata } from "next";
import { ServicePageView } from "@/app/services/_components/service-page-view";
import { mobilePageData } from "@/app/services/mobile-page-data";

export const metadata: Metadata = {
  title: mobilePageData.metadata.title,
  description: mobilePageData.metadata.description,
};

export default function MobilePage() {
  return <ServicePageView data={mobilePageData} />;
}
