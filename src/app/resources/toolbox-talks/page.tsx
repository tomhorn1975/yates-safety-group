import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SupportImage } from "@/components/SupportImage";
import { TalkList } from "@/components/TalkList";
import { toolboxTalks } from "@/content/resources";

export const metadata: Metadata = {
  title: "Free Toolbox Talks",
  description:
    "Free, printable construction toolbox talks with sign-in sheets: heat illness, ladder safety, fall protection, and checking in on your crew.",
  alternates: { canonical: "/resources/toolbox-talks" },
};

export default function ToolboxTalksPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Resource Center", href: "/resources" }, { label: "Toolbox Talks" }]}
        label="Toolbox talks"
        title="Ready for your next crew meeting."
        lede="Short, plain-language talks your foreman can deliver in about five minutes. Print one, run it, and have the crew sign in. Free, no email required."
      />
      <section className="py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <TalkList talks={toolboxTalks} />
            <p className="mt-10 max-w-2xl text-[0.9rem] text-steel">
              These talks are general guidance. Always follow your site-specific safety plan and applicable OSHA standards. More
              topics are added regularly.
            </p>
          </div>
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-32">
              <SupportImage
                src="/images/res-toolbox-circle.jpg"
                alt="A crew gathered in a close circle on a job site, seen from above"
                aspect="aspect-[4/5]"
                position="50% 50%"
              />
            </div>
          </aside>
        </div>
      </section>
      <CtaBand title="Want talks written for your crew?" text="We build toolbox talks and training around your trades, your hazards, and your sites." />
    </>
  );
}
