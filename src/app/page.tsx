import Image from "next/image";
import Link from "next/link";
import { ConsultationBand } from "@/components/CtaBand";
import { ArrowDown, ArrowRight } from "@/components/icons";
import { PhoneMock, QrSticker } from "@/components/PortalMock";
import { Reveal } from "@/components/Reveal";
import { ServiceTile } from "@/components/ServiceTile";
import { DetailStrip } from "@/components/SupportImage";
import { services } from "@/content/services";
import { site } from "@/content/site";

type ProofItem = { big: string; small: string; logo?: string | null };
const proof: ProofItem[] = [
  { big: String(site.yearsInTrades), small: "years in the skilled trades" },
  { big: String(site.yearsInSafetyLeadership), small: "years in safety leadership" },
  { big: "WBENC", small: "Certified women’s business enterprise", logo: site.wbencLogo },
  { big: "ACI", small: "Member, Allied Construction Industries" },
  ...(site.region ? [{ big: "Local", small: site.region }] : []),
];

const promise = [
  ["Your people, first and always.", "Every worker deserves to go home the way they arrived. That promise sits at the center of every audit, plan, and engagement."],
  ["Field reality, not office theory.", "We close the gap between the written program and how the work actually happens."],
  ["Proactive, not just reactive.", "We find and control risk before it turns into an incident."],
];

const resources = [
  { title: "Toolbox Talks", href: "/resources/toolbox-talks", img: "/images/res-toolbox.jpg", alt: "Construction workers gathered in a line on a job site, seen from above", text: "Free, printable talks for your next crew meeting." },
  { title: "Construction Mental Health", href: "/resources/mental-health", img: "/images/res-mental-health.jpg", alt: "Cranes silhouetted against a calm teal dusk sky", text: "Support and tools for an industry that loses too many people." },
  { title: "Free Local Classes", href: "/resources/free-classes", img: "/images/res-classes.jpg", alt: "A woman in a white hard hat holding up construction plans against a blue sky", text: "Free training you can attend, or send your crew to." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="border-b border-line">
        <div className="wrap grid items-center gap-12 pb-16 pt-12 md:pb-24 md:pt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7 lg:pr-8">
            <p className="label label-red">Construction safety &amp; EHS consulting</p>
            <h1 className="h-display mt-6 max-w-[14ch]">Construction Safety Leadership. Built on Experience</h1>
            <p className="lede mt-8">
              Yates Safety Group partners with contractors and owners to strengthen field leadership, control
              risk and support safe production through practical safety management, consulting and carefully
              selected safety professionals.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href="/consultation" className="btn btn-primary">
                Request a free consultation <ArrowRight />
              </Link>
              <a href="#services" className="link-arrow">
                See what we do <ArrowDown />
              </a>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="absolute -bottom-4 -left-4 hidden h-full w-full bg-concrete md:block" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden bg-concrete">
              <Image
                src="/images/hero-construction-team.jpg"
                alt="Three construction professionals in hard hats and high-visibility gear walking a job site together"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PROOF STRIP */}
      <section aria-label="Credentials" className="border-b border-line bg-white">
        <div className="wrap">
          <ul className={`grid divide-y divide-line md:divide-x md:divide-y-0 ${proof.length >= 5 ? "md:grid-cols-5" : proof.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
            {proof.map((p) => (
              <li key={p.big} className="flex items-center gap-4 py-7 md:block md:px-8 md:py-9 md:first:pl-0">
                {p.logo ? (
                  <Image
                    src={p.logo}
                    alt="Certified WBENC Women's Business Enterprise"
                    width={160}
                    height={96}
                    className="h-auto w-[90px] md:w-[150px]"
                  />
                ) : (
                  <p className="font-display text-[2.4rem] font-extrabold leading-none tracking-tight text-navy md:text-5xl">{p.big}</p>
                )}
                <p className="label md:mt-3">{p.small}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="py-24 md:py-32">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="label label-red">How we work</p>
          </Reveal>
          <Reveal className="lg:col-span-9" delay={80}>
            <blockquote className="border-l-4 border-red pl-6">
              <p className="font-display text-[clamp(1.4rem,2.4vw,2rem)] font-semibold leading-[1.25] tracking-[-0.01em] text-navy">
                &ldquo;Safety is personal, our job is to protect lives. It doesn&rsquo;t get any more personal than that!&rdquo;
              </p>
              <footer className="label mt-3">{site.owner}, Founder</footer>
            </blockquote>
            <div className="mt-8 max-w-2xl space-y-5 text-[1.05rem] leading-[1.72]">
              <p>
                Yates Safety Group was founded by {site.owner}, whose more than three decades in construction include{" "}
                {site.yearsInTrades} years in the skilled trades and {site.yearsInSafetyLeadership} years in safety
                leadership. {site.owner} understands the physical demands, production pressures, and everyday challenges
                that construction professionals face.
              </p>
              <p>
                Those experiences shaped her belief that every worker deserves to be heard, respected, and given the
                tools and knowledge to return home safely. At YSG, we build relationships, earn trust, and develop
                practical safety solutions grounded in real-world experience. Our passion comes from understanding the
                people under the hard hats, recognizing that they are more than just their trade and what is at stake
                every time they step onto a jobsite.
              </p>
            </div>
            <Link href="/why/story" className="link-arrow mt-9">
              Read why YSG exists <ArrowRight />
            </Link>
            <DetailStrip
              className="mt-14 max-w-2xl"
              items={[
                { src: "/images/about-01-mechanic.jpg", alt: "Dawn Yates working as a mechanic during her years in the skilled trades" },
                { src: "/images/about-02-family.jpg", alt: "Dawn Yates with family, reflecting the personal motivation behind Yates Safety Group" },
                { src: "/images/about-03-ironworker.jpg", alt: "Dawn Yates as an ironworker, one of her roles in more than three decades of construction" },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-28 border-t border-line pb-24 pt-20 md:pb-32 md:pt-24">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <p className="label label-red">Services</p>
              <h2 className="h-section mt-4">What we do.</h2>
              <p className="lede mt-5">
                From a safety lead on your project to a full program rewrite, every service is built specifically for
                your organization, your project, and your people.
              </p>
            </Reveal>
            <Link href="/services" className="link-arrow self-start md:self-end">
              All services <ArrowRight />
            </Link>
          </div>
          <div className="mt-14 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 4) * 70}>
                <ServiceTile service={s} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY BAND */}
      <section className="on-dark relative overflow-hidden bg-navy text-white">
        <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="label">Why Yates Safety Group</p>
            <blockquote className="mt-6">
              <p className="font-display text-[clamp(1.9rem,3.6vw,3.2rem)] font-bold leading-[1.1] tracking-[-0.025em] !text-white">
                &ldquo;Our commitment is not to help you meet the minimum. Our commitment is to Your People: the ones
                showing up at 6&nbsp;AM, doing the real work, counting on someone to have their back.&rdquo;
              </p>
              <footer className="label mt-8 !text-white/70">{site.owner}, Founder</footer>
            </blockquote>
            <Link href="/why/mission" className="link-arrow mt-10">
              Our promise <ArrowRight />
            </Link>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={100}>
            <ol className="divide-y divide-white/20 border-y border-white/20">
              {promise.map(([t, d], i) => (
                <li key={t} className="flex gap-6 py-7">
                  <span className="label mt-1.5 !text-white/75">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-xl font-bold !text-white">{t}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-white/75">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* DOCUMENTS ON THE HARD HAT */}
      <section className="overflow-hidden py-24 md:py-32">
        <div className="wrap grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="label label-red">
              Coming soon <span className="mx-2 text-line">/</span> Client portal
            </p>
            <h2 className="h-section mt-4">The 6&nbsp;a.m. orientation problem.</h2>
            <div className="mt-7 max-w-xl space-y-5 text-[1.05rem] text-steel">
              <p>
                Orientation starts at 6:00. Work starts at 6:30. The paperwork is sitting in someone&rsquo;s inbox until HR
                arrives at 8:00, and a journeyman welder gets sent home for the day.
              </p>
              <p>
                We are building a better way: a QR code on the hard hat that gives your superintendent immediate access to
                a worker&rsquo;s current training and compliance status, plus a secure folder for every client.
              </p>
            </div>
            <Link href="/client-portal" className="link-arrow mt-9">
              About the client portal <ArrowRight />
            </Link>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={100}>
            <div className="relative mx-auto flex max-w-[520px] items-center justify-center py-6">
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

      {/* RESOURCES */}
      <section className="border-t border-line bg-white py-24 md:py-32">
        <div className="wrap">
          <Reveal className="max-w-2xl">
            <p className="label label-red">Resource center</p>
            <h2 className="h-section mt-4">Free resources for your crew.</h2>
            <p className="lede mt-5">
              Safety knowledge should not depend on the size of your company. These are free, with no strings attached.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {resources.map((r, i) => (
              <Reveal key={r.title} delay={i * 80}>
                <Link href={r.href} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-concrete">
                    <Image src={r.img} alt={r.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold">{r.title}</h3>
                  <p className="mt-2 text-steel">{r.text}</p>
                  <span className="link-arrow mt-4">
                    Open <ArrowRight />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
