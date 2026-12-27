import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { ArrowRight } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServiceTile } from "@/components/ServiceTile";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Construction safety staffing, audits and inspections, OSHA compliance, risk assessment, training, culture coaching, document management, and emergency OSHA call-out.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title="Built specifically for your organization, your project and your people."
        lede="Every program we build is written for the work you actually do. Pick a service to see how it works, who it is for, and what you get."
      />
      <section className="pb-24 pt-16 md:pb-32 md:pt-20">
        <div className="wrap">
          <div className="grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 4) * 70}>
                <ServiceTile service={s} index={i} />
              </Reveal>
            ))}
          </div>
          <div className="mt-20 flex flex-col items-start justify-between gap-6 border-y border-line py-10 md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl font-extrabold">Not sure what you need?</h2>
              <p className="mt-2 text-steel">That is a normal place to start. Talk it through with Dawn.</p>
            </div>
            <Link href="/consultation" className="btn btn-primary">
              Request a free consultation <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
