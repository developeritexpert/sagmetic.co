"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type ChatMessage = {
  id: number;
  sender: "assistant" | "user";
  text: string;
};

const emailAddress = "ankushthakur472@gmail.com";

export function ProjectChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      sender: "assistant",
      text: "Hi! I’m Sagmetic’s project assistant. Tell me what you’re working on and we’ll figure out how we can help.",
    },
  ]);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [emailOpened, setEmailOpened] = useState(false);
  const [followUpMethod, setFollowUpMethod] = useState("Email");
  const transcriptRef = useRef<HTMLDivElement>(null);
  const responseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    transcriptRef.current?.scrollTo({
      top: transcriptRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isTyping, showContactForm]);

  useEffect(
    () => () => {
      if (responseTimer.current) clearTimeout(responseTimer.current);
    },
    [],
  );

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || isTyping) return;

    const userMessageCount = messages.filter((message) => message.sender === "user").length + 1;
    const reply =
      userMessageCount === 1
        ? "Thanks for sharing that. What would a successful outcome look like for you?"
        : userMessageCount === 2
          ? "That’s helpful context. Is there anything about your users, timeline, or current setup that would help us understand the project?"
          : userMessageCount === 3
            ? "Thanks, I have a good starting picture. Leave your contact details below and our team can follow up."
            : "Got it. Add anything else that might help, or leave your details below whenever you’re ready.";

    setMessages((previous) => [
      ...previous,
      { id: previous.length, sender: "user", text },
    ]);
    setDraft("");
    setIsTyping(true);
    responseTimer.current = setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        { id: previous.length, sender: "assistant", text: reply },
      ]);
      if (userMessageCount >= 3) setShowContactForm(true);
      setIsTyping(false);
    }, 420);
  };

  const submitContactForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const followUpMethod = String(formData.get("followUpMethod") ?? "Email");
    const phone = String(formData.get("phone") ?? "").trim();
    const additionalDetails = String(formData.get("additionalDetails") ?? "").trim();
    const conversation = messages
      .map((message) => `${message.sender === "user" ? "You" : "Project assistant"}: ${message.text}`)
      .join("\n\n");
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || "Not provided"}`,
      `Preferred follow-up: ${followUpMethod}${phone ? ` (${phone})` : ""}`,
      "",
      "Conversation:",
      conversation,
      additionalDetails ? `\n\nAdditional details:\n${additionalDetails}` : "",
    ].join("\n");
    const subject = `Project enquiry from ${name}`;

    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setEmailOpened(true);
  };

  return (
    <section
      aria-label="Project enquiry chat"
      className="flex max-h-[calc(100dvh-5rem)] w-full flex-col overflow-hidden border border-[#dde2e2] bg-white shadow-[0_24px_70px_rgba(15,23,42,.18)]"
    >
      <header className="relative shrink-0 overflow-hidden border-b border-[#e7eaea] bg-[#f8f9f9] px-5 py-5 sm:px-7">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-20 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(220,46,39,.10),transparent_68%)]" />
        <div className="relative flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#edcfcd] bg-white text-[#dc2e27] shadow-sm">
              <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none">
                <path d="M8.2 10.2a3.8 3.8 0 0 1 7.6 0v2.6a3.8 3.8 0 0 1-7.6 0v-2.6Z" stroke="currentColor" strokeWidth="1.5" />
                <path d="M6.8 11.1H6a2 2 0 0 0-2 2v.8a2 2 0 0 0 2 2h1.3v-4.8Zm10.4 0h.8a2 2 0 0 1 2 2v.8a2 2 0 0 1-2 2h-1.3v-4.8ZM8 16.8c1.2 1.1 2.5 1.7 4 1.7h1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>
              <span className="block font-mono text-[8px] font-semibold tracking-[.16em] text-[#b92a25] uppercase">
                Sagmetic · Project assistant
              </span>
              <span className="mt-1 block text-[15px] font-semibold tracking-[-.02em] text-[#192023]">
                Let’s talk about your idea
              </span>
            </span>
          </div>
          <span className="hidden items-center gap-2 rounded-full border border-[#dde2e2] bg-white px-3 py-1.5 font-mono text-[8px] tracking-[.08em] text-[#697477] uppercase sm:inline-flex">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#78d5a5] motion-safe:animate-pulse" />
            Here to help
          </span>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6" ref={transcriptRef}>
        <div aria-label="Conversation" aria-live="polite" className="flex flex-col gap-3" role="log">
          {messages.map((message) => (
            <div
              className={`chat-message-enter flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              key={message.id}
            >
              <p
                className={`m-0 max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[11px] leading-[1.65] sm:max-w-[80%] ${
                  message.sender === "user"
                    ? "rounded-br-sm bg-[#dc2e27] text-white"
                    : "rounded-bl-sm border border-[#e1e5e5] bg-[#f4f6f6] text-[#344044]"
                }`}
              >
                {message.text}
              </p>
            </div>
          ))}
          {isTyping && (
            <div aria-label="Assistant is responding" className="flex justify-start" role="status">
              <span className="inline-flex items-center gap-1 rounded-2xl rounded-bl-sm border border-[#e1e5e5] bg-[#f4f6f6] px-4 py-3">
                <span className="chat-typing-dot" />
                <span className="chat-typing-dot" />
                <span className="chat-typing-dot" />
                <span className="sr-only">Assistant is responding</span>
              </span>
            </div>
          )}
        </div>

        {showContactForm && (
          <form
            aria-label="Contact details"
            className="chat-message-enter mt-4 space-y-3 rounded-xl border border-[#e1e5e5] bg-[#f8f9f9] p-3"
            onSubmit={submitContactForm}
          >
            <div>
              <h3 className="m-0 text-[11px] font-semibold text-[#192023]">Where can we reach you?</h3>
              <p className="mb-0 mt-1 text-[9px] leading-[1.5] text-[#697477]">
                Your chat will be included so you don’t have to repeat yourself.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="text-[9px] font-medium text-[#4b575a]" htmlFor="chat-contact-name">
                Name
                <input
                  autoComplete="name"
                  className="mt-1 h-10 w-full rounded-lg border border-[#d8dddd] bg-white px-3 text-[10px] text-[#192023] outline-none placeholder:text-[#98a1a3] focus:border-[#dc675f]"
                  id="chat-contact-name"
                  name="name"
                  placeholder="Your name"
                  required
                />
              </label>
              <label className="text-[9px] font-medium text-[#4b575a]" htmlFor="chat-contact-email">
                Email
                <input
                  autoComplete="email"
                  className="mt-1 h-10 w-full rounded-lg border border-[#d8dddd] bg-white px-3 text-[10px] text-[#192023] outline-none placeholder:text-[#98a1a3] focus:border-[#dc675f]"
                  id="chat-contact-email"
                  name="email"
                  placeholder="you@company.com"
                  required
                  type="email"
                />
              </label>
              <label className="col-span-2 text-[9px] font-medium text-[#4b575a]" htmlFor="chat-contact-company">
                Company <span className="text-[#859092]">(optional)</span>
                <input
                  autoComplete="organization"
                  className="mt-1 h-10 w-full rounded-lg border border-[#d8dddd] bg-white px-3 text-[10px] text-[#192023] outline-none placeholder:text-[#98a1a3] focus:border-[#dc675f]"
                  id="chat-contact-company"
                  name="company"
                  placeholder="Company or organization"
                />
              </label>
              <label className="text-[9px] font-medium text-[#4b575a]" htmlFor="chat-follow-up">
                Follow up by
                <select
                  className="mt-1 h-10 w-full rounded-lg border border-[#d8dddd] bg-white px-2 text-[10px] text-[#192023] outline-none focus:border-[#dc675f]"
                  id="chat-follow-up"
                  name="followUpMethod"
                  onChange={(event) => setFollowUpMethod(event.currentTarget.value)}
                  value={followUpMethod}
                >
                  <option>Email</option>
                  <option>Phone</option>
                </select>
              </label>
              <label className="text-[9px] font-medium text-[#4b575a]" htmlFor="chat-contact-phone">
                Phone <span className="text-[#859092]">(if calling)</span>
                <input
                  autoComplete="tel"
                  className="mt-1 h-10 w-full rounded-lg border border-[#d8dddd] bg-white px-3 text-[10px] text-[#192023] outline-none placeholder:text-[#98a1a3] focus:border-[#dc675f]"
                  id="chat-contact-phone"
                  name="phone"
                  placeholder="+1 555 123 4567"
                  required={followUpMethod === "Phone"}
                  type="tel"
                />
              </label>
              <label className="col-span-2 text-[9px] font-medium text-[#4b575a]" htmlFor="chat-additional-details">
                Anything else to add? <span className="text-[#859092]">(optional)</span>
                <textarea
                  className="mt-1 min-h-16 w-full resize-y rounded-lg border border-[#d8dddd] bg-white px-3 py-2 text-[10px] leading-[1.5] text-[#192023] outline-none placeholder:text-[#98a1a3] focus:border-[#dc675f]"
                  id="chat-additional-details"
                  maxLength={1000}
                  name="additionalDetails"
                  placeholder="Add any final details for our team..."
                />
              </label>
            </div>
            {emailOpened && (
              <p className="m-0 text-[9px] leading-[1.5] text-[#697477]" role="status">
                Your email app should open with the chat and your details. Send that email to complete your enquiry.
              </p>
            )}
            <button
              className="inline-flex min-h-10 w-full items-center justify-between rounded-lg bg-[#dc2e27] px-3 text-[9px] font-semibold text-white transition-colors hover:bg-[#ed493f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff938b]"
              type="submit"
            >
              Continue in email
              <span aria-hidden="true">↗</span>
            </button>
            <p className="m-0 text-[8px] leading-[1.45] text-[#859092]">
              No message is sent automatically. This opens a prepared email to {emailAddress}.
            </p>
          </form>
        )}
      </div>

      <form className="flex shrink-0 items-center gap-2 border-t border-[#e1e5e5] bg-[#f8f9f9] px-4 py-3 sm:px-6" onSubmit={sendMessage}>
        <label className="sr-only" htmlFor="project-chat-message">Write a message</label>
        <input
          autoComplete="off"
          className="h-11 min-w-0 flex-1 rounded-full border border-[#d8dddd] bg-white px-4 text-[10px] text-[#192023] outline-none transition-colors placeholder:text-[#98a1a3] focus:border-[#dc675f]"
          disabled={isTyping}
          id="project-chat-message"
          maxLength={1200}
          onChange={(event) => setDraft(event.currentTarget.value)}
          placeholder="Write a message..."
          value={draft}
        />
        <button
          aria-label="Send message"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#dc2e27] text-white transition-colors hover:bg-[#ed493f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff938b] disabled:opacity-50"
          disabled={!draft.trim() || isTyping}
          type="submit"
        >
          <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 20 20" fill="none">
            <path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>
    </section>
  );
}
