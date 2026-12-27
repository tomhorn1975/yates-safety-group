import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/content/services";
import { ArrowRight } from "./icons";

export function ServiceTile({ service, index }: { service: Service; index: number }) {
  return (
    <Link href={`/services/${service.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-concrete">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
          style={{ objectPosition: service.imagePosition ?? "50% 50%" }}
        />
        <span className="label absolute left-0 top-0 bg-paper px-3 py-1.5 !text-ink">
          Service {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="flex flex-1 flex-col border-b border-line pb-7 pt-5">
        <h3 className="text-[1.4rem] font-bold leading-[1.1] tracking-tight">{service.title}</h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-steel">{service.blurb}</p>
        <span className="link-arrow mt-auto self-start pt-6">
          Learn more <ArrowRight />
        </span>
      </div>
    </Link>
  );
}
