import type { Metadata } from "next";
import Image from "next/image";
import { CredentialBadges } from "@/components/CredentialBadges";
import { CtaBand } from "@/components/CtaBand";
import { External } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Credentials",
  description: "Yates Safety Group is WBENC-certified and a member of Allied Construction Industries.",
  alternates: { canonical: "/why/credentials" },
};

export default function CredentialsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Why YSG", href: "/why" }, { label: "Credentials" }]}
        label="Credentials"
        title="Certified. Connected. Accountable."
        lede="Recognition that matters to the people who hire us: supplier diversity programs, general contractors, and owners."
        image={{ src: "/images/scaffold.jpg", alt: "Orange scaffolding against a bright blue sky", position: "50% 40%" }}
      />

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="label label-red">WBENC-certified</p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">Women&rsquo;s Business Enterprise</h2>
            <div className="mt-6 space-y-5 text-[1.05rem] text-steel">
              <p>
                Yates Safety Group is certified by the Women&rsquo;s Business Enterprise National Council (WBENC), the
                nation&rsquo;s leading certifier of women-owned businesses. WBENC certification confirms a business is owned,
                operated, and controlled by a woman or women.
              </p>
              <p>
                For general contractors and owners with supplier diversity goals, that means YSG can count toward them, with
                the field experience to deliver.
              </p>
            </div>
            <a href={site.links.wbenc} target="_blank" rel="noopener noreferrer" className="link-arrow mt-7">
              Learn about WBENC <External />
            </a>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={80}>
            <p className="label label-red">ACI member</p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">Allied Construction Industries</h2>
            <div className="mt-6 space-y-5 text-[1.05rem] text-steel">
              <p>
                Allied Construction Industries is a trade association supporting the commercial construction industry through
                advocacy, workforce development, education, and safety programs. It has been doing so since 1929.
              </p>
              <p>
                YSG is proud to be a member, and proud to have contributed to ACI&rsquo;s Mental Health &amp; Wellness resources.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
              <a href={site.links.aci} target="_blank" rel="noopener noreferrer" className="link-arrow">
                Visit ACI <External />
              </a>
              <a href={site.links.aciMentalHealth} target="_blank" rel="noopener noreferrer" className="link-arrow">
                ACI Mental Health &amp; Wellness <External />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-white py-16">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="label">At a glance</p>
            <p className="mt-2 font-display text-2xl font-bold">
              {site.yearsInTrades} years in the skilled trades. Woman-owned. Field-first.
            </p>
          </div>
          <CredentialBadges />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
