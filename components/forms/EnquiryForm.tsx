"use client";

import { useEffect, useRef, useState } from "react";
import {
  SERVICE_INTERESTS,
  SERVICE_LABELS,
  type ServiceInterest,
} from "@/lib/validation/enquiry";

type FormStatus = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "mt-1.5 w-full min-h-11 rounded border border-brand-navy/25 bg-white px-3.5 py-2.5 text-[0.9375rem] text-brand-navy placeholder:text-brand-navy/40 focus:border-brand-cyan-ink focus:outline-none focus:ring-2 focus:ring-brand-cyan/40";

export function EnquiryForm({
  initialService = "general",
}: {
  initialService?: ServiceInterest;
}) {
  const [service, setService] = useState<ServiceInterest>(initialService);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const startedAtRef = useRef<number | null>(null);

  // Record when the form first renders (for server-side timing checks).
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    const form = event.currentTarget;
    const fields = new FormData(form);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.get("name"),
          email: fields.get("email"),
          phone: fields.get("phone") ?? "",
          service: fields.get("service"),
          budget: fields.get("budget") ?? "",
          preferredContact: fields.get("preferredContact") ?? "email",
          message: fields.get("message"),
          consent: fields.get("consent") === "on",
          companyWebsite: fields.get("companyWebsite") ?? "",
          startedAt: startedAtRef.current ?? undefined,
        }),
      });

      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !body?.ok) {
        setStatus("error");
        setErrorMessage(
          body?.error ??
            "We could not send your enquiry just now. Please try again shortly.",
        );
        return;
      }

      setStatus("success");
      form.reset();
      setService("general");
      startedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setErrorMessage(
        "We could not send your enquiry just now. Please try again shortly.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-lg border border-brand-purple/30 bg-brand-purple/10 px-6 py-10 text-center sm:px-10"
      >
        <p className="font-display text-xl font-bold text-brand-navy">
          Thank you — your enquiry has been received.
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-brand-navy/75">
          We&rsquo;ve recorded your message and will be in touch using your
          preferred contact method. If your enquiry is urgent, please mention
          that when we reply.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            startedAtRef.current = Date.now();
          }}
          className="mt-6 inline-flex min-h-11 items-center rounded border border-brand-navy/30 px-5 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
      {/* Honeypot — hidden from people, catches simple bots */}
      <div aria-hidden="true" className="sr-only">
        <label>
          Company website
          <input
            type="text"
            name="companyWebsite"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div>
        <label htmlFor="enquiry-name" className="text-sm font-semibold text-brand-navy">
          Your name <span aria-hidden="true">*</span>
        </label>
        <input
          id="enquiry-name"
          name="name"
          type="text"
          required
          maxLength={120}
          autoComplete="name"
          placeholder="Full name"
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="enquiry-email" className="text-sm font-semibold text-brand-navy">
          Email address <span aria-hidden="true">*</span>
        </label>
        <input
          id="enquiry-email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="you@example.com"
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="enquiry-phone" className="text-sm font-semibold text-brand-navy">
          Phone <span className="font-normal text-brand-navy/60">(optional)</span>
        </label>
        <input
          id="enquiry-phone"
          name="phone"
          type="tel"
          maxLength={32}
          autoComplete="tel"
          placeholder="Optional"
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="enquiry-service" className="text-sm font-semibold text-brand-navy">
          I&rsquo;m interested in <span aria-hidden="true">*</span>
        </label>
        <select
          id="enquiry-service"
          name="service"
          required
          value={service}
          onChange={(event) => setService(event.target.value as ServiceInterest)}
          className={inputClasses}
        >
          {SERVICE_INTERESTS.map((value) => (
            <option key={value} value={value}>
              {SERVICE_LABELS[value]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="enquiry-budget" className="text-sm font-semibold text-brand-navy">
          Indicative budget <span className="font-normal text-brand-navy/60">(optional)</span>
        </label>
        <select id="enquiry-budget" name="budget" className={inputClasses} defaultValue="">
          <option value="">Select an optional range</option>
          <option value="under-1000">Under £1,000</option>
          <option value="1000-5000">£1,000 – £5,000</option>
          <option value="5000-10000">£5,000 – £10,000</option>
          <option value="10000+">£10,000+</option>
          <option value="not-sure">Not sure yet</option>
        </select>
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-brand-navy">
          Preferred contact method
        </legend>
        <div className="mt-2 flex gap-6">
          <label className="flex min-h-11 cursor-pointer items-center gap-2 text-[0.9375rem] text-brand-navy/85">
            <input
              type="radio"
              name="preferredContact"
              value="email"
              defaultChecked
              className="h-4 w-4 accent-brand-purple"
            />
            Email
          </label>
          <label className="flex min-h-11 cursor-pointer items-center gap-2 text-[0.9375rem] text-brand-navy/85">
            <input
              type="radio"
              name="preferredContact"
              value="phone"
              className="h-4 w-4 accent-brand-purple"
            />
            Phone
          </label>
        </div>
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor="enquiry-message" className="text-sm font-semibold text-brand-navy">
          Tell us about your project <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          required
          minLength={20}
          maxLength={4000}
          rows={6}
          placeholder="What are you looking to achieve, and by when? Any useful details — pages, platforms, deadlines, language pairs for translation…"
          className={inputClasses}
        />
        <p className="mt-1.5 text-xs text-brand-navy/55">
          Please don&rsquo;t include passwords or highly sensitive personal data.
        </p>
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-brand-navy/80">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-0.5 h-4 w-4 shrink-0 accent-brand-purple"
          />
          <span>
            I&rsquo;m happy for Integrity Swift to contact me about this enquiry.
            See the <a href="/privacy" className="font-medium text-brand-cyan-ink underline underline-offset-2">privacy notice</a> for how your details are handled.
          </span>
        </label>
      </div>

      {status === "error" && errorMessage ? (
        <p
          role="alert"
          className="rounded border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 sm:col-span-2"
        >
          {errorMessage}
        </p>
      ) : null}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-11 items-center justify-center rounded bg-brand-purple px-7 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-brand-navy disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
