import Link from "next/link";

const evaluation = {
  eyebrow: "CHOOSING A PARTNER",
  heading: "How to evaluate a software development services company",
  description:
    "Six questions that separate firms quickly. We have written the answer we would give to each, so you can hold us to the same standard as everyone else you are talking to.",
  questions: [
    {
      number: "01",
      question: "Who actually writes the code?",
      answer:
        "Ask whether the engineers in the pitch are the engineers on the project, and whether any work is subcontracted. Ours are in house across all 22 disciplines, which is the reason we can say no seams and mean it.",
    },
    {
      number: "02",
      question: "What happens to the code if we stop?",
      answer:
        "Source, infrastructure-as-code, CI configuration and documentation should transfer on request at any point, not at some milestone. If a framework or hosting arrangement makes leaving expensive, that is a commercial decision dressed as a technical one.",
    },
    {
      number: "03",
      question: "How is AI-written code reviewed?",
      answer:
        "Most firms now ship AI-assisted code, including us — the speed is real. The question is what gates it. Every pull request here has a human reviewer with authority to reject, and automated checks gate the merge without replacing that judgment.",
    },
    {
      number: "04",
      question: "What does a bad week look like?",
      answer:
        "A vendor who cannot describe one has not had enough projects. Ask how a missed estimate gets communicated, and how quickly. Two-week increments with a working build exist precisely so a slip is visible in fourteen days rather than at the end.",
    },
    {
      number: "05",
      question: "Is discovery credited against the build?",
      answer:
        "It should be, and it should produce a document you keep regardless. Discovery sold as a non-refundable gate on a larger contract is a sales mechanism.",
    },
    {
      number: "06",
      question: "Who owns the relationship day to day?",
      answer:
        "Routing every technical question through an account manager adds a day to each answer. Engagements here give you direct access to the engineering lead on your project.",
    },
  ],
  guideNotePrefix:
    "The full checklist — ownership, testing, security, AI use, and how to leave — is in our guide on",
  guideLinkLabel: "choosing a software development company",
  guideLinkHref: "/about",
};

export function ServicesEvaluationSection() {
  return (
    <section className="border-t border-[var(--border-light)] bg-[var(--surface-hero)]/45 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[0.85fr_1.15fr] items-start gap-14 max-[960px]:grid-cols-1 max-[960px]:gap-8 max-[560px]:w-[calc(100%-32px)]">
        <div className="lg:sticky lg:top-24">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            {evaluation.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {evaluation.heading}
          </h2>
          <p className="m-0 text-[13px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {evaluation.description}
          </p>

          <p className="mt-6 mb-0 text-[11.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            {evaluation.guideNotePrefix}{" "}
            <Link
              href={evaluation.guideLinkHref}
              className="text-[var(--text-primary)] underline decoration-[var(--border-light)] underline-offset-4 hover:text-[var(--accent)] dark:text-[var(--text-light)]"
            >
              {evaluation.guideLinkLabel}
            </Link>
            .
          </p>
        </div>

        <div className="divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)]">
          {evaluation.questions.map((item) => (
            <div
              key={item.number}
              className="grid grid-cols-[44px_1fr] gap-4 py-6 max-[560px]:grid-cols-1 max-[560px]:gap-2"
            >
              <span className="pt-0.5 font-mono text-[11px] font-semibold text-[var(--text-muted)]">
                {item.number}
              </span>
              <div>
                <h3 className="m-0 font-sans text-[15px] font-semibold tracking-[-.015em] text-[var(--text-primary)] dark:text-[var(--text-light)]">
                  {item.question}
                </h3>
                <p className="mt-2 mb-0 text-[12.5px] leading-[1.7] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
