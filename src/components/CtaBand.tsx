import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { ArrowRight } from "./icons";
import { ConsultationForm } from "./ConsultationForm";

/** Short band used at the foot of inner pages. */
export function CtaBand({
  title = "Let’s talk about your crew.",
  text = "No pressure. An honest conversation about where you are, what you need, and whether we are the right fit.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink text-white">
      <Image src="/images/band-steel.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
      <div className="wrap relative grid items-center gap-10 py-20 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label">Free consultation</p>
          <h2 className="h-section mt-4 !text-white">{title}</h2>
          <p className="lede mt-5">{text}</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row lg:col-span-5 lg:justify-end">
          <Link href="/consultation" className="btn btn-primary">
            Request a free consultation <ArrowRight />
          </Link>
          <a href={`mailto:${site.email}`} className="btn btn-outline">
            Email Dawn
          </a>
        </div>
      </div>
    </section>
  );
}

/** Full band with the form inline — used on the home page. */
export function ConsultationBand() {
  return (
    <section id="consultation" className="on-dark relative overflow-hidden bg-ink text-white">
      <Image src="/images/band-steel.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/70" />
      <div className="wrap relative grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="label">Free consultation</p>
          <h2 className="h-section mt-4 !text-white">Let&rsquo;s talk about your crew.</h2>
          <p className="lede mt-6">
            Whether you are dealing with a compliance problem, building a safety program from scratch, or not sure where
            to start, reach out. No pressure. Just an honest conversation.
          </p>
          <ul className="mt-10 space-y-5 border-t border-white/15 pt-8">
            {[
              ["01", "You tell us about your company and what you are facing."],
              ["02", `Dawn responds personally within ${site.responseTime}.`],
              ["03", "You get honest recommendations. No obligation."],
            ].map(([n, t]) => (
              <li key={n} className="flex gap-5">
                <span className="label !text-white/50">{n}</span>
                <span className="text-white/85">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <ConsultationForm idPrefix="home" />
        </div>
      </div>
    </section>
  );
}
