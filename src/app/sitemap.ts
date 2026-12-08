import type { MetadataRoute } from "next";
import { getPublishedGuides, getServices, siteUrl } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const [services, guides] = await Promise.all([getServices(), getPublishedGuides()]);
  const pages: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
    { path: "", priority: 1, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guides", priority: 0.7, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/disclaimer", priority: 0.2, changeFrequency: "yearly" },
  ];
  return [
    ...pages.map((p) => ({ url: `${base}${p.path}`, priority: p.priority, changeFrequency: p.changeFrequency })),
    ...services.map((s) => ({ url: `${base}/services/${s.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
    // Only medically reviewed guides are listed; drafts are noindex.
    ...guides.map((g) => ({
      url: `${base}/guides/${g.slug}`,
      priority: 0.6,
      changeFrequency: "yearly" as const,
      ...(g.reviewedAt ? { lastModified: g.reviewedAt } : {}),
    })),
  ];
}
