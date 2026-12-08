import { TextGridSection } from "@/components/services/extra-sections";
import type { TextGridSectionData } from "@/components/services/service-page.types";

const data: TextGridSectionData = {
  eyebrow: "Billing",
  heading: "Buy your billing system. This one isn't close.",
  columns: 3,
  items: [
    {
      title: "The state machine is bigger than it looks",
      description:
        "Trials, grace periods, paused subscriptions, past-due states, and seat changes create dozens of transitions you should not hand-roll.",
    },
    {
      title: "Dunning is a product in itself",
      description:
        "Smart retry schedules, expiring card notices, and automated suspension emails recover revenue without engineering maintenance.",
    },
    {
      title: "Tax and revenue recognition are compliance work, not code",
      description:
        "VAT, state sales tax, and invoice compliance vary by jurisdiction. Let Stripe Tax and your ledger handle the rules.",
    },
    {
      title: "The rare case for building your own",
      description:
        "Only bespoke marketplace splits or regulated escrow flows justify custom ledgering — and even then, payments stay on proven rails.",
    },
    {
      title: "What we actually build",
      description:
        "Idempotent webhook processors, entitlement checks cached cleanly, self-serve customer portals, and automated invoice reconciliation.",
    },
    {
      title: "Chargebacks and failed-payment disputes need an owner",
      description:
        "Clear operational alerts and admin tooling let your team resolve payment holds without touching production databases.",
    },
  ],
};

export function SaasBillingSection() {
  return <TextGridSection data={data} />;
}
