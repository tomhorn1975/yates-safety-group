import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/services",
    "/why",
    "/why/story",
    "/why/mission",
    "/why/credentials",
    "/resources",
    "/resources/toolbox-talks",
    "/resources/mental-health",
    "/resources/free-classes",
    "/consultation",
    "/contact",
    "/client-portal",
    "/privacy",
    "/terms",
    ...services.map((s) => `/services/${s.slug}`),
  ];
  return pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
