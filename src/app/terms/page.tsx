import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Yates Safety Group website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="py-14 md:py-24">
      <div className="wrap max-w-3xl">
        <p className="label label-red">Legal</p>
        <h1 className="h-display mt-5 !text-[clamp(2.4rem,5vw,4rem)]">Terms of Use</h1>
        <p className="mt-4 border-l-2 border-red pl-4 text-[0.9rem] text-steel">
          Draft starter terms. To be reviewed by counsel before launch.
        </p>
        <div className="mt-10 space-y-8 text-[1.05rem] leading-relaxed [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold">
          <div>
            <h2>General information only</h2>
            <p>
              The content on this site, including toolbox talks and other downloads, is general safety information. It is not
              legal advice and is not a substitute for a site-specific safety plan or for the requirements that apply to your
              work. Always follow applicable OSHA standards and your own site rules.
            </p>
          </div>
          <div>
            <h2>No guarantee of outcomes</h2>
            <p>
              Safety work reduces risk but cannot remove it. Nothing on this site is a guarantee of compliance, of any
              inspection result, or that an incident will not occur.
            </p>
          </div>
          <div>
            <h2>Use of materials</h2>
            <p>
              Free downloads may be printed and used within your own organization for training. Please do not resell them or
              remove the Yates Safety Group attribution.
            </p>
          </div>
          <div>
            <h2>External links</h2>
            <p>We link to third-party sites for convenience. We are not responsible for their content.</p>
          </div>
          <div>
            <h2>Questions</h2>
            <p>
              Email{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-navy underline underline-offset-4">{site.email}</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
