"use client";

import { useEffect, useRef, type ReactNode } from "react";

type TypewriterScopeProps = {
  children: ReactNode;
};

export function TypewriterScope({ children }: TypewriterScopeProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const animatedElements = new WeakSet<Element>();
    let scanTimeout: ReturnType<typeof setTimeout>;

    const isExcluded = (element: Element) =>
      element.closest(
        ".hero-typewriter, .stat-counter, [class*=\"marquee\"], [data-no-typewriter], [aria-hidden=\"true\"]",
      ) !== null ||
      element.querySelector(
        ".hero-typewriter, .hero-burn-text, .stat-counter, [class*=\"marquee\"], [data-no-typewriter]",
      ) !== null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const element = entry.target as HTMLElement;
          observer.unobserve(element);
          if (animatedElements.has(element) || isExcluded(element)) return;

          animatedElements.add(element);

          const textNodes = Array.from(element.childNodes).flatMap((node) => {
            const nodes: Text[] = [];
            const collectTextNodes = (child: Node) => {
              if (child.nodeType === Node.TEXT_NODE) {
                nodes.push(child as Text);
                return;
              }
              child.childNodes.forEach(collectTextNodes);
            };
            collectTextNodes(node);
            return nodes;
          });

          const originalTexts = textNodes.map((node) => node.data);
          const combinedText = originalTexts.join("");
          if (!combinedText.trim()) return;

          textNodes.forEach((node) => {
            node.data = "";
          });
          element.classList.add("is-typewriting");

          let characterIndex = 0;
          const typeNextCharacter = () => {
            if (!element.isConnected) return;

            characterIndex += 1;
            let remaining = characterIndex;

            textNodes.forEach((node, index) => {
              const original = originalTexts[index];
              const visibleLength = Math.max(0, Math.min(original.length, remaining));
              node.data = original.slice(0, visibleLength);
              remaining -= visibleLength;
            });

            if (characterIndex < combinedText.length) {
              const character = combinedText[characterIndex - 1];
              const delay = character === "." ? 90 : character === "," ? 45 : 12 + Math.random() * 8;
              setTimeout(typeNextCharacter, delay);
            } else {
              element.classList.remove("is-typewriting");
            }
          };

          setTimeout(typeNextCharacter, 180);
        });
      },
      { rootMargin: "120px 0px", threshold: 0.15 },
    );

    const scan = () => {
      scope
        .querySelectorAll<HTMLElement>(
          "main h1, main h2, main h3, main h4, main h5, main h6, main p, main li, main blockquote",
        )
        .forEach((element) => {
          if (animatedElements.has(element) || isExcluded(element)) return;
          observer.observe(element);
        });
    };

    scan();

    const mutationObserver = new MutationObserver(() => {
      clearTimeout(scanTimeout);
      scanTimeout = setTimeout(scan, 100);
    });
    mutationObserver.observe(scope, { childList: true, subtree: true });

    return () => {
      clearTimeout(scanTimeout);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div ref={scopeRef} className="typewriter-scope">
      {children}
    </div>
  );
}
