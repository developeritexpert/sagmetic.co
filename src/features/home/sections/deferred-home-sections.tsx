"use client";

import dynamic from "next/dynamic";
import { ViewportDeferredSection, withSectionLoaded } from "@/components/viewport-deferred-section";

const BuildNeedsSection = dynamic<{ onLoaded: () => void }>(
  () => import("./build-needs-section").then(({ BuildNeedsSection }) => withSectionLoaded(BuildNeedsSection)),
  { ssr: false },
);
const DisciplinesSection = dynamic<{ onLoaded: () => void }>(
  () => import("./disciplines-section").then(({ DisciplinesSection }) => withSectionLoaded(DisciplinesSection)),
  { ssr: false },
);
const ArchitectureSection = dynamic<{ onLoaded: () => void }>(
  () => import("./architecture-section").then(({ ArchitectureSection }) => withSectionLoaded(ArchitectureSection)),
  { ssr: false },
);
const DeliverySection = dynamic<{ onLoaded: () => void }>(
  () => import("./delivery-section").then(({ DeliverySection }) => withSectionLoaded(DeliverySection)),
  { ssr: false },
);

export function DeferredHomeSections() {
  return (
    <>
      <ViewportDeferredSection Section={BuildNeedsSection} estimatedHeight={{ wide: 635, narrow: 1316 }} />
      <ViewportDeferredSection Section={DisciplinesSection} estimatedHeight={{ wide: 1868, narrow: 2174 }} />
      <ViewportDeferredSection id="architecture" Section={ArchitectureSection} estimatedHeight={{ wide: 1127, narrow: 970 }} />
      <ViewportDeferredSection id="delivery" Section={DeliverySection} estimatedHeight={{ wide: 857, narrow: 783 }} />
    </>
  );
}
