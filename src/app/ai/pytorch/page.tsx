import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { PyTorchPageSections } from "@/features/ai-ml/pytorch-page-sections";

export const metadata: Metadata = {
  title: "PyTorch 2.x & Deep Learning Engineering | Sagmetic Infotech",
  description:
    "Distributed FSDP2 training clusters, custom Triton & CUDA C++ kernels, LLM/VLM fine-tuning, and ExecuTorch/vLLM inference pipelines.",
};

export default function PyTorchPage() {
  return (
    <SitePageShell>
      <PyTorchPageSections />
    </SitePageShell>
  );
}
