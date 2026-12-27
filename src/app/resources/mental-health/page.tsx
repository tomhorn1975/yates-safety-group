import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { ArrowRight, External } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SupportImage } from "@/components/SupportImage";
import { crisisLinks, mentalHealthLinks } from "@/content/resources";

export const metadata: Metadata = {
  title: "Construction Mental Health",
  description:
    "Crisis support and mental health resources for construction workers and contractors, including the 988 Lifeline, CIASP, and Allied Construction Industries.",
  alternates: { canonical: "/resources/mental-health" },
};

const steps = [
  { t: "Ask.", d: "If something seems off, ask directly and calmly. Asking about suicide does not put the idea in someone’s head." },
  { t: "Listen.", d: "Let them talk. You do not have to fix it. Take them seriously and do not rush to reassure." },
  { t: "Connect.", d: "Stay with them and help them reach 988 or someone they trust. If they are in immediate danger, call 911." },
];

export default function MentalHealthPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Resource Center", href: "/resources" }, { label: "Mental Health" }]}
        label="Construction mental health"
        title="Taking care of your people includes this."
        lede="Construction has one of the highest suicide rates of any industry. These resources are for workers, supervisors, and families. If you are worried about someone, or about yourself, start here."
        image={{ src: "/images/res-mental-health.jpg", alt: "Cranes silhouetted against a calm teal dusk sky" }}
      />

      {/* crisis */}
      <section className="border-b border-line bg-white py-14">
        <div className="wrap">
          <div className="border-l-4 border-red bg-paper p-7 md:p-10">
            <p className="label label-red">In crisis right now?</p>
            <p className="mt-3 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.05] tracking-tight">
              Call or text 988.
            </p>
            <p className="mt-3 max-w-xl text-steel">
              Free, confidential, any hour. If someone is in immediate danger, call 911.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {crisisLinks.map((c) => (
              <div key={c.name} className="border border-line bg-paper p-7">
                <h2 className="text-2xl font-bold">{c.name}</h2>
                <p className="mt-3 text-steel">{c.detail}</p>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="link-arrow mt-5">
                  {c.action} <External />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* how to help */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <p className="label label-red">How to help a coworker</p>
              <h2 className="h-section mt-4 max-w-[20ch]">Three things anyone on a crew can do.</h2>
            </Reveal>
            <div className="hidden lg:col-span-4 lg:block">
              <SupportImage
                src="/images/res-mental-aside.jpg"
                alt="A worker in a helmet and ear protection looking up at steel framing"
                aspect="aspect-[4/3]"
                position="50% 20%"
              />
            </div>
          </div>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 80} className="border-t-2 border-ink pt-6">
                <span className="font-display text-5xl font-extrabold leading-none text-navy">{i + 1}</span>
                <h3 className="mt-4 text-2xl font-bold">{s.t}</h3>
                <p className="mt-2 text-steel">{s.d}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-12">
            <Link href="/resources/toolbox-talks" className="link-arrow">
              Download our toolbox talk: Checking In On Your Crew <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* more support */}
      <section className="border-t border-line bg-white py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <p className="label label-red">More support and tools</p>
            <h2 className="h-section mt-4">For contractors and crews.</h2>
          </Reveal>
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {mentalHealthLinks.map((l) => (
              <li key={l.name} className="grid gap-4 py-8 md:grid-cols-12 md:items-center md:gap-10">
                <div className="md:col-span-8">
                  <h3 className="text-2xl font-bold">{l.name}</h3>
                  <p className="mt-2 max-w-2xl text-steel">{l.detail}</p>
                </div>
                <div className="md:col-span-4 md:text-right">
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    {l.action} <External />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Bring this to your crews." text="We help contractors build mental health into how they run safety, from toolbox talks to leadership coaching." />
    </>
  );
}
