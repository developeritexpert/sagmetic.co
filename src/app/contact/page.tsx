import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact Sagmetic.co | Start a Project or Request a Callback",
  description:
    "Tell Sagmetic.co what you are building or request a callback from our software development team.",
};

const planningPrompts = [
  {
    number: "01",
    title: "The outcome",
    description: "What should be easier, faster, or possible when the work is done?",
  },
  {
    number: "02",
    title: "What exists today",
    description: "A current product, workflow, team, or technical constraint is useful context.",
  },
  {
    number: "03",
    title: "Your timing",
    description: "Share a deadline or milestone if one is already on the calendar.",
  },
];

type ContactPageProps = {
  searchParams: Promise<{ topic?: string | string[] }>;
};

async function QueryPrefilledContactForm({ searchParams }: ContactPageProps) {
  const { topic } = await searchParams;
  const selectedTopic = Array.isArray(topic) ? topic[0] : topic;

  return (
    <ContactForm
      initialFollowUpMethod={selectedTopic === "callback" ? "callback" : "email"}
      initialProjectType={selectedTopic === "ai" ? "AI or LLM-powered product" : ""}
    />
  );
}

function ContactFormFallback() {
  return (
    <div
      aria-label="Loading contact form"
      className="min-h-[560px] border border-[var(--border-light)] bg-white/[.94] p-[clamp(20px,3vw,34px)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
      role="status"
    >
      <p className="mb-2 font-mono text-[8px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
        Start a conversation
      </p>
      <p className="text-[12px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
        Preparing the contact form...
      </p>
    </div>
  );
}

export default function ContactPage(props: ContactPageProps) {
  return (
    <>
      <SiteHeader />
      <main>
        <section
          aria-labelledby="contact-heading"
          className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-[var(--surface-hero)] px-[max(6vw,calc((100vw-1160px)/2))] py-[clamp(42px,6.5vw,82px)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--grid-line-strong)_1px,transparent_1px)] bg-[length:8.333%_100%] opacity-70"
          />

          <div className="mx-auto grid max-w-[1160px] grid-cols-[.78fr_1.22fr] items-start gap-[clamp(32px,6vw,88px)] max-[900px]:grid-cols-1">
            <aside className="pt-5 max-[900px]:pt-0">
              <p className="mb-5 inline-flex items-center gap-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--text-label)] uppercase dark:text-[var(--text-light-muted)]">
                <span aria-hidden="true" className="h-2 w-2 bg-[var(--accent)]" />
                Contact Sagmetic.co
              </p>
              <h1
                className="mb-5 text-[clamp(44px,5.2vw,70px)] leading-[.96] font-semibold tracking-[-.06em] text-[var(--text-hero)] max-[900px]:max-w-[740px] max-[760px]:text-[clamp(40px,11vw,58px)] dark:text-[var(--text-light-hero)]"
                id="contact-heading"
              >
                Tell us what you&apos;re building<span className="text-[var(--accent)]">.</span>
              </h1>
              <p className="mb-8 max-w-[480px] text-[15px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-light-muted)]">
                Share the goal, the system, or the bottleneck. Start a project conversation or ask us to call you back.
              </p>

              <div className="mb-9 border-y border-[var(--border-light)] dark:border-[var(--border-dark)]">
                <a
                  className="group flex items-center justify-between gap-4 border-b border-[var(--border-light)] py-4 dark:border-[var(--border-dark)]"
                  href="mailto:ankushthakur472@gmail.com"
                >
                  <span className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center border border-[var(--border-light)] bg-white text-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
                      <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 20 20" fill="none">
                        <path d="M3 5.5h14v9H3zM3.5 6l6.5 5 6.5-5" stroke="currentColor" strokeWidth="1.3" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="font-mono text-[8px] font-semibold tracking-[.13em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                        Email
                      </span>
                      <span className="text-[12px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] dark:text-[var(--text-light)]">
                        ankushthakur472@gmail.com
                      </span>
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]">↗</span>
                </a>

                <a
                  className="group flex items-center justify-between gap-4 py-4"
                  href="tel:+919915941692"
                >
                  <span className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center border border-[var(--border-light)] bg-white text-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
                      <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 20 20" fill="none">
                        <path d="m6.1 3.5 2 3.2-1.3 1.4a11 11 0 0 0 5.1 5.1l1.4-1.3 3.2 2c.2.1.3.4.2.6l-.6 2c-.1.2-.3.4-.6.4C8.3 16.9 3.1 11.7 2.5 4.5c0-.3.1-.5.4-.6l2-.6c.4-.1.9 0 1.2.2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="font-mono text-[8px] font-semibold tracking-[.13em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                        Phone
                      </span>
                      <span className="text-[12px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] dark:text-[var(--text-light)]">
                        +91 9915941692
                      </span>
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]">↗</span>
                </a>
              </div>

              <div>
                <p className="mb-4 font-mono text-[9px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
                  A useful place to start
                </p>
                <ol className="m-0 list-none p-0">
                  {planningPrompts.map((prompt) => (
                    <li
                      className="grid grid-cols-[34px_1fr] gap-x-2 border-b border-[var(--border-light)] py-3 last:border-0 dark:border-[var(--border-dark)]"
                      key={prompt.number}
                    >
                      <span className="pt-0.5 font-mono text-[9px] font-semibold text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                        {prompt.number}
                      </span>
                      <span>
                        <strong className="block text-[11px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                          {prompt.title}
                        </strong>
                        <span className="mt-1 block max-w-[360px] text-[10px] leading-[1.5] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                          {prompt.description}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>

            <Suspense fallback={<ContactFormFallback />}>
              <QueryPrefilledContactForm searchParams={props.searchParams} />
            </Suspense>
          </div>
        </section>

        <section className="border-b border-[var(--border-light)] bg-white px-[max(6vw,calc((100vw-1160px)/2))] py-8 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
          <div className="mx-auto grid max-w-[1160px] grid-cols-3 gap-6 max-[760px]:grid-cols-1 max-[760px]:gap-4">
            <p className="m-0 text-[10px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
              <strong className="mb-1 block font-mono text-[8px] tracking-[.13em] text-[var(--text-label)] uppercase dark:text-[var(--text-light)]">
                No polished brief needed
              </strong>
              A rough problem statement is enough to begin the conversation.
            </p>
            <p className="m-0 text-[10px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
              <strong className="mb-1 block font-mono text-[8px] tracking-[.13em] text-[var(--text-label)] uppercase dark:text-[var(--text-light)]">
                Prefer a call?
              </strong>
              Choose callback above and include the best number and time to reach you.
            </p>
            <p className="m-0 text-[10px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
              <strong className="mb-1 block font-mono text-[8px] tracking-[.13em] text-[var(--text-label)] uppercase dark:text-[var(--text-light)]">
                Direct contact
              </strong>
              Email or call directly if you would rather not use the form.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
