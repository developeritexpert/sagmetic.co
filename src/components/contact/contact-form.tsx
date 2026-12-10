"use client";

import { useState, type FormEvent } from "react";

type FollowUpMethod = "email" | "callback";

type SubmitStatus = "idle" | "sending" | "success" | "error";

type ContactFormProps = {
  initialFollowUpMethod?: FollowUpMethod;
  initialProjectType?: string;
};

// Web3Forms access keys are meant to be used in client-side code.
const WEB3FORMS_ACCESS_KEY = "9fb03f5b-df46-4de7-9b2a-9a2898bb604f";

const inputClass =
  "mt-1.5 min-h-11 w-full border border-[var(--border-light)] bg-white px-3 text-[12px] text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark-button)] dark:text-[var(--text-light)] dark:placeholder:text-[var(--text-muted-light)]";

const labelClass =
  "block text-[10px] font-semibold text-[var(--text-label)] dark:text-[var(--text-light)]";

export function ContactForm({
  initialFollowUpMethod = "email",
  initialProjectType = "",
}: ContactFormProps) {
  const [followUpMethod, setFollowUpMethod] = useState<FollowUpMethod>(initialFollowUpMethod);
  const [projectType, setProjectType] = useState(initialProjectType);
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    // Keep a reference: event.currentTarget is null after an await.
    const form = event.currentTarget;
    const formData = new FormData(form);
    const fullName = `${formData.get("firstName") ?? ""} ${formData.get("lastName") ?? ""}`.trim();

    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", `New project enquiry from ${fullName}`);
    formData.append("name", fullName);
    formData.set("followUpMethod", followUpMethod);

    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (!data.success) {
        console.error("Web3Forms error:", data.message);
        setStatus("error");
        return;
      }

      form.reset();
      setProjectType(initialProjectType);
      setStatus("success");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus("error");
    }
  };

  const setFollowUp = (method: FollowUpMethod) => {
    setFollowUpMethod(method);
    setStatus("idle");
  };

  return (
    <div
      className="border border-[var(--border-light)] bg-white/[.94] p-[clamp(20px,3vw,34px)] shadow-[0_16px_38px_rgba(21,25,27,.06)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
      id="contact-form"
    >
      <div className="mb-6 flex items-start justify-between gap-5 border-b border-[var(--border-light)] pb-5 dark:border-[var(--border-dark)]">
        <div>
          <p className="mb-2 font-mono text-[8px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            Start a conversation
          </p>
          <h2 className="m-0 text-[23px] leading-[1.15] font-semibold tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Tell us about your project
          </h2>
          <p className="mb-0 mt-2 text-[10px] leading-[1.5] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            Share a few details, or request a callback instead.
          </p>
        </div>
        <span aria-hidden="true" className="hidden border border-[var(--border-light)] px-2 py-1 font-mono text-[8px] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)] sm:block">
          02 MIN
        </span>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        {/* Spam honeypot: real visitors never see or tick this */}
        <input
          aria-hidden="true"
          autoComplete="off"
          className="hidden"
          name="botcheck"
          tabIndex={-1}
          type="checkbox"
        />

        <fieldset className="m-0 border-0 p-0">
          <legend className={`${labelClass} mb-2`}>How should we follow up?</legend>
          <div className="grid grid-cols-2 gap-2">
            {([
              ["email", "Email me", "Reply to my inbox"],
              ["callback", "Call me back", "I would prefer a conversation"],
            ] as const).map(([method, title, description]) => {
              const selected = followUpMethod === method;
              return (
                <label
                  className={`flex min-h-[58px] cursor-pointer items-start gap-2.5 border p-3 transition-colors ${
                    selected
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]/45 dark:bg-[var(--accent-strong)]/15"
                      : "border-[var(--border-light)] hover:border-[var(--border-dark)] dark:border-[var(--border-dark)] dark:hover:border-[var(--text-muted-light)]"
                  }`}
                  key={method}
                >
                  <input
                    checked={selected}
                    className="sr-only"
                    name="followUpMethod"
                    onChange={() => setFollowUp(method)}
                    type="radio"
                    value={method}
                  />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border ${
                      selected
                        ? "border-[var(--accent)]"
                        : "border-[var(--border-light)] dark:border-[var(--border-dark)]"
                    }`}
                  >
                    {selected && <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />}
                  </span>
                  <span>
                    <span className="block text-[10px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                      {title}
                    </span>
                    <span className="mt-1 block text-[9px] leading-[1.35] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                      {description}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="m-0 border-0 p-0">
          {/*  */}
          <div className="grid mt-2 grid-cols-2 gap-3">
            <label className={labelClass} htmlFor="first-name">
              First name
              <input
                autoComplete="given-name"
                className={inputClass}
                id="first-name"
                name="firstName"
                placeholder="Jane"
                required
              />
            </label>
            <label className={labelClass} htmlFor="last-name">
              Last name
              <input
                autoComplete="family-name"
                className={inputClass}
                id="last-name"
                name="lastName"
                placeholder="Doe"
              />
            </label>
            <label className={`${labelClass} col-span-2`} htmlFor="email">
              Email address
              <input
                autoComplete="email"
                className={inputClass}
                id="email"
                name="email"
                placeholder="jane@company.com"
                required
                type="email"
              />
            </label>
            <label className={`${labelClass} col-span-2`} htmlFor="phone">
              Phone number{followUpMethod === "callback" ? " (required for a callback)" : " (optional)"}
              <input
                autoComplete="tel"
                className={inputClass}
                id="phone"
                name="phone"
                placeholder="+1 555 123 4567"
                required={followUpMethod === "callback"}
                type="tel"
              />
            </label>
            {followUpMethod === "callback" && (
              <>
                <label className={`${labelClass} col-span-2`} htmlFor="callback-time">
                  Best time to call
                  <select className={inputClass} defaultValue="anytime" id="callback-time" name="callbackTime">
                    <option value="anytime">Any time</option>
                    <option value="morning">Morning</option>
                    <option value="afternoon">Afternoon</option>
                    <option value="evening">Evening</option>
                  </select>
                </label>
                <label className={`${labelClass} col-span-2`} htmlFor="timezone">
                  Time zone (optional)
                  <input
                    autoComplete="off"
                    className={inputClass}
                    id="timezone"
                    name="timezone"
                    placeholder="e.g. India Standard Time"
                  />
                </label>
              </>
            )}
            <label className={`${labelClass} col-span-2`} htmlFor="company">
              Company (optional)
              <input
                autoComplete="organization"
                className={inputClass}
                id="company"
                name="company"
                placeholder="Acme Inc."
              />
            </label>
          </div>
        </fieldset>

        <fieldset className="m-0 border-0 p-0">
          <legend className={`${labelClass} mb-2`}>What do you need?</legend>
          <div className="grid grid-cols-2 gap-3">
            <label className={`${labelClass} col-span-2`} htmlFor="project-type">
              How can we help?
              <select
                className={inputClass}
                id="project-type"
                name="projectType"
                onChange={(event) => setProjectType(event.currentTarget.value)}
                required
                value={projectType}
              >
                <option disabled value="">Choose the closest fit</option>
                <option>Custom software development</option>
                <option>A web application or platform</option>
                <option>A mobile app</option>
                <option>AI or LLM-powered product</option>
                <option>An MVP or SaaS product</option>
                <option>Modernizing existing software</option>
                <option>Integrations or API work</option>
                <option>Engineering team support</option>
                <option>Something else</option>
              </select>
            </label>
            <label className={labelClass} htmlFor="budget">
              Budget range (optional)
              <select className={inputClass} defaultValue="" id="budget" name="budget">
                <option value="">Not decided</option>
                <option>Under $25k</option>
                <option>$25k – $50k</option>
                <option>$50k – $150k</option>
                <option>$150k – $400k</option>
                <option>$400k+</option>
              </select>
            </label>
            <label className={labelClass} htmlFor="timeline">
              Timeline (optional)
              <select className={inputClass} defaultValue="planning" id="timeline" name="timeline">
                <option value="planning">Just planning</option>
                <option>As soon as possible</option>
                <option>Within 1–3 months</option>
                <option>Within 3–6 months</option>
                <option>6+ months out</option>
              </select>
            </label>
            <label className={`${labelClass} col-span-2`} htmlFor="project-details">
              Tell us a little more
              <textarea
                className={`${inputClass} min-h-[112px] resize-y py-3`}
                id="project-details"
                minLength={10}
                name="projectDetails"
                placeholder="What are you building, what should it solve, and what have you tried so far?"
                required
              />
            </label>
          </div>
        </fieldset>

        <div className="border-t border-[var(--border-light)] pt-4 dark:border-[var(--border-dark)]">
          <button
            className="inline-flex min-h-11 w-full items-center justify-between bg-[var(--accent)] px-4 text-left text-[10px] font-semibold tracking-[.05em] text-white uppercase transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={status === "sending"}
            type="submit"
          >
            {status === "sending" ? "Sending..." : "Send project details"}
            <span aria-hidden="true" className="text-base">→</span>
          </button>
          {(status === "success" || status === "error") && (
            <p className="mt-3 border border-[var(--accent)]/30 bg-[var(--accent-soft)]/50 p-3 text-[10px] leading-[1.5] text-[var(--text-primary)] dark:bg-[var(--surface-dark-button)] dark:text-[var(--text-light)]" role="alert">
              {status === "success"
                ? "Thanks! Your project details have been sent. We will get back to you soon."
                : "Something went wrong and your message was not sent. Please try again, or email or call us using the details on this page."}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}