import Image from "next/image";

/**
 * A quiet supporting photo: small, slightly desaturated, hairline-framed.
 * Use alt="" for purely decorative shots.
 */
export function SupportImage({
  src,
  alt = "",
  aspect = "aspect-[4/3]",
  position = "50% 50%",
  sizes = "(min-width: 1024px) 30vw, 100vw",
  className = "",
}: {
  src: string;
  alt?: string;
  aspect?: string;
  position?: string;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-concrete ${aspect} ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover saturate-[.85]" style={{ objectPosition: position }} />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/10" aria-hidden />
    </div>
  );
}

/** Three small detail shots in a row, used as texture under a paragraph of text. */
export function DetailStrip({ items, className = "" }: { items: { src: string; alt?: string; position?: string }[]; className?: string }) {
  return (
    <div className={`grid grid-cols-3 gap-3 sm:gap-4 ${className}`}>
      {items.map((i) => (
        <SupportImage key={i.src} src={i.src} alt={i.alt ?? ""} position={i.position} aspect="aspect-[4/5] sm:aspect-[4/3]" sizes="(min-width: 1024px) 18vw, 30vw" />
      ))}
    </div>
  );
}
