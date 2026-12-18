"use client";

import Image from "next/image";
import { useState } from "react";

const LAYERS = [
  {
    id: "01",
    title: "Edge & API Gateway",
    tag: "Ingress & Security",
    image: "/technology-architecture/layer-01-edge-gateway.webp",
    zClass: "z-40",
    delay: "0s",
  },
  {
    id: "02",
    title: "Domain & Event Core",
    tag: "Async Event Mesh",
    image: "/technology-architecture/layer-02-domain-core.webp",
    zClass: "z-30",
    delay: "0.35s",
  },
  {
    id: "03",
    title: "Data & Multi-Tenancy",
    tag: "Tenant Isolation",
    image: "/technology-architecture/layer-03-data-tenancy.webp",
    zClass: "z-20",
    delay: "0.7s",
  },
  {
    id: "04",
    title: "Cloud & Observability",
    tag: "IaC & Monitoring",
    image: "/technology-architecture/layer-04-cloud-observability.webp",
    zClass: "z-10",
    delay: "1.05s",
  },
];

export function BlueprintLayers() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="relative w-full max-w-[560px] justify-self-end max-[1000px]:justify-self-center">
      <div
        className="relative overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[var(--surface-hero)] shadow-[0_14px_36px_-18px_rgba(17,23,25,0.12)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        {/* Subtle Warm Editorial Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-light)] bg-white/80 px-5 py-3 backdrop-blur-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
          <div className="font-mono text-[10px] font-semibold tracking-[.12em] text-[var(--text-primary)] uppercase dark:text-[var(--text-light)]">
            System Blueprint Layers
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-light)] bg-white px-2.5 py-0.5 font-mono text-[9.5px] font-medium text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-muted-light)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Zero Lock-In
          </span>
        </div>

        {/* Stacked 4-Layer Isometric PNG Rows */}
        <div className="relative px-5 py-3">
          {LAYERS.map((layer, index) => {
            const isHighlighted = hovered === index;
            return (
              <div
                key={layer.id}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                className={`relative grid grid-cols-[124px_1fr_134px] items-center gap-2 transition-opacity duration-200 max-[600px]:grid-cols-1 max-[600px]:gap-2 max-[600px]:py-2 ${
                  hovered !== null && !isHighlighted ? "opacity-60" : "opacity-100"
                }`}
              >
                {/* Left Number + Title */}
                <div className="flex items-start gap-2">
                  <span className="font-mono text-[10px] font-bold text-[var(--accent)]">
                    {layer.id}
                  </span>
                  <span className="font-sans text-[12px] font-semibold leading-[1.3] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {layer.title}
                  </span>
                </div>

                {/* Center Stacked Isometric PNG Plate */}
                <div
                  className={`relative -my-5 flex h-[136px] items-center justify-center overflow-visible transition-transform duration-300 max-[600px]:my-0 max-[600px]:h-[120px] ${
                    layer.zClass
                  } ${isHighlighted ? "scale-[1.06]" : ""}`}
                >
                  <Image
                    src={layer.image}
                    alt={layer.title}
                    fill
                    sizes="(max-width: 600px) 100vw, 260px"
                    style={{ animationDelay: layer.delay }}
                    className="animate-float-slow scale-[1.18] object-contain mix-blend-multiply dark:mix-blend-normal"
                    priority={index < 2}
                  />
                </div>

                {/* Right Clean Tag */}
                <div className="flex flex-col items-start pl-2 max-[600px]:pl-0">
                  <span className="rounded-md border border-[var(--border-light)] bg-white/95 px-2 py-0.5 font-sans text-[10px] font-semibold text-[var(--text-primary)] shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
                    {layer.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
