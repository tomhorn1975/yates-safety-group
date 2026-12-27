# Yates Safety Group website

Construction safety consulting site for **Yates Safety Group** (yatessafetygroup.com). Built with Next.js (App Router), TypeScript, and Tailwind CSS v4.

> Open items for Dawn's review, and everything that must happen before launch, are in **[REVIEW-NOTES.md](REVIEW-NOTES.md)**.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (29 static pages)
npm run typecheck
```

## Where to edit things

You should rarely need to touch layout code. Almost everything Dawn will want to change is in `src/content`:

| File | What it controls |
| --- | --- |
| `src/content/site.ts` | Email, **phone**, **region**, **LinkedIn**, **Dawn's photo**, WBENC/ACI links, nav menu. Anything set to `null` is simply not shown. |
| `src/content/services.ts` | The 8 services: tile text, photo, "who it's for", "what you get", steps, FAQs. Each one becomes its own page automatically. |
| `src/content/resources.ts` | Toolbox talks, crisis/mental-health links, free local classes. |

### Add a free local class

Add an entry to `localClasses` in `src/content/resources.ts`. The "we're building this list" message disappears automatically.

### Add or change a toolbox talk

The four starter talks are generated from `scripts/build-toolbox-talks.mjs` (each is a one-page talk plus a sign-in sheet). Edit the `talks` array, then:

```bash
npm run build:talks
```

Or drop any PDF into `public/resources/` and add an entry to `toolboxTalks` in `src/content/resources.ts`.

### Swap a photo

Photos live in `public/images/`. Replace the file with the same name (same aspect ratio works best), or change the path in `services.ts` / the page. Credits for the current stock photos are in [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

### Logo

The supplied logo is in `assets-source/logo-original.png`. `npm run build:logo` trims it and produces transparent versions in `public/brand/`. **A vector (SVG) logo would be sharper**, especially in print. Ask for one if it exists.

## Consultation form (needs setup)

The form posts to `/api/consultation`, which emails Dawn through [Resend](https://resend.com). Until it is configured the form tells visitors to email Dawn directly. It never pretends a message was sent.

1. Create a Resend account and verify the `yatessafetygroup.com` domain.
2. Set these environment variables (see `.env.example`) in Vercel, or in `.env.local` for local testing:

```
RESEND_API_KEY=...
CONSULT_TO_EMAIL=Dawn@yatessafetygroup.com
CONSULT_FROM_EMAIL="Yates Safety Group <noreply@yatessafetygroup.com>"
```

Spam protection is built in (hidden honeypot field plus a minimum-time check).

## Draft review site

A draft is live at **https://yates-safety-group.vercel.app** (Vercel project `yates-safety-group` under the `tomhorn1975` account). It is public to anyone with the link but blocked from search engines. To push changes to it from this folder:

```bash
npx vercel@63.1.0 deploy --prod
```

It is not connected to GitHub, so pushing commits does not update it. To deploy on every push instead, import the repo in the Vercel dashboard (vercel.link/git). The long `...-tomhorn1975s-projects.vercel.app` addresses Vercel prints are login-protected. Only share the short address above.

## Deploying

The site is designed for Vercel. Importing the repo and adding the three environment variables above is all that is required. Point the Namecheap domain at Vercel using the DNS records Vercel shows you.

**Note on the old site:** the previous static version is still published through GitHub Pages from the `main` branch. This rebuild lives on the `next-site` branch so that it does not replace the live site until you are ready. Merging to `main` will take the Pages version offline, so deploy to Vercel first.

## Structure

```
src/app/                 pages (home, services, why, resources, consultation, contact, client-portal, legal)
src/app/api/consultation form endpoint
src/components/          Header, Footer, ServiceTile, ConsultationForm, PortalMock, ...
src/content/             all editable content
public/images/           stock photography (Unsplash)
public/brand/            processed logo files
public/resources/        downloadable PDFs
scripts/                 logo + toolbox-talk generators
```

## Design notes

- Palette sampled from the logo: navy `#014088`, red `#b5122a`, gray `#55595c`, on a warm paper ground. Red is used sparingly (the primary button and small markers).
- Type: Source Serif 4 (headlines), IBM Plex Sans (body, buttons, small tracked-caps labels). Archivo is loaded only for the YATES wordmark so the header matches the logo's wide lettering. Fonts are set in `src/app/layout.tsx` and `src/app/globals.css` (`--font-display`, `--font-sans`, `--font-brand`).
- Photography: large photos lead each page; smaller supporting shots (`SupportImage` / `DetailStrip` in `src/components/SupportImage.tsx`) sit beside text, slightly desaturated, so they stay in the background.
- Left-aligned, editorial layout; square corners; hairline rules; no gradients, glass effects, or icon-in-a-circle card rows.
- Accessible: skip link, keyboard-operable menus, visible focus states, AA contrast, reduced-motion support, one H1 per page.
