"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
  imageSrc: string;
}

const testimonials: TestimonialItem[] = [
  {
    quote:
      "Killer front-end design, great responsiveness to my specific requests on the project. The engineering lead understood our workflow immediately—couldn't ask for more.",
    author: "Manny Arce",
    role: "Managing Partner",
    company: "Florida Personal Injury Attorney",
    metric: "6 wks to v1",
    imageSrc: "/test/ai-human-2.webp",
  },
  {
    quote:
      "Seriously, the speed, quality, and fixed-scope clarity of Sagmetic's team is hands-down the best we have ever dealt with. We will be coming back again and again.",
    author: "Marnie Woodson",
    role: "VP of Operations",
    company: "NGU Sports Lighting",
    metric: "3.4x faster ops",
    imageSrc: "/test/ai-human-1.webp",
  },
  {
    quote:
      "I really appreciate how quickly the dev team responds and ships reviewed PRs into our repo. Communication matters greatly to us and they are always on.",
    author: "Douglas Massi",
    role: "Director of Engineering",
    company: "United Final Expense Services",
    metric: "99.98% uptime",
    imageSrc: "/test/ai-human-3.jpeg",
  },
  {
    quote:
      "They replaced our brittle 14-tab operations spreadsheet with a fast multi-user portal and QuickBooks sync in five weeks—zero manual re-entry since launch.",
    author: "Rachel Lin",
    role: "COO",
    company: "Northstar Logistics",
    metric: "12 hrs/wk saved",
    imageSrc: "/test/ai-human-1.webp",
  },
  {
    quote:
      "Having senior engineers who actually scoped the database schema and wrote the core APIs made all the difference. Everything deployed cleanly to our AWS account.",
    author: "David Kowalski",
    role: "VP of Product",
    company: "Veritas Health Systems",
    metric: "SOC 2 & HIPAA",
    imageSrc: "/test/ai-human-2.webp",
  },
  {
    quote:
      "Our AI document pipeline went from an unreliable prototype to 99%+ schema accuracy gated by automated evals in CI. Best technical partner we have worked with.",
    author: "Priya Nair",
    role: "Head of Data",
    company: "Meridian Capital Ops",
    metric: "99% accuracy",
    imageSrc: "/test/ai-human-3.jpeg",
  },
];

export function HomeTestimonialsShowcase() {
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setSpotlightIdx((prev) => (prev + 1) % testimonials.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () =>
    setSpotlightIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const handleNext = () =>
    setSpotlightIdx((prev) => (prev + 1) % testimonials.length);

  const spotlightCard = testimonials[spotlightIdx] ?? testimonials[0];

  return (
    <section
      className="border-t border-[var(--border-dark)] bg-[#0B0F12] py-16 text-white lg:py-24"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="mb-2 font-mono text-[10.5px] font-semibold uppercase tracking-widest text-[#ff8a84]">
              CLIENT TESTIMONIALS
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Trusted by engineering and operations leaders.
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            {testimonials.map((t, idx) => (
              <button
                key={t.author}
                type="button"
                aria-label={`Show testimonial from ${t.author}`}
                onClick={() => setSpotlightIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  spotlightIdx === idx ? "w-6 bg-[var(--accent)]" : "w-2 bg-zinc-700 hover:bg-zinc-500"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Spotlight Card with Left & Right Controls */}
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={handlePrev}
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-[#111719] text-base font-bold text-zinc-200 transition-colors hover:border-[var(--accent)] hover:text-white sm:inline-flex"
          >
            &larr;
          </button>

          <div className="relative flex-1 overflow-hidden rounded-3xl border border-zinc-800 bg-[#111719] p-7 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[var(--accent)]/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[var(--accent)]/10 blur-3xl"
            />

            <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <span className="inline-flex rounded-full border border-[#ff8a84]/30 bg-[#DC2E27]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#ff8a84]">
                  {spotlightCard.metric}
                </span>
                <p className="mt-4 text-xl leading-relaxed font-semibold text-white sm:text-2xl">
                  &ldquo;{spotlightCard.quote}&rdquo;
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-zinc-800 bg-[#09090B] px-5 py-4">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border border-zinc-700">
                  <Image
                    src={spotlightCard.imageSrc}
                    alt={spotlightCard.author}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{spotlightCard.author}</div>
                  <div className="font-mono text-[11px] text-zinc-400">
                    {spotlightCard.role}
                  </div>
                  <div className="font-mono text-[10px] text-[#ff8a84]">
                    {spotlightCard.company}
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Prev / Next */}
            <div className="relative z-10 mt-6 flex items-center justify-end gap-2 sm:hidden">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={handlePrev}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-[#09090B] text-sm font-bold text-zinc-200"
              >
                &larr;
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={handleNext}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-[#09090B] text-sm font-bold text-zinc-200"
              >
                &rarr;
              </button>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={handleNext}
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-[#111719] text-base font-bold text-zinc-200 transition-colors hover:border-[var(--accent)] hover:text-white sm:inline-flex"
          >
            &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
