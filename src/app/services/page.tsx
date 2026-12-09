import type { Metadata } from "next";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { DeferredServicesSections } from "@/features/services/sections/deferred-services-sections";

export const metadata: Metadata = {
  title: "Software Development Services | DEV.co",
  description:
    "Discovery, design, build, QA, cloud and support — staffed in house, so nothing falls into the gap between vendors.",
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-white dark:bg-[var(--surface-dark)]">
        <DeferredServicesSections />
      </main>
      <SiteFooter />
    </>
  );
}
