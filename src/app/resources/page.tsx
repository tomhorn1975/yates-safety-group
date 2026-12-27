import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { ArrowRight } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Resource Center",
  description:
    "Free toolbox talks, construction mental health resources, and free local classes from Yates Safety Group.",
  alternates: { canonical: "/resources" },
};

const items = [
  {
    href: "/resources/toolbox-talks",
    label: "01",
    title: "Toolbox Talks",
    text: "Free, printable talks you can run at your next crew meeting. Each one includes a sign-in sheet.",
    img: "/images/res-toolbox.jpg",
    alt: "Construction workers gathered in a line on a job site, seen from above",
    cta: "Browse talks",
  },
  {
    href: "/resources/mental-health",
    label: "02",
    title: "Construction Mental Health",
    text: "Crisis lines, conversation guides, and tools built for an industry that loses too many people.",
    img: "/images/res-mental-health.jpg",
    alt: "Cranes silhouetted against a calm teal dusk sky",
    cta: "Find support",
  },
  {
    href: "/resources/free-classes",
    label: "03",
    title: "Free Local Classes",
    text: "Free training you can attend or send your crew to, plus national free training materials.",
    img: "/images/res-classes.jpg",
    alt: "A woman in a white hard hat holding up construction plans against a blue sky",
    cta: "See classes",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        label="Resource center"
        title="Free resources for your crew."
        lede="Safety knowledge should not depend on the size of your company. Everything here is free, with no email required."
        actions={
          <p className="border-l-2 border-red pl-4 text-[0.95rem]">
            <span className="font-semibold">In crisis?</span> Call or text <strong>988</strong>.
          </p>
        }
      />
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-10 md:grid-cols-3">
          {items.map((p, i) => (
            <Reveal key={p.href} delay={i * 80}>
              <Link href={p.href} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-concrete">
                  <Image src={p.img} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
                </div>
                <p className="label mt-5">{p.label}</p>
                <h2 className="mt-2 text-3xl font-extrabold">{p.title}</h2>
                <p className="mt-2 text-steel">{p.text}</p>
                <span className="link-arrow mt-5">
                  {p.cta} <ArrowRight />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Need more than a handout?" text="Talk to Dawn about training and programs built for your crews." />
    </>
  );
}
