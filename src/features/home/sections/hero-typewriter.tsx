"use client";

import { useEffect, useState } from "react";

const HERO_PARAGRAPH =
  "Sagmetic Infotech is a global software development company building custom software, web and mobile applications, SaaS platforms, and AI-powered solutions. We help startups, growing businesses, and enterprises turn complex ideas into reliable digital products through thoughtful engineering, modern technologies, and end-to-end development expertise. Senior engineers, a fixed scope and price agreed before the first commit, and a codebase that belongs to you on day one.";

export function HeroTypewriter() {
  const [text, setText] = useState(HERO_PARAGRAPH);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let characterIndex = 0;
    let timeoutId: ReturnType<typeof setTimeout>;

    const writeNextCharacter = () => {
      characterIndex += 1;
      setText(HERO_PARAGRAPH.slice(0, characterIndex));

      if (characterIndex >= HERO_PARAGRAPH.length) {
        setIsTyping(false);
        return;
      }

      const character = HERO_PARAGRAPH[characterIndex - 1];
      const delay = character === "." ? 70 : character === "," ? 20 : 7 + Math.random() * 8;
      timeoutId = setTimeout(writeNextCharacter, delay);
    };

    timeoutId = setTimeout(() => {
      if (reduceMotion) {
        setText(HERO_PARAGRAPH);
        setIsTyping(false);
        return;
      }
      setText("");
      timeoutId = setTimeout(writeNextCharacter, 70);
    }, 0);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <p
      className="hero-typewriter relative m-0 max-w-[580px] text-[clamp(13px,1.1vw,15.5px)] leading-[1.52] tracking-[-.01em] max-[760px]:max-w-none max-[760px]:text-[13px] max-[760px]:leading-[1.55] dark:text-[var(--text-light-hero)]"
      aria-label={HERO_PARAGRAPH}
    >
      <span className="invisible block select-none" aria-hidden="true">
        {HERO_PARAGRAPH}
      </span>
      <span className="absolute inset-0" aria-hidden="true">
        {text}
        {isTyping && <span className="hero-typewriter-cursor" aria-hidden="true" />}
      </span>
    </p>
  );
}
