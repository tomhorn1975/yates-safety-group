// Single source of truth for contact details and credentials.
// Anything set to null is simply not rendered anywhere on the site.

export const site = {
  name: "Yates Safety Group",
  short: "YSG",
  url: "https://yatessafetygroup.com",
  tagline: "Your cornerstone of safety",
  description:
    "Yates Safety Group is a woman-owned construction safety and EHS consulting firm. Field-focused safety leadership, audits, OSHA compliance, training, and documentation — built around your people.",
  owner: "Dawn Yates",
  email: "Dawn@yatessafetygroup.com",
  phone: null as string | null, // e.g. "(513) 555-0123" — shows in header, footer and contact page when set
  region: null as string | null, // e.g. "Greater Cincinnati" — shows in credentials strip when set
  linkedin: null as string | null,
  yearsInTrades: 21,
  yearsInSafetyLeadership: 13,
  wbencLogo: "/images/wbenc-certified-logo.jpg" as string | null,
  responseTime: "one business day",
  dawnPhoto: null as string | null, // e.g. "/images/dawn.jpg" — shows on the Our Story page when set
  links: {
    wbenc: "http://www.wbenclink.org/",
    aci: "https://aci-web.com/",
    aciMentalHealth: "https://aci-web.com/safety/mental-health-and-wellness/",
  },
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; blurb: string }[];
};

export const nav: NavItem[] = [
  { label: "Services", href: "/services" },
  {
    label: "Why YSG",
    href: "/why",
    children: [
      { label: "Our Story", href: "/why/story", blurb: "21 years in the skilled trades, and why YSG exists." },
      { label: "Mission & Promise", href: "/why/mission", blurb: "What we promise you and, above all, your people." },
      { label: "Credentials", href: "/why/credentials", blurb: "WBENC-certified. ACI member." },
    ],
  },
  {
    label: "Resource Center",
    href: "/resources",
    children: [
      { label: "Toolbox Talks", href: "/resources/toolbox-talks", blurb: "Free, printable talks for your next crew meeting." },
      { label: "Construction Mental Health", href: "/resources/mental-health", blurb: "Support and tools for the trades." },
      { label: "Free Local Classes", href: "/resources/free-classes", blurb: "Free training you can attend or share." },
    ],
  },
  { label: "Client Portal", href: "/client-portal" },
];
