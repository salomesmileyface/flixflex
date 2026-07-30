import type { MetadataRoute } from "next";
import { legalNav, site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const sections = ["vorteile", "leistungen", "einsatzgebiete", "faq", "angebot"];

  return [
    {
      url: site.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...sections.map((id) => ({
      url: `${site.url}/#${id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...legalNav.map((l) => ({
      url: `${site.url}${l.href}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
