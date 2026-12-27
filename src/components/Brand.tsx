import Image from "next/image";
import Link from "next/link";

/** Y mark from the supplied logo + live-text wordmark set to match it. */
export function Brand({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Yates Safety Group — home" className={`inline-flex items-center gap-3.5 ${className}`}>
      <Image
        src="/brand/logo-mark.png"
        alt=""
        width={386}
        height={280}
        priority
        className="h-[36px] w-auto md:h-[42px]"
      />
      <span className="flex flex-col leading-none">
        <span
          className="font-brand text-[1.45rem] tracking-[0.03em] text-steel md:text-[1.65rem]"
          style={{ fontWeight: 800, fontVariationSettings: '"wdth" 125' }}
        >
          YATES
        </span>
        <span
          className="mt-1 font-brand text-[0.62rem] uppercase tracking-[0.2em] text-navy md:text-[0.68rem]"
          style={{ fontWeight: 700, fontVariationSettings: '"wdth" 112' }}
        >
          Safety Group
        </span>
      </span>
    </Link>
  );
}
