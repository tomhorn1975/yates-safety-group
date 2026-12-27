import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SupportImage } from "@/components/SupportImage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Mission & Promise",
  description:
    "Yates Safety Group's mission and promise: protect your workforce, reduce risk, and build safety systems that work in the field, not just on paper.",
  alternates: { canonical: "/why/mission" },
};

const promise = [
  {
    t: "Your people, first and always.",
    d: "Every worker deserves to go home the same way they arrived. That promise is at the center of every audit, every plan, and every client engagement.",
  },
  {
    t: "Field reality, not office theory.",
    d: "We close the gap between written programs and how work actually happens. A policy only protects people if it reflects real field conditions.",
  },
  {
    t: "Proactive, not just reactive.",
    d: "We identify and control risk before incidents do, through planning, coaching, and accountability at every level of your organization.",
  },
  {
    t: "More than the minimum.",
    d: "Meeting the standard is where we start, not where we stop. We aim to build safety systems your crews believe in.",
  },
];

export default function MissionPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Why YSG", href: "/why" }, { label: "Mission & Promise" }]}
        label="Mission & promise"
        title="A promise to you, and to your people."
      />

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="label label-red">Our mission</p>
          </div>
          <Reveal className="lg:col-span-9">
            <p className="font-display text-[clamp(1.7rem,3.2vw,2.75rem)] font-bold leading-[1.18] tracking-[-0.02em]">
              To be a trusted safety partner that helps organizations protect their workforce, reduce risk, and build safety
              systems that actually work, not just on paper.
            </p>
          </Reveal>
        </div>
        <div className="wrap mt-16 md:mt-20">
          <SupportImage
            src="/images/mission-scaffold.jpg"
            alt="A worker silhouetted on steel scaffolding against a teal sky"
            aspect="aspect-[16/7] md:aspect-[5/1]"
            position="50% 38%"
            sizes="(min-width: 1240px) 1160px, 100vw"
          />
        </div>
      </section>

      <section className="border-y border-line bg-white py-20 md:py-28">
        <div className="wrap grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="mx-auto max-w-[360px] bg-white">
              <Image src="/brand/logo-full.png" alt="Yates Safety Group logo: a Y built from solid blocks, with the tagline Your cornerstone of safety" width={667} height={595} className="h-auto w-full" />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={80}>
            <p className="label label-red">What comes with the name</p>
            <h2 className="h-section mt-4">Your cornerstone of safety.</h2>
            <div className="mt-6 max-w-xl space-y-5 text-[1.1rem] text-steel">
              <p>
                A cornerstone is the first block laid. Everything else is set in relation to it, so if it is wrong, everything
                built on it is wrong. That is how we think about safety: it is not a layer you add at the end. It is what the
                rest of the job is built on.
              </p>
              <p>
                It is also a name. When you work with Yates Safety Group, you are working with {site.owner}, and her name is on
                the work.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="wrap">
          <Reveal>
            <p className="label label-red">Our promise</p>
            <h2 className="h-section mt-4 max-w-[18ch]">What you can count on.</h2>
          </Reveal>
          <ol className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {promise.map((p, i) => (
              <Reveal as="li" key={p.t} delay={(i % 2) * 80} className="border-t-2 border-ink pt-6">
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-2xl font-bold">{p.t}</h3>
                <p className="mt-3 max-w-md text-steel">{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
