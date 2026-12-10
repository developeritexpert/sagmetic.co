"use client";

import { useEffect, useRef, useState } from "react";
import { ProjectChat } from "@/components/contact/project-chat";

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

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
        className="group inline-flex min-h-14 items-center gap-3 rounded-full border border-white/15 bg-[#dc2e27] py-2 pl-4 pr-2 text-white shadow-[0_12px_34px_rgba(74,18,16,.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#b9231e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff938b]"
        onClick={() => setIsOpen((open) => !open)}
        ref={launcherRef}
        type="button"
      >
        <span className="text-left">
          <span className="block text-[11px] font-semibold leading-none">
            {isOpen ? "Close chat" : "Chat with us"}
          </span>
          {!isOpen && (
            <span className="mt-1 block font-mono text-[7px] tracking-[.08em] text-white/75 uppercase">
              Tell us what you’re building
            </span>
          )}
        </span>
        <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-white/15">
          {isOpen ? (
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none">
              <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
              <path d="M5 5.5h14v10H11l-5 3v-3H5v-10Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M8 9h8M8 12h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          )}
        </span>
      </button>
    </div>
  );
}
