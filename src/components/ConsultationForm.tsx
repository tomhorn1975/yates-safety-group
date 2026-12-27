"use client";

import { useRef, useState } from "react";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { ArrowRight, Check } from "./icons";

type Status = "idle" | "sending" | "success" | "unconfigured" | "error";

const field =
  "w-full border border-line bg-white px-4 py-3 text-[1rem] text-ink placeholder:text-steel-light rounded-sm transition-colors focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20";

export function ConsultationForm({ idPrefix = "cf" }: { idPrefix?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const startedAt = useRef<number>(0);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, elapsed: Date.now() - startedAt.current }),
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else if (res.status === 503) {
        setStatus("unconfigured");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border border-line bg-white p-8 md:p-10">
        <span className="flex h-12 w-12 items-center justify-center bg-navy text-white">
          <Check />
        </span>
        <h3 className="mt-6 text-3xl font-extrabold">Thank you. We got it.</h3>
        <p className="mt-3 text-steel">
          Dawn personally reviews every inquiry and will be in touch within {site.responseTime}.
        </p>
      </div>
    );
  }

  const id = (n: string) => `${idPrefix}-${n}`;

  return (
    <form
      onSubmit={onSubmit}
      onFocus={() => {
        if (!startedAt.current) startedAt.current = Date.now();
      }}
      className="border border-line bg-white p-6 text-ink md:p-9"
      noValidate={false}
    >
      <p className="label !text-ink">Tell us about your needs</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("first")} className="mb-1.5 block text-[0.9rem] font-semibold">First name</label>
          <input id={id("first")} name="firstName" required autoComplete="given-name" className={field} />
        </div>
        <div>
          <label htmlFor={id("last")} className="mb-1.5 block text-[0.9rem] font-semibold">Last name</label>
          <input id={id("last")} name="lastName" required autoComplete="family-name" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("company")} className="mb-1.5 block text-[0.9rem] font-semibold">Company</label>
          <input id={id("company")} name="company" required autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor={id("email")} className="mb-1.5 block text-[0.9rem] font-semibold">Email</label>
          <input id={id("email")} name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor={id("phone")} className="mb-1.5 block text-[0.9rem] font-semibold">
            Phone <span className="font-normal text-steel">(optional)</span>
          </label>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("service")} className="mb-1.5 block text-[0.9rem] font-semibold">How can we help?</label>
          <select id={id("service")} name="service" defaultValue="" className={field}>
            <option value="">Choose a service area</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Not sure">Not sure. I&rsquo;d like to talk it through</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("message")} className="mb-1.5 block text-[0.9rem] font-semibold">
            Anything else we should know? <span className="font-normal text-steel">(optional)</span>
          </label>
          <textarea id={id("message")} name="message" rows={4} className={`${field} resize-y`} />
        </div>
      </div>

      {/* honeypot — real people never see or fill this */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button type="submit" disabled={status === "sending"} className="btn btn-primary mt-7 w-full disabled:opacity-60">
        {status === "sending" ? "Sending..." : "Request my free consultation"}
        {status !== "sending" && <ArrowRight />}
      </button>

      {status === "unconfigured" && (
        <p role="alert" className="mt-4 border-l-2 border-red pl-4 text-[0.9rem] text-ink">
          Our form is not connected yet, so that message was not sent. Please email Dawn directly at{" "}
          <a className="font-semibold text-navy underline" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="mt-4 border-l-2 border-red pl-4 text-[0.9rem] text-ink">
          Something went wrong sending that. Please try again, or email{" "}
          <a className="font-semibold text-navy underline" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
      <p className="mt-4 text-[0.85rem] text-steel">
        No pressure. Dawn reviews every inquiry personally and responds within {site.responseTime}.
      </p>
    </form>
  );
}
