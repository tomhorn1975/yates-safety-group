# Yates Safety Group: AI website builder prompt kit

**For Tom, not for the builder (delete this box before pasting):**

- Paste the prompts below **one at a time**, in order. Most builders do better with 3 focused prompts than 1 giant one.
- Anywhere you see **[BRACKETS]**, fill in the real answer from Dawn's brain dump before pasting. The brain dump attachments did not come through, so the services list in Prompt 2 is built from her email plus the two reference sites. Check it against her document.
- Things to collect from Dawn: logo (if any), headshot and job-site photos, official WBENC logo/badge, ACI logo, phone number, service region, trade background, mission statement, the meaning of the name "Yates", and any real testimonials.
- **Do not paste the Namecheap login into any builder.** The builder will give you DNS records (an A record and CNAME) to add inside Namecheap yourself. Also tell Dawn the password is now sitting in plain text in email: she should change it and turn on two-factor authentication.

---

# PROMPT 1 OF 3: Brand, design system, and rules

*(paste from here)*

You are building the website for **Yates Safety Group (YSG)**, a woman-owned construction safety consulting firm. Domain: **yatessafetygroup.com**. The owner is **[Theadesa "Dawn" Yates: confirm preferred name]**, who spent **22 years in the skilled trades** before starting YSG. YSG is **WBENC-certified** (Women's Business Enterprise National Council) and a member of **Allied Construction Industries (ACI)**.

**Audience:** general contractors, subcontractors, project managers, superintendents, and owners of small and mid-size construction companies. They are practical and busy, and many will read this on a phone from a truck or a job trailer. They distrust corporate fluff.

**What the site must do:** (1) make a skeptical contractor trust Dawn within ten seconds, (2) show clearly what YSG does, and (3) get them to request a free consultation.

**The brand idea is "your people."** Safety is about the workers, not the paperwork. This theme should show up in the copy, not as a slogan stuck on every page.

## Visual direction

The site must look like a custom-designed, premium professional-services site made by a human designer. It must not look like it came from a template or AI generator. Think: a well-made engineering firm or architecture practice, with the toughness of a job site. Calm, confident, uncluttered, lots of white space.

**Reference for layout and feel:** ccicomply.com. Clean header, simple hero with one clear call to action, a grid of photo-led service tiles each with a "Learn more" link, credentials near the top, footer with affiliation badges. Also borrow the **service tile pattern from safetyresources.com/construction**, where each tile is a photo plus a title and the whole tile is a link to its own detail page. Do not copy either site's text, imagery, or logo. Do not use a dropdown for services. Use tiles.

**Color (define as CSS variables / design tokens):**
- Ink `#121C24` (primary dark, headings, dark sections)
- Paper `#F6F4EF` (main page background; a warm off-white, not pure white)
- Concrete `#E4E0D8` (secondary backgrounds, dividers)
- Steel `#5E6B75` (secondary text)
- Hi-Vis Amber `#F5A800` (the **only** accent: buttons, small rules, active states)
- Amber is for fills, underlines, and buttons with Ink text on top. Never use amber as text on a light background (fails contrast).
- No gradients anywhere. No purple, no blue-to-purple, no neon.

**Typography (Google Fonts):**
- Headings: **Archivo**, weight 700 to 800, tight letter-spacing (-0.02em), sentence case. Big and confident.
- Body: **Public Sans**, 17 to 18px, line-height 1.6.
- Small labels: **IBM Plex Mono**, uppercase, 12 to 13px, letter-spacing 0.08em. Use these for things like "SERVICE 01" or "WBENC-CERTIFIED". This gives an engineered, spec-sheet feel.
- Do not use Inter, Poppins, or system-default fonts.

**Layout rules:**
- 12-column grid, 1200px max content width, 24px side gutters on mobile.
- Generous vertical spacing: 96 to 128px between sections on desktop, 64px on mobile.
- **Left-align headings and body text.** Do not center everything. Use asymmetric layouts (for example a 7/5 column split in the hero).
- Corners: 2 to 4px radius, or square. No pill buttons, no heavily rounded cards.
- Separate sections with 1px hairline rules in Concrete, not with big shadows or colored blocks.
- Shadows: none, or a very faint one on menus only.
- Buttons: rectangular. Primary = Amber fill with Ink text. Secondary = text link with an arrow and an underline that grows on hover.
- Alternate section backgrounds sparingly: Paper, then a full-width Ink section with Paper text for emphasis, then Paper again.

**Imagery:**
- Photography only: real, candid, natural-light photos of tradespeople in PPE on real job sites, hands at work, hard hats, scaffolds, steel. Never illustrations, 3D renders, or AI-generated people.
- If real photos are not available yet, use clearly labeled neutral gray placeholder blocks with a caption such as "PHOTO: welder on site, medium shot" so they can be swapped. Do not fill the site with generic stock photos of smiling people in suits.
- Apply one consistent treatment to all photos (a subtle Ink tint or slight desaturation) so mixed photos feel like one set.
- No emoji. No clip-art icons. No circled-icon-above-a-heading grids. Where an icon is truly needed, use a simple thin-line icon set (Lucide), 1.5px stroke, used rarely.

**Logo:** None provided yet. Make a temporary wordmark in Archivo 800: "YATES" over "SAFETY GROUP", with a small amber square accent. Do not generate a hard-hat emblem or shield logo.

**Motion:** Subtle only. Content fades in and rises 8px as it scrolls into view (250ms, ease-out). Hover states are small: underline grows, photo scales 1.03. No parallax, no bouncing, no animated gradients, no typing effects. Respect `prefers-reduced-motion`.

**Things that make a site look AI-generated. Avoid every one:**
- Centered hero with a gradient blob or glow behind the headline
- Three identical feature cards in a row, each with an icon in a colored circle
- "Welcome to...", "Your trusted partner in...", "In today's fast-paced world..."
- Words like: elevate, empower, unlock, seamless, cutting-edge, robust, leverage, synergy, holistic, journey, tailored solutions
- Glassmorphism, frosted panels, rounded-2xl cards with soft shadows
- Fake stats, fake client logos, fake testimonials (see content rules)
- Every section ending with a centered "Get Started" button

**Quality bar:**
- Fully responsive. Design **mobile first**. On mobile, include a sticky bottom bar with two buttons: "Call" and "Free consultation".
- WCAG AA contrast, visible keyboard focus rings, alt text on every image, 44px minimum tap targets, semantic HTML headings (one H1 per page).
- Fast: optimized images, lazy-loading below the fold, fonts preloaded.
- SEO: unique title and meta description per page, Open Graph tags, `LocalBusiness`/`ProfessionalService` schema, clean URLs.
- Keep all editable content (services, resources, nav items) in one structured place so Dawn can add or change items later without touching layout.

## Content rules (important)

- **Never invent facts.** Do not make up testimonials, client names, client logos, statistics, years in business, certifications, awards, phone numbers, addresses, or staff. Where information is missing, insert a visible, clearly marked placeholder like `[ADD: phone number]`.
- Do **not** claim "OSHA-approved," "OSHA-authorized," or "guaranteed compliance" anywhere. Do not guarantee outcomes such as "zero injuries."
- Use the official WBENC and ACI badges that I will upload. Do not draw lookalike badges. Until then, use a plain text label placeholder: "WBENC-CERTIFIED WOMEN-OWNED BUSINESS" and "MEMBER, ALLIED CONSTRUCTION INDUSTRIES".
- **Voice:** plain, direct, jobsite-credible, warm but not cute. Short sentences. Speak like an experienced tradesperson who became a safety professional, not like a corporate brochure. Use "we" for the firm and "you / your people" for the reader.
- Link "Allied Construction Industries" to https://aci-web.com/ and "WBENC" to http://www.wbenclink.org/.

Acknowledge these rules, then wait for Prompt 2.

---

# PROMPT 2 OF 3: Pages, structure, and copy

*(paste after Prompt 1 is acknowledged)*

Now build the site structure and pages below using the design system and rules from the previous message.

## Navigation (sticky header, Paper background, hairline bottom rule)

Left: wordmark. Right, in order:
1. **Services**: links to the Services page (a tile grid, no dropdown)
2. **Why YSG** ▾ dropdown: Our Story · Mission & Promise · Credentials
3. **Resource Center** ▾ dropdown: Toolbox Talks · Construction Mental Health · Free Local Classes
4. **Client Portal**: links to a "coming soon" page (see Page 9)
5. **Free Consultation**: Amber button, always visible
Dropdowns open on hover (desktop) and click (mobile accordion inside a full-screen menu). Include phone number `[ADD: phone]` in a slim top bar on desktop.

## Page 1: Home (sections in this order)

1. **Hero** (7/5 split). Left: mono label "CONSTRUCTION SAFETY CONSULTING". H1 (use this, or one of the alternates below): **"Your people go home safe. Your project stays on schedule."** Subhead: "Yates Safety Group builds practical safety, training, and drug-free workplace programs for contractors who care about the people doing the work." Buttons: primary "Request a free consultation", secondary link "See our services ↓". Right: tall portrait-orientation job-site photo (placeholder if needed). Alternates for H1: "Safety that starts with your people." / "Twenty-two years in the trades. Now in your corner."
2. **Credibility strip** (thin band, hairline rules above and below, four items in a row, mono labels): `22 YEARS IN THE SKILLED TRADES` · `WBENC-CERTIFIED` · `ACI MEMBER` · `[SERVICE REGION]`. Facts only.
3. **Intro statement** (2 columns). Left: mono label "HOW WE WORK". Right: one large paragraph in Archivo: "Most safety consultants start with the binder. We start with the crew. Dawn spent 22 years in the skilled trades before she ever wrote a safety program, so every plan we build has to work for the person holding the tool, not just the person reading the report." Follow with a text link "Read why YSG exists →" (goes to Our Story).
4. **Services tile grid** (see the Services page for the tile list). Show all tiles in a 3-column grid (2 on tablet, 1 on mobile). Section heading: "What we do". Each tile is **one single clickable link** to the service's detail page.
5. **"Why YSG" dark band** (full-width Ink). Large pull quote from Dawn's mission: `[ADD: 1 to 2 sentence mission statement]`. Beside it: a short paragraph about "your people" and a link "Our promise →".
6. **Documents on the hard hat** (Paper background, 2 columns, labeled "COMING SOON" in a mono tag). Heading: "The 6 a.m. orientation problem." Copy: "Orientation starts at 6:00. Work starts at 6:30. The paperwork is sitting in someone's inbox until HR arrives at 8:00, and a journeyman welder gets sent home for the day. We're building a better way: a QR code on the hard hat that gives your superintendent instant access to a worker's current training and drug-screen status." Link: "Learn about the client portal →". (Right column: a placeholder image of a QR sticker on a hard hat.)
7. **Resource Center preview**: three cards (Toolbox Talks, Construction Mental Health, Free Local Classes), each a photo, a one-line description, and a link. Heading: "Free resources for your crew."
8. **Testimonials**: a section with a single large quote layout. **Hide this entire section until real testimonials are added.** Do not fabricate any.
9. **Free consultation band** (Ink background): heading "Let's talk about your crew." A short form (name, company, email, phone, "What do you need help with?") and a submit button "Request my free consultation". Under it: "No pressure. A real conversation with Dawn about where you are and what you need."
10. **Footer** (Ink): wordmark, short nav, WBENC and ACI badge placeholders, `[ADD: phone / email / region]`, LinkedIn icon link, copyright, Privacy Policy, Terms. Include the line: "If you or someone you know is in crisis, call or text 988."

## Page 2: Services (tile grid + detail pages)

Page heading: "Services". Intro (2 sentences): "Every program we build is written for your trade, your site, and your people. Pick a service to see how it works." Below, a grid of tiles. Each tile: 4:3 photo, mono label "SERVICE 01" etc., Archivo title, a one-sentence description, and "Learn more →". The whole tile is a link.

**Build these tiles, each with its own detail page** *(Tom: replace/confirm this list against Dawn's brain dump)*:
1. **Contract Safety Director**: outsourced safety leadership for contractors who don't need a full-time safety hire.
2. **Safety Program Development**: written safety programs, manuals, and site-specific safety plans built for your trade.
3. **Site Safety Inspections & Audits**: regular walk-throughs that find problems before an incident or an OSHA inspector does.
4. **Safety Training**: orientations, toolbox talks, and certification courses `[CONFIRM: OSHA 10/30 only if Dawn is an authorized Outreach trainer]`.
5. **Drug-Free Workplace Program Management**: policy, testing coordination, and records handled for you.
6. **Subcontractor Safety Management**: prequalification and ongoing oversight of the subs on your jobs.
7. **Site Safety Staffing**: qualified safety professionals placed on your project.
8. **Construction Mental Health & Wellness**: training and resources for an industry that loses too many people.

**Detail page template (use for all 8):**
- Hero: mono label, H1 service name, one-paragraph summary, "Request a free consultation" button, photo on the right.
- "Who this is for" (short paragraph)
- "What you get" (4 to 6 bullets, plain language, no jargon)
- "How it works" (3 numbered steps in large Archivo numerals, with hairline rules between them)
- "Common questions" (3 accordion FAQs)
- "Related services" (2 tile links)
- Full-width consultation CTA band
Write real, specific, plausible draft copy for each service in Dawn's voice, 150 to 250 words per page. Mark anything that depends on her actual process or pricing with `[CONFIRM WITH DAWN]`. Do not state prices.

## Page 3: Why YSG (three sub-pages under the dropdown)

- **Our Story:** first-person from Dawn. Structure: where she started in the trades `[ADD: trade, years, type of work]` → what she saw about safety, training, and the people on the crew → why she started YSG → the mental health work she's proud of (link to the Mental Health & Wellness page on aci-web.com, where she contributed `[CONFIRM: wording]`). Include a portrait of Dawn `[PHOTO: Dawn on site]`. Do not invent biography details; use placeholders.
- **Mission & Promise:** mission statement `[ADD]`; "What's in the name" `[ADD: meaning of "Yates Safety Group"]`; and **"Our promise"**: 3 to 4 short commitments to the client's business and, above all, to "your people." Draft these for approval, marked `[DRAFT]`.
- **Credentials:** WBENC-certified (explain in one sentence what that means for clients who have supplier-diversity goals), ACI membership, `[ADD: other certifications and licenses]`. Official badges go here.

## Page 4: Resource Center landing + 3 sub-pages

Landing page: heading "Resource Center", short intro, three large tiles.
- **Toolbox Talks:** a filterable list (filter by topic: Falls, Electrical, Heat, PPE, Ladders, etc.). Each item: title, 1-line summary, topic tag, file type and size, a **"Download PDF"** button. Seed with 3 placeholder entries.
- **Construction Mental Health:** short intro on why this matters in the trades, a list of downloadable and linkable resources, and a **prominent crisis banner at the top: "In crisis? Call or text 988."** Link to ACI's mental health and wellness page.
- **Free Local Classes:** a list or calendar of free classes in `[REGION]`: title, date, location, provider, link to register. Seed with 2 placeholders.
All three are driven by a simple structured collection/CMS so Dawn can add items herself without redesigning anything. Downloads are free, **no email required**.

## Page 5: Free Consultation

Dedicated page, plus the compact form band on the home page and service pages.
- Heading: "Request a free consultation."
- Left: a short explainer (what happens: 1. you tell us about your company; 2. Dawn calls you within `[ADD: e.g. one business day]`; 3. you get honest recommendations, no obligation).
- Right: the form. Fields: name, company, your role, email, phone, company size (dropdown), services of interest (checkboxes using the 8 services), message, best time to reach you.
- Submissions are emailed to **Dawn@yatessafetygroup.com** and also stored in the builder's form inbox. Add spam protection (honeypot or CAPTCHA). Show a clear success message. Add an optional scheduling embed `[OPTIONAL: Calendly/Cal.com link]`.

## Page 6: Contact
Phone, email, service region, and the same form. No fake address or map.

## Page 7: Privacy Policy and Terms
Generic starter pages, clearly marked as drafts for review.

## Page 8: 404 page
Plain, on-brand, with a link home. Short, human line, no jokes about hard hats.

## Page 9: Client Portal (placeholder only for now)
Heading "Client Portal: coming soon." Explain in plain language that clients will soon have secure access to their own training records and compliance documents, and that workers will carry a QR code on the hard hat for instant verification at orientation. Provide a "Notify me" email field and a "Talk to Dawn about early access" link to the consultation page. A disabled "Client login" button in the nav is fine. **Do not build any real login, upload, or database features in this phase.** Just structure the site so it can be added later.

When done, list every `[PLACEHOLDER]` you left so I can fill them in.

---

# PROMPT 3 OF 3: Polish pass (paste after you've reviewed the first draft)

Review the entire site as a skeptical senior designer whose job is to make it look hand-crafted instead of AI-generated. Fix the following and tell me what you changed:

1. Find any section that is center-aligned that shouldn't be, and left-align it.
2. Replace any row of three identical icon-and-text cards with a more editorial layout (numbered list, split layout, or photo-led tiles).
3. Remove gradients, glows, heavy shadows, rounded-xl+ corners, and any emoji.
4. Rewrite any copy that uses buzzwords (elevate, empower, unlock, seamless, robust, leverage, holistic, tailored, journey, solutions) or generic openers. Make it shorter and more concrete.
5. Check that amber is used only as a fill/underline accent, never as body text, and that all text passes AA contrast.
6. Check spacing rhythm: consistent section padding, consistent grid alignment, no orphaned single-word lines in headings.
7. Test all breakpoints (375px, 768px, 1280px). The mobile sticky bar, hamburger menu, dropdown accordions, and tile grids must all work.
8. Confirm every tile, nav item, and button goes somewhere real, and that every form submits and shows a success state.
9. Make sure nothing in the site is fabricated: no fake testimonials, numbers, logos, or addresses.

---

# PHASE 2 (do NOT paste yet): Client document portal and QR worker verification

*(Keep this for later. Build only after the marketing site is live and Dawn has approved it. This needs a real backend, authentication, and a database, so use a builder/stack that supports it, for example a React app with Supabase or similar, rather than a pure page builder.)*

**Goal:** a secure document-housing area for YSG's clients, plus QR-based worker verification for job-site orientation.

**Roles:** (1) YSG Admin (Dawn): full access to everything; (2) Client Admin: manages their own company's folder and invites users; (3) Client Viewer (general contractor / project manager / superintendent): read-only access to the workers and projects they have been granted.

**Client folders:** each client company gets a private folder (OneDrive-style). Dawn uploads and organizes files and grants access per company, per project, or per worker. Supports PDFs and images, folder structure, search, expiry dates, and an activity log of who viewed or downloaded what.

**Worker records:** each worker has a profile with name, employer, photo (optional), trade, and a list of credentials (OSHA 10/30, fall protection, confined space, etc.), each with issue and expiry date, plus a **drug-screen status** (Compliant / Not compliant / Pending, with date), and automatic "expiring in 30 days" alerts to Dawn and the employer.

**QR hard-hat stickers:** each worker gets a unique QR code containing a long, random, non-guessable token (not their name or ID number). Scanning it by a **logged-in, authorized** user opens a one-screen mobile page: worker name and photo, employer, big green/amber/red status, list of credentials with expiry dates, drug-screen status and date. Codes can be revoked and reissued instantly. Every scan is logged (who, when, which project). Printable sticker sheet export (PDF) with the QR, worker name, and employer, sized for a hard hat.

**Privacy and security (non-negotiable):**
- Drug-screen **results are confidential medical information.** The QR page must show only compliance status and date, never lab values or substances, and only to authenticated users who have been granted access. A public, no-login QR page must never reveal drug-screen information.
- Require login with email plus 2FA for Admin and Client Admin accounts. Encrypt data at rest and in transit. Role-based access enforced on the server, not just hidden in the interface. Audit log retained.
- Have an attorney review the data handling and any consent forms before launch.
- Fast on cellular signal: the scan page must load in under 2 seconds on a weak connection.
