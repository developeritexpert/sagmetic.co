import type { Metadata } from "next";
import localFont from "next/font/local";
import { ChatbotWidget } from "@/components/contact/chatbot-widget";
import { CookieConsent } from "@/components/site/cookie-consent";
import { SmokeCursor } from "@/components/site/smoke-cursor";
import { TypewriterScope } from "@/components/typewriter-scope";
import "./globals.css";

const grotesk = localFont({
  src: "../../public/fonts/schibsted-grotesk.woff2",
  variable: "--font-schibsted-grotesk",
  display: "swap",
  weight: "100 900",
});

const plexMono = localFont({
  src: [
    { path: "../../public/fonts/ibm-plex-mono.woff2", weight: "400" },
    { path: "../../public/fonts/ibm-plex-mono-medium.woff2", weight: "500" },
    { path: "../../public/fonts/ibm-plex-mono-semibold.woff2", weight: "600" },
  ],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Software Development Company & Agency | Sagmetic.co",
  description:
    "Sagmetic.co is a US-based software development company. Senior engineers, fixed scope, and code you own.",
  icons: {
    icon: "https://Sagmetic.com/v2/public/website_frontend/images/sagmetic.svg",
    shortcut:
      "https://Sagmetic.com/v2/public/website_frontend/images/sagmetic.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className={`${grotesk.variable} ${plexMono.variable}`} lang="en">
      <body className="m-0 bg-white font-sans antialiased dark:bg-[var(--surface-dark)]">
        {children}
        <ChatbotWidget />
        <CookieConsent />
        {/* <SmokeCursor /> */}
      </body>
    </html>
  );
}
