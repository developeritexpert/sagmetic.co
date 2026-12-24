import { ArchitectureSection } from "./architecture-section";
import { BuildNeedsSection } from "./build-needs-section";
import { DeliverySection } from "./delivery-section";
import { DisciplinesSection } from "./disciplines-section";
import { ExpandedHomeSections } from "./expanded-home-sections";

export function DeferredHomeSections() {
  return (
    <>
      <BuildNeedsSection />
      <DisciplinesSection />
      <div id="architecture"><ArchitectureSection /></div>
      <div id="delivery"><DeliverySection /></div>
      <ExpandedHomeSections />
    </>
  );
}
