// Edit this file to add toolbox talks, support links, and local classes.
// Drop new PDFs in /public/resources and point `file` at them.

export type ToolboxTalk = {
  slug: string;
  title: string;
  summary: string;
  topic: string;
  /** path under /public — leave undefined to show "Coming soon" */
  file?: string;
  size?: string;
};

export const toolboxTalks: ToolboxTalk[] = [
  {
    slug: "heat-illness-prevention",
    title: "Heat Illness Prevention",
    summary: "Water, rest, shade. How to spot heat exhaustion and heat stroke, and what to do.",
    topic: "Heat",
    file: "/resources/ysg-toolbox-talk-heat-illness-prevention.pdf",
  },
  {
    slug: "ladder-safety",
    title: "Ladder Safety",
    summary: "Set it up right, climb it right, and know when not to use it.",
    topic: "Ladders",
    file: "/resources/ysg-toolbox-talk-ladder-safety.pdf",
  },
  {
    slug: "fall-protection-basics",
    title: "Fall Protection Basics",
    summary: "Why six feet matters, how to check your gear, and what rescue planning means.",
    topic: "Falls",
    file: "/resources/ysg-toolbox-talk-fall-protection-basics.pdf",
  },
  {
    slug: "checking-in-on-your-crew",
    title: "Checking In On Your Crew",
    summary: "How to notice when someone is struggling, how to ask, and where to send them for help.",
    topic: "Mental health",
    file: "/resources/ysg-toolbox-talk-checking-in-on-your-crew.pdf",
  },
];

export type SupportLink = {
  name: string;
  detail: string;
  action: string;
  href: string;
  /** emphasized crisis card */
  crisis?: boolean;
};

export const crisisLinks: SupportLink[] = [
  {
    name: "988 Suicide & Crisis Lifeline",
    detail:
      "Call or text 988, any time, day or night. Free and confidential. Veterans can press 1 after dialing 988.",
    action: "Visit 988lifeline.org",
    href: "https://988lifeline.org/",
    crisis: true,
  },
  {
    name: "Crisis Text Line",
    detail: "Prefer to text? Text HOME to 741741 to reach a trained crisis counselor.",
    action: "Visit crisistextline.org",
    href: "https://www.crisistextline.org/",
    crisis: true,
  },
];

export const mentalHealthLinks: SupportLink[] = [
  {
    name: "Construction Industry Alliance for Suicide Prevention (CIASP)",
    detail:
      "Toolbox talks, jobsite tools, training, and webinars built for construction. A strong place to start for contractors who want to act.",
    action: "Visit CIASP",
    href: "https://www.preventconstructionsuicide.com/",
  },
  {
    name: "Allied Construction Industries: Mental Health & Wellness",
    detail:
      "Resources for the commercial construction community, shared by ACI, the association Yates Safety Group is proud to be a member of.",
    action: "View the ACI resource page",
    href: "https://aci-web.com/safety/mental-health-and-wellness/",
  },
  {
    name: "SAMHSA National Helpline",
    detail:
      "Free, confidential, 24/7 treatment referral and information for mental health and substance use. Call 1-800-662-4357.",
    action: "Visit SAMHSA",
    href: "https://www.samhsa.gov/find-help/national-helpline",
  },
];

export type FreeClass = {
  title: string;
  date: string;
  location: string;
  provider: string;
  href: string;
};

/** Local classes are added here as they are confirmed. Empty list shows the "coming soon" state. */
export const localClasses: FreeClass[] = [];

export const nationalTraining: SupportLink[] = [
  {
    name: "CPWR Toolbox Talks & Hazard Alert Cards",
    detail:
      "The Center for Construction Research and Training publishes ready-to-use toolbox talks and hazard alert cards for construction trades.",
    action: "Browse CPWR toolbox talks",
    href: "https://www.cpwr.com/research/research-to-practice-r2p/r2p-library/toolbox-talks/",
  },
  {
    name: "CPWR Training Programs",
    detail: "Construction-specific training programs from CPWR. Check each course for current availability and pricing.",
    action: "View CPWR training",
    href: "https://www.cpwr.com/training/",
  },
  {
    name: "OSHA Susan Harwood Training Materials",
    detail:
      "Training materials developed by Harwood grantees, searchable by topic. Useful for building your own talks and training.",
    action: "Browse by topic",
    href: "https://www.osha.gov/harwoodgrants/grantmaterials/bytopic",
  },
];
