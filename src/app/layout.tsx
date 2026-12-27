import type { Metadata, Viewport } from "next";
import { Archivo, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/content/site";
import "./globals.css";

// Source Sans Pro (Source_Sans_3) is used for all headings and body text. Archivo is only for the YATES wordmark.
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source", weight: ["300", "400", "600", "700"], style: ["normal", "italic"], display: "swap" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", axes: ["wdth"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Yates Safety Group | Construction Safety Consulting",
    template: "%s | Yates Safety Group",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Yates Safety Group | Construction Safety Consulting",
    description: site.description,
    url: site.url,
    images: [{ url: "/images/hero.jpg", width: 1800, height: 1200, alt: "Construction worker in an orange hard hat and high-visibility jacket" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  // Draft deployments stay out of search results. Set ALLOW_INDEXING=1 on the production site at launch.
  robots: process.env.ALLOW_INDEXING === "1" ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  slogan: site.tagline,
  logo: `${site.url}/brand/logo-full.png`,
  image: `${site.url}/images/hero.jpg`,
  founder: { "@type": "Person", name: site.owner },
  memberOf: { "@type": "Organization", name: "Allied Construction Industries", url: site.links.aci },
  ...(site.phone ? { telephone: site.phone } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sourceSans.variable} ${archivo.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
