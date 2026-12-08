import type { Metadata } from "next";
import { ServicePageView } from "@/app/services/_components/service-page-view";
import { mvpPageData } from "@/app/services/mvp-page-data";

export const metadata: Metadata = {
  title: mvpPageData.metadata.title,
  description: mvpPageData.metadata.description,
};

export default function MvpPage() {
  return <ServicePageView data={mvpPageData} />;
}
