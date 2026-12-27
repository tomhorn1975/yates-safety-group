import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { External } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SupportImage } from "@/components/SupportImage";
import { localClasses, nationalTraining } from "@/content/resources";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Free Local Classes",
  description:
    "Free construction safety classes in our region, plus free national training materials from CPWR and OSHA.",
  alternates: { canonical: "/resources/free-classes" },
};

export default function FreeClassesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Resource Center", href: "/resources" }, { label: "Free Local Classes" }]}
        label="Free local classes"
        title="Free training worth your crew's time."
        lede="We keep a running list of free safety classes in our region, and point you to the best free national materials while it grows."
      />

      <section className="py-20 md:py-28">
        <div className="wrap">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <p className="label label-red">Upcoming local classes</p>
              <h2 className="h-section mt-4">In our region.</h2>
            </Reveal>
            <div className="hidden lg:col-span-4 lg:block">
              <SupportImage
                src="/images/res-classes-aside.jpg"
                alt="A presenter leading a class in front of a whiteboard"
                aspect="aspect-[4/3]"
                position="50% 40%"
              />
            </div>
          </div>

          {localClasses.length ? (
            <ul className="mt-12 divide-y divide-line border-y border-line">
              {localClasses.map((c) => (
                <li key={c.title + c.date} className="grid gap-4 py-7 md:grid-cols-12 md:items-center md:gap-8">
                  <p className="label md:col-span-2">{c.date}</p>
                  <div className="md:col-span-7">
                    <h3 className="text-2xl font-bold">{c.title}</h3>
                    <p className="mt-1 text-steel">
                      {c.provider} &middot; {c.location}
                    </p>
                  </div>
                  <div className="md:col-span-3 md:text-right">
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="link-arrow">
                      Register <External />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-12 grid gap-8 border border-line bg-white p-8 md:grid-cols-12 md:p-12">
              <div className="md:col-span-8">
                <h3 className="text-2xl font-bold md:text-3xl">We are building this list.</h3>
                <p className="mt-3 max-w-xl text-steel">
                  Local free classes will be posted here as they are confirmed. If you run or know of a free construction
                  safety class in the region, we would be glad to share it with the people who need it.
                </p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <a href={`mailto:${site.email}?subject=Free%20class%20listing`} className="btn btn-dark">
                  Tell us about a class
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-line bg-white py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <p className="label label-red">Free national resources</p>
            <h2 className="h-section mt-4">Start here today.</h2>
          </Reveal>
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {nationalTraining.map((l) => (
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

      <CtaBand title="Need training built for your crew?" text="Free classes cover the basics. We build training around your trades, your hazards, and your sites." />
    </>
  );
}
