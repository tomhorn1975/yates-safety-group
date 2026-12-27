import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { ArrowRight, Check, Chevron } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServiceTile } from "@/components/ServiceTile";
import { SupportImage } from "@/components/SupportImage";
import { getService, serviceAside, services } from "@/content/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.blurb,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { images: [{ url: s.image, alt: s.imageAlt }] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const index = services.findIndex((s) => s.slug === service.slug);
  const aside = serviceAside[service.slug];
  const related = service.related.map((r) => getService(r)).filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
        label={`Service ${String(index + 1).padStart(2, "0")}`}
        title={service.title}
        lede={service.summary}
        image={{ src: service.image, alt: service.imageAlt, position: service.imagePosition }}
        actions={
          <Link href="/consultation" className="btn btn-primary">
            Request a free consultation <ArrowRight />
          </Link>
        }
      />

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="label label-red">Who this is for</p>
              <p className="mt-4 text-[1.1rem] leading-relaxed">{service.who}</p>
              {aside && (
                <SupportImage src={aside.src} alt={aside.alt} position={aside.position} className="mt-10 hidden max-w-sm md:block" />
              )}
            </div>
          </aside>

          <div className="space-y-20 lg:col-span-8">
            <Reveal>
              <h2 className="text-3xl font-extrabold md:text-4xl">What you get</h2>
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {service.gets.map((g) => (
                  <li key={g} className="flex gap-4 py-5">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-red" />
                    <span className="text-[1.05rem]">{g}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <h2 className="text-3xl font-extrabold md:text-4xl">How it works</h2>
              <ol className="mt-8 grid gap-8 md:grid-cols-3">
                {service.steps.map((st, i) => (
                  <li key={st.title} className="border-t-2 border-ink pt-5">
                    <span className="font-display text-5xl font-extrabold leading-none text-navy">{i + 1}</span>
                    <h3 className="mt-4 text-xl font-bold">{st.title}</h3>
                    <p className="mt-2 text-[0.95rem] text-steel">{st.text}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal>
              <h2 className="text-3xl font-extrabold md:text-4xl">Common questions</h2>
              <div className="mt-8 divide-y divide-line border-y border-line">
                {service.faqs.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[1.1rem] font-semibold [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <Chevron className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 max-w-2xl text-steel">{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-20 md:py-24">
        <div className="wrap">
          <h2 className="text-3xl font-extrabold md:text-4xl">Related services</h2>
          <div className="mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:max-w-3xl">
            {related.map((s) => (
              <ServiceTile key={s.slug} service={s} index={services.findIndex((x) => x.slug === s.slug)} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
