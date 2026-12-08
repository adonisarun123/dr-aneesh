import { doctor, generalFaqs, practice, services } from "@/content/data";
import { guideCategories, guides } from "@/content/guides";
import type { Doctor, Faq, Guide, GuideCategory, Practice, Service } from "@/content/types";

/**
 * Single access point for site content. Pages only import from here, never from
 * `src/content/*` directly, so a CMS can replace the local data later by changing
 * just these functions (they are already async for that reason).
 */

export async function getPractice(): Promise<Practice> {
  return { ...practice, siteUrl: siteUrl() };
}

export async function getDoctor(): Promise<Doctor> {
  return doctor;
}

export async function getServices(): Promise<Service[]> {
  return services;
}

export async function getService(slug: string): Promise<Service | undefined> {
  return services.find((s) => s.slug === slug);
}

export async function getGeneralFaqs(): Promise<Faq[]> {
  return generalFaqs;
}

/** All guides, drafts included (drafts render with a banner and are noindexed). */
export async function getGuides(): Promise<Guide[]> {
  return guides;
}

/** Only medically reviewed guides: used for sitemap, RSS and llms.txt. */
export async function getPublishedGuides(): Promise<Guide[]> {
  return guides
    .filter((g) => g.status === "reviewed")
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

export async function getGuide(slug: string): Promise<Guide | undefined> {
  return guides.find((g) => g.slug === slug);
}

export async function getGuideCategories(): Promise<GuideCategory[]> {
  return guideCategories;
}

export function siteUrl(): string {
  // NEXT_PUBLIC_SITE_URL wins; otherwise use the host's production URL (Netlify: URL, Vercel: VERCEL_PROJECT_PRODUCTION_URL).
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.URL ||
    (vercel ? `https://${vercel}` : "") ||
    practice.siteUrl;
  return url.replace(/\/$/, "");
}

export function doctorFullName(d: Doctor): string {
  return `${d.honorific} ${d.name}`;
}

/** Text shown wherever a detail is not yet confirmed. */
export const PLACEHOLDER = "To be confirmed";

export function formatAddress(loc: Practice["locations"][number]): string | null {
  const parts = [loc.name, loc.streetAddress, loc.locality, loc.region, loc.postalCode].filter(Boolean);
  return parts.length ? parts.join(", ") : null;
}
