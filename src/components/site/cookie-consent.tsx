"use client";

import { useSyncExternalStore } from "react";

const consentStorageKey = "sagmetic-cookie-consent";
const consentChangeEvent = "sagmetic-cookie-consent-change";

function subscribeToConsent(onChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === consentStorageKey || event.key === null) onChange();
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(consentChangeEvent, onChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(consentChangeEvent, onChange);
  };
}

function getConsentSnapshot() {
  return window.localStorage.getItem(consentStorageKey) === null;
}

function getServerConsentSnapshot() {
  return false;
}

export function CookieConsent() {
  const isVisible = useSyncExternalStore(
    subscribeToConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );

  const saveConsent = (choice: "accepted" | "denied") => {
    window.localStorage.setItem(consentStorageKey, choice);
    window.dispatchEvent(new Event(consentChangeEvent));
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-[100] w-[min(680px,calc(100vw-2rem))] -translate-x-1/2 max-[1200px]:bottom-24">
      <section
        aria-label="Cookie notice"
        className="flex items-center justify-between gap-5 rounded-lg border border-[#dedede] bg-white px-4 py-3 text-[#202124] shadow-[0_8px_24px_rgba(15,23,42,.16)] max-[640px]:flex-col max-[640px]:items-stretch max-[640px]:gap-3"
        role="region"
      >
        <p className="m-0 text-[12px] leading-[1.5]">
          We use cookies to understand how this site is used and to improve it.
        </p>
        <div className="flex shrink-0 items-center justify-end gap-2">
          <button
            className="min-h-9 rounded-md border border-[#d6d6d6] bg-white px-4 text-[11px] font-medium text-[#202124] transition-colors hover:bg-[#f5f5f5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dc2e27]"
            onClick={() => saveConsent("denied")}
            type="button"
          >
            Decline
          </button>
          <button
            className="min-h-9 rounded-md bg-[var(--accent)] px-4 text-[11px] font-semibold text-white transition-colors hover:bg-[var(--accent-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5048f5]"
            onClick={() => saveConsent("accepted")}
            type="button"
          >
            Accept
          </button>
        </div>
      </section>
    </div>
  );
}
