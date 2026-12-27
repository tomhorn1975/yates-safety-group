import Image from "next/image";
import { site } from "@/content/site";
import { External } from "./icons";

/**
 * Typographic stand-ins for the WBENC and ACI marks.
 * Replace with the official artwork once supplied (WBENC issues a logo kit to certified firms).
 */
export function CredentialBadges({
  className = "",
  dark = false,
  stack = false,
}: {
  className?: string;
  dark?: boolean;
  /** always one badge per row (use in narrow columns) */
  stack?: boolean;
}) {
  const item = `group flex items-start gap-3 border px-4 py-3 transition-colors ${
    dark ? "border-white/20 hover:border-white/50" : "border-line bg-white hover:border-ink"
  }`;
  return (
    <ul className={`flex flex-col gap-3 ${stack ? "" : "sm:flex-row"} ${className}`}>
      <li>
        <a href={site.links.wbenc} target="_blank" rel="noopener noreferrer" className={item}>
          {site.wbencLogo ? (
            <span className={dark ? "inline-block rounded-sm bg-white px-2 py-1" : ""}>
              <Image
                src={site.wbencLogo}
                alt="Certified WBENC Women's Business Enterprise"
                width={96}
                height={58}
                className="block h-auto w-[60px]"
              />
            </span>
          ) : (
            <>
              <span className="mt-0.5 h-8 w-1 bg-red" aria-hidden />
              <span>
                <span className={`block text-[0.95rem] font-semibold leading-tight ${dark ? "text-white" : "text-ink"}`}>
                  WBENC-Certified
                </span>
                <span className={`label mt-1 block !text-[0.68rem] ${dark ? "!text-white/60" : ""}`}>
                  Women&rsquo;s Business Enterprise
                </span>
              </span>
            </>
          )}
          <External className={`ml-auto mt-1 opacity-0 transition-opacity group-hover:opacity-70 ${dark ? "text-white" : "text-ink"}`} />
        </a>
      </li>
      <li>
        <a href={site.links.aci} target="_blank" rel="noopener noreferrer" className={item}>
          <span className="mt-0.5 h-8 w-1 bg-navy" aria-hidden />
          <span>
            <span className={`block text-[0.95rem] font-semibold leading-tight ${dark ? "text-white" : "text-ink"}`}>
              ACI Member
            </span>
            <span className={`label mt-1 block !text-[0.68rem] ${dark ? "!text-white/60" : ""}`}>
              Allied Construction Industries
            </span>
          </span>
          <External className={`mt-1 opacity-0 transition-opacity group-hover:opacity-70 ${dark ? "text-white" : "text-ink"}`} />
        </a>
      </li>
    </ul>
  );
}
