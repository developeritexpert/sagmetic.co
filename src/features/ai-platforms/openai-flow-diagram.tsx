export type FlowStageId = "sources" | "gpt4o" | "latency" | "eval" | "output";
export type NodeTone = "blue" | "red" | "amber" | "violet" | "emerald";

const IDLE_CLASSES: Record<NodeTone, string> = {
  blue: "border-blue-500 bg-blue-50/75 text-blue-700 hover:bg-blue-100/80 dark:bg-blue-950/40 dark:text-blue-300",
  red: "border-[var(--accent)] bg-[#fff1f1] text-[var(--accent)] hover:bg-[#ffe4e4] dark:bg-[var(--accent)]/15",
  amber: "border-amber-500 bg-amber-50/75 text-amber-700 hover:bg-amber-100/80 dark:bg-amber-950/40 dark:text-amber-300",
  violet: "border-violet-500 bg-violet-50/75 text-violet-700 hover:bg-violet-100/80 dark:bg-violet-950/40 dark:text-violet-300",
  emerald: "border-emerald-500 bg-emerald-50/75 text-emerald-700 hover:bg-emerald-100/80 dark:bg-emerald-950/40 dark:text-emerald-300",
};

const ACTIVE_CLASSES: Record<NodeTone, string> = {
  blue: "border-blue-600 bg-blue-600 text-white shadow-md",
  red: "border-[var(--accent)] bg-[var(--accent)] text-white shadow-md",
  amber: "border-amber-500 bg-amber-500 text-white shadow-md",
  violet: "border-violet-600 bg-violet-600 text-white shadow-md",
  emerald: "border-emerald-600 bg-emerald-600 text-white shadow-md",
};

function MinimalNode({
  id,
  label,
  tone,
  active,
  onSelect,
}: {
  id: FlowStageId;
  label: string;
  tone: NodeTone;
  active: boolean;
  onSelect: (id: FlowStageId) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className={`relative z-10 flex h-10 w-full cursor-pointer items-center justify-center rounded-lg border-[1.5px] px-3 text-center font-sans text-[12px] font-semibold transition-all ${
        active ? ACTIVE_CLASSES[tone] : IDLE_CLASSES[tone]
      }`}
    >
      {label}
    </button>
  );
}

export function OpenAiFlowDiagram({
  activeId,
  onSelect,
}: {
  activeId: FlowStageId;
  onSelect: (id: FlowStageId) => void;
}) {
  return (
    <div className="flex h-full min-h-[280px] w-full items-center justify-center rounded-xl bg-white p-6 dark:bg-[var(--surface-dark)]">
      {/* Pixel-locked 520x240 diagram container on desktop */}
      <div className="relative h-[240px] w-full max-w-[520px] max-[600px]:h-auto">
        <svg
          aria-hidden="true"
          viewBox="0 0 520 240"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full max-[600px]:hidden"
          fill="none"
        >
          <defs>
            <marker
              id="flowArrow"
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path d="M0 0.5L5.5 3L0 5.5z" fill="#dc2626" />
            </marker>
          </defs>

          <path d="M152 120 H168" stroke="#dc2626" strokeWidth="1.4" />
          <path d="M168 20 V220" stroke="#dc2626" strokeWidth="1.4" />
          <path d="M168 20 H182" stroke="#dc2626" strokeWidth="1.4" markerEnd="url(#flowArrow)" />
          <path d="M168 120 H182" stroke="#dc2626" strokeWidth="1.4" markerEnd="url(#flowArrow)" />
          <path d="M168 220 H182" stroke="#dc2626" strokeWidth="1.4" markerEnd="url(#flowArrow)" />

          <path d="M260 40 V98" stroke="#dc2626" strokeWidth="1.4" markerEnd="url(#flowArrow)" />
          <path d="M260 140 V198" stroke="#dc2626" strokeWidth="1.4" markerEnd="url(#flowArrow)" />

          <path d="M336 20 H352 V220 H336" stroke="#dc2626" strokeWidth="1.4" />
          <path d="M336 120 H352" stroke="#dc2626" strokeWidth="1.4" />
          <path d="M352 120 H366" stroke="#dc2626" strokeWidth="1.4" markerEnd="url(#flowArrow)" />
        </svg>

        {/* 3-Column Node Grid matching 520x240 */}
        <div className="relative z-10 grid h-full w-full grid-cols-3 items-center gap-8 max-[600px]:grid-cols-1 max-[600px]:gap-3">
          <MinimalNode
            id="sources"
            label="Data Sources"
            tone="blue"
            active={activeId === "sources"}
            onSelect={onSelect}
          />

          <div className="flex h-full flex-col justify-between max-[600px]:gap-3">
            <MinimalNode
              id="gpt4o"
              label="GPT-4o"
              tone="red"
              active={activeId === "gpt4o"}
              onSelect={onSelect}
            />
            <MinimalNode
              id="latency"
              label="Latency"
              tone="amber"
              active={activeId === "latency"}
              onSelect={onSelect}
            />
            <MinimalNode
              id="eval"
              label="Eval Guard"
              tone="violet"
              active={activeId === "eval"}
              onSelect={onSelect}
            />
          </div>

          <MinimalNode
            id="output"
            label="Verified Output"
            tone="emerald"
            active={activeId === "output"}
            onSelect={onSelect}
          />
        </div>
      </div>
    </div>
  );
}
