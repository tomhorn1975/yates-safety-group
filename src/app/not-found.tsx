import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="py-28 md:py-40">
      <div className="wrap">
        <p className="label label-red">404</p>
        <h1 className="h-display mt-5 max-w-[14ch]">That page isn&rsquo;t here.</h1>
        <p className="lede mt-7">It may have moved, or the link may be off by a character. Let&rsquo;s get you back on site.</p>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
          <Link href="/" className="btn btn-primary">
            Back to home <ArrowRight />
          </Link>
          <Link href="/services" className="link-arrow self-center">
            See our services <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
