export type Service = {
  slug: string;
  title: string;
  /** One sentence for the tile */
  blurb: string;
  /** Lead paragraph on the detail page */
  summary: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  who: string;
  gets: string[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "safety-staffing-leadership",
    title: "Safety Staffing & Leadership",
    blurb:
      "Interim Safety Directors, Project Safety Managers, and field safety support, scaled to your project timeline and complexity.",
    summary:
      "Some projects need a safety leader on site every day. Some need one for a few months while you hire. We put experienced, field-tested safety professionals where you need them, for as long as you need them.",
    image: "/images/service-01-safety-staffing-leadership.jpg",
    imageAlt: "A safety lead briefing a crew with a clipboard on a construction site",
    imagePosition: "50% 30%",
    who: "General contractors, subcontractors, and owners who need safety leadership on a project or through a busy stretch, without committing to a full-time hire before they are ready.",
    gets: [
      "Interim Safety Director coverage while you recruit or grow",
      "Project Safety Managers matched to your trade and project type",
      "Field safety support: daily presence, pre-task planning, and corrective follow-through",
      "Direct coordination with your project managers, superintendents, and foremen",
      "Support that scales up or down as the project does",
    ],
    steps: [
      { title: "Talk it through", text: "We learn your projects, your trades, your schedule, and where safety is stretched thin." },
      { title: "Match the right person", text: "The safety lead has to fit the work and the crew. We match for both." },
      { title: "Show up and adjust", text: "Boots on the ground, regular check-ins, and a plan we adjust as the job changes." },
    ],
    faqs: [
      { q: "Is this a full-time hire?", a: "It can be, but it does not have to be. Coverage is built around your project: part-time, project-based, or interim. Tell us the scope and we will tell you what makes sense." },
      { q: "Can you support more than one project?", a: "Yes. Many clients start with one project and add support as work grows. We will look at the schedule with you." },
    ],
    related: ["safety-audits-inspections", "safety-culture-leadership-coaching"],
  },
  {
    slug: "safety-audits-inspections",
    title: "Safety Audits & Inspections",
    blurb:
      "Site audits that close the gap between your written safety program and how work actually gets done in the field.",
    summary:
      "A program on paper only protects people if it matches what happens on the deck, in the trench, and on the lift. Our audits walk the work, compare it to your program and the standards, and give you a short list of what to fix first.",
    image: "/images/service-02-safety-audits-inspections.jpg",
    imageAlt: "Two professionals inspecting conduit and electrical work on a construction site",
    imagePosition: "50% 40%",
    who: "Contractors preparing for an owner or GC review, companies that have had a near miss or an incident, and anyone who suspects the written program and the field have drifted apart.",
    gets: [
      "A site walk-through of real work in progress, not just paperwork",
      "Findings written in plain language and ranked by risk",
      "Corrective actions you can assign to a person and a date",
      "A debrief with your supers and foremen, not just management",
      "Follow-up to confirm that fixes actually happened",
    ],
    steps: [
      { title: "Scope the audit", text: "We agree on what we are looking at: a project, a trade, or the whole operation." },
      { title: "Walk the work", text: "We observe, talk to the crew, and check the field against your program and applicable standards." },
      { title: "Report and follow up", text: "You get prioritized findings and a clear path to close them, then we check back." },
    ],
    faqs: [
      { q: "Will the audit tell my crew they are in trouble?", a: "No. We audit the system, not the people. The goal is to find what is not working before an incident or an inspector does." },
      { q: "Do you audit subcontractors too?", a: "Yes. Subcontractor safety is often where the gaps are, and we can include it in the scope." },
    ],
    related: ["osha-compliance-investigation", "risk-assessment-hazard-analysis"],
  },
  {
    slug: "osha-compliance-investigation",
    title: "OSHA Compliance and Investigation",
    blurb:
      "Expert guidance through inspections, citations, corrective action planning, and emergency OSHA call-out response.",
    summary:
      "Whether you are preparing for an inspection or dealing with one, you should not be working it out alone. We help you understand what OSHA is looking at, respond to what they find, and put corrective actions in place that hold up.",
    image: "/images/service-03-osha-compliance-investigation.jpg",
    imageAlt: "Red hard hat, fall-protection harness, and OSHA 1926 construction standards book",
    who: "Employers facing an OSHA inspection or citation, companies investigating an incident, and contractors who want to be ready before anyone knocks on the door.",
    gets: [
      "Inspection readiness reviews before OSHA arrives",
      "Guidance through the inspection process and what to expect",
      "Help understanding citations and your options",
      "Corrective action planning and documentation",
      "Incident investigation that finds root causes, not just blame",
    ],
    steps: [
      { title: "Get oriented", text: "We start with what has happened or what is coming, and what is at stake." },
      { title: "Build the response", text: "Documentation, corrective actions, and communication, organized and on time." },
      { title: "Close it out", text: "We help you fix the cause so the same problem does not come back." },
    ],
    faqs: [
      { q: "Can you help after we have already received a citation?", a: "Yes. We help you read it, plan the corrective actions, and prepare your response. For legal advice, you should also involve an attorney." },
      { q: "Is this the same as emergency call-out?", a: "They work together. Call-out is rapid response when an inspection or incident cannot wait. This service covers the full process around it." },
    ],
    related: ["emergency-response-osha-call-out", "safety-audits-inspections"],
  },
  {
    slug: "risk-assessment-hazard-analysis",
    title: "Risk Assessment and Hazard Analysis",
    blurb:
      "JHA, PTP, and HRA planning for high-risk activities: fall protection, LOTO, confined space, crane, rigging, and excavation.",
    summary:
      "The most serious injuries happen during the highest-risk work. We help you plan that work before it starts, with job hazard analyses and pre-task plans that your crew can actually use, not forms that get filled out and filed.",
    image: "/images/service-04-risk-assessment-hazard-analysis.jpg",
    imageAlt: "Workers handling cables at an orange gang box on a construction site",
    imagePosition: "50% 35%",
    who: "Contractors and trade partners performing work at height, in confined spaces, around cranes and rigging, in excavations, or with energy that has to be controlled.",
    gets: [
      "Job Hazard Analyses (JHA) written with the crew who does the work",
      "Pre-Task Plans (PTP) that fit on a clipboard and get used",
      "High-risk activity planning: fall protection, lockout/tagout, confined space, crane and rigging, excavation",
      "Hierarchy-of-controls thinking, so hazards are eliminated or reduced first, not just covered by PPE",
      "Review and coaching for foremen on running a good pre-task meeting",
    ],
    steps: [
      { title: "Identify the high-risk work", text: "We look at your schedule and flag the activities that deserve the most planning." },
      { title: "Plan it with the crew", text: "The people doing the work know the hazards best. We build the plan with them." },
      { title: "Make it stick", text: "Simple tools, field coaching, and a check that the plan matches the work." },
    ],
    faqs: [
      { q: "What is the difference between a JHA and a PTP?", a: "A JHA breaks a task into steps and identifies hazards and controls ahead of time. A PTP is the daily, site-specific check that confirms those controls are in place today." },
      { q: "Can you build these for our specific trade?", a: "Yes. A good plan for steel erection looks nothing like a good plan for excavation, and we write them that way." },
    ],
    related: ["training-program-development", "safety-audits-inspections"],
  },
  {
    slug: "training-program-development",
    title: "Training & Program Development",
    blurb:
      "OSHA-compliant training, drug-free workplace policies, toolbox talks, and safety programs written in plain language your workforce will use.",
    summary:
      "A safety program nobody reads does not protect anybody. We write programs and run training in plain language, built around the work your people do, including drug-free workplace policies that are clear, consistent, and fair.",
    image: "/images/service-05-training-program-development.jpg",
    imageAlt: "Hands-on safety training demonstration with construction workers",
    imagePosition: "50% 30%",
    who: "Contractors building or refreshing a safety program, companies that need a drug-free workplace policy in place, and crews that need training that is not just a slideshow.",
    gets: [
      "Written safety programs and manuals that match how you work",
      "Drug-free workplace policy development and management",
      "Toolbox talks your foremen can deliver with confidence",
      "OSHA-compliant training for your workforce",
      "Orientation content for new hires and visiting trades",
    ],
    steps: [
      { title: "Assess what you have", text: "We review your current programs and training against the work and the requirements." },
      { title: "Write it in plain language", text: "Short, direct, and specific to your operation, so people read it." },
      { title: "Train and reinforce", text: "We deliver the training or equip your leaders to, and keep it current." },
    ],
    faqs: [
      { q: "Can you manage our drug-free workplace program?", a: "Yes. We can develop the policy and manage the program so it stays consistent and documented. Ask us how that connects to our Document Management service." },
      { q: "Are your toolbox talks free?", a: "Some are. Visit our Resource Center for free, printable toolbox talks you can use today." },
    ],
    related: ["document-management-prequalification", "safety-culture-leadership-coaching"],
  },
  {
    slug: "safety-culture-leadership-coaching",
    title: "Safety Culture and Leadership Coaching",
    blurb:
      "Close the gap between written programs and field reality through leadership coaching, accountability strategies, and culture improvement.",
    summary:
      "Culture is what people do when nobody is watching. We coach supervisors and leaders on how to make safety part of how the work gets run, not an extra thing on the side of it.",
    image: "/images/service-06-safety-culture-leadership-coaching.png",
    imageAlt: "A toolbox talk crew huddle with construction workers in hard hats and high-visibility vests",
    who: "Owners, superintendents, and foremen who want safety to be something their crews believe in, not just something they are told to do.",
    gets: [
      "One-on-one and small-group coaching for supervisors and foremen",
      "Accountability systems that are fair and consistent",
      "Practical ways to run better pre-task meetings and crew talks",
      "Support for building a speak-up culture where people can stop work",
      "Attention to the whole person, including mental health on the job site",
    ],
    steps: [
      { title: "Listen first", text: "We talk to leaders and crews to understand how safety is really experienced." },
      { title: "Coach the leaders", text: "We work with the people who set the tone: owners, supers, and foremen." },
      { title: "Build habits that last", text: "Small, repeatable practices beat big programs that fade after a month." },
    ],
    faqs: [
      { q: "Is this classroom training?", a: "It can include that, but most of the work happens in the field with your leaders, in real situations." },
      { q: "How do you measure culture?", a: "We look at what is observable: how pre-task meetings go, how often people stop work, how incidents and near misses are reported and handled." },
    ],
    related: ["training-program-development", "safety-staffing-leadership"],
  },
  {
    slug: "document-management-prequalification",
    title: "Document Management and Prequalifications",
    blurb:
      "Organized, accessible safety documentation and GC prequalification support, so the right records are there when your crew needs them.",
    summary:
      "Missing paperwork costs real money. A journeyman gets sent home because the training record is in someone's inbox. A bid stalls because the prequalification package is not ready. We organize your safety documents so they are there when you need them.",
    image: "/images/service-07-document-management-prequalification.jpg",
    imageAlt: "Contractor prequalification dashboard on a monitor showing Avetta and ISNetwork interfaces",
    who: "Contractors who lose time to missing records, companies pursuing work with GCs that require prequalification, and anyone who wants training and drug-screen records easy to find and share.",
    gets: [
      "Organized safety documentation for your company and your workers",
      "GC and owner prequalification package support",
      "Drug-free workplace and training records kept current",
      "A secure client portal for sharing documents is planned",
      "QR-based worker verification for job-site orientation is planned",
    ],
    steps: [
      { title: "Find out what you have", text: "We inventory your documents, training records, and prequalification requirements." },
      { title: "Organize it", text: "One place, clear names, and expiration dates tracked, so nothing lapses quietly." },
      { title: "Make it accessible", text: "The right people get the right access, so records are there at 6 a.m., not 8." },
    ],
    faqs: [
      { q: "What is the client portal?", a: "A secure place where we can share your records with you and, with your permission, with your GC. It is planned. See the Client Portal page for details." },
      { q: "Is worker drug-screen information kept private?", a: "It will be. We treat it as confidential. The plan for worker verification is to show compliance status only, never underlying results, and only to people who are authorized." },
    ],
    related: ["training-program-development", "osha-compliance-investigation"],
  },
  {
    slug: "emergency-response-osha-call-out",
    title: "Emergency Response & OSHA Call Out",
    blurb:
      "Rapid, experienced response when an incident or OSHA inspection can't wait. When something goes wrong, you should not have to search for help.",
    summary:
      "When an incident happens or an OSHA compliance officer shows up at the gate, the first hours matter. We are the call you make so that you are not figuring it out alone.",
    image: "/images/service-08-emergency-response-osha-callout.jpg",
    imageAlt: "Two safety professionals coordinating on a construction site with a clipboard",
    imagePosition: "50% 40%",
    who: "Contractors who want an experienced safety professional on the line when an incident or an OSHA inspection can't wait.",
    gets: [
      "Rapid-response support during an incident or inspection",
      "Guidance on what to say, what to document, and who to notify",
      "On-site support when the situation calls for it",
      "Help organizing records and information for the inspection",
      "Follow-up investigation and corrective action planning",
    ],
    steps: [
      { title: "You call", text: "Reach out to us the moment you know. Earlier is always better." },
      { title: "We respond", text: "Calm, experienced guidance for the next steps, and on site where needed." },
      { title: "We follow through", text: "Investigation, corrective actions, and documentation after the dust settles." },
    ],
    faqs: [
      { q: "Do I need to be an existing client?", a: "No. Reach out anyway. Many clients first call us when something has already happened." },
      { q: "How do I reach you in an emergency?", a: "Use the contact details on our Contact page and say it is urgent. Dawn reviews every message personally." },
    ],
    related: ["osha-compliance-investigation", "safety-staffing-leadership"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Small supporting photo shown beside "Who this is for" on each service page. */
export const serviceAside: Record<string, { src: string; alt: string; position?: string }> = {
  "safety-staffing-leadership": { src: "/images/svc2-staffing.jpg", alt: "A safety lead and a project manager reviewing plans together at a table", position: "50% 30%" },
  "safety-audits-inspections": { src: "/images/svc2-audits.jpg", alt: "A clipboard holding a handwritten inspection checklist" },
  "osha-compliance-investigation": { src: "/images/svc2-osha.jpg", alt: "A road-work warning sign beside a job site", position: "50% 55%" },
  "risk-assessment-hazard-analysis": { src: "/images/svc2-risk.jpg", alt: "A worker on scaffolding high above the ground", position: "35% 40%" },
  "training-program-development": { src: "/images/svc2-training.jpg", alt: "Two presenters leading a safety training session in a classroom" },
  "safety-culture-leadership-coaching": { src: "/images/svc2-culture.jpg", alt: "Construction workers in hard hats and vests standing close together as a crew", position: "50% 50%" },
  "document-management-prequalification": { src: "/images/svc2-documents.jpg", alt: "Two colleagues reviewing records together on a laptop" },
  "emergency-response-osha-call-out": { src: "/images/svc2-emergency.jpg", alt: "An open first-aid bag with supplies laid out", position: "50% 45%" },
};
