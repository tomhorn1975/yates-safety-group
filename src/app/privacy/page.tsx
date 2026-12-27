import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Yates Safety Group handles the information you send us.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="py-14 md:py-24">
      <div className="wrap max-w-3xl">
        <p className="label label-red">Legal</p>
        <h1 className="h-display mt-5 !text-[clamp(2.4rem,5vw,4rem)]">Privacy Policy</h1>
        <p className="mt-4 border-l-2 border-red pl-4 text-[0.9rem] text-steel">
          Draft starter policy. To be reviewed by counsel before launch.
        </p>
        <div className="mt-10 space-y-8 text-[1.05rem] leading-relaxed [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold">
          <div>
            <h2>What we collect</h2>
            <p>
              When you submit our consultation or contact form, we collect the details you give us: your name, company, email,
              phone number (optional), the service you are interested in, and any message you write. We do not collect anything
              else through this website beyond standard server logs.
            </p>
          </div>
          <div>
            <h2>How we use it</h2>
            <p>
              We use your information only to respond to your request and to follow up about the services you asked about. We do
              not sell your information or share it with third parties for their marketing.
            </p>
          </div>
          <div>
            <h2>Who handles it</h2>
            <p>
              Form submissions are delivered to {site.owner} by email through a transactional email provider, and the site is
              hosted by a web hosting provider. These providers process data only to deliver those services.
            </p>
          </div>
          <div>
            <h2>Your choices</h2>
            <p>
              You can ask us to see, correct, or delete the information you sent by emailing{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-navy underline underline-offset-4">{site.email}</a>.
            </p>
          </div>
          <div>
            <h2>Changes</h2>
            <p>We may update this policy as the site grows, including when the client portal launches. The date of the latest update will be shown here.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
