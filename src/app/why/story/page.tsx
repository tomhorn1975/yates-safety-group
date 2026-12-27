import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { ArrowRight } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SupportImage } from "@/components/SupportImage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Story",
  description: `${site.owner} spent ${site.yearsInTrades} years in the skilled trades before founding Yates Safety Group. Here is why.`,
  alternates: { canonical: "/why/story" },
};

export default function StoryPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Why YSG", href: "/why" }, { label: "Our Story" }]}
        label="Our story"
        title="Built from the trades. Built for the field."
        lede={`Yates Safety Group was founded by ${site.owner}, a safety professional who came up through the skilled trades.`}
        image={
          site.dawnPhoto
            ? { src: site.dawnPhoto, alt: `${site.owner}, founder of Yates Safety Group` }
            : { src: "/images/story-welder.jpg", alt: "A welder in a mask working in a shower of bright sparks", position: "55% 50%" }
        }
      />

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="label label-red">Where it started</p>
            <SupportImage
              src="/images/story-gloves.jpg"
              alt="Work gloves hanging on a wooden board at a job site"
              aspect="aspect-[4/5]"
              position="60% 50%"
              sizes="220px"
              className="mt-8 hidden max-w-[220px] lg:block"
            />
          </div>
          <div className="max-w-2xl space-y-7 text-[1.15rem] leading-[1.75] lg:col-span-8">
            <Reveal as="p">
              {site.yearsInTrades} years of field experience is not a line on a resume here. It is the foundation of everything
              Yates Safety Group does. {site.owner} has worked alongside ironworkers, welders, operators, and laborers. She has
              seen what happens when safety is treated as a compliance checkbox, and what becomes possible when it is not.
            </Reveal>
            <Reveal as="p">
              That is why the work looks the way it does. Not safety from behind a desk. Safety from the field: practical,
              real-world, and built around what your workforce faces every day.
            </Reveal>
          </div>
        </div>
      </section>

      <section className="on-dark bg-navy py-24 text-white md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="label">In her words</p>
          </div>
          <Reveal className="lg:col-span-9">
            <blockquote>
              <p className="font-display text-[clamp(1.9rem,3.8vw,3.4rem)] font-bold leading-[1.1] tracking-[-0.025em] !text-white">
                &ldquo;Our commitment is not to help you meet the minimum. Our commitment is to Your People: the ones showing
                up at 6&nbsp;AM, doing the real work, counting on someone to have their back.&rdquo;
              </p>
              <footer className="label mt-8 !text-white/70">{site.owner}, Founder</footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="label label-red">Beyond compliance</p>
          </div>
          <div className="max-w-2xl space-y-7 text-[1.15rem] leading-[1.75] lg:col-span-8">
            <Reveal as="p">
              Protecting your people means more than hard hats and harnesses. Construction has one of the highest suicide rates of
              any industry, and the crew member who is struggling on Monday is the same one operating equipment on Tuesday.
            </Reveal>
            <Reveal as="p">
              That is why mental health is part of how we think about safety. {site.owner}&rsquo;s work in this area is reflected in
              the Mental Health &amp; Wellness resources shared by{" "}
              <a href={site.links.aciMentalHealth} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline underline-offset-4">
                Allied Construction Industries
              </a>
              .
            </Reveal>
            <Reveal className="flex flex-wrap gap-x-8 gap-y-4 pt-4">
              <Link href="/why/mission" className="link-arrow">
                Our mission and promise <ArrowRight />
              </Link>
              <Link href="/resources/mental-health" className="link-arrow">
                Construction mental health resources <ArrowRight />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
