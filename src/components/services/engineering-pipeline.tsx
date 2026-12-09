import type { PipelineStep } from "./service-page.types";
import { ViewportAnimation } from "@/components/viewport-animation";

type StepTone = NonNullable<PipelineStep["tone"]>;

const topBorderHexByTone: Record<StepTone, string> = {
  default: "var(--border-light)",
  teal: "#0f766e",
  amber: "#b45309",
  emerald: "#15803d",
  accent: "var(--accent)",
};

const pulseHexByTone: Record<StepTone, string> = {
  default: "var(--text-muted)",
  teal: "#0f766e",
  amber: "#b45309",
  emerald: "#15803d",
  accent: "var(--accent)",
};

function PipelineConnector({ index, tone }: { index: number; tone: StepTone }) {
  return (
    <div
      className="relative flex h-[10px] w-[20px] shrink-0 items-center max-[960px]:w-[16px]"
      aria-hidden="true"
    >
      <svg
        width="20"
        height="10"
        viewBox="0 0 20 10"
        fill="none"
        className="block h-[10px] w-full"
      >
        <line
          x1="0"
          y1="5"
          x2="14"
          y2="5"
          stroke="currentColor"
          strokeWidth="1"
          className="text-[var(--border-light)] dark:text-[var(--border-dark)]"
        />
        <polygon
          points="14,2.2 19.2,5 14,7.8"
          fill="currentColor"
          className="text-[var(--text-muted)] opacity-50 dark:text-[var(--text-muted-light)]"
        />
      </svg>
      <span
        className="animate-pipeline-pulse absolute top-[4px] left-0 h-[2px] w-[6px] rounded-full"
        style={{
          backgroundColor: pulseHexByTone[tone],
          animationDelay: `${index * 0.3}s`,
        }}
      />
    </div>
  );
}

export function EngineeringPipeline({ steps }: { steps: PipelineStep[] }) {
  return (
    <ViewportAnimation className="mt-9 flex flex-wrap items-center gap-y-3">
      {steps.map((step, index) => {
        const tone: StepTone = step.tone ?? "default";
        const boxClass = step.highlighted
          ? "border-x border-b border-[var(--accent)] border-t-2 bg-[var(--accent)]/8 font-semibold text-[var(--accent)] dark:bg-[var(--accent)]/15 dark:text-[var(--accent-soft)]"
          : "border-x border-b border-[var(--border-light)] border-t-2 bg-white text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]";

        return (
          <div
            className="flex min-w-0 flex-1 items-center last:flex-none max-[960px]:flex-none"
            key={step.label}
          >
            <div
              className={`flex min-h-[48px] flex-1 items-center justify-center whitespace-nowrap rounded-[4px] px-3.5 py-2.5 font-mono text-[11px] max-[960px]:flex-none ${boxClass}`}
              style={{ borderTopColor: topBorderHexByTone[tone] }}
            >
              {step.label}
            </div>
            {index < steps.length - 1 ? <PipelineConnector index={index} tone={tone} /> : null}
          </div>
        );
      })}
    </ViewportAnimation>
  );
}
