import type { Metadata } from "next";
import { GuideCard } from "@/components/GuideCard";
import { InlineCta } from "@/components/Cta";
import { CtaBand, PageHero } from "@/components/ui";
import { getGuideCategories, getGuides } from "@/lib/content";

export const metadata: Metadata = {
  title: "Patient Guides",
  description:
    "Plain-language patient guides on back pain, sciatica, arthritis, joint replacement and fractures from Dr Aneesh M K, orthopaedic and spine surgeon in Bengaluru.",
  alternates: { canonical: "/guides", types: { "application/rss+xml": "/guides/rss.xml" } },
};

export default async function GuidesPage() {
  const [guides, categories] = await Promise.all([getGuides(), getGuideCategories()]);
  const withGuides = categories.filter((c) => guides.some((g) => g.category === c.slug));

  return (
    <>
      <PageHero
        eyebrow="Patient Guides"
        title="Understand your condition"
        intro="Clear, practical information about spine and joint conditions, treatments and recovery. These guides are general information and do not replace a consultation."
        crumbs={[{ name: "Home", href: "/" }, { name: "Patient Guides", href: "/guides" }]}
      />

      <div className="container-site py-14 md:py-20">
        <nav aria-label="Guide categories" className="flex flex-wrap gap-2">
          {withGuides.map((c) => (
            <a key={c.slug} href={`#${c.slug}`} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-brand-200 hover:text-brand-600">
              {c.title}
            </a>
          ))}
        </nav>

        <div className="mt-12 space-y-16">
          {withGuides.map((c) => (
            <section key={c.slug} id={c.slug} aria-labelledby={`h-${c.slug}`} className="scroll-mt-28">
              <h2 id={`h-${c.slug}`} className="text-2xl font-extrabold text-ink md:text-3xl">{c.title}</h2>
              <p className="mt-2 text-muted">{c.description}</p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {guides.filter((g) => g.category === c.slug).map((g) => <GuideCard key={g.slug} guide={g} />)}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16">
          <InlineCta
            title="Did not find your condition here?"
            text="Guides cover common problems only. For advice about your own symptoms, request a consultation and the clinic will call you back."
            bookLabel="Request a consultation"
          />
        </div>
      </div>
      <CtaBand title="Reading is a start. A consultation gives you answers." text="Get an examination and a clear plan for your back, neck or joint problem." />
    </>
  );
}
