import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Until launch the site asks crawlers to stay out. Set ALLOW_INDEXING=1 in the production environment to open it up.
export default function robots(): MetadataRoute.Robots {
  if (process.env.ALLOW_INDEXING !== "1") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
