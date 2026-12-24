"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const projects = [
  {
    name: "Analytics workspace",
    category: "Product design · Data",
    summary:
      "Unified telemetry, cohort retention, and real-time KPI filtering designed for operations teams working across dense datasets.",
    image: "/projects/analytics.webp",
    imageAlt: "Analytics product interface",
    accent: "from-sky-500/20 via-indigo-500/10 to-transparent",
    pill: "border-sky-400/30 bg-sky-500/15 text-sky-300",
  },
  {
    name: "Property experience",
    category: "Web design · Real estate",
    summary:
      "High-conversion listing discovery, interactive valuation flows, and luxury editorial typography crafted for mobile and desktop.",
    image: "/projects/real-estate.webp",
    imageAlt: "Real estate website design",
    accent: "from-amber-500/20 via-orange-500/10 to-transparent",
    pill: "border-amber-400/30 bg-amber-500/15 text-amber-300",
  },
  {
    name: "Video collaboration",
    category: "Product design · Collaboration",
    summary:
      "Low-friction meeting rooms, live participant controls, and threaded side-notes engineered for distributed product teams.",
    image: "/projects/video-meet.webp",
    imageAlt: "Video collaboration product interface",
    accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
    pill: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
  },
];

const designPrinciples = [
  {
    title: "Clarity creates momentum.",
    description:
      "When the next step is easy to understand, people can focus on what they came to do instead of learning the interface.",
    marker: "A clear path",
  },
  {
    title: "Good feedback builds trust.",
    description:
      "Thoughtful states and useful responses make digital interactions feel dependable, from the first click to the last.",
    marker: "A confident choice",
  },
  {
    title: "Consistency makes a product familiar.",
    description:
      "A coherent visual language helps every page feel connected to the same product and the same promise.",
    marker: "A recognizable system",
  },
];

function CarouselArrow({
  direction,
  onClick,
}: {
  direction: "previous" | "next";
  onClick: () => void;
}) {
  return (
    <button
      aria-label={direction === "previous" ? "Previous slide" : "Next slide"}
      className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      onClick={onClick}
      type="button"
    >
      <svg
        aria-hidden="true"
        className={`h-4 w-4 ${direction === "previous" ? "rotate-180" : ""}`}
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d="M2.5 8h10m-4-4 4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export function ProjectCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const showSlide = (index: number) => {
    setActiveSlide((index + projects.length) % projects.length);
  };

  return (
    <section
      aria-labelledby="ux-projects-heading"
      className="relative overflow-hidden border-y border-slate-800 bg-[#0B0F17] py-20 text-white max-[760px]:py-14 max-[560px]:py-11"
      id="work"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 60% at 85% 15%, rgba(220, 38, 38, 0.18), transparent 65%), radial-gradient(circle at 15% 85%, rgba(56, 189, 248, 0.14), transparent 55%)",
        }}
      />
      <div className="relative mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="mb-10 flex items-end justify-between gap-6 max-[560px]:items-start max-[560px]:flex-col">
          <div>
            <p className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-red-400 uppercase">
              Selected work
            </p>
            <h2
              className="m-0 text-[clamp(32px,4vw,48px)] leading-[1.05] font-semibold tracking-[-.05em] text-white"
              id="ux-projects-heading"
            >
              Featured projects
            </h2>
          </div>
          <div className="flex items-center gap-5">
            <Link
              className="inline-flex items-center gap-2 pb-1 text-[11px] font-semibold text-slate-300 transition-colors hover:text-white"
              href="/portfolio"
            >
              Recent projects <span aria-hidden="true">↗</span>
            </Link>
            <div className="flex gap-2">
              <CarouselArrow
                direction="previous"
                onClick={() => showSlide(activeSlide - 1)}
              />
              <CarouselArrow
                direction="next"
                onClick={() => showSlide(activeSlide + 1)}
              />
            </div>
          </div>
        </div>

        <div aria-live="polite" className="overflow-hidden rounded-2xl border border-white/10 bg-[#121824] shadow-2xl">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(.22,.68,0,1)] motion-reduce:transition-none"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {projects.map((project, slideIndex) => (
              <div
                aria-hidden={activeSlide !== slideIndex}
                className="grid w-full shrink-0 grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12"
                key={project.name}
              >
                <div className={`relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br p-2 lg:col-span-7 ${project.accent}`}>
                  <div className="relative h-full w-full overflow-hidden rounded-lg">
                    <Image
                      alt={project.imageAlt}
                      className="object-cover"
                      fill
                      sizes="(max-width: 1024px) calc(100vw - 64px), 640px"
                      src={project.image}
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className={`inline-flex rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${project.pill}`}>
                        {project.category}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-500">
                        0{slideIndex + 1} / 0{projects.length}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-5">
                    <Link
                      href="/portfolio"
                      className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-red-400 transition-colors hover:text-white"
                    >
                      Inspect full case study <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 flex justify-center gap-2" aria-label="Project slides">
          {projects.map((project, index) => (
            <button
              aria-current={activeSlide === index ? "true" : undefined}
              aria-label={`Show ${project.name}`}
              className={`h-2 rounded-full transition-all ${activeSlide === index ? "w-7 bg-[var(--accent)]" : "w-2 bg-white/20 hover:bg-white/40"}`}
              key={project.name}
              onClick={() => showSlide(index)}
              type="button"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function DesignPrinciplesCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const active = designPrinciples[activeSlide];
  const showSlide = (index: number) => {
    setActiveSlide(
      (index + designPrinciples.length) % designPrinciples.length,
    );
  };

  return (
    <section
      aria-labelledby="ux-principles-heading"
      className="bg-white py-20 dark:bg-[var(--surface-dark)] max-[760px]:py-14 max-[560px]:py-11"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="mb-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              The difference is in the details
            </p>
            <h2
              className="m-0 text-[clamp(32px,4vw,48px)] leading-[1.05] font-semibold tracking-[-.05em] text-[var(--text-heading)] dark:text-[var(--text-light)]"
              id="ux-principles-heading"
            >
              Experiences people want to return to.
            </h2>
          </div>
          <div className="hidden shrink-0 gap-2 min-[561px]:flex">
            <CarouselArrow
              direction="previous"
              onClick={() => showSlide(activeSlide - 1)}
            />
            <CarouselArrow
              direction="next"
              onClick={() => showSlide(activeSlide + 1)}
            />
          </div>
        </div>
        <div
          aria-live="polite"
          className="relative min-h-[245px] overflow-hidden border border-[var(--border-light)] bg-[#faf9f7] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
        >
          <div
            className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:40px_40px]"
            aria-hidden="true"
          />
          <div className="relative grid min-h-[245px] grid-cols-[.7fr_1.3fr] items-center gap-10 p-10 max-[700px]:grid-cols-1 max-[700px]:gap-6 max-[560px]:p-6">
            <span className="inline-flex w-fit items-center gap-2 border border-[var(--border-light)] bg-white px-3 py-2 font-mono text-[8px] font-semibold tracking-[.12em] text-[var(--accent)] uppercase dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {active.marker}
            </span>
            <div key={active.title} className="ux-ui-slide-enter">
              <p className="mb-2 font-mono text-[8px] font-semibold tracking-[.12em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                0{activeSlide + 1} / 0{designPrinciples.length}
              </p>
              <h3 className="m-0 text-[clamp(25px,3vw,38px)] leading-[1.1] font-semibold tracking-[-.045em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                {active.title}
              </h3>
              <p className="mt-3 mb-0 max-w-[560px] text-[12px] leading-[1.75] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                {active.description}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <div className="flex gap-2">
            {designPrinciples.map((principle, index) => (
              <button
                aria-current={activeSlide === index ? "true" : undefined}
                aria-label={`Show design principle ${index + 1}`}
                className={`h-2 rounded-full transition-all ${activeSlide === index ? "w-6 bg-[var(--accent)]" : "w-2 bg-[var(--border-light)] hover:bg-[var(--accent)] dark:bg-[var(--border-dark)]"}`}
                key={principle.title}
                onClick={() => showSlide(index)}
                type="button"
              />
            ))}
          </div>
          <div className="flex gap-2 min-[561px]:hidden">
            <CarouselArrow
              direction="previous"
              onClick={() => showSlide(activeSlide - 1)}
            />
            <CarouselArrow
              direction="next"
              onClick={() => showSlide(activeSlide + 1)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
