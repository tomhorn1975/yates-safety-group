import type { Metadata } from "next";
import { ConsultationForm } from "@/components/ConsultationForm";
import { SupportImage } from "@/components/SupportImage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Free Consultation",
  description:
    "Request a free consultation with Yates Safety Group. Tell us about your company and Dawn will respond personally.",
  alternates: { canonical: "/consultation" },
};

const steps = [
  ["01", "You tell us about your company", "What you do, what you are facing, and what you hope to get out of it."],
  ["02", "Dawn responds personally", `Within ${site.responseTime}, by phone or email, whichever you prefer.`],
  ["03", "You get honest recommendations", "A clear read on where you are and what makes sense next. No obligation."],
];

export default function ConsultationPage() {
  return (
    <section className="py-14 md:py-24">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="label label-red">Free consultation</p>
          <h1 className="h-display mt-5 !text-[clamp(2.4rem,5vw,4.2rem)]">Request a free consultation.</h1>
          <p className="lede mt-7">
            Whether you are dealing with a compliance challenge, building a safety program from scratch, or not sure where to
            start, reach out. It is a conversation, not a sales pitch.
          </p>
          <ol className="mt-12 divide-y divide-line border-y border-line">
            {steps.map(([n, t, d]) => (
              <li key={n} className="flex gap-6 py-6">
                <span className="label mt-1.5">{n}</span>
                <div>
                  <h2 className="font-display text-xl font-bold">{t}</h2>
                  <p className="mt-1 text-[0.95rem] text-steel">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <SupportImage
            src="/images/consult-table.jpg"
            alt="Two colleagues talking through a plan at a wooden table with a laptop"
            aspect="aspect-[3/2]"
            position="50% 40%"
            className="mt-10 hidden max-w-md lg:block"
          />
          <p className="mt-8 text-[0.95rem] text-steel">
            Prefer email?{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-navy underline underline-offset-4">
              {site.email}
            </a>
          </p>
        </div>
        <div className="lg:col-span-7">
          <ConsultationForm idPrefix="page" />
        </div>
      </div>
    </section>
  );
}
