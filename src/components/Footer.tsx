import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { CredentialBadges } from "./CredentialBadges";

export function Footer() {
  return (
    <footer className="on-dark bg-ink pb-24 pt-20 text-white md:pb-12">
      <div className="wrap">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="inline-block rounded-sm bg-white p-4">
              <Image src="/brand/logo-full.png" alt="Yates Safety Group: Your cornerstone of safety" width={667} height={595} className="h-auto w-[150px]" />
            </div>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-white/70">
              Field-focused, people-first construction safety consulting and EHS services, from someone who spent{" "}
              {site.yearsInTrades} years in the skilled trades.
            </p>
            <CredentialBadges className="mt-8 max-w-xs" dark stack />
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="label !text-white/50">Services</h2>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="text-white/80 transition-colors hover:text-white">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="label !text-white/50">Company</h2>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                {[
                  ["Our Story", "/why/story"],
                  ["Mission & Promise", "/why/mission"],
                  ["Credentials", "/why/credentials"],
                  ["Resource Center", "/resources"],
                  ["Client Portal", "/client-portal"],
                  ["Free Consultation", "/consultation"],
                  ["Contact", "/contact"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-white/80 transition-colors hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="label !text-white/50">Reach Dawn</h2>
              <ul className="mt-5 space-y-3 text-[0.95rem]">
                <li>
                  <a href={`mailto:${site.email}`} className="break-all text-white/80 transition-colors hover:text-white">
                    {site.email}
                  </a>
                </li>
                {site.phone && (
                  <li>
                    <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="text-white/80 transition-colors hover:text-white">
                      {site.phone}
                    </a>
                  </li>
                )}
                {site.region && <li className="text-white/60">{site.region}</li>}
                {site.linkedin && (
                  <li>
                    <a href={site.linkedin} className="text-white/80 transition-colors hover:text-white" rel="noopener">
                      LinkedIn
                    </a>
                  </li>
                )}
              </ul>
              <p className="mt-8 border-l-2 border-red pl-4 text-[0.85rem] leading-relaxed text-white/70">
                If you or someone you know is in crisis, call or text <strong className="text-white">988</strong>.
              </p>
            </div>
          </div>
        </div>

        <hr className="rule mt-16" />
        <div className="mt-6 flex flex-col justify-between gap-3 text-[0.8rem] text-white/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Yates Safety Group. All rights reserved.</p>
          <p className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
