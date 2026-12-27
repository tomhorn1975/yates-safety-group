# Phase 2: client document portal and QR worker verification

> Spec for a later phase. Not built yet. See REVIEW-NOTES.md section 4 for the decisions to make first.


*Build only after the marketing site is live and Dawn has approved it. This needs a real backend, authentication, and a database: for example Vercel with Neon or Supabase for data and Clerk for sign-in.*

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
