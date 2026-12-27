import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Crumb = { label: string; href?: string };

export function PageHero({
  label,
  title,
  lede,
  image,
  actions,
  crumbs,
  tall = false,
}: {
  label: string;
  title: string;
  lede?: string;
  image?: { src: string; alt: string; position?: string };
  actions?: ReactNode;
  crumbs?: Crumb[];
  tall?: boolean;
}) {
  return (
    <section className="border-b border-line">
      <div className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-14">
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          {crumbs && (
            <nav aria-label="Breadcrumb" className="label mb-8 flex flex-wrap gap-x-2">
              {crumbs.map((c, i) => (
                <span key={c.label} className="flex gap-2">
                  {c.href ? (
                    <Link href={c.href} className="underline-offset-4 hover:text-ink hover:underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-ink">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <span aria-hidden>/</span>}
                </span>
              ))}
            </nav>
          )}
          <p className="label label-red">{label}</p>
          <h1 className="h-display mt-5 max-w-[16ch] !text-[clamp(2.4rem,5vw,4.4rem)]">{title}</h1>
          {lede && <p className="lede mt-7">{lede}</p>}
          {actions && <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">{actions}</div>}
        </div>
        {image && (
          <div className="lg:col-span-5">
            <div className={`relative overflow-hidden bg-concrete ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
                style={{ objectPosition: image.position ?? "50% 50%" }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
