import { GridCardsSection } from "@/components/services/extra-sections";
import type { GridCardsSectionData } from "@/components/services/service-page.types";

const data: GridCardsSectionData = {
  eyebrow: "Usage metering",
  heading: "Metering is harder than the pricing page implies",
  description:
    "Counting API calls, seats, or compute minutes sounds simple until an invoice is disputed or a webhook arrives out of order.",
  columns: 4,
  fillerVariant: "code",
  items: [
    {
      title: "Events get lost or double-counted",
      description:
        "Every usage event needs an idempotency key and durable ingestion queue so retries never inflate a customer's monthly bill.",
    },
    {
      title: "Aggregation windows need a real definition",
      description:
        "Billing periods, UTC cutoffs, and timezone boundaries determine which cycle an event lands in when a customer upgrades mid-month.",
    },
    {
      title: "Proration is where the edge cases live",
      description:
        "Mid-cycle seat additions, plan downgrades, and annual-to-monthly switches require explicit rules tested against Stripe invoice previews.",
    },
    {
      title: "Backfill and correction have to be first-class",
      description:
        "Bugs and customer credits happen. Your ledger needs append-only adjustment entries rather than mutating historical usage rows.",
    },
    {
      title: "Metered numbers have to match invoiced numbers, always",
      description:
        "The usage chart inside your app and the PDF invoice emailed to finance must read from the exact same reconciled aggregation.",
    },
    {
      title: "Free tiers and included allowances complicate the math",
      description:
        "Soft limits, hard caps, overage alerts, and trial extensions need clear state transitions so users are never surprised.",
    },
  ],
};

export function SaasUsageMeteringSection() {
  return <GridCardsSection data={data} />;
}
