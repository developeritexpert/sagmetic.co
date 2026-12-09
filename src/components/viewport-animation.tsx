"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type ViewportAnimationProps = {
  "aria-hidden"?: boolean | "true";
  children: ReactNode;
  className: string;
};

export function ViewportAnimation({
  "aria-hidden": ariaHidden,
  children,
  className,
}: ViewportAnimationProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      aria-hidden={ariaHidden}
      className={`viewport-animation ${className} ${isInView ? "is-in-view" : ""}`}
    >
      {children}
    </div>
  );
}
