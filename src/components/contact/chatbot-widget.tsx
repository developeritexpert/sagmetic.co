"use client";

import { useEffect, useRef, useState } from "react";
import { ProjectChat } from "@/components/contact/project-chat";

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) return;

    const launcher = launcherRef.current;
    let nextPulse: ReturnType<typeof setTimeout>;
    let pulseEnd: ReturnType<typeof setTimeout> | undefined;

    const schedulePulse = () => {
      nextPulse = setTimeout(() => {
        launcher?.classList.add("chat-launcher-vibrate");
        pulseEnd = setTimeout(() => {
          launcher?.classList.remove("chat-launcher-vibrate");
          schedulePulse();
        }, 650);
      }, 2000 + Math.random() * 3000);
    };

    schedulePulse();
    return () => {
      clearTimeout(nextPulse);
      if (pulseEnd) clearTimeout(pulseEnd);
      launcher?.classList.remove("chat-launcher-vibrate");
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    panelRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="fixed right-5 bottom-5 z-[90] flex flex-col items-end gap-3 max-[560px]:right-3 max-[560px]:bottom-3">
      <div
        aria-label="Project enquiry chat"
        className={`${isOpen ? "chat-panel-enter" : "hidden"} w-[min(400px,calc(100vw-2.5rem))] max-h-[calc(100dvh-5rem)]`}
        hidden={!isOpen}
        id="site-chatbot-panel"
        ref={panelRef}
        role="dialog"
      >
        <ProjectChat />
      </div>
      <button
        aria-controls="site-chatbot-panel"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close project chat" : "Chat with us"}
        className="group inline-flex min-h-14 items-center gap-3 rounded-full border border-[#e2e5e5] bg-white py-2 pl-4 pr-2 text-[#192023] shadow-[0_12px_34px_rgba(15,23,42,.16)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#cfd4d4] hover:shadow-[0_16px_38px_rgba(15,23,42,.20)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dc2e27]"
        onClick={() => setIsOpen((open) => !open)}
        ref={launcherRef}
        type="button"
      >
        <span className="text-left">
          <span className="block text-[11px] font-semibold leading-none">
            {isOpen ? "Close chat" : "Chat with us"}
          </span>
          {!isOpen && (
            <span className="mt-1 block font-mono text-[7px] tracking-[.08em] text-[#697477] uppercase">
              Tell us what you’re building
            </span>
          )}
        </span>
        <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-[#dc2e27] text-white">
          {isOpen ? (
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none">
              <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
              <path d="M8.2 10.2a3.8 3.8 0 0 1 7.6 0v2.6a3.8 3.8 0 0 1-7.6 0v-2.6Z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M6.8 11.1H6a2 2 0 0 0-2 2v.8a2 2 0 0 0 2 2h1.3v-4.8Zm10.4 0h.8a2 2 0 0 1 2 2v.8a2 2 0 0 1-2 2h-1.3v-4.8ZM8 16.8c1.2 1.1 2.5 1.7 4 1.7h1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
      </button>
    </div>
  );
}
