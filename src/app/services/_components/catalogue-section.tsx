import Image from "next/image";
import Link from "next/link";
import type { CatalogueCategory, ServicePageData } from "../service-page.types";
import { CatalogueIcon } from "./service-icons";

const dotColorClass: Record<NonNullable<CatalogueCategory["dotColor"]>, string> = {
  accent: "bg-[var(--accent)]",
  sky: "bg-sky-500",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
};

export function ServiceCatalogueSection({
  catalogue,
}: {
  catalogue: NonNullable<ServicePageData["catalogue"]>;
}) {
  return (
    <section
      id="catalogue"
      className="mx-auto w-[min(1160px,calc(100%-48px))] py-16 max-[560px]:w-[calc(100%-32px)] max-[560px]:py-12"
    >
      <div className="max-w-[600px]">
        <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
          {catalogue.eyebrow}
        </span>
        <h2 className="mt-2.5 mb-3 font-sans text-[clamp(28px,3.2vw,36px)] font-semibold leading-[1.12] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
          {catalogue.heading}
        </h2>
        <p className="m-0 text-[13.5px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
          {catalogue.description}
        </p>
      </div>

      <div className="mt-12 space-y-12">
        {catalogue.categories.map((category) => {
          const dotClass = dotColorClass[category.dotColor ?? "accent"];
          return (
            <div key={category.title}>
              <div className="mb-4">
                <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase dark:text-[var(--accent-soft)]">
                  <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} aria-hidden="true" />
                  <span>{category.title}</span>
                </div>
                <p className="mt-1 mb-0 text-[11.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {category.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-px overflow-hidden rounded-[6px] border border-[var(--border-light)] bg-[var(--border-light)] dark:border-[var(--border-dark)] dark:bg-[var(--border-dark)] max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
                {category.items.map((item) => (
                  <Link
                    className="group flex flex-col bg-white p-6 transition-colors hover:bg-[var(--surface-hover)] dark:bg-[var(--surface-raised-dark)] dark:hover:bg-[var(--surface-hover-dark)]"
                    href={item.href}
                    key={item.title}
                  >
                    <CatalogueIcon name={item.icon} />
                    <h3 className="mt-5 mb-2 font-sans text-[13.5px] font-semibold tracking-[-.015em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] dark:text-[var(--text-light)] dark:group-hover:text-[var(--accent-soft)]">
                      {item.title}
                    </h3>
                    <p className="m-0 text-[11.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                      {item.description}
                    </p>
                  </Link>
                ))}

                {category.fillerImage ? (
                  <div className="relative col-span-2 min-h-[160px] overflow-hidden bg-[var(--surface-hero)] dark:bg-[var(--surface-raised-dark)] max-[900px]:col-span-1 max-[560px]:hidden">
                    <Image
                      src={category.fillerImage.src}
                      alt={category.fillerImage.alt}
                      fill
                      className="object-cover object-center opacity-25 grayscale"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/30 to-white/75 dark:from-[var(--surface-raised-dark)]/80 dark:via-[var(--surface-raised-dark)]/40 dark:to-[var(--surface-raised-dark)]/80"
                      aria-hidden="true"
                    />
                  </div>
                ) : category.items.length % 3 === 1 ? (
                  <div
                    className="col-span-2 min-h-[160px] bg-white bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:32px_32px] dark:bg-[var(--surface-raised-dark)] max-[900px]:col-span-1 max-[560px]:hidden"
                    aria-hidden="true"
                  />
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
