import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { TensorFlowPageSections } from "@/features/ai-ml/tensorflow-page-sections";

export const metadata: Metadata = {
  title: "TensorFlow 2.x, Keras 3 & LiteRT Engineering | Sagmetic Infotech",
  description:
    "End-to-end TensorFlow, Keras 3, TFX MLOps, TF Serving with XLA, INT8 LiteRT mobile binaries, and WebGPU browser inference.",
};

export default function TensorFlowPage() {
  return (
    <SitePageShell>
      <TensorFlowPageSections />
    </SitePageShell>
  );
}
