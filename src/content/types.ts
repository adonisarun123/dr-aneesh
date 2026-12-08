/**
 * Content types. These mirror what a headless CMS (Sanity, Payload, Contentful…)
 * would return, so swapping the source in `src/lib/content.ts` is the only change
 * needed when a CMS is introduced.
 *
 * Convention: a field set to `null` means "not yet confirmed by the practice".
 * The UI shows a visible placeholder for it and structured data (JSON-LD) omits it,
 * so nothing unverified is published to search engines.
 */

export type Hours = { days: string; opens: string; closes: string };

export type Location = {
  id: string;
  name: string | null;
  streetAddress: string | null;
  locality: string | null;
  region: string | null;
  postalCode: string | null;
  country: string;
  mapUrl: string | null;
  geo: { lat: number; lng: number } | null;
  hours: Hours[] | null;
};

export type Practice = {
  siteUrl: string;
  brandName: string;
  tagline: string;
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  locations: Location[];
  social: { label: string; url: string }[];
  emergencyNote: string;
};

export type Qualification = { title: string; institution: string | null; year: string | null };

export type Doctor = {
  name: string;
  honorific: string;
  role: string;
  shortBio: string;
  bio: string[];
  photo: { src: string; alt: string; width: number; height: number } | null;
  qualifications: Qualification[] | null;
  registration: string | null;
  yearsOfExperience: string | null;
  memberships: string[] | null;
  languages: string[] | null;
  hospitalAffiliations: string[] | null;
  focusAreas: string[];
};

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  summary: string;
  /** Plain-language overview, one paragraph per entry. */
  overview: string[];
  /** Conditions this service is commonly used for. */
  conditions: string[];
  /** What a patient can expect, step by step. */
  whatToExpect: { title: string; text: string }[];
  faqs: Faq[];
};

export type Faq = { question: string; answer: string };

export type IconName =
  | "knee"
  | "hip"
  | "arthroscopy"
  | "sports"
  | "fracture"
  | "spine"
  | "shoulder"
  | "joint";

/** Rich-text block, shaped so a CMS's portable/rich text maps onto it easily. */
export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; tone: "info" | "warning"; text: string };

export type GuideCategory = { slug: string; title: string; description: string };

export type Guide = {
  slug: string;
  title: string;
  description: string;
  category: string; // GuideCategory.slug
  /**
   * "draft": written for review, shown with a banner, noindex, and kept out of
   * the sitemap, RSS and llms.txt. "reviewed": medically reviewed by the doctor and published.
   */
  status: "draft" | "reviewed";
  publishedAt: string | null; // ISO date, set when reviewed
  reviewedAt: string | null; // ISO date of medical review
  readingMinutes: number;
  relatedServices: string[]; // Service.slug
  keyTakeaways: string[];
  body: Block[];
};
