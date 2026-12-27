"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Brand } from "./Brand";
import { Chevron, Close, Mail, Menu, Phone } from "./icons";
import { nav, site } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const barRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(72);
  const [expanded, setExpanded] = useState<string | null>(null);

  // Overlay starts exactly where the sticky bar ends, wherever the page is scrolled to.
  useEffect(() => {
    if (open && barRef.current) setMenuTop(Math.round(barRef.current.getBoundingClientRect().bottom));
  }, [open]);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

  return (
    <>
      {/* utility bar — scrolls away; only the main bar is sticky */}
      <div className="on-dark hidden bg-ink md:block">
        <div className="wrap flex h-9 items-center justify-between">
          <p className="label !text-white/70">
            WBENC-Certified <span className="mx-2 text-white/30">/</span> Woman-Owned{" "}
            <span className="mx-2 text-white/30">/</span> ACI Member
          </p>
          <div className="flex items-center gap-6">
            {site.phone && (
              <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="label !text-white/80 hover:!text-white">
                {site.phone}
              </a>
            )}
            <a href={`mailto:${site.email}`} className="label !text-white/80 hover:!text-white">
              {site.email}
            </a>
          </div>
        </div>
      </div>

    <header ref={barRef} className="sticky top-0 z-50 border-b border-line bg-paper">
      {/* main bar */}
      <div className="wrap flex h-[72px] items-center justify-between md:h-[84px]">
        <Brand />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1.5 px-4 py-2 text-[0.95rem] font-semibold transition-colors hover:text-navy ${
                    isActive(item.href) ? "text-navy" : "text-ink"
                  }`}
                >
                  {item.label}
                  <Chevron className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                </Link>
                <div className="invisible absolute left-0 top-full z-10 w-[22rem] pt-3 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="border border-line bg-paper p-2 shadow-[0_12px_32px_-18px_rgba(11,26,46,0.35)]">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-sm px-4 py-3 transition-colors hover:bg-concrete/70">
                          <span className="block text-[0.95rem] font-semibold text-ink">{c.label}</span>
                          <span className="mt-0.5 block text-[0.85rem] leading-snug text-steel">{c.blurb}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={`px-4 py-2 text-[0.95rem] font-semibold transition-colors hover:text-navy ${
                  isActive(item.href) ? "text-navy" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ),
          )}
          <Link href="/consultation" className="btn btn-primary ml-3 !min-h-11 !px-5 !py-2 !text-[0.95rem]">
            Free Consultation
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          style={{ top: menuTop }}
          className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-paper lg:hidden"
        >
          <nav aria-label="Mobile" className="wrap pb-32 pt-2">
            <ul className="divide-y divide-line">
              <li>
                <Link href="/" className="block py-4 font-display text-2xl font-bold">
                  Home
                </Link>
              </li>
              {nav.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between py-4 font-display text-2xl font-bold"
                        aria-expanded={expanded === item.label}
                        onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                      >
                        {item.label}
                        <Chevron className={`h-5 w-5 transition-transform ${expanded === item.label ? "rotate-180" : ""}`} />
                      </button>
                      {expanded === item.label && (
                        <ul className="mb-4 space-y-1 border-l-2 border-red pl-4">
                          <li>
                            <Link href={item.href} className="block py-2 text-steel">
                              Overview
                            </Link>
                          </li>
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} className="block py-2 font-semibold">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link href={item.href} className="block py-4 font-display text-2xl font-bold">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <p className="label mt-8 !text-steel">WBENC-Certified / Woman-Owned / ACI Member</p>
          </nav>
        </div>
      )}

      {/* mobile action bar */}
      {!open && (
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-paper md:hidden">
          <a
            href={site.phone ? `tel:${site.phone.replace(/[^\d+]/g, "")}` : `mailto:${site.email}`}
            className="flex min-h-14 items-center justify-center gap-2 border-r border-line text-[0.95rem] font-semibold"
          >
            {site.phone ? <Phone /> : <Mail />}
            {site.phone ? "Call" : "Email Dawn"}
          </a>
          <Link
            href="/consultation"
            className="flex min-h-14 items-center justify-center bg-red text-[0.95rem] font-semibold text-white"
          >
            Free consultation
          </Link>
        </div>
      )}
    </header>
    </>
  );
}
