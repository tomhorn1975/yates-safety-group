import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ArrowRight } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Why YSG",
  description: "The story, mission, and promise behind Yates Safety Group, and the credentials that back it up.",
  alternates: { canonical: "/why" },
};

const panels = [
  {
    href: "/why/story",
    label: "01",
    title: "Our Story",
    text: "21 years in the skilled trades and 13 years in safety leadership — the reason Yates Safety Group exists.",
    img: "/images/story-welder.jpg",
    alt: "A welder in a mask working in a shower of bright sparks",
    pos: "55% 50%",
  },
  {
    href: "/why/mission",
    label: "02",
    title: "Mission & Promise",
    text: "What we promise you and, above all, your people.",
    img: "/images/band-cranes.jpg",
    alt: "Construction cranes silhouetted against an orange sunrise",
    pos: "50% 45%",
  },
  {
    href: "/why/credentials",
    label: "03",
    title: "Credentials",
    text: "WBENC-certified. Member of Allied Construction Industries.",
    img: "/images/accent-steel-red.jpg",
    alt: "Red steel framing of a building against a teal sky",
    pos: "50% 50%",
  },
];

export default function WhyPage() {
  return (
    <>
      <PageHero
        label="Why YSG"
        title="Your people are the reason."
        lede="Yates Safety Group exists because safety is not paperwork. It is whether the person doing the work goes home the same way they arrived."
      />
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-10 md:grid-cols-3">
          {panels.map((p, i) => (
            <Reveal key={p.href} delay={i * 80}>
              <Link href={p.href} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-concrete">
                  <Image
                    src={p.img}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                    style={{ objectPosition: p.pos }}
                  />
                </div>
                <p className="label mt-5">{p.label}</p>
                <h2 className="mt-2 text-3xl font-extrabold">{p.title}</h2>
                <p className="mt-2 text-steel">{p.text}</p>
                <span className="link-arrow mt-5">
                  Read more <ArrowRight />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
