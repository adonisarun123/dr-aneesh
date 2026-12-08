import type { Doctor, Faq, Guide, Practice, Service } from "@/content/types";
import { doctorFullName } from "./content";

/**
 * Structured data builders. Unconfirmed (null) fields are left out, so no
 * placeholder text ever reaches search engines or AI answer engines.
 */

type Json = Record<string, unknown>;

function clean<T extends Json>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== null && v !== undefined && !(Array.isArray(v) && v.length === 0)),
  ) as T;
}

const DAY_MAP: Record<string, string> = {
  mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday",
};

export function physicianJsonLd(practice: Practice, doctor: Doctor, services: Service[]): Json {
  const url = practice.siteUrl;
  const loc = practice.locations[0];
  const address =
    loc && (loc.streetAddress || loc.locality)
      ? clean({
          "@type": "PostalAddress",
          streetAddress: loc.streetAddress,
          addressLocality: loc.locality,
          addressRegion: loc.region,
          postalCode: loc.postalCode,
          addressCountry: loc.country,
        })
      : null;

  const clinic = clean({
    "@type": "MedicalClinic",
    "@id": `${url}/#clinic`,
    name: loc?.name,
    url,
    telephone: practice.phone,
    email: practice.email,
    address,
    hasMap: loc?.mapUrl,
    geo: loc?.geo ? { "@type": "GeoCoordinates", latitude: loc.geo.lat, longitude: loc.geo.lng } : null,
    openingHoursSpecification: loc?.hours?.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.split(",").map((d) => DAY_MAP[d.trim().slice(0, 3).toLowerCase()] ?? d.trim()),
      opens: h.opens,
      closes: h.closes,
    })),
    medicalSpecialty: "https://schema.org/Musculoskeletal",
  });

  const physician = clean({
    "@type": "Physician",
    "@id": `${url}/#physician`,
    name: doctorFullName(doctor),
    description: doctor.shortBio,
    url,
    image: doctor.photo ? `${url}${doctor.photo.src}` : null,
    telephone: practice.phone,
    email: practice.email,
    address,
    medicalSpecialty: "https://schema.org/Musculoskeletal",
    knowsAbout: doctor.focusAreas,
    availableService: services.map((s) => ({
      "@type": "MedicalProcedure",
      name: s.title,
      url: `${url}/services/${s.slug}`,
    })),
    hasCredential: doctor.qualifications?.map((q) =>
      clean({ "@type": "EducationalOccupationalCredential", name: q.title, recognizedBy: q.institution }),
    ),
    memberOf: doctor.memberships?.map((m) => ({ "@type": "Organization", name: m })),
    hospitalAffiliation: doctor.hospitalAffiliations?.map((h) => ({ "@type": "Hospital", name: h })),
    knowsLanguage: doctor.languages,
    sameAs: practice.social.map((s) => s.url),
    worksFor: loc?.name ? { "@id": `${url}/#clinic` } : null,
  });

  const website = {
    "@type": "WebSite",
    "@id": `${url}/#website`,
    url,
    name: practice.brandName,
    inLanguage: "en-IN",
  };

  return {
    "@context": "https://schema.org",
    "@graph": loc?.name ? [website, physician, clinic] : [website, physician],
  };
}

export function faqJsonLd(faqs: Faq[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbJsonLd(base: string, items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${base}${it.path}`,
    })),
  };
}

export function medicalWebPageJsonLd(base: string, service: Service): Json {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    url: `${base}/services/${service.slug}`,
    name: service.title,
    description: service.summary,
    about: service.conditions.map((c) => ({ "@type": "MedicalCondition", name: c })),
    reviewedBy: { "@id": `${base}/#physician` },
    audience: { "@type": "MedicalAudience", audienceType: "Patient" },
  };
}

/** Article + MedicalWebPage for a patient guide. `reviewedBy` only once the doctor has reviewed it. */
export function guideJsonLd(base: string, guide: Guide, doctorName: string, categoryTitle: string): Json {
  const url = `${base}/guides/${guide.slug}`;
  const author = { "@type": "Physician", "@id": `${base}/#physician`, name: doctorName, url: `${base}/about` };
  const reviewed = guide.status === "reviewed";
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalWebPage", "Article"],
    "@id": url,
    url,
    headline: guide.title,
    name: guide.title,
    description: guide.description,
    articleSection: categoryTitle,
    inLanguage: "en-IN",
    author,
    publisher: { "@id": `${base}/#physician` },
    mainEntityOfPage: url,
    audience: { "@type": "MedicalAudience", audienceType: "Patient" },
    ...(reviewed && guide.publishedAt ? { datePublished: guide.publishedAt } : {}),
    ...(reviewed && guide.reviewedAt ? { dateModified: guide.reviewedAt, lastReviewed: guide.reviewedAt, reviewedBy: author } : {}),
    image: `${base}/opengraph-image`,
  };
}
