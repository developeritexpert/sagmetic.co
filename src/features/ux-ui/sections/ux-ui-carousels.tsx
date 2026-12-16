"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const projects = [
  {
    name: "Analytics workspace",
    category: "Product design · Data",
    image: "/projects/analytics.webp",
    imageAlt: "Analytics product interface",
    color: "bg-[#f0f2f4]",
  },
  {
    name: "Property experience",
    category: "Web design · Real estate",
    image: "/projects/real-estate.webp",
    imageAlt: "Real estate website design",
    color: "bg-[#f5efe8]",
  },
  {
    name: "Video collaboration",
    category: "Product design · Collaboration",
    image: "/projects/video-meet.webp",
    imageAlt: "Video collaboration product interface",
    color: "bg-[#eaf0ef]",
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
      className="grid h-10 w-10 place-items-center border border-[var(--border-light)] bg-white text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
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
  const slides = projects.map((_, index) => [
    ...projects.slice(index),
    ...projects.slice(0, index),
  ]);
  const showSlide = (index: number) => {
    setActiveSlide((index + slides.length) % slides.length);
  };

  return (
    <section
      aria-labelledby="ux-projects-heading"
      className="border-y border-[var(--border-light)] bg-[#f7f7f5] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[760px]:py-14 max-[560px]:py-11"
      id="work"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="mb-8 flex items-end justify-between gap-6 max-[560px]:items-start max-[560px]:flex-col">
          <div>
            <p className="mb-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              Selected work
            </p>
            <h2
              className="m-0 text-[clamp(32px,4vw,48px)] leading-[1.05] font-semibold tracking-[-.05em] text-[var(--text-heading)] dark:text-[var(--text-light)]"
              id="ux-projects-heading"
            >
              Featured projects
            </h2>
          </div>
          <div className="flex items-center gap-5">
            <Link
              className="inline-flex items-center gap-2 pb-1 text-[10px] font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] dark:text-[var(--text-light)]"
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

        <div aria-live="polite" className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(.22,.68,0,1)] motion-reduce:transition-none"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {slides.map((slide, slideIndex) => (
              <div
                aria-hidden={activeSlide !== slideIndex}
                className="grid w-full shrink-0 grid-cols-3 gap-5 max-[760px]:grid-cols-1"
                key={slideIndex}
              >
                {slide.map((project, itemIndex) => (
                  <article className="group min-w-0" key={`${slideIndex}-${project.name}`}>
                    <div className={`relative aspect-[1.18] overflow-hidden ${project.color}`}>
                      <Image
                        alt={project.imageAlt}
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                        fill
                        sizes="(max-width: 760px) calc(100vw - 32px), 360px"
                        src={project.image}
                      />
                      <span className="absolute top-3 left-3 grid h-8 w-8 place-items-center border border-white/60 bg-white/80 font-mono text-[8px] text-[#303638] backdrop-blur-sm">
                        0{itemIndex + 1}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-3 pt-4">
                      <div>
                        <h3 className="m-0 text-[14px] font-semibold tracking-[-.025em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                          {project.name}
                        </h3>
                        <p className="mt-1 mb-0 font-mono text-[8px] tracking-[.08em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                          {project.category}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="grid h-8 w-8 shrink-0 place-items-center border border-[var(--border-light)] text-[var(--text-primary)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white dark:border-[var(--border-dark)] dark:text-[var(--text-light)]"
                      >
                        ↗
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2" aria-label="Project slides">
          {slides.map((_, index) => (
            <button
              aria-current={activeSlide === index ? "true" : undefined}
              aria-label={`Show project slide ${index + 1}`}
              className={`h-2 rounded-full transition-all ${activeSlide === index ? "w-6 bg-[var(--accent)]" : "w-2 bg-[var(--border-light)] hover:bg-[var(--accent)] dark:bg-[var(--border-dark)]"}`}
              key={index}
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
