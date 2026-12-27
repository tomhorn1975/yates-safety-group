import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "@/components/icons";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { PhoneMock, QrSticker } from "@/components/PortalMock";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Client Portal (Coming Soon)",
  description:
    "A secure document portal for YSG clients, plus QR hard-hat stickers that give general contractors instant access to a worker's training and compliance status.",
  alternates: { canonical: "/client-portal" },
};

const planned = [
  ["A private folder for every client", "Your safety program, training records, drug-free workplace documents, and prequalification files, organized in one place."],
  ["You choose who can see what", "Share your folder with your GC or project team, per project or per worker, and take access away just as easily."],
  ["QR codes on the hard hat", "A sticker on each worker’s hard hat links to their current training and compliance status."],
  ["Expiration tracking", "Know before a certification lapses, not on the morning a worker shows up with an expired card."],
];

export default function ClientPortalPage() {
  return (
    <>
      <PageHero
        label="Coming soon"
        title="Client portal."
        lede="A secure place for your safety documents, and a faster way to get your people to work on time."
        actions={
          <>
            <span className="inline-flex min-h-[3.25rem] cursor-not-allowed items-center border border-line bg-concrete/60 px-6 text-[1rem] font-semibold text-steel" aria-disabled="true">
              Client login (coming soon)
            </span>
            <a href={`mailto:${site.email}?subject=Client%20portal%20early%20access`} className="link-arrow">
              Ask about early access <ArrowRight />
            </a>
          </>
        }
      />

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="label label-red">The problem</p>
          </div>
          <Reveal className="lg:col-span-8">
            <h2 className="h-section max-w-[18ch]">The 6&nbsp;a.m. orientation problem.</h2>
            <div className="mt-7 max-w-2xl space-y-5 text-[1.15rem] leading-[1.75] text-steel">
              <p>
                Orientation starts at 6:00. Work starts at 6:30. The project manager forgot to ask for documents ahead of time,
                and HR does not arrive until 8:00.
              </p>
              <p>
                You are now paying a journeyman welder to go home for the day because the required training and drug-screen
                records were not sent before orientation. This is an industry-wide problem, and it is fixable.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="overflow-hidden border-y border-line bg-white py-20 md:py-28">
        <div className="wrap grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="label label-red">What we are building</p>
            <h2 className="h-section mt-4">Scan the hard hat. See the status.</h2>
            <p className="lede mt-6">
              A general contractor scans the QR sticker at orientation and immediately sees whether the worker&rsquo;s training
              is current and whether they are cleared. No phone calls, no waiting on HR.
            </p>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {planned.map(([t, d]) => (
                <li key={t} className="flex gap-4 py-5">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-red" />
                  <div>
                    <h3 className="font-display text-lg font-bold">{t}</h3>
                    <p className="mt-1 text-[0.95rem] text-steel">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={100}>
            <div className="relative mx-auto flex max-w-[520px] items-center justify-center py-8">
              <div className="absolute inset-y-0 left-0 right-[8%] bg-concrete" aria-hidden />
              <div className="relative z-10 flex items-center gap-6 sm:gap-10">
                <div className="-rotate-3 bg-white p-3 shadow-[0_18px_40px_-22px_rgba(11,26,46,0.5)]">
                  <QrSticker className="h-28 w-28 sm:h-36 sm:w-36" />
                  <p className="label mt-2 text-center !text-[0.62rem] !text-ink">Scan at orientation</p>
                </div>
                <PhoneMock className="!mx-0 w-[210px] sm:w-[250px]" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="label label-red">Privacy first</p>
          </div>
          <Reveal className="lg:col-span-8">
            <h2 className="text-3xl font-extrabold md:text-4xl">Worker information stays confidential.</h2>
            <div className="mt-6 max-w-2xl space-y-5 text-[1.05rem] text-steel">
              <p>
                Training and drug-screen records are sensitive. Our plan is that a scan shows compliance status and dates only,
                never underlying test results, and only to people who have been given access. Codes can be revoked at any time.
              </p>
              <p>
                This page describes a planned service and an illustration of it. The phone screen above uses sample data only.
              </p>
            </div>
            <Link href="/consultation" className="btn btn-primary mt-9">
              Talk to Dawn about early access <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
