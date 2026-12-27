import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Body = Record<string, unknown>;

const str = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Consultation requests are emailed to CONSULT_TO_EMAIL through Resend.
 * Until RESEND_API_KEY is configured this returns 503 on purpose, so the page
 * tells the visitor to email Dawn directly instead of pretending the message was sent.
 */
export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  // Honeypot or suspiciously fast submit: pretend success, send nothing.
  const elapsed = typeof body.elapsed === "number" ? body.elapsed : 99999;
  if (str(body.website) || elapsed < 1500) return NextResponse.json({ ok: true });

  const firstName = str(body.firstName, 80);
  const lastName = str(body.lastName, 80);
  const company = str(body.company, 160);
  const email = str(body.email, 200);
  const phone = str(body.phone, 40);
  const service = str(body.service, 120);
  const message = str(body.message, 4000);

  if (!firstName || !lastName || !company || !EMAIL.test(email)) {
    return NextResponse.json({ error: "invalid" }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONSULT_TO_EMAIL;
  const from = process.env.CONSULT_FROM_EMAIL;
  if (!key || !to || !from) {
    console.error("[consultation] RESEND_API_KEY / CONSULT_TO_EMAIL / CONSULT_FROM_EMAIL not set; request not delivered.");
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const text = [
    `New free consultation request from yatessafetygroup.com`,
    ``,
    `Name:    ${firstName} ${lastName}`,
    `Company: ${company}`,
    `Email:   ${email}`,
    `Phone:   ${phone || "-"}`,
    `Service: ${service || "-"}`,
    ``,
    `Message:`,
    message || "-",
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Free consultation request: ${company}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[consultation] Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
