# Review notes for Dawn and Tom

This is the working checklist for the review session. Nothing here blocks looking at the site; items marked **before launch** must be done before it goes live.

## 1. Removed from the earlier version, and why

The previous single-page site had content that would have hurt credibility or lost leads. It has been removed or replaced:

- **Three 5-star testimonials** from an anonymous "General Contractor," "Safety Director," and "Project Manager." No real client was named. The site now has *no* testimonials section. Add real, named, permission-granted ones when you have them.
- **"100% Field-First Approach" and "8 Core Service Areas"** stat tiles. Invented numbers. Replaced with facts only (22 years, WBENC, ACI).
- **An "OSHA Compliance" credential badge.** OSHA does not certify consultants, and the badge read as if it did. Removed.
- **A contact form that said "Sent" but sent nothing.** Every inquiry would have been silently lost. Replaced with a real form (see section 3).
- **"Request Access" / "Access Resources" buttons** on the free resources that just scrolled to the form. The resources are now real, free, and open.

## 2. Needs Dawn's confirmation

**Facts**
- [ ] Phone number (shows in header, footer, contact page, and the mobile "Call" button once added in `site.ts`)
- [ ] Service region (e.g. "Greater Cincinnati"). Not shown anywhere until confirmed. ACI is Cincinnati-based, which suggests it.
- [ ] LinkedIn URL
- [ ] "Dawn personally responds within one business day." Carried over from the old site. Confirm she can keep it.
- [ ] Which name to use in public: "Dawn Yates" (used throughout) or "Theadesa Yates"
- [ ] The line that Dawn contributed to ACI's Mental Health & Wellness resources (Our Story and Credentials pages). Written from her note ("That was me 🙂"). Confirm the wording.

**Words**
- [ ] The founder quote and mission statement (carried over from the old site). Confirm they are hers.
- [ ] **Our Story** is written in third person from the facts in the old site and her email. Her own words, in first person, would be stronger: where in the trades she started, a moment that changed how she saw safety, why she started YSG. Drop into `src/app/why/story/page.tsx`.
- [ ] "What comes with the name" (Mission & Promise). Drafted around the logo's cornerstone idea and the fact that her name is on the work. Replace with her real meaning if different.
- [ ] The four "promise" statements (Mission & Promise page). Adapted from the old site's pillars plus "More than the minimum." Edit freely.
- [ ] Every service page's *who it's for / what you get / how it works / FAQs* are drafts written from the old site's one-line descriptions. They do not mention prices, timelines, or specific deliverables, because those are Dawn's to define. Add specifics.
- [ ] **Compare against Dawn's brain-dump document.** It was not available when this was built. The 8 services came from the old site.

**Credentials**
- [ ] Official WBENC logo/badge (WBENC gives certified firms a logo kit) and ACI member logo. The site currently uses typographic stand-ins in `CredentialBadges.tsx`.
- [ ] Photo of Dawn for Our Story: set `dawnPhoto` in `site.ts`.
- [ ] Real photos of her crews and job sites to replace stock where possible.
- [ ] A vector (SVG) version of the logo. The supplied PNG is fine on screen but soft in print.
- [ ] Is "OSHA 10/30" something she can teach as an authorized outreach trainer? If so, add it to Training. It is deliberately not claimed anywhere now.

**Toolbox talks**
- [ ] Dawn should review the four starter talks (heat illness, ladders, fall protection, checking in on your crew) before they are public. They are written from standard OSHA and NIOSH guidance, but they carry her name. Edit in `scripts/build-toolbox-talks.mjs`, then `npm run build:talks`.
- [ ] A free-classes list for the region. The page shows an honest "we are building this list" state plus real national free training links (CPWR, OSHA Harwood materials) until local classes are added.

## 3. Before launch

- [ ] **Connect the consultation form.** Needs a Resend account, verified domain, and three environment variables. See README. Until then the form says "email Dawn directly." Test it end to end before launch.
- [ ] **Deploy** to Vercel and point the Namecheap domain at it (DNS records from Vercel).
- [ ] **Namecheap password:** Dawn emailed it in plain text. She should change it and turn on two-factor authentication. Do not put it in any tool, builder, or repo.
- [ ] **Privacy Policy and Terms** are starter drafts. Have counsel review them, especially before the portal launches.
- [ ] **Old site:** the previous version is still live at the GitHub Pages address from `main`. This rebuild is on the `next-site` branch. Merging to `main` takes the Pages version down, so deploy to Vercel first.
- [ ] **Open the site to search engines.** Until launch the site sends `noindex` and `robots.txt` blocks all crawlers, so the review link will not show up in Google. At launch, set `ALLOW_INDEXING=1` in the production environment and redeploy.
- [ ] Add analytics if wanted. None is installed, which is why there is no cookie banner.

## 4. Phase 2: client document portal and QR hard-hat stickers

The site has a "Client Portal: coming soon" page and a teaser on the home page that explains the 6 a.m. orientation problem. The phone screen and QR on those pages are **illustrations with sample data**, labeled as such. The QR is decorative, not scannable.

The real build needs a backend (auth, database, file storage) and a few decisions first:

- **Privacy is the hard part.** Drug-screen results are confidential. The plan on the site says a scan shows *compliance status and dates only, never underlying results, and only to authenticated, authorized users*. Keep to that. Do not build a public, no-login QR page that reveals any drug-screen information. Have an attorney review before launch.
- **QR codes** should carry a long random token, not a name or ID, and be revocable and re-issuable. Log every scan.
- **Roles:** YSG admin (Dawn), client admin, client viewer (GC/superintendent). Enforce access on the server, not just in the interface. Two-factor for admins.
- **Where it lives:** a separate app or route group on the same domain (e.g. `portal.yatessafetygroup.com`), on a stack with real auth and a database (Vercel + Neon/Supabase + Clerk or similar).
- The mobile scan page must load fast on a weak cellular signal.

The full spec for this phase is in [docs/phase-2-portal-spec.md](docs/phase-2-portal-spec.md).
