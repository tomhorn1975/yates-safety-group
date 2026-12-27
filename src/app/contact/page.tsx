import type { Metadata } from "next";
import { ConsultationForm } from "@/components/ConsultationForm";
import { CredentialBadges } from "@/components/CredentialBadges";
import { Mail, Phone } from "@/components/icons";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Dawn Yates at Yates Safety Group.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="py-14 md:py-24">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="label label-red">Contact</p>
          <h1 className="h-display mt-5 !text-[clamp(2.4rem,5vw,4.2rem)]">Talk to Dawn.</h1>
          <p className="lede mt-7">
            Dawn reviews every message personally and responds within {site.responseTime}. If it is urgent, say so.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center border border-line bg-white text-navy"><Mail /></span>
              <a href={`mailto:${site.email}`} className="font-semibold text-navy underline-offset-4 hover:underline">
                {site.email}
              </a>
            </li>
            {site.phone && (
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center border border-line bg-white text-navy"><Phone /></span>
                <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="font-semibold text-navy underline-offset-4 hover:underline">
                  {site.phone}
                </a>
              </li>
            )}
          </ul>

          <CredentialBadges className="mt-12" />
        </div>
        <div className="lg:col-span-7">
          <ConsultationForm idPrefix="contact" />
        </div>
      </div>
    </section>
  );
}
