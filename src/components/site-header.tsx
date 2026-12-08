"use client";

import { useState } from "react";
import { menuGroups, pageHref } from "@/lib/site-navigation";

type MenuName = keyof typeof menuGroups;

function ThemeButton() {
  const [dark, setDark] = useState(false);

  function toggleTheme() {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";
  }

  return (
    <button
      className="grid h-10 w-10 cursor-pointer place-items-center border border-[#d8dadd] bg-white text-[15px] text-[#666e70] hover:bg-[#f5f5f5] dark:border-[#394245] dark:bg-[#1a2225] dark:text-[#e1e6e5] dark:hover:bg-[#273236] max-[1050px]:h-9 max-[1050px]:w-9"
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
    >
      <span aria-hidden="true">{dark ? "☼" : "☾"}</span>
    </button>
  );
}

function MegaMenu({ name }: { name: MenuName }) {
  return (
    <div className="absolute left-0 top-full z-40 hidden w-screen border-b border-[#e5e7e6] bg-white/[.98] bg-[linear-gradient(to_right,rgba(24,30,32,.055)_1px,transparent_1px)] bg-[length:20%_100%] px-[max(6vw,calc((100vw-1160px)/2))] py-[34px] shadow-[0_16px_28px_rgba(21,25,27,.07)] group-hover/nav:block group-focus-within/nav:block dark:border-[#30393b] dark:bg-[#111719] dark:bg-none max-[760px]:fixed max-[760px]:top-[96px] max-[760px]:max-h-[calc(100vh-110px)] max-[760px]:overflow-y-auto max-[760px]:bg-white max-[760px]:px-[6vw] max-[760px]:py-6 dark:max-[760px]:bg-[#111719]">
      <div className="mx-auto grid max-w-[1160px] grid-cols-3 gap-8 max-[760px]:grid-cols-2 max-[760px]:gap-x-5 max-[760px]:gap-y-[26px]">
        {menuGroups[name].map((group) => (
          <div className="flex flex-col items-start gap-[9px]" key={group.heading}>
            <h2 className="mb-1.5 font-mono text-[9px] font-bold tracking-[.16em] text-[#777e80] uppercase dark:text-[#aab4b6]">
              {group.heading}
            </h2>
            {group.links.map((label) => (
              <a className="text-[11px] leading-[1.4] text-[#5e6568] hover:text-[#4c45f5] dark:text-[#adb6b7]" href={pageHref(label)} key={label}>
                {label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <a className="mx-auto mt-7 flex max-w-[1160px] items-center justify-between border-t border-[#e5e7e6] pt-4 text-[10px] text-[#737a7c] dark:border-[#30393b] dark:text-[#adb6b7]" href="/contact">
        <span>Bring us the problem, not the spec</span>
        <b className="font-semibold text-[#16191b] dark:text-white">Talk to an engineer <i className="ml-2 text-sm text-[#4c45f5] not-italic">↗</i></b>
      </a>
    </div>
  );
}

function MenuItem({ label }: { label: MenuName }) {
  return (
    <div className="group/nav relative flex h-full items-center">
      <a className="inline-flex items-center gap-[7px] whitespace-nowrap text-[12px] font-semibold text-[#24282a] hover:text-[#4c45f5] dark:text-[#f4f5f4] max-[1050px]:gap-1 max-[1050px]:text-[10px]" href={pageHref(label)}>
        {label}<span className="translate-y-[-2px] text-sm font-normal text-[#757b7d]" aria-hidden="true">⌄</span>
      </a>
      <MegaMenu name={label} />
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#dedfdf] bg-white/[.97] backdrop-blur dark:border-[#30393b] dark:bg-[#111719]/[.97]">
      <div className="mx-auto flex h-[60px] w-[min(1160px,calc(100%-48px))] items-center gap-[clamp(20px,3vw,44px)] max-[1050px]:w-[calc(100%-32px)] max-[1050px]:gap-5 max-[760px]:h-auto max-[760px]:min-h-[59px] max-[760px]:w-[calc(100%-28px)] max-[760px]:flex-wrap max-[760px]:gap-3 max-[760px]:py-[9px]">
        <a className="grid h-[38px] w-[38px] flex-none place-items-center rounded-[3px] bg-[#101214] font-mono text-xs font-bold tracking-[-.1em] text-white max-[760px]:h-[34px] max-[760px]:w-[34px]" href="/" aria-label="DEV.co home">&lt;/&gt;</a>
        <nav className="flex h-full flex-1 items-center justify-start gap-[21px] max-[1050px]:gap-[10px] max-[760px]:order-3 max-[760px]:min-h-7 max-[760px]:w-full max-[760px]:flex-none max-[760px]:justify-start max-[760px]:gap-[23px] max-[760px]:overflow-x-auto max-[760px]:scrollbar-none">
          <MenuItem label="Services" />
          <MenuItem label="AI Development" />
          <MenuItem label="Technologies" />
          <MenuItem label="Industries" />
          <a className="whitespace-nowrap text-xs font-semibold text-[#24282a] hover:text-[#4c45f5] dark:text-[#f4f5f4] max-[1050px]:text-[10px]" href={pageHref("Work")}>Work</a>
          <MenuItem label="About" />
          <a className="whitespace-nowrap text-xs font-semibold text-[#24282a] hover:text-[#4c45f5] dark:text-[#f4f5f4] max-[1050px]:text-[10px]" href={pageHref("Contact")}>Contact</a>
        </nav>
        <div className="ml-auto flex items-center gap-2 max-[760px]:ml-auto">
          <ThemeButton />
          <a className="inline-flex min-h-10 items-center justify-center border border-[#d8dadd] bg-white px-[17px] text-[10px] whitespace-nowrap text-[#33383a] hover:bg-[#f5f5f5] dark:border-[#394245] dark:bg-[#1a2225] dark:text-[#e1e6e5] dark:hover:bg-[#273236] max-[1050px]:min-h-9 max-[1050px]:px-[11px] max-[1050px]:text-[9px] max-[760px]:hidden" href="https://account.dev.co/p">Client login</a>
          <a className="inline-flex min-h-10 items-center justify-center gap-3 border border-[#4c45f5] bg-[#4c45f5] px-[18px] text-[10px] font-semibold whitespace-nowrap text-white hover:bg-[#3933de] max-[1050px]:min-h-9 max-[1050px]:px-[11px] max-[1050px]:text-[9px] max-[760px]:min-h-[34px]" href="/contact">Request a call</a>
        </div>
      </div>
    </header>
  );
}
