import { CodeTypewriter } from "@/components/code-typewriter";

const showDontTell = {
  eyebrow: "Show, don't tell",
  heading: "Access is governed by role, and every action is audited.",
  description:
    "Authorization decisions live in explicit, testable policy code — never scattered across UI conditionals.",
  filename: "access.ts",
  codeLines: [
    "export async function authorizeAction(",
    "  actor: AuthenticatedUser,",
    "  resource: { orgId: string; ownerId: string },",
    "  action: 'invoice:approve' | 'record:export'",
    ") {",
    "  if (actor.orgId !== resource.orgId) {",
    "    return deny('cross_tenant_blocked');",
    "  }",
    "  const allowed = hasCapability(actor.roles, action);",
    "  await writeAuditLog({ actorId: actor.id, action, allowed });",
    "  return allowed ? allow(actor.id) : deny('missing_role');",
    "}",
  ],
  resultLabel: "Authorization Result",
  resultLines: [
    { key: "actor.orgId", value: "org_enterprise_04" },
    { key: "actor.role", value: "finance_approver" },
    { key: "action", value: "invoice:approve" },
    { key: "auditLog.id", value: "aud_98f2a1c4" },
    { key: "decision", value: "ALLOW (200 OK)", accent: true },
  ],
};

export function EnterpriseRbacShowcaseSection() {
  return (
    <section className="border-t border-[var(--border-light)] bg-[var(--surface-hero)] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[600px]">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>{showDontTell.eyebrow}</span>
          </div>
          <h2 className="mt-2.5 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {showDontTell.heading}
          </h2>
          <p className="mt-3 mb-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {showDontTell.description}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-[1.25fr_0.75fr] gap-5 max-[900px]:grid-cols-1">
          <div className="overflow-hidden rounded-xl border border-[#1e293b] bg-[#0f172a] text-[#d6deeb] shadow-sm">
            <div className="flex items-center justify-between border-b border-[#1e293b] px-4 py-3 font-mono text-[10.5px] text-[#8b96a8]">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#eab308]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
                </div>
                <span>{showDontTell.filename}</span>
              </div>
              <span className="text-[9.5px] tracking-[.1em] uppercase">TypeScript</span>
            </div>
            <pre className="m-0 overflow-x-auto p-5 font-mono text-[11.5px] leading-[1.75]">
              <CodeTypewriter text={showDontTell.codeLines.join("\n")} />
            </pre>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[var(--border-light)] bg-white p-6 shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <div>
              <div className="font-mono text-[9.5px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                {showDontTell.resultLabel}
              </div>
              <div className="mt-4 divide-y divide-[var(--border-light)] dark:divide-[var(--border-dark)]">
                {showDontTell.resultLines.map((line) => (
                  <div
                    key={line.key}
                    className="flex items-center justify-between gap-3 py-3 text-[11.5px] first:pt-0 last:pb-0"
                  >
                    <span className="font-mono text-[10.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                      {line.key}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        line.accent
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-[var(--text-primary)] dark:text-[var(--text-light)]"
                      }`}
                    >
                      {line.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
