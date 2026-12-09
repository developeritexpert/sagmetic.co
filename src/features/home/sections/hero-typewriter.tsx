"use client";

import { useEffect, useState } from "react";

const HERO_PARAGRAPH =
  "Sagmetic.co is a US software development company that builds custom software, web and mobile applications, SaaS platforms, and AI systems for businesses that have outgrown the tools they can buy. Senior US engineers, a fixed scope and price agreed before the first commit, and a codebase that belongs to you on day one.";

export function HeroTypewriter() {
  const [text, setText] = useState(HERO_PARAGRAPH);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setText(HERO_PARAGRAPH);
      setIsTyping(false);
      return;
    }

    let characterIndex = 0;
    let timeoutId: ReturnType<typeof setTimeout>;
    setText("");

    const writeNextCharacter = () => {
      characterIndex += 1;
      setText(HERO_PARAGRAPH.slice(0, characterIndex));

      if (characterIndex >= HERO_PARAGRAPH.length) {
        setIsTyping(false);
        return;
      }

      const character = HERO_PARAGRAPH[characterIndex - 1];
      const delay = character === "." ? 110 : character === "," ? 55 : 18 + Math.random() * 12;
      timeoutId = setTimeout(writeNextCharacter, delay);
    };

    timeoutId = setTimeout(writeNextCharacter, 320);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <p
      className="hero-typewriter m-0 max-w-[552px] text-[clamp(16px,1.517vw,20.49px)] leading-[1.4] tracking-[-.012em] max-[760px]:max-w-none max-[760px]:text-sm max-[760px]:leading-[1.6] dark:text-[var(--text-light-hero)]"
      aria-label={HERO_PARAGRAPH}
    >
      <span aria-hidden="true">{text}</span>
      {isTyping && <span className="hero-typewriter-cursor" aria-hidden="true" />}
    </p>
  );
}
