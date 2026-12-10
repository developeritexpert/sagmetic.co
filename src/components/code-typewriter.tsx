"use client";

import { useEffect, useRef, useState } from "react";

type CodeTypewriterProps = {
  text: string;
};

export function CodeTypewriter({ text }: CodeTypewriterProps) {
  const codeRef = useRef<HTMLElement | null>(null);
  const [displayedText, setDisplayedText] = useState(text);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const code = codeRef.current;
    if (!code || !text || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let hasStarted = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const startTyping = () => {
      if (hasStarted) return;
      hasStarted = true;
      setDisplayedText("");
      setIsTyping(true);

      let characterIndex = 0;
      const typeNextCharacter = () => {
        if (!code.isConnected) return;

        characterIndex += 1;
        setDisplayedText(text.slice(0, characterIndex));

        if (characterIndex === text.length) {
          setIsTyping(false);
          return;
        }

        const character = text[characterIndex - 1];
        const delay =
          character === "\n" ? 45 : ".,;".includes(character) ? 55 : 8 + Math.random() * 5;
        timeoutId = setTimeout(typeNextCharacter, delay);
      };

      timeoutId = setTimeout(typeNextCharacter, 150);
    };

    if (!("IntersectionObserver" in window)) {
      startTyping();
      return () => clearTimeout(timeoutId);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        startTyping();
      },
      { rootMargin: "100px 0px", threshold: 0.1 },
    );

    observer.observe(code);
    return () => {
      observer.disconnect();
      clearTimeout(timeoutId);
    };
  }, [text]);

  return (
    <code ref={codeRef} aria-label={text}>
      <span aria-hidden="true">{displayedText}</span>
      {isTyping && <span className="hero-typewriter-cursor" aria-hidden="true" />}
    </code>
  );
}
