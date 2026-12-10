"use client";

import { useEffect, useRef, useState } from "react";

type StatCounterProps = {
  target: number;
  duration: number;
  startValue?: number;
  prefix?: string;
  suffix?: string;
  finalValue: string;
  className?: string;
};

export function StatCounter({
  target,
  duration,
  startValue = 0,
  prefix = "",
  suffix = "",
  finalValue,
  className,
}: StatCounterProps) {
  const counterRef = useRef<HTMLElement | null>(null);
  const [count, setCount] = useState(startValue);

  useEffect(() => {
    const counter = counterRef.current;
    if (!counter) return;

    let frameId: number | undefined;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      frameId = requestAnimationFrame(() => setCount(target));
      return () => {
        if (frameId !== undefined) cancelAnimationFrame(frameId);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();
        const startTime = performance.now();
        const updateCount = (time: number) => {
          const progress = Math.min((time - startTime) / duration, 1);
          const easedProgress = 1 - (1 - progress) ** 3;
          setCount(
            Math.round(startValue + (target - startValue) * easedProgress),
          );

          if (progress < 1) {
            frameId = requestAnimationFrame(updateCount);
          }
        };

        frameId = requestAnimationFrame(updateCount);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(counter);
    return () => {
      observer.disconnect();
      if (frameId !== undefined) cancelAnimationFrame(frameId);
    };
  }, [duration, startValue, target]);

  return (
    <strong
      ref={counterRef}
      aria-label={finalValue}
      className={
        className ??
        "mb-[25px] block whitespace-nowrap font-sans text-[clamp(36px,5.3vw,70px)] font-medium leading-[.95] tracking-[-.075em] max-[560px]:mb-[14px] max-[560px]:text-[46px]"
      }
    >
      <span aria-hidden="true">{prefix}{count}{suffix}</span>
    </strong>
  );
}
