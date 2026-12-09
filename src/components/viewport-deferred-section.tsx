"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";

type ViewportDeferredSectionProps = {
  id?: string;
  Section: ComponentType<{ onLoaded: () => void }>;
  estimatedHeight: {
    wide: number;
    narrow: number;
  };
};

export function ViewportDeferredSection({
  id,
  Section,
  estimatedHeight,
}: ViewportDeferredSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const handleLoaded = useCallback(() => setIsLoaded(true), []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!("IntersectionObserver" in window)) {
      const fallbackTimer = setTimeout(() => setIsNearViewport(true), 0);
      return () => clearTimeout(fallbackTimer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const sectionStyle = {
    "--deferred-height-wide": `${estimatedHeight.wide}px`,
    "--deferred-height-narrow": `${estimatedHeight.narrow}px`,
  } as CSSProperties;

  return (
    <div
      className={`viewport-deferred-section ${isLoaded ? "is-loaded" : ""}`}
      id={id}
      ref={sectionRef}
      style={sectionStyle}
    >
      {isNearViewport ? <Section onLoaded={handleLoaded} /> : null}
    </div>
  );
}

export function withSectionLoaded(Section: ComponentType): ComponentType<{ onLoaded: () => void }> {
  return function LoadedSection({ onLoaded }) {
    useEffect(() => onLoaded(), [onLoaded]);
    return <Section />;
  };
}
